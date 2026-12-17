package contract_test

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestWindowsInstallerKeepsSilentCoreChineseAndUsesSystemLanguageForFreshPreferences(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)
	for _, required := range []string{
		`!define WAILS_WIN10_REQUIRED "轻阅 Markdown 仅支持 Windows 10（Server 2016）及更高版本。"`,
		`!define WAILS_ARCHITECTURE_NOT_SUPPORTED "当前 Windows 系统架构不受支持。支持的架构：${ARCH}"`,
		`!define WAILS_INSTALL_WEBVIEW_DETAILPRINT "正在安装 Microsoft WebView2 运行时"`,
		`!insertmacro MUI_LANGUAGE "SimpChinese"`,
		`StrCpy $LANGUAGE ${LANG_SIMPCHINESE}`,
		`ShowInstDetails nevershow`,
		`Delete "$APPDATA\${INFO_PRODUCTNAME}\first-run-language.flag"`,
		`IfFileExists "$APPDATA\${INFO_PRODUCTNAME}\preferences.json" installerLanguageDone`,
		`$\"language$\":$\"system$\"`,
		`IfFileExists "$APPDATA\MD Reader Assistant\preferences.json" installerLanguageDone`,
		`IfFileExists "$APPDATA\${LEGACY_PRODUCTNAME}\preferences.json" 0 installerFreshPreferences`,
		`CopyFiles /SILENT "$APPDATA\${LEGACY_PRODUCTNAME}\preferences.json" "$APPDATA\${INFO_PRODUCTNAME}\preferences.json"`,
		`"使用 ${INFO_PRODUCTNAME} 打开"`,
	} {
		if !strings.Contains(installer, required) {
			t.Errorf("Windows installer is missing initial-language rule %q", required)
		}
	}
	if strings.Contains(installer, `FileOpen $0 "$APPDATA\${INFO_PRODUCTNAME}\first-run-language.flag"`) {
		t.Fatal("Windows installer must not create a marker that asks for language again in the application")
	}
	for _, forbidden := range []string{
		`/APP-LANGUAGE=`,
		`$\"language$\":$\"zh-CN$\"`,
		`$\"language$\":$\"en$\"`,
		`!insertmacro MUI_LANGUAGE "English"`,
		`MUI_LANGDLL_DISPLAY`,
		`MUI_UNGETLANGUAGE`,
		`${LANG_ENGLISH}`,
		`Open with ${INFO_PRODUCTNAME}`,
	} {
		if strings.Contains(installer, forbidden) {
			t.Errorf("silent NSIS core must remain Simplified Chinese even when the launcher selects English app defaults: %q", forbidden)
		}
	}
}

func TestWindowsInstallerDefaultsToPerUserNonElevatedInstallation(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)
	includeIndex := strings.Index(installer, `!include "wails_tools.nsh"`)
	userScopeIndex := strings.Index(installer, `!define WAILS_INSTALL_SCOPE "user"`)
	userLevelIndex := strings.Index(installer, `!define REQUEST_EXECUTION_LEVEL "user"`)
	if includeIndex < 0 || userScopeIndex < 0 || userLevelIndex < 0 || userScopeIndex > includeIndex || userLevelIndex > includeIndex {
		t.Fatal("Windows installer must default to a per-user, non-elevated install before loading Wails installer tools")
	}
	if strings.Contains(installer[:includeIndex], `!define REQUEST_EXECUTION_LEVEL "admin"`) {
		t.Fatal("Windows installer must not launch the application at a higher integrity level than Explorer")
	}
}

func TestWindowsInstallerAppliesLauncherSelectedDirectoryAfterUpgradeLookup(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)
	parseIndex := strings.Index(installer, `${GetOptions} $CMDLINE "/INSTALLDIR=" $ExternalInstallDir`)
	upgradeIndex := strings.Index(installer, `Call ResolvePreviousInstallDir`)
	overrideIndex := strings.Index(installer, `StrCpy $INSTDIR "$ExternalInstallDir"`)
	if parseIndex < 0 || upgradeIndex < 0 || overrideIndex < 0 {
		t.Fatal("Windows installer must parse and apply the launcher's custom install directory")
	}
	if !(parseIndex < upgradeIndex && upgradeIndex < overrideIndex) {
		t.Fatal("custom install directory must override the recorded upgrade location after it is resolved")
	}
}

