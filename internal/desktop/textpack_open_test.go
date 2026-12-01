package desktop

import (
	"archive/zip"
	"bytes"
	"errors"
	"fmt"
	"image"
	"image/png"
	"io"
	"math/rand"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"
)

func TestTextPackWorkspaceImageFingerprint(t *testing.T) {
	for _, data := range [][]byte{
		[]byte("<?xml version=\"1.0\"?>\n<!--" + strings.Repeat("x", 700) + "-->\n<svg>图</svg>"),
		append([]byte("<svg/>"), 0xff), []byte("<!DOCTYPE svg><svg/>"), []byte("<html/>"),
	} {
		name := filepath.Join(t.TempDir(), "image")
		if err := os.WriteFile(name, data, 0600); err != nil {
			t.Fatal(err)
		}
		f, err := os.Open(name)
		if err != nil {
			t.Fatal(err)
		}
		sum, e := checkedWorkspaceImage(f, int64(len(data)), make([]byte, 64*1024))
		f.Close()
		_, old := textPackImageType(data)
		if (e == nil) != (old == nil) || e == nil && sum != documentRevision(data) {
			t.Fatalf("image validation mismatch: %v, %v", e, old)
		}
	}
}

func TestIndexedTextPackCommittedGallery(t *testing.T) {
	n := 3
	if os.Getenv("QUILLITE_LARGE_BUNDLE_TEST") == "1" {
		n = 64
	}
	app := bundleIntegrationApp(t)
	source, _ := bundleIntegrationFixture(t, "textpack")
	first := bundleIntegrationRead(t, app, source)
	data := galleryPNG(t)
	for i := 0; i < n; i++ {
		bundleIntegrationStage(t, first, fmt.Sprintf("assets/gallery-%d", i), data)
	}
	saved, err := app.SaveBundleDocument(source, first.Content, first.Revision, first.BundleSessionID)
	if err != nil || saved.Revision == first.Revision {
		t.Fatalf("attachment-only save: %v", err)
	}
	runtime.GC()
	var before, after runtime.MemStats
	runtime.ReadMemStats(&before)
	again, err := app.readBundleDocument(source, false)
	runtime.ReadMemStats(&after)
	if err != nil || again.BundleSessionID != saved.BundleSessionID {
		t.Fatalf("clean reopen: %v", err)
	}
	delta := after.TotalAlloc - before.TotalAlloc
	t.Logf("reopen after %d staged images: %.1f MiB cumulative Go allocation", n, float64(delta)/(1<<20))
	if n == 64 && delta > uint64(n*len(data)/2) {
		t.Fatal("reopen allocated in proportion to committed images")
	}
	data[len(data)-1]++
	bundleIntegrationStage(t, again, "assets/gallery-0", data)
	if _, err := app.SaveBundleDocument(source, "edited", saved.Revision, saved.BundleSessionID); err == nil {
		t.Fatal("tampered committed asset was accepted")
	}
	if err := checkDocumentRevisionWithLimit(source, saved.Revision, textPackMaxBytes); err != nil {
		t.Fatal("failed save changed original", err)
	}
}

func TestBundleStreamingStageKeepsOriginalOnFailure(t *testing.T) {
	dir := textPackTestDirectory(t)
	target := filepath.Join(dir, "source.textpack")
	data := []byte("original")
	if err := os.WriteFile(target, data, 0600); err != nil {
		t.Fatal(err)
	}
	fail := errors.New("injected write failure")
	err := writeBundleDocumentStream(target, documentRevision(data), textPackMaxBytes, dir, nil, func(w io.Writer) error {
		if _, err := w.Write([]byte("partial candidate")); err != nil {
			return err
		}
		return fail
	})
	if !errors.Is(err, fail) {
		t.Fatal(err)
	}
	if err := checkDocumentRevisionWithLimit(target, documentRevision(data), textPackMaxBytes); err != nil {
		t.Fatal(err)
	}
	w := bundleBoundedWriter{io.Discard, 3}
	if _, err = w.Write([]byte("ab")); err != nil {
		t.Fatal(err)
	}
	if n, err := w.Write([]byte("cd")); err == nil || n != 0 {
		t.Fatal("output limit did not stop stream")
	}
}

func galleryPNG(t *testing.T) []byte {
	t.Helper()
	pixels := image.NewNRGBA(image.Rect(0, 0, 512, 512))
	rand.New(rand.NewSource(23)).Read(pixels.Pix)
	for i := 3; i < len(pixels.Pix); i += 4 {
		pixels.Pix[i] = 255
	}
	var p bytes.Buffer
	if err := png.Encode(&p, pixels); err != nil {
		t.Fatal(err)
	}
	return p.Bytes()
}

