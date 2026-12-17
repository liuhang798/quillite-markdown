package desktop

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
	"unicode/utf8"
)

func TestReadingNotesAreSeparateAndCreateOnly(t *testing.T) {
	a := testApp(t)
	dir := textPackTestDirectory(t)
	source := filepath.Join(dir, "original.textbundle")
	other := filepath.Join(dir, "other.textbundle", "assets")
	for _, folder := range []string{source, other} {
		if err := os.MkdirAll(folder, 0700); err != nil {
			t.Fatal(err)
		}
		target := filepath.Join(folder, "notes.md")
		if a.writeReadingNotes(source, target, []byte("private")) == nil {
			t.Fatal("notes must not be exported into a package")
		}
		if _, err := os.Stat(target); !os.IsNotExist(err) {
			t.Fatalf("unexpected export: %v", err)
		}
	}
	out := filepath.Join(dir, "notes.md")
	if err := a.writeReadingNotes(source, out, []byte("private")); err != nil {
		t.Fatal(err)
	}
	if a.writeReadingNotes(source, out, []byte("replacement")) == nil {
		t.Fatal("overwrote an existing file")
	}
	if data, err := os.ReadFile(out); err != nil || string(data) != "private" {
		t.Fatalf("export changed: %v", err)
	}
}

func TestLibrarySnippetsBoundedAndScoped(t *testing.T) {
	a := testApp(t)
	dir := t.TempDir()
	note := filepath.Join(dir, "note.md")
	other := filepath.Join(dir, "outside.md")
	for _, p := range []string{note, other} {
		if err := os.WriteFile(p, []byte("previous line\n"+strings.Repeat("一", 30)+"NeEdLe"+strings.Repeat("文", 300)+"\nnext"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	prefs := defaultPreferences()
	prefs.RecentFiles = []string{note}
	if err := a.writePreferences(prefs); err != nil {
		t.Fatal(err)
	}
	result, err := a.SearchLibraryFiles("recent", "", "needle", []string{note, other})
	excerpt := result.Snippets[note]
	if err != nil || len(result.Snippets) != 1 || !utf8.ValidString(excerpt) || utf8.RuneCountInString(excerpt) > 58 || !strings.Contains(excerpt, "NeEdLe") ||
		strings.Contains(excerpt, "previous") || result.Skipped != 1 {
		t.Fatalf("unexpected excerpt: %v / %v", result, err)
	}
}

func TestLibraryExcerptsStayWithinScopeAndBoundWork(t *testing.T) {
	a := testApp(t)
	dir := t.TempDir()
	path := filepath.Join(dir, "example.md")
	other := filepath.Join(dir, "other.md")
	data := []byte("前言\r\n\r\n单行 OrderId，orderid\r\n" + strings.Repeat("orderId\n", 150))
	for _, p := range []string{path, other} {
		if err := os.WriteFile(p, data, 0600); err != nil {
			t.Fatal(err)
		}
	}
	prefs := defaultPreferences()
	prefs.RecentFiles = []string{path}
	if err := a.writePreferences(prefs); err != nil {
		t.Fatal(err)
	}
	r, err := a.searchLibraryFiles("recent", "", "orderid", []string{path}, func([]string) {})
	if err != nil || len(r.Paths) != 1 || len(r.Hits) != 0 || len(r.Snippets) != 0 {
		t.Fatalf("progress scan disclosed excerpts: %+v %v", r, err)
	}
	r, err = a.LibraryExcerpts("recent", "", "orderid", []string{path, other}, false)
	if err != nil || r.Skipped != 1 || len(r.Hits) != 1 || r.Hits[0].Path != path || len(r.Hits[0].Rows) != 2 {
		t.Fatalf("scope: %+v %v", r, err)
	}
	if first, second := r.Hits[0].Rows[0], r.Hits[0].Rows[1]; first.Line != 3 || second.Line != 3 || strings.ContainsAny(first.Text, "\n\r") {
		t.Fatalf("line: %+v %+v", first, second)
	}
	r, err = a.LibraryExcerpts("recent", "", "orderid", []string{path}, true)
	if err != nil || len(r.Hits) != 1 || len(r.Hits[0].Rows) != 101 || r.Hits[0].Rows[2].Line != 4 {
		t.Fatalf("expanded page: %v", err)
	}
	if _, err = a.LibraryExcerpts("recent", "", "orderid", []string{path, other}, true); err == nil {
		t.Fatal("expanded multiple files")
	}
	if _, err = a.LibraryExcerpts("recent", "", "orderid", make([]string, 25), false); err == nil {
		t.Fatal("oversized request")
	}
}

func TestRenameImpactOnlyChecksSelectedFolder(t *testing.T) {
	a := testApp(t)
	dir := t.TempDir()
	if err := os.Mkdir(filepath.Join(dir, "nested"), 0700); err != nil {
		t.Fatal(err)
	}
	note := filepath.Join(dir, "a b.md")
	other := filepath.Join(dir, "nested", "ref.md")
	original := "[first](./../a%20b.md#here)\n[alias]: <../a b.md>\n[wrong](a%20b.md)\n[external](https://example.com/a%20b.md)\n~~~\n[code](../a%20b.md)\n~~~\n`[inline](../a%20b.md)`"
	if err := os.WriteFile(note, []byte("# A"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(other, []byte(original), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := a.InspectRenameReferences(note); err == nil {
		t.Fatal("no explorer folder authorized")
	}
	if err := a.rememberExplorerRoot(dir); err != nil {
		t.Fatal(err)
	}
	impact, err := a.InspectRenameReferences(note)
	if err != nil || impact.Partial || len(impact.References) != 2 || impact.References[0].Line != 1 || impact.References[1].Line != 2 {
		t.Fatalf("references: %v / %v", impact, err)
	}
	data, err := os.ReadFile(other)
	if err != nil || string(data) != original {
		t.Fatal("scan changed the file")
	}
}

func TestInspectBundleStorageRetainsRecovery(t *testing.T) {
	a := bundleIntegrationApp(t)
	source, _ := bundleIntegrationFixture(t, "textpack")
	before := bundleIntegrationRead(t, a, source)
	info, err := a.InspectBundleStorage()
	if err != nil || info.Count != 1 || len(info.Workspaces) != 1 || info.Workspaces[0].Source != source ||
		info.Used <= 0 || info.Used != info.Workspaces[0].Size || info.Limit != bundleWorkspaceBudget {
		t.Fatalf("storage: %v / %v", info, err)
	}
	if after := bundleIntegrationRead(t, a, source); after.BundleSessionID != before.BundleSessionID || after.Content != before.Content {
		t.Fatal("lost workspace")
	}
}
