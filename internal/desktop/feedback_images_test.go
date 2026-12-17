package desktop

import (
	"bytes"
	"errors"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"testing"
)

var feedbackPNGSignature = []byte("\x89PNG\r\n\x1a\n")

// Exercise byte counts independently of file metadata (e.g. a file grew after Stat).
func TestFeedbackImageLimitsOnActualContent(t *testing.T) {
	for _, tc := range []struct {
		name           string
		size, previous int64
		valid          bool
	}{
		{"empty", 0, 0, false},
		{"exact-file", maxFeedbackImageSize, 0, true},
		{"file-over-by-one", maxFeedbackImageSize + 1, 0, false},
		{"exact-total", 1024, maxFeedbackTotalSize - 1024, true},
		{"total-over-by-one", 1025, maxFeedbackTotalSize - 1024, false},
		{"no-space", 512, maxFeedbackTotalSize, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			data := make([]byte, tc.size)
			copy(data, feedbackPNGSignature)
			n, err := writeFeedbackImage(multipart.NewWriter(io.Discard), "screenshot.png", bytes.NewReader(data), tc.previous)
			if tc.valid && (err != nil || n != tc.size) {
				t.Fatalf("size=%d err=%v", n, err)
			}
			if !tc.valid && !errors.Is(err, errFeedbackImageLimits) {
				t.Fatalf("size=%d err=%v", n, err)
			}
		})
	}
}

type feedbackTestTransport func(*http.Request) (*http.Response, error)

func (f feedbackTestTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestInvalidFeedbackAttachmentsNeverReachTransport(t *testing.T) {
	root := t.TempDir()
	makeImage := func(name string, size int64, signature []byte) string {
		t.Helper()
		path := filepath.Join(root, name)
		f, err := os.Create(path)
		if err != nil {
			t.Fatal(err)
		}
		if _, err = f.Write(signature); err != nil {
			t.Fatal(err)
		}
		if err = f.Truncate(size); err != nil {
			t.Fatal(err)
		}
		if err = f.Close(); err != nil {
			t.Fatal(err)
		}
		return path
	}
	var files []string
	for i := 0; i < 6; i++ {
		files = append(files, makeImage(strconv.Itoa(i)+".png", maxFeedbackImageSize, feedbackPNGSignature))
	}
	readable := []string{files[0], files[0], files[1], files[2]}
	got, err := feedbackImageSelections(readable)
	if err != nil || len(got) != 3 || got[0].Path != files[0] || got[2].Path != files[2] {
		t.Fatalf("selection=%v err=%v", got, err)
	}
	client := &http.Client{Transport: feedbackTestTransport(func(*http.Request) (*http.Response, error) {
		t.Fatal("rejected attachments reached the network transport")
		return nil, nil
	})}
	for _, tc := range []struct {
		name  string
		paths []string
		want  error
	}{
		{"count", files, errFeedbackImageLimits},
		{"combined", files[:4], errFeedbackImageLimits},
		{"empty", []string{makeImage("empty.png", 0, nil)}, errFeedbackImageLimits},
		{"individual", []string{makeImage("large.png", maxFeedbackImageSize+1, feedbackPNGSignature)}, errFeedbackImageLimits},
		{"not-a-raster", []string{files[0], makeImage("wrong.png", 12, []byte("ordinary text"))}, errFeedbackImageLimits},
		{"missing", []string{filepath.Join(root, "missing.png")}, errFeedbackImageRead},
	} {
		t.Run(tc.name, func(t *testing.T) {
			err := submitFeedback("http://unused.invalid", FeedbackSubmission{Category: "feature", Message: "local test", ImagePaths: tc.paths}, FeedbackSystemInfo{}, client)
			if !errors.Is(err, tc.want) {
				t.Fatalf("got %v; want %v", err, tc.want)
			}
		})
	}
}
