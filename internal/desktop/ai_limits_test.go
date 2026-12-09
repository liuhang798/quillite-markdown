package desktop

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
)

func TestAIProviderLimitsAreTypedWithoutLeakingProviderDetails(t *testing.T) {
	for _, tc := range []struct {
		status int
		body   string
		want   error
	}{
		{429, `{"error":{"message":"free users upgrade plan private-detail"}}`, errAIRateLimited},
		{429, `{"error":{"code":"insufficient_quota"}}`, errAIQuotaExceeded},
		{429, `{"error":{"type":"billing_hard_limit_reached"}}`, errAIQuotaExceeded},
		{402, `balance exhausted`, errAIQuotaExceeded},
		{503, `{"error":{"message":"private-detail"}}`, errAIUnavailable},
		{404, `{"error":{"code":"model_not_found","message":"private-detail"}}`, errAIModelUnavailable},
		{400, `{"error":{"code":"model_deprecated"}}`, errAIModelUnavailable},
		{429, `<html>busy</html>`, errAIRateLimited},
	} {
		err := aiHTTPStatusError(&http.Response{StatusCode: tc.status, Body: io.NopCloser(strings.NewReader(tc.body))})
		if !errors.Is(err, tc.want) || !stopAIChunkRetry(fmt.Errorf("wrapped: %w", err)) || strings.Contains(err.Error(), "private-detail") {
			t.Fatalf("unexpected limit error: %v", err)
		}
	}
}

func TestModelPolicyPreservesSavedSettings(t *testing.T) {
	if got := aiModelFromPreferences(Preferences{}, aiProviderOpenAI); got != defaultOpenAIModel || got == "" || got == "gpt-5-mini" {
		t.Fatalf("missing current OpenAI recommendation: %q", got)
	}
	for _, provider := range []string{aiProviderOpenAI, aiProviderCustom, aiProviderRouter} {
		for _, id := range []string{"gpt-5-mini", "gpt-5-mini-2025-08-07", "gpt-manually-chosen"} {
			prefs := Preferences{AIProvider: provider, AIModel: id}
			normaliseAIModelPreferences(&prefs)
			if got := aiModelFromPreferences(prefs, provider); got != id {
				t.Fatalf("%s saved model changed: %s → %s", provider, id, got)
			}
		}
	}
	err := aiHTTPStatusError(&http.Response{StatusCode: 404, Body: io.NopCloser(strings.NewReader("not found"))})
	if errors.Is(err, errAIModelUnavailable) {
		t.Fatal("generic endpoint error misidentified as model retirement")
	}
}

// Exercise the billable request path: returning the right final error is not
// sufficient if the chunk retry or empty-stream fallback already sent it twice.
func TestModelUnavailableDoesNotResendDocument(t *testing.T) {
	for _, tc := range []struct {
		name       string
		status     int
		mime, body string
		stream     bool
	}{
		{"not-found", 404, "application/json", `{"error":{"code":"model_not_found"}}`, false},
		{"gone", 410, "application/json", `{"error":{"code":"model_deprecated"}}`, false},
		{"json-success-status", 200, "application/json", `{"error":{"code":"model_not_available"}}`, false},
		{"sse-data", 200, "text/event-stream", "data: {\"error\":{\"code\":\"model_not_found\"}}\n\n", true},
		{"sse-error-event", 200, "text/event-stream", "event: error\ndata: {\"code\":\"model_deprecated\"}\n\n", true},
		{"sse-typed-event", 200, "text/event-stream", "data: {\"type\":\"error\",\"code\":\"model_not_found\"}\n\n", true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			app, store := aiTestApp(t)
			store.values[aiCredentialAccount] = "test-key"
			var calls atomic.Int32
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				calls.Add(1)
				w.Header().Set("Content-Type", tc.mime)
				w.WriteHeader(tc.status)
				fmt.Fprint(w, tc.body)
			}))
			defer server.Close()
			input := AIRewriteRequest{Text: strings.Repeat("document text ", aiChunkTargetCharacters), Action: "polish"}
			if tc.stream {
				input.RequestID = "test-stream"
			}
			out, err := app.rewriteAIChunks(context.Background(), AISettings{Provider: aiProviderDeepSeek, BaseURL: server.URL}, "test", input, "prompt")
			if out != "" || !errors.Is(err, errAIModelUnavailable) || calls.Load() != 1 {
				t.Fatalf("output=%q err=%v requests=%d", out, err, calls.Load())
			}
		})
	}
	for _, status := range []int{404, 410} {
		err := aiHTTPStatusError(&http.Response{StatusCode: status, Body: io.NopCloser(strings.NewReader(`{"error":{"message":"mentions model_not_found but no code"}}`))})
		if errors.Is(err, errAIModelUnavailable) {
			t.Fatalf("misclassified generic HTTP %d", status)
		}
	}
	out, err := decodeAIChatResponse(strings.NewReader(`{"code":200,"choices":[{"message":{"content":"model_not_found"}}]}`))
	if err != nil || out != "model_not_found" {
		t.Fatalf("misclassified successful answer: %q, %v", out, err)
	}
}

func TestAIChunkLimitsStopSummaryRewriteAndReviewWithoutRetry(t *testing.T) {
	for _, kind := range []string{"summary", "rewrite", "review", "repair", "unavailable-summary"} {
		t.Run(kind, func(t *testing.T) {
			app, store := aiTestApp(t)
			store.values[aiCredentialAccount] = "test-key"
			var calls atomic.Int32
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				call := calls.Add(1)
				w.Header().Set("Content-Type", "application/json")
				if kind == "repair" && call == 1 {
					fmt.Fprint(w, `{"choices":[{"message":{"content":"invalid review"}}]}`)
					return
				}
				if kind == "unavailable-summary" {
					w.WriteHeader(503)
					return
				}
				w.WriteHeader(429)
				fmt.Fprint(w, `{"error":{"message":"Rate limit"}}`)
			}))
			defer server.Close()
			settings := AISettings{Provider: aiProviderDeepSeek, BaseURL: server.URL}
			text := strings.Repeat("document text ", aiChunkTargetCharacters)
			var err error
			if kind == "review" || kind == "repair" {
				_, err = app.reviewAIChunks(context.Background(), settings, "test", AIDocumentReviewRequest{Text: text})
			} else {
				action := "polish"
				if kind == "summary" || kind == "unavailable-summary" {
					action = "summarize"
				}
				_, err = app.rewriteAIChunks(context.Background(), settings, "test", AIRewriteRequest{Text: text, Action: action}, "prompt")
			}
			want := int32(1)
			if kind == "repair" {
				want = 2
			}
			wantErr := errAIRateLimited
			if kind == "unavailable-summary" {
				wantErr = errAIUnavailable
			}
			if !errors.Is(err, wantErr) || calls.Load() != want {
				t.Fatalf("requests=%d want=%d error=%v", calls.Load(), want, err)
			}
		})
	}
}