// Run QUILLITE_LARGE_BUNDLE_TEST=1 to exercise the reported 170 MiB case;
// ordinary CI uses the same open/save/reopen and metadata checks with two images.
func TestIndexedTextPackRoundTrip(t *testing.T) {
	n := 2
	if os.Getenv("QUILLITE_LARGE_BUNDLE_TEST") == "1" {
		n = 226
	}
	source := filepath.Join(textPackTestDirectory(t), "gallery.textpack")
	f, err := os.Create(source)
	if err != nil {
		t.Fatal(err)
	}
	z := zip.NewWriter(f)
	const meta = `{"version":2,"type":"net.daringfireball.markdown","third-party":{"zoom":2}}`
	const sidecar = "third-party state"
	put := func(name string, data []byte) {
		t.Helper()
		w, e := z.CreateHeader(&zip.FileHeader{Name: name, Method: zip.Store})
		if e != nil {
			t.Fatal(e)
		}
		if _, e = w.Write(data); e != nil {
			t.Fatal(e)
		}
	}
	put("Gallery.textbundle/info.json", []byte(meta))
	put("Gallery.textbundle/vendor/state", []byte(sidecar))
	p := galleryPNG(t)
	var body strings.Builder
	for i := 0; i < n; i++ {
		name := fmt.Sprintf("assets/p%d.png", i)
		put("Gallery.textbundle/"+name, p)
		fmt.Fprintf(&body, "![p%d](%s)\n\n", i, name)
	}
	body.WriteString("![online](https://example.invalid/diagram.png)\n")
	put("Gallery.textbundle/text.md", []byte(body.String()))
	if err := z.Close(); err != nil {
		t.Fatal(err)
	}
	if err := f.Close(); err != nil {
		t.Fatal(err)
	}
	info, err := os.Stat(source)
	if err != nil {
		t.Fatal(err)
	}
	t.Logf("fixture %.2f MiB, %d local PNGs", float64(info.Size())/(1<<20), n)
	app := bundleIntegrationApp(t)
	measure := func(label string, op func() (*Document, error)) *Document {
		t.Helper()
		runtime.GC()
		var before, after runtime.MemStats
		runtime.ReadMemStats(&before)
		t.Logf("begin %s", label)
		start := time.Now()
		d, e := op()
		if e != nil {
			t.Fatal(e)
		}
		runtime.ReadMemStats(&after)
		t.Logf("%s: %s, %.1f MiB cumulative Go allocation", label, time.Since(start), float64(after.TotalAlloc-before.TotalAlloc)/(1<<20))
		if n > 2 && after.TotalAlloc-before.TotalAlloc > uint64(info.Size()/2) {
			t.Fatalf("%s allocated in proportion to all attachments", label)
		}
		return d
	}
	open := func() (*Document, error) { return app.readBundleDocument(source, false) }
	cold := measure("cold", open)
	again := measure("reopen", open)
	if cold.Content != body.String() || again.BundleSessionID != cold.BundleSessionID || cold.Revision != again.Revision {
		t.Fatal("reopen did not reuse clean workspace")
	}
	if err := checkDocumentRevisionWithLimit(source, cold.Revision, textPackMaxBytes); err != nil {
		t.Fatal("opening changed package")
	}
	if err := os.WriteFile(filepath.Join(cold.Directory, "assets", "new.png"), p, 0600); err != nil {
		t.Fatal(err)
	}
	resume := func(rev string) func() (*Document, error) {
		return func() (*Document, error) { return app.ResumeBundleDocument(source, cold.BundleSessionID, rev) }
	}
	if resumed := measure("resume-with-new-image", resume(cold.Revision)); resumed.BundleConflict || resumed.Content != cold.Content {
		t.Fatal("lost recovery baseline")
	}
	text := cold.Content + "\n![Edited](assets/new.png)\n"
	saved := measure("save", func() (*Document, error) {
		return app.SaveBundleDocument(source, text, cold.Revision, cold.BundleSessionID)
	})
	last := measure("saved-reopen", open)
	if resumed := measure("saved-resume", resume(saved.Revision)); resumed.BundleConflict || resumed.Content != text {
		t.Fatal("lost saved recovery body")
	}
	if last.Content != text || last.Revision != saved.Revision || last.BundleSessionID != cold.BundleSessionID {
		t.Fatal("saved generation not restored")
	}
	expectedPNG := documentRevision(p)
	if err := withTextPackIndex(source, func(idx *textPackIndex) error {
		if len(idx.digests) != n+4 || idx.digests["Gallery.textbundle/assets/new.png"] != expectedPNG || idx.digests["Gallery.textbundle/info.json"] != documentRevision([]byte(meta)) || idx.digests["Gallery.textbundle/vendor/state"] != documentRevision([]byte(sidecar)) {
			return fmt.Errorf("missing metadata")
		}
		for i := 0; i < n; i++ {
			if idx.digests[fmt.Sprintf("Gallery.textbundle/assets/p%d.png", i)] != expectedPNG {
				return fmt.Errorf("changed image %d", i)
			}
		}
		return nil
	}); err != nil {
		t.Fatal(err)
	}
}
