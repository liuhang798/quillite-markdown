package desktop

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

func TestReleaseForApplyRetriesOnlyTimeout(t *testing.T) {
	timeout := fmt.Errorf("check official release catalog: %w", context.DeadlineExceeded)
	invalid := errors.New("invalid release catalog")
	for _, tc := range []struct {
		name   string
		first  error
		second error
		calls  int
		want   error
	}{
		{"success", nil, nil, 1, nil},
		{"transient timeout", timeout, nil, 2, nil},
		{"persistent timeout", timeout, timeout, 2, context.DeadlineExceeded},
		{"canceled", context.Canceled, nil, 1, context.Canceled},
		{"invalid", invalid, nil, 1, invalid},
		{"invalid after timeout", timeout, invalid, 2, invalid},
	} {
		t.Run(tc.name, func(t *testing.T) {
			calls := 0
			release := &updateRelease{}
			got, err := releaseForApply(func() (*updateRelease, error) {
				calls++
				if calls > tc.calls {
					t.Fatal("unexpected retry")
				}
				if cause := []error{tc.first, tc.second}[calls-1]; cause != nil {
					return nil, cause
				}
				return release, nil
			})
			if calls != tc.calls || !errors.Is(err, tc.want) || (got == release) != (tc.want == nil) {
				t.Fatalf("calls=%d got=%v err=%v", calls, got, err)
			}
			if (err != nil && strings.HasPrefix(err.Error(), "UPDATE_CATALOG_TIMEOUT:")) != (tc.want == context.DeadlineExceeded) {
				t.Fatalf("incorrect catalog timeout classification: %v", err)
			}
		})
	}
}

func TestUpdateRetriesTruncatedDownloadFromStart(t *testing.T) {
	var calls atomic.Int32
	content := "verified complete update"
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Range") != "" {
			t.Error("must not append unverified partial data")
		}
		if calls.Add(1) == 1 {
			w.Header().Set("Content-Length", "100")
			fmt.Fprint(w, "stale partial bytes")
			return
		}
		fmt.Fprint(w, content)
	}))
	defer server.Close()
	dir := t.TempDir()
	path := filepath.Join(dir, "private-update.bin")
	sentinel := filepath.Join(dir, "user.md")
	os.WriteFile(sentinel, []byte("preserve"), 0600)
	if err := (&App{}).downloadFileWithRetry(context.Background(), server.URL, path, server.Client(), 0); err != nil {
		t.Fatal(err)
	}
	data, _ := os.ReadFile(path)
	if string(data) != content || calls.Load() != 2 {
		t.Fatalf("got %q after %d attempts", data, calls.Load())
	}
	if data, _ := os.ReadFile(sentinel); string(data) != "preserve" {
		t.Fatal("unrelated file changed")
	}
}

func TestUpdateRetriesAreBoundedAndNeverRetryDiskOrHTTPFailures(t *testing.T) {
	for _, scenario := range []string{"truncated", "404", "disk"} {
		t.Run(scenario, func(t *testing.T) {
			var calls atomic.Int32
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				calls.Add(1)
				if scenario == "404" {
					http.NotFound(w, r)
					return
				}
				if scenario == "truncated" {
					w.Header().Set("Content-Length", "100")
				}
				fmt.Fprint(w, "partial")
			}))
			defer server.Close()
			dir := t.TempDir()
			path := filepath.Join(dir, "update.bin")
			if scenario == "disk" {
				path = dir
			}
			err := (&App{}).downloadFileWithRetry(context.Background(), server.URL, path, server.Client(), 0)
			if err == nil {
				t.Fatal("expected failure")
			}
			want := int32(1)
			if scenario == "truncated" {
				want = 3
				if !errors.Is(err, errUpdateDownloadInterrupted) {
					t.Fatal(err)
				}
			}
			if calls.Load() != want {
				t.Fatalf("attempts=%d want=%d", calls.Load(), want)
			}
		})
	}
}

func TestUpdateRetryWaitHonorsCancellation(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	var calls atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		w.Header().Set("Content-Length", "100")
		fmt.Fprint(w, "short")
		cancel()
	}))
	defer server.Close()
	err := (&App{}).downloadFileWithRetry(ctx, server.URL, filepath.Join(t.TempDir(), "update.bin"), server.Client(), time.Hour)
	if err == nil || !strings.Contains(err.Error(), "canceled") || calls.Load() != 1 {
		t.Fatalf("calls=%d err=%v", calls.Load(), err)
	}
}