func TestWindowsInstallerUsesReinstallSafeShortcutIcons(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)

	if strings.Contains(installer, `File "/oname=QuilliteMarkdown-${INFO_PRODUCTVERSION}.ico"`) {
		t.Fatal("Windows installer must not overwrite a standalone shortcut icon that Explorer may still have locked")
	}
	for _, required := range []string{
		`CreateShortcut "$SMPROGRAMS\${INFO_PRODUCTNAME}.lnk" "$INSTDIR\${PRODUCT_EXECUTABLE}" "" "$INSTDIR\${PRODUCT_EXECUTABLE}" 0`,
		`CreateShortCut "$DESKTOP\${INFO_PRODUCTNAME}.lnk" "$INSTDIR\${PRODUCT_EXECUTABLE}" "" "$INSTDIR\${PRODUCT_EXECUTABLE}" 0`,
	} {
		if !strings.Contains(installer, required) {
			t.Errorf("Windows installer is missing reinstall-safe shortcut rule %q", required)
		}
	}
}

func TestWindowsInstallerUsesReinstallSafeFileAssociationIcons(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)

	if strings.Contains(installer, `!insertmacro wails.associateFiles`) {
		t.Fatal("Windows installer must not use Wails file associations that overwrite a standalone icon")
	}
	if strings.Contains(installer, `!insertmacro wails.unassociateFiles`) {
		t.Fatal("Windows uninstaller must not use Wails file cleanup that deletes an ambiguous legacy icon")
	}
	for _, required := range []string{
		`!macro AssociateMarkdownFiles`,
		`!macro UnassociateMarkdownFiles`,
		`!insertmacro APP_ASSOCIATE "md" "Markdown Document" "Markdown 文档" "$INSTDIR\${PRODUCT_EXECUTABLE},0"`,
		`!insertmacro APP_ASSOCIATE "txt" "Text Document" "文本文件" "$INSTDIR\${PRODUCT_EXECUTABLE},0"`,
		`!insertmacro AssociateMarkdownFiles`,
		`!insertmacro UnassociateMarkdownFiles`,
	} {
		if !strings.Contains(installer, required) {
			t.Errorf("Windows installer is missing reinstall-safe file-association rule %q", required)
		}
	}
	for _, forbidden := range []string{
		`Delete /REBOOTOK "$INSTDIR\QuilliteMarkdown-*.ico"`,
		`Delete /REBOOTOK "$INSTDIR\MDReaderAssistant-*.ico"`,
		`Delete /REBOOTOK "$INSTDIR\mdFileIcon.ico"`,
	} {
		if strings.Contains(installer, forbidden) {
			t.Errorf("Windows installer must preserve ambiguous legacy icon files: found %q", forbidden)
		}
	}
}

func TestWindowsInstallerOffersToCloseALockedRunningApplication(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "..", "build", "windows", "installer", "project.nsi"))
	if err != nil {
		t.Fatal(err)
	}
	installer := string(data)

	for _, required := range []string{
		`LangString CloseRunningAppPrompt ${LANG_SIMPCHINESE}`,
		`Function EnsureApplicationClosed`,
		`Call EnsureApplicationClosed`,
		`MessageBox MB_YESNO|MB_ICONEXCLAMATION "$(CloseRunningAppPrompt)"`,
		`nsExec::ExecToStack '"$SYSDIR\taskkill.exe" /F /T /IM "${PRODUCT_EXECUTABLE}"'`,
	} {
		if !strings.Contains(installer, required) {
			t.Errorf("Windows installer is missing running-application handling %q", required)
		}
	}

	closeCheck := strings.Index(installer, `Call EnsureApplicationClosed`)
	fileWrite := strings.Index(installer, `!insertmacro wails.files`)
	if closeCheck < 0 || fileWrite < 0 || closeCheck > fileWrite {
		t.Fatal("Windows installer must handle the running application before overwriting executable files")
	}
}
