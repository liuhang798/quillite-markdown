package desktop

import (
	"bytes"
	"context"
	"encoding/base64"
	"errors"
	"image"
	"image/color"
	"image/gif"
	"image/jpeg"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"golang.org/x/image/bmp"
)

type offlinePictureTransport func(*http.Request) (*http.Response, error)

func (f offlinePictureTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

const offlineTestID = "0123456789abcdef0123456789abcdef"

func offlineFixtureRequest(source string) OfflinePictureRequest {
	links := []string{"https://pics.example/ok", "https://pics.example/bad?private=secret"}
	r := OfflinePictureRequest{ID: offlineTestID, Source: source, Links: links}
	r.Content = "测试\n"
	for _, i := range []int{0, 1, 0} {
		r.Content += "![图]("
		start := len(r.Content)
		r.Content += links[i]
		r.Edits = append(r.Edits, OfflinePictureEdit{Start: start, End: len(r.Content), Index: i, Before: "<", After: ">"})
		r.Content += ")\n"
	}
	return r
}

func TestOfflineCopyPartialPreservesOriginalAndAttachments(t *testing.T) {
	for _, kind := range []string{"textpack", "textbundle", "md"} {
		t.Run(kind, func(t *testing.T) {
			app := bundleIntegrationApp(t)
			var original *editableBundleSnapshot
			source := filepath.Join(textPackTestDirectory(t), "original.md")
			if kind != "md" {
				source, original = bundleIntegrationFixture(t, kind)
			}
			r := offlineFixtureRequest(source)
			if kind != "md" {
				doc := bundleIntegrationRead(t, app, source)
				r.Revision = doc.Revision
				r.Session = doc.BundleSessionID
				r.Required = []string{"assets/missing.png"}
			} else {
				textPackTestWrite(t, source, []byte(r.Content))
			}
			calls := 0
			png := textPackTestPNG(t)
			client := &http.Client{Transport: offlinePictureTransport(func(req *http.Request) (*http.Response, error) {
				calls++
				data := png
				if req.URL.Path == "/bad" {
					data = png[:24] // HTTP 200, correct magic and IHDR prefix, no pixels
				}
				return &http.Response{StatusCode: 200, Body: io.NopCloser(bytes.NewReader(data)), ContentLength: int64(len(data))}, nil
			})}
			target := filepath.Join(textPackTestDirectory(t), "offline.textpack")
			result, err := app.offlineCopy(context.Background(), r, target, client, nil)
			if err != nil {
				t.Fatal(err)
			}
			if result.Path != target || result.Saved != 1 || result.Failed != 1 || calls != 2 {
				t.Fatalf("result=%+v requests=%d", result, calls)
			}
			if len(result.Warnings) == 0 || strings.Contains(result.Warnings[0].Reference, "secret") {
				t.Fatalf("warnings=%+v", result.Warnings)
			}
			got, err := readEditableBundle(target)
			if err != nil {
				t.Fatal(err)
			}
			asset := "assets/net-" + offlineTestID + "-001.png"
			if got.Content != strings.ReplaceAll(r.Content, r.Links[0], "<"+asset+">") || !bytes.Equal(got.Files[filepath.ToSlash(filepath.Join(filepath.Dir(got.TextEntry), asset))], png) {
				t.Fatal("incorrect body or image")
			}
			if original != nil {
				for name, data := range original.Files {
					if name != original.TextEntry && !bytes.Equal(got.Files[name], data) {
						t.Fatalf("lost original entry %s", name)
					}
				}
				after, e := readEditableBundle(source)
				if e != nil || original.Revision != after.Revision {
					t.Fatal("original package changed", e)
				}
				if len(result.Warnings) != 2 || result.Warnings[1].Code != "MISSING_IMAGE" {
					t.Fatalf("missing image not reported: %+v", result)
				}
			} else if data, e := os.ReadFile(source); e != nil || string(data) != r.Content {
				t.Fatal("original text changed", e)
			}
			if _, e := app.offlineCopy(context.Background(), r, target, client, nil); e == nil || calls != 2 {
				t.Fatal("must refuse existing target before fetching")
			}
		})
	}
}

func TestOfflineCopyCancelDoesNotPublish(t *testing.T) {
	app := bundleIntegrationApp(t)
	dir := textPackTestDirectory(t)
	r := offlineFixtureRequest(filepath.Join(dir, "original.md"))
	textPackTestWrite(t, r.Source, []byte(r.Content))
	target := filepath.Join(dir, "cancelled.textpack")
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	client := &http.Client{Transport: offlinePictureTransport(func(*http.Request) (*http.Response, error) {
		return &http.Response{StatusCode: 404, Body: http.NoBody}, nil
	})}
	_, err := app.offlineCopy(ctx, r, target, client, func(done, total int) { cancel() })
	if !errors.Is(err, context.Canceled) {
		t.Fatal(err)
	}
	entries, err := os.ReadDir(dir)
	if err != nil || len(entries) != 1 || entries[0].Name() != "original.md" {
		t.Fatalf("unexpected files after cancel: %v %v", entries, err)
	}
}

func TestOfflineSingleStageThenSave(t *testing.T) {
	app := bundleIntegrationApp(t)
	name, original := bundleIntegrationFixture(t, "textpack")
	doc := bundleIntegrationRead(t, app, name)
	png := textPackTestPNG(t)
	client := &http.Client{Transport: offlinePictureTransport(func(*http.Request) (*http.Response, error) {
		return &http.Response{StatusCode: 200, Body: io.NopCloser(bytes.NewReader(png))}, nil
	})}
	good := png
	png = png[:24]
	if ref, err := app.stageOfflinePicture(context.Background(), client, name, doc.BundleSessionID, doc.Revision, "https://pics.example/truncated"); err == nil || ref != "" {
		t.Fatal("truncated single image must not produce an asset reference")
	}
	png = good
	ref, err := app.stageOfflinePicture(context.Background(), client, name, doc.BundleSessionID, doc.Revision, "https://pics.example/image")
	if err != nil {
		t.Fatal(err)
	}
	check, err := readEditableBundle(name)
	if err != nil || check.Revision != original.Revision {
		t.Fatal("staging changed the original", err)
	}
	content := doc.Content + "\n![pic](<" + ref + ">)"
	if _, err = app.SaveBundleDocument(name, content, doc.Revision, doc.BundleSessionID); err != nil {
		t.Fatal(err)
	}
	saved, err := readEditableBundle(name)
	if err != nil || saved.Content != content || !bytes.Equal(saved.Files[saved.Prefix+ref], png) {
		t.Fatal("normal save lost downloaded image", err)
	}
}

func TestOfflineRasterValidation(t *testing.T) {
	frame := image.NewPaletted(image.Rect(0, 0, 2, 2), color.Palette{color.Black, color.White})
	var g, j, b bytes.Buffer
	if err := gif.EncodeAll(&g, &gif.GIF{Image: []*image.Paletted{frame, frame}, Delay: []int{0, 1}}); err != nil {
		t.Fatal(err)
	}
	if err := jpeg.Encode(&j, frame, nil); err != nil {
		t.Fatal(err)
	}
	if err := bmp.Encode(&b, frame); err != nil {
		t.Fatal(err)
	}
	decode := func(s string) []byte {
		d, e := base64.StdEncoding.DecodeString(s)
		if e != nil {
			t.Fatal(e)
		}
		return d
	}
	still := decode("UklGRhwAAABXRUJQVlA4TA8AAAAvAUAAAAcQ0f/+ByKi/wEA")
	anim := decode("UklGRoQAAABXRUJQVlA4WAoAAAACAAAAAQAAAQAAQU5JTQYAAAAAAAAAAABBTk1GKAAAAAAAAAAAAAEAAAEAAMgAAAJWUDhMDwAAAC8BQAAABxDR//4HIqL/AQBBTk1GKAAAAAAAAAAAAAEAAAEAAMgAAABWUDhMDwAAAC8BQAAABxD9j/4HIqL/AQA=")
	for _, tc := range []struct {
		ext  string
		data []byte
	}{{"png", textPackTestPNG(t)}, {"jpg", j.Bytes()}, {"bmp", b.Bytes()}, {"gif", g.Bytes()}, {"webp", still}, {"webp", anim}} {
		if got := validatedOfflineRaster(tc.data); got != tc.ext {
			t.Errorf("valid %s returned %q", tc.ext, got)
		}
		if got := validatedOfflineRaster(tc.data[:len(tc.data)/2]); got != "" {
			t.Errorf("truncated %s accepted", tc.ext)
		}
	}
	broken := bytes.Clone(anim)
	i := bytes.LastIndex(broken, []byte("VP8L"))
	broken[i+8] = 0
	if validatedOfflineRaster(broken) != "" {
		t.Error("invalid second WebP frame accepted")
	}
	broken = bytes.Clone(g.Bytes())
	broken[6], broken[7], broken[8], broken[9] = 255, 127, 255, 127
	if validatedOfflineRaster(broken) != "" {
		t.Error("oversized canvas accepted")
	}
	many := gif.GIF{}
	for i := 0; i <= offlineMaxFrames; i++ {
		many.Image = append(many.Image, frame)
		many.Delay = append(many.Delay, 0)
	}
	g.Reset()
	if err := gif.EncodeAll(&g, &many); err != nil {
		t.Fatal(err)
	}
	if validatedOfflineRaster(g.Bytes()) != "" {
		t.Error("unbounded animation accepted")
	}
}

func TestOfflineCopyRacingSave(t *testing.T) {
	for _, kind := range []string{"textpack", "textbundle"} {
		for _, mode := range []string{"before", "during", "different", "external"} {
			t.Run(kind+"/"+mode, func(t *testing.T) {
				app := bundleIntegrationApp(t)
				source, original := bundleIntegrationFixture(t, kind)
				doc := bundleIntegrationRead(t, app, source)
				r := offlineFixtureRequest(source)
				r.Session, r.Revision = doc.BundleSessionID, doc.Revision
				save := func() {
					content := r.Content
					if mode == "different" {
						content += "newer edit"
					}
					if _, e := app.SaveBundleDocument(source, content, doc.Revision, doc.BundleSessionID); e != nil {
						t.Fatal(e)
					}
					if mode == "external" {
						bundleIntegrationExternalFile(t, source, original.Prefix+"external-note.txt", []byte("changed outside app"))
					}
				}
				if mode == "before" {
					save()
				}
				data := textPackTestPNG(t)
				client := &http.Client{Transport: offlinePictureTransport(func(*http.Request) (*http.Response, error) {
					return &http.Response{StatusCode: 200, Body: io.NopCloser(bytes.NewReader(data))}, nil
				})}
				target := filepath.Join(textPackTestDirectory(t), "new.textpack")
				res, err := app.offlineCopy(context.Background(), r, target, client, func(done, total int) {
					if done == 1 && mode != "before" {
						save()
					}
				})
				if mode == "different" || mode == "external" {
					if !errors.Is(err, errDocumentConflict) {
						t.Fatalf("expected conflict, got %v", err)
					}
					if _, e := os.Stat(target); !os.IsNotExist(e) {
						t.Fatal("published conflicted copy", e)
					}
					return
				}
				if err != nil || res == nil || res.Saved != 2 || res.Failed != 0 {
					t.Fatalf("result=%+v err=%v", res, err)
				}
				out, e := readEditableBundle(target)
				if e != nil || strings.Contains(out.Content, r.Links[0]) {
					t.Fatal("copy not rewritten", e)
				}
				for name, data := range original.Files {
					if name != original.TextEntry && !bytes.Equal(out.Files[name], data) {
						t.Fatal("lost attachment or metadata", name)
					}
				}
				disk, e := readEditableBundle(source)
				if e != nil || disk.Content != r.Content {
					t.Fatal("original changed beyond requested save", e)
				}
			})
		}
	}
}
