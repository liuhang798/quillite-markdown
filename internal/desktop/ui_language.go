package desktop

import (
	"os"
	"strings"
)

// Store the preference, not a snapshot of what "system" currently resolves to.
func normaliseLanguage(pref string) string {
	switch pref {
	case "zh-CN", "zh-TW", "en", "ja", "ko", "es", "fr", "de", "pt-BR", "it", "ru":
		return pref
	default:
		return "system"
	}
}

func resolveNativeLanguage(pref string) string {
	if lang := normaliseLanguage(pref); lang != "system" {
		return lang
	}
	return matchNativeLanguage(preferredUILanguages())
}

func matchNativeLanguage(preferred []string) string {
	for _, tag := range preferred {
		tag = strings.ToLower(strings.ReplaceAll(strings.TrimSpace(tag), "_", "-"))
		tag, _, _ = strings.Cut(tag, ".") // POSIX encoding, e.g. de_DE.UTF-8
		tag, _, _ = strings.Cut(tag, "@")
		parts := strings.Split(tag, "-")
		switch parts[0] {
		case "en", "ja", "ko", "es", "fr", "de", "it", "ru":
			return parts[0]
		case "pt":
			return "pt-BR"
		case "zh":
			// Explicit scripts win over region (e.g. zh-Hans-HK).
			for _, part := range parts[1:] {
				if part == "hant" {
					return "zh-TW"
				}
				if part == "hans" {
					return "zh-CN"
				}
			}
			for _, part := range parts[1:] {
				if part == "tw" || part == "hk" || part == "mo" {
					return "zh-TW"
				}
			}
			return "zh-CN"
		}
	}
	return "en"
}

func environmentUILanguages() []string {
	if lang := os.Getenv("LC_ALL"); lang != "" {
		return []string{lang}
	}
	var result []string
	if langs := os.Getenv("LANGUAGE"); langs != "" {
		result = strings.Split(langs, ":")
	}
	return append(result, os.Getenv("LC_MESSAGES"), os.Getenv("LANG"))
}

func (a *App) uiLanguage() string {
	a.languageMu.RLock()
	pref := a.language
	a.languageMu.RUnlock()
	return resolveNativeLanguage(pref)
}

func chineseUI(lang string) bool { return lang == "zh-CN" || lang == "zh-TW" }
