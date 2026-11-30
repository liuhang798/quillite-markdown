package desktop

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestBuildPDFHTMLKeepsHeadingsAndCreatesRunningContent(t *testing.T) {
	document, err := buildPDFHTML(`<h1 id="intro">Intro</h1><nav class="markdown-dynamic-toc"><a href="#intro">Intro</a></nav><div class="code-block"><pre><code>Data Source=an-extremely-long-server-name.example.com;Persist Security Info=True</code></pre></div><div class="markdown-table-scroll"><table><tr><td>Long value</td></tr></table></div>`, "Guide", "en", "{title}", "Page {page}")
	if err != nil {
		t.Fatal(err)
	}
	html := string(document)
	for _, expected := range []string{`<h1 id="intro">Intro</h1>`, `href="#intro"`, `@top-center`, `Guide`, `@bottom-center`, `counter(page)`, `white-space:pre-wrap!important`, `overflow-wrap:anywhere`, `table-layout:fixed`} {
		if !strings.Contains(html, expected) {
			t.Fatalf("PDF HTML does not contain %q", expected)
		}
	}
}

func TestBuildPDFHTMLPreservesExplicitImageDimensions(t *testing.T) {
	document, err := buildPDFHTML(`<img src="data:image/png;base64,AAAA" width="640" height="280">`, "Sized image", "en", "", "")
	if err != nil {
		t.Fatal(err)
	}
	html := string(document)
	for _, expected := range []string{`width="640"`, `height="280"`, `.markdown-body img:not([height]),.markdown-body svg{height:auto!important}`} {
		if !strings.Contains(html, expected) {
			t.Fatalf("PDF HTML did not preserve custom image sizing %q", expected)
		}
	}
}

func TestPDFBrowserArgumentsRequestHeadingOutline(t *testing.T) {
	arguments := pdfBrowserArguments("profile", "document.pdf", "document.html")
	joined := strings.Join(arguments, "\n")
	for _, expected := range []string{"--generate-pdf-document-outline", "--print-to-pdf=document.pdf", "file:"} {
		if !strings.Contains(joined, expected) {
			t.Fatalf("browser arguments do not contain %q: %#v", expected, arguments)
		}
	}
}

func TestWaitForGeneratedPDFHandlesAsynchronousBrowserOutput(t *testing.T) {
	pdfPath := filepath.Join(t.TempDir(), "document.pdf")
	writeResult := make(chan error, 1)
	go func() {
		time.Sleep(60 * time.Millisecond)
		if err := os.WriteFile(pdfPath, []byte("%PDF-1.7\npartial"), 0o600); err != nil {
			writeResult <- err
			return
		}
		time.Sleep(90 * time.Millisecond)
		writeResult <- os.WriteFile(pdfPath, []byte("%PDF-1.7\ncomplete document\n%%EOF\n"), 0o600)
	}()

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	pdfData, err := waitForGeneratedPDF(ctx, pdfPath)
	if err != nil {
		t.Fatal(err)
	}
	if err := <-writeResult; err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(pdfData), "complete document") || !strings.Contains(string(pdfData), "%%EOF") {
		t.Fatalf("wait returned an incomplete PDF: %q", pdfData)
	}
}

func TestWaitForBrowserPDFAcceptsCompleteFileBeforeProcessExit(t *testing.T) {
	pdfPath := filepath.Join(t.TempDir(), "document.pdf")
	processDone := make(chan pdfBrowserProcessResult)
	go func() {
		time.Sleep(120 * time.Millisecond)
		_ = os.WriteFile(pdfPath, []byte("%PDF-1.7\nmacOS browser remains alive\n%%EOF\n"), 0o600)
	}()

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	started := time.Now()
	pdfData, err := waitForBrowserPDF(ctx, pdfPath, processDone)
	if err != nil {
		t.Fatal(err)
	}
	if time.Since(started) >= time.Second {
		t.Fatal("waited for the browser process even though the PDF was complete")
	}
	if !strings.Contains(string(pdfData), "macOS browser remains alive") {
		t.Fatalf("unexpected PDF data: %q", pdfData)
	}
}

func TestWaitForBrowserPDFKeepsWaitingAfterLauncherExit(t *testing.T) {
	pdfPath := filepath.Join(t.TempDir(), "document.pdf")
	processDone := make(chan pdfBrowserProcessResult, 1)
	processDone <- pdfBrowserProcessResult{}
	go func() {
		time.Sleep(120 * time.Millisecond)
		_ = os.WriteFile(pdfPath, []byte("%PDF-1.7\ndetached writer completed\n%%EOF\n"), 0o600)
	}()

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	pdfData, err := waitForBrowserPDF(ctx, pdfPath, processDone)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(pdfData), "detached writer completed") {
		t.Fatalf("unexpected PDF data: %q", pdfData)
	}
}

func TestValidateGeneratedPDFRejectsIncompleteOutput(t *testing.T) {
	if err := validateGeneratedPDF([]byte("%PDF-1.7\npartial")); err == nil || !strings.Contains(err.Error(), "incomplete") {
		t.Fatalf("expected an incomplete PDF error, got %v", err)
	}
}

func TestPDFMarginBoxEscapesTextAndKeepsPageToken(t *testing.T) {
	content := pdfMarginBoxContent(`"unsafe\path" {page}`, "Guide")
	if !strings.Contains(content, `\"unsafe\\path\" `) || !strings.Contains(content, `counter(page)`) {
		t.Fatalf("unexpected margin-box content: %s", content)
	}
}
