package desktop

import "golang.org/x/sys/windows"

func preferredUILanguages() []string {
	langs, _ := windows.GetUserPreferredUILanguages(windows.MUI_LANGUAGE_NAME)
	return langs
}
