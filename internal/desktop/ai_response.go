package desktop

import (
	"bufio"
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
)

const maxAIResponseBytes = 8 << 20

var (
	errAIResponseTooLarge   = errors.New("AI_RESPONSE_TOO_LARGE: the response exceeds the safe size limit")
	errAIResponseIncomplete = errors.New("AI_RESPONSE_INCOMPLETE: the service did not return a complete answer")
	errAIProviderFailure    = errors.New("AI_PROVIDER_ERROR: the service reported an error while generating the answer")
)

func readAIResponse(reader io.Reader) ([]byte, error) {
	data, err := io.ReadAll(io.LimitReader(reader, maxAIResponseBytes+1))
	if err != nil {
		return nil, fmt.Errorf("%w: %w", errAIResponseIncomplete, err)
	}
	if len(data) > maxAIResponseBytes {
		return nil, errAIResponseTooLarge
	}
	return data, nil
}

// Parse SSE frames, not individual data lines. Never return partially collected
// text on an error. A streamed delta needs DONE or a successful finish reason;
// a gateway's complete message frame remains compatible without a DONE frame.
func decodeAIEventStream(reader io.Reader, emit func(string)) (string, error) {
	limited := &io.LimitedReader{R: reader, N: maxAIResponseBytes + 1}
	scanner := bufio.NewScanner(limited)
	scanner.Buffer(make([]byte, 64*1024), maxAIResponseBytes+1)
	var combined strings.Builder
	var nonSSE strings.Builder
	sawData := false
	var frame []string
	eventType := ""
	completed, done, sawDelta, completeMessage := false, false, false, false
	process := func() error {
		isErrorEvent := eventType == "error"
		eventType = ""
		if isErrorEvent {
			data := []byte(strings.Join(frame, "\n"))
			if isModelErrorEnvelope(data) {
				return errAIModelUnavailable
			}
			return errAIProviderFailure
		}
		if len(frame) == 0 {
			return nil
		}
		data := strings.TrimSpace(strings.Join(frame, "\n"))
		frame = nil
		if data == "[DONE]" {
			completed, done = true, true
			return nil
		}
		var event aiChatResponse
		if err := json.Unmarshal([]byte(data), &event); err != nil {
			return errAIResponseIncomplete
		}
		if err := event.providerError(); err != nil {
			return err
		}
		if len(event.Choices) == 0 {
			return nil
		} // usage-only frame
		choice := event.Choices[0]
		part, err := choice.answerText()
		if err != nil {
			return err
		}
		if len(choice.Delta.Content) > 0 || len(choice.Delta.Text) > 0 {
			sawDelta = true
		}
		if strings.TrimSpace(part) != "" && (len(choice.Message.Content) > 0 || len(choice.Message.Text) > 0 || len(choice.Text) > 0) {
			completeMessage = true
		}
		if choice.FinishReason == "stop" || choice.FinishReason == "tool_calls" || choice.FinishReason == "function_call" {
			completed = true
		}
		combined.WriteString(part)
		if part != "" && emit != nil {
			emit(part)
		}
		return nil
	}
	for scanner.Scan() {
		if limited.N == 0 {
			return "", errAIResponseTooLarge
		}
		line := strings.TrimSuffix(scanner.Text(), "\r")
		if !sawData {
			nonSSE.WriteString(line)
			nonSSE.WriteByte('\n')
		}
		if line == "" {
			if err := process(); err != nil {
				return "", err
			}
			if done {
				break
			}
			continue
		}
		if strings.HasPrefix(line, "data:") {
			sawData = true
			nonSSE.Reset()
			frame = append(frame, strings.TrimPrefix(strings.TrimPrefix(line, "data:"), " "))
		}
		if strings.HasPrefix(line, "event:") {
			eventType = strings.TrimSpace(strings.TrimPrefix(line, "event:"))
		}
	}
	if limited.N == 0 {
		return "", errAIResponseTooLarge
	}
	if err := scanner.Err(); err != nil {
		return "", fmt.Errorf("%w: %w", errAIResponseIncomplete, err)
	}
	// Some compatible gateways mislabel a complete JSON response as SSE. Only
	// accept an actual complete JSON document, never recover a partial delta.
	if !sawData {
		var response aiChatResponse
		if json.Unmarshal([]byte(nonSSE.String()), &response) == nil {
			return response.answerText()
		}
	}
	if !done {
		if err := process(); err != nil {
			return "", err
		}
	}
	if !completed && !(completeMessage && !sawDelta) {
		return "", errAIResponseIncomplete
	}
	if strings.TrimSpace(combined.String()) == "" {
		return "", errAIEmptyReply
	}
	return combined.String(), nil
}

func unavailableModelCode(code string) bool {
	switch code {
	case "model_not_found", "model_deprecated", "model_not_available":
		return true
	}
	return false
}

type aiErrorCode struct {
	Code json.RawMessage `json:"code"`
	Type json.RawMessage `json:"type"`
}

func aiErrorField(raw json.RawMessage) string {
	var value string
	if len(raw) > 0 && raw[0] == '"' {
		_ = json.Unmarshal(raw, &value)
	}
	return value
}

func (e aiErrorCode) modelUnavailable() bool {
	return unavailableModelCode(aiErrorField(e.Code)) || unavailableModelCode(aiErrorField(e.Type))
}

type aiErrorEnvelope struct {
	aiErrorCode
	Error json.RawMessage `json:"error"`
}

// Only inspect machine-readable fields in an error context, not the text of
// an answer or a vendor's free-form message. Some gateways omit the wrapper.
func (e aiErrorEnvelope) hasUnavailableModelCode() bool {
	var inner aiErrorCode
	return e.modelUnavailable() || (len(e.Error) > 0 && json.Unmarshal(e.Error, &inner) == nil && inner.modelUnavailable())
}

func isModelErrorEnvelope(data []byte) bool {
	var envelope aiErrorEnvelope
	return json.Unmarshal(data, &envelope) == nil && envelope.hasUnavailableModelCode()
}

func (e aiErrorEnvelope) providerError() error {
	if (len(e.Error) > 0 && !bytes.Equal(bytes.TrimSpace(e.Error), []byte("null"))) || aiErrorField(e.Type) == "error" {
		if e.hasUnavailableModelCode() {
			return errAIModelUnavailable
		}
		return errAIProviderFailure
	}
	return nil
}
