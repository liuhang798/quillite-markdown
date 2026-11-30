package desktop

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"image"
	"image/jpeg"
	"image/png"
	"math/rand"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
)

func TestIssue23ClipboardWithoutMIME(t *testing.T) {
	app := bundleIntegrationApp(t)
	doc := filepath.Join(t.TempDir(), "demo.md")
	for _, prefix := range []string{"data:;base64,", "data:application/octet-stream;base64,"} {
		ref, err := app.SavePastedImage(doc, prefix+base64.StdEncoding.EncodeToString(textPackTestPNG(t)))
		if err != nil || filepath.Ext(ref) != ".png" {
			t.Fatalf("PNG without clipboard MIME: %q %v", ref, err)
		}
		if _, err := app.SavePastedImage(doc, prefix+base64.StdEncoding.EncodeToString([]byte("ordinary text"))); err == nil {
			t.Fatal("an untyped non-image must not be imported")
		}
	}
}

func TestIssue23CheckAndReopenPackageImages(t *testing.T) {
	for _, tc := range []struct {
		kind        string
		count, side int
	}{
		{"textpack", 30, 470}, {"textpack", 200, 4}, {"textbundle", 10, 4},
	} {
		t.Run(fmt.Sprintf("%s-%d", tc.kind, tc.count), func(t *testing.T) {
			app := bundleIntegrationApp(t)
			name, original := bundleIntegrationFixture(t, tc.kind)
			sibling := filepath.Join(filepath.Dir(name), "Original.md")
			textPackTestWrite(t, sibling, []byte("unrelated same-name Markdown"))
			textPackTestWrite(t, filepath.Join(filepath.Dir(name), "assets", "only-outside.png"), textPackTestPNG(t))
			doc := bundleIntegrationRead(t, app, name)
			// Real PNG data: thirty ~650 KiB pictures or two hundred small ones.
			im := image.NewNRGBA(image.Rect(0, 0, tc.side, tc.side))
			rng := rand.New(rand.NewSource(23))
			_, _ = rng.Read(im.Pix)
			for i := 3; i < len(im.Pix); i += 4 {
				im.Pix[i] = 255
			}
			var b bytes.Buffer
			if err := png.Encode(&b, im); err != nil {
				t.Fatal(err)
			}
			var content strings.Builder
			content.WriteString(doc.Content + "\nAdded while editing:\n")
			refs := make([]string, 0, tc.count)
			for i := 0; i < tc.count; i++ {
				ref, err := app.writeImageAsset(doc.ResourcePath, fmt.Sprintf("photo-%03d.png", i), b.Bytes())
				if err != nil {
					t.Fatal(err)
				}
				refs = append(refs, ref)
				fmt.Fprintf(&content, "![%d](%s)\n", i, ref)
			}
			missing, err := app.CheckDocumentAssets(doc.ResourcePath, []string{"assets/a.png", refs[0], refs[len(refs)-1], "assets/only-outside.png", "../Original.md"})
			if err != nil || strings.Join(missing, "|") != "assets/only-outside.png|../Original.md" {
				t.Fatalf("wrong package resource check: %v %v", missing, err)
			}
			if _, err = app.SaveBundleDocument(name, content.String(), doc.Revision, doc.BundleSessionID); err != nil {
				t.Fatal(err)
			}
			reopened := bundleIntegrationRead(t, bundleIntegrationApp(t), name)
			disk, err := readEditableBundle(name)
			if err != nil || reopened.Content != content.String() {
				t.Fatalf("package body did not persist: %v", err)
			}
			for _, ref := range refs {
				if !bytes.Equal(disk.Files[ref], b.Bytes()) {
					t.Fatalf("attachment not in saved original: %q", ref)
				}
			}
			bundleIntegrationAssertMetadata(t, original, disk)
			if got, err := os.ReadFile(sibling); err != nil || string(got) != "unrelated same-name Markdown" {
				t.Fatalf("sibling changed: %v", err)
			}
		})
	}
}

