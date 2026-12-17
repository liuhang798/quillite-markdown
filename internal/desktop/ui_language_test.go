package desktop

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestUILanguagePreferencesFollowSystemUnlessManuallySelected(t *testing.T) {
	app := testApp(t)
	if p, err := app.readPreferences(); err != nil || p.Language != "system" {
		t.Fatalf("fresh install: language=%q error=%v", p.Language, err)
	}
	for _, pref := range []string{"zh-CN", "en", "zh-TW", "ja", "ko", "es", "fr", "de", "pt-BR", "it", "ru", "system"} {
		if got, err := app.SetLanguage(pref); got != pref || err != nil {
			t.Fatalf("set %q: got %q, %v", pref, got, err)
		}
		restarted := &App{preferencesOverride: app.preferencePath()}
		p, err := restarted.readPreferences()
		if err != nil || p.Language != pref || app.uiLanguage() != resolveNativeLanguage(pref) {
			t.Fatalf("reopened %q: language=%q effective=%q, error=%v", pref, p.Language, app.uiLanguage(), err)
		}
	}
	if got := normaliseLanguage("<invalid>"); got != "system" {
		t.Fatalf("invalid preference persisted: %q", got)
	}
	// A failed disk write must not change the native UI while JS rolls back.
	if _, err := app.SetLanguage("en"); err != nil {
		t.Fatal(err)
	}
	blocker := filepath.Join(t.TempDir(), "not-a-directory")
	if err := os.WriteFile(blocker, []byte("not a directory"), 0o600); err != nil {
		t.Fatal(err)
	}
	app.preferencesOverride = filepath.Join(blocker, "preferences.json")
	if _, err := app.SetLanguage("ja"); err == nil || app.uiLanguage() != "en" {
		t.Fatalf("failed save changed effective language: %q, err=%v", app.uiLanguage(), err)
	}
}

func TestNativeUILanguageMatching(t *testing.T) {
	for _, tc := range []struct {
		tags []string
		want string
	}{
		{nil, "en"}, {[]string{"ar-EG"}, "en"}, {[]string{"ru-RU"}, "ru"},
		{[]string{"pt_BR.UTF-8"}, "pt-BR"}, {[]string{"pt-PT"}, "pt-BR"}, {[]string{"pt"}, "pt-BR"},
		{[]string{"it-IT", "ja-JP"}, "it"}, {[]string{"ar", "ja-JP"}, "ja"}, {[]string{"zh_HK.UTF-8"}, "zh-TW"},
		{[]string{"zh-MO"}, "zh-TW"}, {[]string{"zh-Hant-CN"}, "zh-TW"},
		{[]string{"zh-Hans-HK"}, "zh-CN"}, {[]string{"zh-SG"}, "zh-CN"},
		{[]string{"fr_CA.UTF-8"}, "fr"}, {[]string{"es-MX"}, "es"},
		{[]string{"KO-kr"}, "ko"}, {[]string{"de_DE@euro"}, "de"},
	} {
		if got := matchNativeLanguage(tc.tags); got != tc.want {
			t.Errorf("%v: %q, want %q", tc.tags, got, tc.want)
		}
	}
}

func TestUILanguageReleaseNotesUseAvailablePublishedLanguage(t *testing.T) {
	app := &App{language: "de"}
	item := officialRelease{Version: "99.0.0", TitleZH: "标题", NotesZH: "更新内容", SummaryZH: "摘要"}
	got, err := app.mapOfficialRelease(item)
	if err != nil || got.Name != item.TitleZH || got.Body != item.NotesZH || got.Summary != item.SummaryZH {
		t.Fatalf("missing fallback: %+v, %v", got, err)
	}
	item.TitleEN, item.NotesEN, item.SummaryEN = "Title", "Notes", "Summary"
	got, err = app.mapOfficialRelease(item)
	if err != nil || got.Name != item.TitleEN || got.Body != item.NotesEN || got.Summary != item.SummaryEN {
		t.Fatalf("wrong default: %+v, %v", got, err)
	}
}

func TestNativeUIDialogsProvideLabelsForEverySupportedLanguage(t *testing.T) {
	for _, lang := range []string{"zh-CN", "en", "zh-TW", "ja", "ko", "es", "fr", "de", "pt-BR", "it", "ru"} {
		app := &App{language: lang}
		catalog := nativeTranslations[lang]
		if catalog == nil {
			catalog = baseNativeTranslations[lang]
		}
		for key := range baseNativeTranslations["en"] {
			if catalog[key] == "" || app.text(key) != catalog[key] {
				t.Errorf("%v: untranslated %v", lang, key)
			}
		}
		if !strings.HasSuffix(app.text("newDocument"), ".md") {
			t.Errorf("%v: invalid draft filename", lang)
		}
		html, err := buildPlainHTML("<p>untouched</p>", "Example", lang, "", "")
		if err != nil || !strings.Contains(string(html), `lang="`+lang+`"`) || !strings.Contains(string(html), "<p>untouched</p>") {
			t.Errorf("%v: HTML language tag or user content changed: %v", lang, err)
		}
	}
}