// Match the standard SoloMD export layout (info.json, text.markdown and assets)
// without depending on a user document or performing any network requests.
func TestBundleImageCompatibilityStandardExportLayoutAndJSONReceipt(t *testing.T) {
	app := bundleIntegrationApp(t)
	png := textPackTestPNG(t)
	var jpg bytes.Buffer
	if err := jpeg.Encode(&jpg, image.NewRGBA(image.Rect(0, 0, 2, 2)), nil); err != nil {
		t.Fatal(err)
	}
	svg := []byte(`<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2" fill="green"/></svg>`)
	fixtures := []struct {
		name, mime string
		data       []byte
	}{
		{"normal.png", "image/png", png},
		{"UPPER.PNG", "image/png", png},
		{"space name.png", "image/png", png},
		{"中文图片.png", "image/png", png},
		{"literal%20name.png", "image/png", png},
		{"photo.jpg", "image/jpeg", jpg.Bytes()},
		{"drawing.svg", "image/svg+xml", svg},
	}
	files := map[string][]byte{
		"info.json":     []byte(`{"version":2,"type":"net.daringfireball.markdown","creatorIdentifier":"app.solomd","transient":false}`),
		"text.markdown": []byte("# TextPack with local pictures\n"),
	}
	for _, fixture := range fixtures {
		files["assets/"+fixture.name] = fixture.data
	}
	name := filepath.Join(textPackTestDirectory(t), "Solo-layout.textpack")
	textPackTestWrite(t, name, textPackTestZip(t, files))
	doc := bundleIntegrationRead(t, app, name)
	encoded, err := json.Marshal(doc)
	if err != nil {
		t.Fatal(err)
	}
	var frontend Document
	if err = json.Unmarshal(encoded, &frontend); err != nil {
		t.Fatal(err)
	}
	if frontend.Path != name || frontend.BundleSessionID != doc.BundleSessionID || frontend.ResourcePath != doc.ResourcePath || frontend.Directory != filepath.Dir(frontend.ResourcePath) {
		t.Fatalf("JSON receipt lost package resource identity: %s", encoded)
	}
	for _, fixture := range fixtures {
		t.Run(fixture.name, func(t *testing.T) {
			reference := "assets/" + url.PathEscape(fixture.name)
			got, err := app.ReadImageData(reference, frontend.Directory)
			want := "data:" + fixture.mime + ";base64," + base64.StdEncoding.EncodeToString(fixture.data)
			if err != nil || got != want {
				t.Fatalf("standard packaged picture unavailable: %v, mime %q", err, strings.SplitN(got, ";", 2)[0])
			}
		})
	}
}

// TextBundle attachment filenames are not required to carry an image suffix.
// The package parser already verifies image bytes, so preview should agree.
func TestBundleImageCompatibilityVerifiedImageBytesWithoutExpectedSuffix(t *testing.T) {
	fixtures := []struct {
		name, mime string
		data       []byte
	}{
		{"png.bin", "image/png", textPackTestPNG(t)},
		{"png.dat", "image/png", textPackTestPNG(t)},
		{"png.txt", "image/png", textPackTestPNG(t)},
		{"png", "image/png", textPackTestPNG(t)},
		{"svg.image", "image/svg+xml", []byte(`<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2" fill="green"/></svg>`)},
		{"svg", "image/svg+xml", []byte(`<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2" fill="green"/></svg>`)},
	}
	for _, fixture := range fixtures {
		t.Run(fixture.name, func(t *testing.T) {
			app := bundleIntegrationApp(t)
			files := map[string][]byte{
				"info.json":              []byte(`{"version":2,"type":"net.daringfireball.markdown"}`),
				"text.md":                []byte("![image](assets/" + fixture.name + ")\n"),
				"assets/" + fixture.name: fixture.data,
			}
			parsed, err := parseTextBundleFiles(files)
			if err != nil || !bytes.Equal(parsed.Assets["assets/"+fixture.name], fixture.data) {
				t.Fatalf("actual image bytes not accepted by package parser: %v", err)
			}
			name := filepath.Join(textPackTestDirectory(t), "Local-image.textpack")
			textPackTestWrite(t, name, textPackTestZip(t, files))
			doc := bundleIntegrationRead(t, app, name)
			got, err := app.ReadImageData("assets/"+fixture.name, doc.Directory)
			want := "data:" + fixture.mime + ";base64," + base64.StdEncoding.EncodeToString(fixture.data)
			if err != nil || got != want {
				t.Fatalf("package parser accepted verified image but preview rejected it: %v, mime %q", err, strings.SplitN(got, ";", 2)[0])
			}
		})
	}
}

func TestBundleImageCompatibilityAVIFExtensionIsNotNarrowed(t *testing.T) {
	// A complete 1x1 grey AVIF (288 bytes), generated by GIMP. Regression for
	// image MIME types supported by the WebView but not by textPackImageType.
	// Source: https://github.com/bobwen-dev/smallest-image-files#avif
	avif, err := base64.StdEncoding.DecodeString("AAAAHGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZgAAAOptZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAAImlsb2MAAAAAREAAAQABAAAAAAEOAAEAAAAAAAAAEgAAACNpaW5mAAAAAAABAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAamlwcnAAAABLaXBjbwAAABNjb2xybmNseAABAA0ABoAAAAAMYXYxQ4EgAgAAAAAUaXNwZQAAAAAAAAABAAAAAQAAABBwaXhpAAAAAAMICAgAAAAXaXBtYQAAAAAAAAABAAEEAYIDBAAAABptZGF0EgAKBzgABhAQ0GkyBRAAAAtA")
	if err != nil {
		t.Fatal(err)
	}
	app := bundleIntegrationApp(t)
	name := filepath.Join(textPackTestDirectory(t), "AVIF.textpack")
	textPackTestWrite(t, name, textPackTestZip(t, map[string][]byte{
		"info.json":         []byte(`{"version":2,"type":"net.daringfireball.markdown"}`),
		"text.md":           []byte("![avif](assets/pixel.avif)\n"),
		"assets/pixel.avif": avif,
	}))
	doc := bundleIntegrationRead(t, app, name)
	got, err := app.ReadImageData("assets/pixel.avif", doc.Directory)
	if err != nil || got != "data:image/avif;base64,"+base64.StdEncoding.EncodeToString(avif) {
		t.Fatalf("previously supported AVIF no longer readable: %v", err)
	}
}

func TestBundleImageCompatibilityFallbackRejectsNonImageBytes(t *testing.T) {
	for _, payload := range []string{"ordinary attachment text", `<html><script>alert(1)</script></html>`, `<?xml version="1.0"?><html xmlns="http://www.w3.org/1999/xhtml"/>`, `<!DOCTYPE svg [<!ENTITY file SYSTEM "file:///secret">]><svg>&file;</svg>`} {
		app := bundleIntegrationApp(t)
		name := filepath.Join(textPackTestDirectory(t), "Attachment.textpack")
		textPackTestWrite(t, name, textPackTestZip(t, map[string][]byte{
			"info.json":            []byte(`{"version":2,"type":"net.daringfireball.markdown"}`),
			"text.md":              []byte("![invalid](assets/payload.image)\n"),
			"assets/payload.image": []byte(payload),
		}))
		doc := bundleIntegrationRead(t, app, name)
		if got, err := app.ReadImageData("assets/payload.image", doc.Directory); err == nil || got != "" {
			t.Fatalf("fallback accepted non-image attachment: %q, %v", got, err)
		}
	}
}

func TestBundleImageCompatibilityFallbackDoesNotChangeOrdinaryMarkdownReads(t *testing.T) {
	app := bundleIntegrationApp(t)
	dir := textPackTestDirectory(t)
	for name, data := range map[string][]byte{
		"png.txt": textPackTestPNG(t),
		"svg":     []byte(`<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>`),
	} {
		textPackTestWrite(t, filepath.Join(dir, name), data)
		if _, err := app.ReadImageData(name, dir); err == nil {
			t.Fatalf("package-only fallback changed ordinary Markdown read policy for %s", name)
		}
	}
}

func TestBundleImageCompatibilitySVGCompletenessWarningIsPreserved(t *testing.T) {
	files := map[string][]byte{
		"info.json":            []byte(`{"version":2,"type":"net.daringfireball.markdown"}`),
		"text.md":              []byte("![svg](assets/drawing.image)\n"),
		"assets/drawing.image": []byte(`<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><image href="https://example.invalid/pixel.png"/></svg>`),
	}
	parsed, err := parseTextBundleFiles(files)
	if err != nil || len(parsed.Warnings) != 1 || parsed.Warnings[0].Code != "EXTERNAL_RESOURCES" {
		t.Fatalf("SVG preview compatibility falsely certified completeness: %+v, %v", parsed, err)
	}
}

func TestBundleImageCompatibilityOwnExportReopensWithoutFetchingNetworkImages(t *testing.T) {
	var requests atomic.Int32
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		requests.Add(1)
		w.Header().Set("Content-Type", "image/png")
		_, _ = w.Write(textPackTestPNG(t))
	}))
	defer server.Close()
	app := bundleIntegrationApp(t)
	dir := textPackTestDirectory(t)
	source := filepath.Join(dir, "Original.md")
	png := textPackTestPNG(t)
	textPackTestWrite(t, filepath.Join(dir, "本地.png"), png)
	remote := server.URL + "/network.png"
	original := "# Original\n![local](%E6%9C%AC%E5%9C%B0.png)\n![online](" + remote + ")\n"
	textPackTestWrite(t, source, []byte(original))
	prepared := "# Original\n![local](assets/image-001.png)\n![online](" + remote + ")\n"
	plan := []TextPackImage{{Source: "%E6%9C%AC%E5%9C%B0.png", Target: "assets/image-001.png"}, {Source: remote, Target: "assets/network.png"}}
	archive, report, err := app.buildTextPack(source, prepared, plan)
	if err != nil || report.AssetCount != 1 || len(report.Warnings) != 1 || report.Warnings[0].Code != "UNSAFE_REFERENCE" {
		t.Fatalf("local/remote export plan disagreed: %+v, %v", report, err)
	}
	if _, err = editableTextPackSnapshot(filepath.Join(dir, "Built.textpack"), archive); err != nil {
		t.Fatalf("built package invalid: %v", err)
	}
	pack := filepath.Join(dir, "Exported.textpack")
	if _, err = app.exportTextPackTo(source, pack, prepared, plan); err != nil {
		t.Fatal(err)
	}
	doc := bundleIntegrationRead(t, app, pack)
	got, err := app.ReadImageData("assets/image-001.png", doc.Directory)
	if err != nil || got != "data:image/png;base64,"+base64.StdEncoding.EncodeToString(png) {
		t.Fatalf("own PNG export did not reopen: %v", err)
	}
	if doc.Content != prepared || !strings.Contains(doc.Content, remote) || requests.Load() != 0 {
		t.Fatalf("remote image downloaded or source rewritten: requests=%d", requests.Load())
	}
	if _, err = os.Stat(filepath.Join(doc.Directory, "assets", "network.png")); !os.IsNotExist(err) {
		t.Fatalf("network image unexpectedly bundled: %v", err)
	}
	if bytes, err := os.ReadFile(source); err != nil || string(bytes) != original {
		t.Fatalf("export changed original document: %v", err)
	}
}
