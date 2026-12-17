//go:build windows

package desktop

import (
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"syscall"
	"testing"
	"time"
)

func TestMain(m *testing.M) {
	if len(os.Args) >= 3 && os.Args[1] == "--test-start-update" {
		if err := applyUpdate(os.Args[2]); err != nil {
			os.Exit(2)
		}
		os.Exit(0)
	}
	runUpdateHelperIfRequested()
	os.Exit(m.Run())
}

func TestReplaceFileWithChinesePaths(t *testing.T) {
	dir := t.TempDir()
	source := filepath.Join(dir, "新版本-测试.bin")
	target := filepath.Join(dir, "旧应用-测试.exe")
	if err := os.WriteFile(source, []byte("PAYLOAD-42"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(target, []byte("OLD"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := replaceFile(source, target); err != nil {
		t.Fatalf("replaceFile: %v", err)
	}
	data, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if string(data) != "PAYLOAD-42" {
		t.Fatalf("target content = %q, want PAYLOAD-42", data)
	}
}

func TestReplaceFileWindowsLock(t *testing.T) {
	for _, mode := range []string{"released", "locked", "replaced"} {
		t.Run(mode, func(t *testing.T) {
			dir := t.TempDir()
			source, target := filepath.Join(dir, "next.bin"), filepath.Join(dir, windowsUpdateExecutableName)
			for path, data := range map[string]string{source: "new", target: "old"} {
				if err := os.WriteFile(path, []byte(data), 0o600); err != nil {
					t.Fatal(err)
				}
			}
			lock, err := os.Open(target)
			if err != nil {
				t.Fatal(err)
			}
			defer lock.Close()
			waits := 0
			err = replaceFileWithWait(source, target, func(time.Duration) {
				waits++
				if waits != 1 || mode == "locked" {
					return
				}
				lock.Close()
				if mode == "replaced" {
					if err := os.Rename(target, target+".old"); err != nil {
						t.Fatal(err)
					}
					if err := os.WriteFile(target, []byte("alt"), 0o600); err != nil {
						t.Fatal(err)
					}
				}
			})
			want := map[string]string{"released": "new", "locked": "old", "replaced": "alt"}[mode]
			got, readErr := os.ReadFile(target)
			if (err == nil) != (mode == "released") || waits < 1 || waits > 4 || readErr != nil || string(got) != want {
				t.Fatalf("replacement: waits=%d err=%v content=%q read=%v", waits, err, got, readErr)
			}
		})
	}
}

func TestProcessAlive(t *testing.T) {
	if !processAlive(strconv.Itoa(os.Getpid())) {
		t.Fatal("the current test process must be reported as alive")
	}
	if processAlive("99999999") {
		t.Fatal("a non-existent PID must not be reported as alive")
	}
}

func TestStageAndStartUpdateHelperFallsBackBesideApplicationWhenAppDataExecutionIsDenied(t *testing.T) {
	root := t.TempDir()
	installDir := filepath.Join(root, "installed")
	updateDir := filepath.Join(root, "config", appNameZH, "update", "run-test")
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	executable := filepath.Join(installDir, windowsUpdateExecutableName)
	downloadPath := filepath.Join(updateDir, "release-windows-amd64.bin")
	if err := os.WriteFile(executable, []byte("trusted application bytes"), 0o700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(downloadPath, []byte("new version"), 0o600); err != nil {
		t.Fatal(err)
	}

	var launched []string
	launcher := func(helperPath, _, _, _ string) error {
		launched = append(launched, helperPath)
		if len(launched) == 1 {
			return &os.PathError{Op: "fork/exec", Path: helperPath, Err: syscall.ERROR_ACCESS_DENIED}
		}
		return nil
	}
	if err := stageAndStartUpdateHelper(executable, downloadPath, "4242", launcher); err != nil {
		t.Fatal(err)
	}
	if len(launched) != 2 {
		t.Fatalf("launch attempts = %d, want 2", len(launched))
	}
	if filepath.Dir(launched[0]) != updateDir {
		t.Fatalf("primary helper was not staged in the private update directory: %s", launched[0])
	}
	if filepath.Dir(launched[1]) != installDir || !strings.HasPrefix(filepath.Base(launched[1]), ".quillite-update-helper-4242-") {
		t.Fatalf("fallback helper was not narrowly staged beside the application: %s", launched[1])
	}
	if data, err := os.ReadFile(launched[1]); err != nil || string(data) != "trusted application bytes" {
		t.Fatalf("fallback helper content = %q, %v", data, err)
	}
	_ = os.Remove(launched[1])
}

func TestFailedFallbackLaunchRetainsOnlyItsExclusiveHelper(t *testing.T) {
	root := t.TempDir()
	installDir := filepath.Join(root, "installed")
	updateDir := filepath.Join(root, "config", appNameZH, "update", "run-test")
	for _, directory := range []string{installDir, updateDir} {
		if err := os.MkdirAll(directory, 0o755); err != nil {
			t.Fatal(err)
		}
	}
	executable := filepath.Join(installDir, windowsUpdateExecutableName)
	downloadPath := filepath.Join(updateDir, "release-windows-amd64.bin")
	unknownPath := filepath.Join(installDir, ".quillite-update-helper-user-file.exe")
	if err := os.WriteFile(executable, []byte("trusted application bytes"), 0o700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(downloadPath, []byte("new version"), 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(unknownPath, []byte("unrelated user bytes"), 0o600); err != nil {
		t.Fatal(err)
	}

	attempts := 0
	err := stageAndStartUpdateHelper(executable, downloadPath, "5151", func(helperPath, _, _, _ string) error {
		attempts++
		if attempts == 1 {
			return &os.PathError{Op: "fork/exec", Path: helperPath, Err: syscall.ERROR_ACCESS_DENIED}
		}
		return errors.New("launcher failed")
	})
	if err == nil || attempts != 2 {
		t.Fatalf("fallback launch result = %v, attempts = %d", err, attempts)
	}
	if data, readErr := os.ReadFile(unknownPath); readErr != nil || string(data) != "unrelated user bytes" {
		t.Fatalf("unrelated file changed after failed launch: %q, %v", data, readErr)
	}
	matches, globErr := filepath.Glob(filepath.Join(installDir, ".quillite-update-helper-5151-*.exe"))
	if globErr != nil || len(matches) != 1 {
		t.Fatalf("failed fallback should retain exactly its unique helper: %v, %v", matches, globErr)
	}
	if data, readErr := os.ReadFile(matches[0]); readErr != nil || string(data) != "trusted application bytes" {
		t.Fatalf("retained helper content = %q, %v", data, readErr)
	}
}

func TestConfirmedUpdateHelperCleanupRequiresExactPreviousVersionIdentity(t *testing.T) {
	root := t.TempDir()
	configDir := filepath.Join(root, "config")
	t.Setenv("APPDATA", configDir)
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-cleanup-test")
	installDir := filepath.Join(root, "installed")
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	currentExecutable := filepath.Join(installDir, windowsUpdateExecutableName)
	backupPath := filepath.Join(updateDir, "previous-version.exe")
	helperPath := filepath.Join(installDir, ".quillite-update-helper-4242-123.exe")
	if err := os.WriteFile(currentExecutable, []byte("new safe version"), 0o700); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{backupPath, helperPath} {
		if err := os.WriteFile(path, []byte("confirmed previous version"), 0o700); err != nil {
			t.Fatal(err)
		}
	}

	confirmed, err := confirmedUpdateHelperPath(helperPath, backupPath, currentExecutable)
	if err != nil {
		t.Fatal(err)
	}
	if !sameFilesystemPath(confirmed, helperPath) {
		t.Fatalf("confirmed cleanup path = %q, want %q", confirmed, helperPath)
	}
	if err := removeConfirmedUpdateHelper(confirmed, backupPath, currentExecutable); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(helperPath); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("confirmed helper was not removed: %v", err)
	}
	for _, protected := range []string{backupPath, currentExecutable} {
		if _, err := os.Stat(protected); err != nil {
			t.Fatalf("protected file was affected: %s: %v", protected, err)
		}
	}

	unknownPath := filepath.Join(installDir, ".quillite-update-helper-4242-unknown.exe")
	if err := os.WriteFile(unknownPath, []byte("unrelated user file"), 0o700); err != nil {
		t.Fatal(err)
	}
	if _, err := confirmedUpdateHelperPath(unknownPath, backupPath, currentExecutable); err == nil {
		t.Fatal("an identity-mismatched file must never be approved for cleanup")
	}
	if err := removeConfirmedUpdateHelper(unknownPath, backupPath, currentExecutable); err == nil {
		t.Fatal("an identity-mismatched file must never be removed through handle-bound cleanup")
	}
	if _, err := os.Stat(unknownPath); err != nil {
		t.Fatalf("rejected cleanup target was modified: %v", err)
	}

	primaryHelper := filepath.Join(updateDir, "apply-update-helper-4242.exe")
	if err := os.WriteFile(primaryHelper, []byte("confirmed previous version"), 0o700); err != nil {
		t.Fatal(err)
	}
	t.Setenv(updateCleanupHelperEnvironment, primaryHelper)
	t.Setenv(updateCleanupBackupEnvironment, backupPath)
	cleanupUpdateHelperAfterRestart()
	deadline := time.Now().Add(3 * time.Second)
	for {
		_, statErr := os.Stat(primaryHelper)
		if errors.Is(statErr, os.ErrNotExist) {
			break
		}
		if time.Now().After(deadline) {
			t.Fatalf("confirmed primary helper was not cleaned up: %v", statErr)
		}
		time.Sleep(25 * time.Millisecond)
	}
}

func TestUpdaterNeverSchedulesPathOnlyDeletionAtReboot(t *testing.T) {
	source, err := os.ReadFile("updater_windows.go")
	if err != nil {
		t.Fatal(err)
	}
	text := string(source)
	if strings.Contains(text, "MOVEFILE_DELAY_UNTIL_REBOOT") || strings.Contains(text, "MoveFileEx") {
		t.Fatal("the updater must not leave a path-only deletion pending across a reboot")
	}
	if strings.Contains(text, "os.Remove(confirmedPath)") {
		t.Fatal("the updater must delete an identity-checked helper through its held file handle, not by path")
	}
	if strings.Contains(text, "os.Remove(fallbackPath)") || strings.Contains(text, "os.Remove(target)") {
		t.Fatal("failed exclusive helper creation or launch must not trigger path-based deletion")
	}
	if !strings.Contains(text, "SetFileInformationByHandle") {
		t.Fatal("the updater must bind confirmed helper cleanup to the verified file handle")
	}
}

// TestRunUpdateHelperEndToEnd compiles a tiny helper binary, runs it as the
// "old process", then runs the updater helper against it and verifies the
// replacement and the automatic restart of the new binary.
func TestRunUpdateHelperEndToEnd(t *testing.T) {
	dir := t.TempDir()
	configDir := filepath.Join(dir, "config")
	t.Setenv("APPDATA", configDir)
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-test")
	installDir := filepath.Join(dir, "installed")
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	writeSafetyMarkedUninstaller(t, installDir)
	helperSrc := filepath.Join(dir, "helper.go")
	if err := os.WriteFile(helperSrc, []byte(
		"package main\n"+
			"import (\"os\"; \"path/filepath\")\n"+
			"func main() { _ = os.WriteFile(filepath.Join(os.Getenv(\"HELPER_PROOF_DIR\"), \"proof.txt\"), []byte(\"proof\"), 0o644) }\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	buildHelper := func(name string) string {
		t.Helper()
		path := filepath.Join(dir, name)
		cmd := exec.Command("go", "build", "-o", path, helperSrc)
		cmd.Env = os.Environ()
		if output, err := cmd.CombinedOutput(); err != nil {
			t.Fatalf("go build %s: %v\n%s", name, err, output)
		}
		return path
	}

	// The "old process": helper that exits after writing its proof.
	oldProcess := buildHelper("old-进程.exe")
	newBinary := filepath.Join(updateDir, "new-版本-windows-amd64.bin")
	build := exec.Command("go", "build", "-o", newBinary, helperSrc)
	build.Env = os.Environ()
	if output, err := build.CombinedOutput(); err != nil {
		t.Fatalf("go build new version: %v\n%s", err, output)
	}
	targetBinary := buildHelper(filepath.Join("installed", windowsUpdateExecutableName))

	proofDir := filepath.Join(dir, "proof")
	if err := os.MkdirAll(proofDir, 0o755); err != nil {
		t.Fatal(err)
	}
	proofPath := filepath.Join(proofDir, "proof.txt")
	t.Setenv("HELPER_PROOF_DIR", proofDir)

	oldCmd := exec.Command(oldProcess)
	oldCmd.Env = os.Environ()
	if err := oldCmd.Start(); err != nil {
		t.Fatal(err)
	}
	parentPID := strconv.Itoa(oldCmd.Process.Pid)
	_ = oldCmd.Wait()
	// Give the process a moment to fully terminate.
	deadline := time.Now().Add(5 * time.Second)
	for processAlive(parentPID) && time.Now().Before(deadline) {
		time.Sleep(50 * time.Millisecond)
	}
	if processAlive(parentPID) {
		t.Fatal("old process did not terminate")
	}
	_ = os.Remove(proofPath)

	logPath := filepath.Join(updateDir, "apply-update.log")
	if err := runUpdateHelper(newBinary, targetBinary, parentPID, logPath); err != nil {
		t.Fatalf("runUpdateHelper: %v", err)
	}

	// The target binary must have been replaced by the new payload...
	data, err := os.ReadFile(targetBinary)
	if err != nil {
		t.Fatal(err)
	}
	if string(data) != string(mustRead(t, newBinary)) {
		t.Fatal("target was not replaced with the new binary content")
	}
	backup := filepath.Join(updateDir, "previous-version.exe")
	if _, err := os.Stat(backup); err != nil {
		t.Fatalf("previous executable backup was not preserved: %v", err)
	}

	// ...and the new version must have been started (it writes its proof).
	deadline = time.Now().Add(10 * time.Second)
	for {
		if _, err := os.Stat(proofPath); err == nil {
			break
		}
		if time.Now().After(deadline) {
			t.Fatal("the restarted binary did not run")
		}
		time.Sleep(100 * time.Millisecond)
	}

	logData, err := os.ReadFile(logPath)
	if err != nil {
		t.Fatal(err)
	}
	for _, expected := range []string{"helper started", "replacing", "starting the new version", "done"} {
		if !strings.Contains(string(logData), expected) {
			t.Fatalf("log is missing %q\n--- log ---\n%s", expected, logData)
		}
	}
}

// TestApplyUpdateCanReplaceTheExecutableThatLaunchedIt catches the Windows
// file-locking bug where the updater was launched from the installed
// executable and then tried to overwrite that same running executable.
func TestApplyUpdateCanReplaceTheExecutableThatLaunchedIt(t *testing.T) {
	root := t.TempDir()
	configDir := filepath.Join(root, "config")
	t.Setenv("APPDATA", configDir)
	dir := filepath.Join(root, "installed")
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-test")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	writeSafetyMarkedUninstaller(t, dir)

	testExecutable, err := os.Executable()
	if err != nil {
		t.Fatal(err)
	}
	installedExecutable := filepath.Join(dir, windowsUpdateExecutableName)
	testExecutableData, err := os.ReadFile(testExecutable)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(installedExecutable, testExecutableData, 0o755); err != nil {
		t.Fatal(err)
	}

	newSource := filepath.Join(dir, "new-version.go")
	proofPath := filepath.Join(dir, "restarted.txt")
	newSourceCode := "package main\n" +
		"import \"os\"\n" +
		"func main() { _ = os.WriteFile(" + strconv.Quote(proofPath) + ", []byte(\"restarted\"), 0o644) }\n"
	if err := os.WriteFile(newSource, []byte(newSourceCode), 0o644); err != nil {
		t.Fatal(err)
	}
	newBinary := filepath.Join(updateDir, "quillite-markdown-next-windows-amd64.bin")
	build := exec.Command("go", "build", "-o", newBinary, newSource)
	if output, err := build.CombinedOutput(); err != nil {
		t.Fatalf("build replacement binary: %v\n%s", err, output)
	}

	oldApp := exec.Command(installedExecutable, "--test-start-update", newBinary)
	if output, err := oldApp.CombinedOutput(); err != nil {
		t.Fatalf("start old app update flow: %v\n%s", err, output)
	}

	deadline := time.Now().Add(15 * time.Second)
	for time.Now().Before(deadline) {
		if data, err := os.ReadFile(proofPath); err == nil && string(data) == "restarted" {
			return
		}
		time.Sleep(100 * time.Millisecond)
	}

	logPath := filepath.Join(updateDir, "apply-update.log")
	logData, _ := os.ReadFile(logPath)
	t.Fatalf("updated executable did not restart; updater log:\n%s", logData)
}

func TestRunUpdateHelperLogsReplacementFailure(t *testing.T) {
	root := t.TempDir()
	configDir := filepath.Join(root, "config")
	t.Setenv("APPDATA", configDir)
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-test")
	installDir := filepath.Join(root, "installed")
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	writeSafetyMarkedUninstaller(t, installDir)
	target := filepath.Join(installDir, windowsUpdateExecutableName)
	if err := os.WriteFile(target, []byte("old"), 0o600); err != nil {
		t.Fatal(err)
	}
	logPath := filepath.Join(updateDir, "apply-update.log")
	err := runUpdateHelper(
		filepath.Join(updateDir, "missing-windows-amd64.bin"),
		target,
		"99999999",
		logPath,
	)
	if err == nil {
		t.Fatal("runUpdateHelper must report a missing replacement binary")
	}
	if !strings.Contains(err.Error(), "replacement binary is unavailable") {
		t.Fatalf("unexpected validation error: %v", err)
	}
}

func TestRunUpdateHelperRestoresPreviousExecutableWhenRelaunchFails(t *testing.T) {
	root := t.TempDir()
	configDir := filepath.Join(root, "config")
	t.Setenv("APPDATA", configDir)
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-test")
	installDir := filepath.Join(root, "installed")
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	writeSafetyMarkedUninstaller(t, installDir)
	target := filepath.Join(installDir, windowsUpdateExecutableName)
	previous := []byte("previous executable that must survive")
	if err := os.WriteFile(target, previous, 0o600); err != nil {
		t.Fatal(err)
	}
	newBinary := filepath.Join(updateDir, "invalid-windows-amd64.bin")
	if err := os.WriteFile(newBinary, []byte("not a Windows executable"), 0o600); err != nil {
		t.Fatal(err)
	}
	err := runUpdateHelper(newBinary, target, "99999999", filepath.Join(updateDir, "apply-update.log"))
	if err == nil || !strings.Contains(err.Error(), "previous version was restored") {
		t.Fatalf("expected a restored-version launch failure, got %v", err)
	}
	if got, readErr := os.ReadFile(target); readErr != nil || string(got) != string(previous) {
		t.Fatalf("failed relaunch did not restore previous executable: %q, %v", got, readErr)
	}
	if got, readErr := os.ReadFile(filepath.Join(updateDir, "previous-version.exe")); readErr != nil || string(got) != string(previous) {
		t.Fatalf("recovery backup was not preserved: %q, %v", got, readErr)
	}
}

func TestUpdateHelperRejectsArbitraryOverwriteTargets(t *testing.T) {
	root := t.TempDir()
	configDir := filepath.Join(root, "config")
	t.Setenv("APPDATA", configDir)
	updateDir := filepath.Join(configDir, appNameZH, "update", "run-test")
	installDir := filepath.Join(root, "installed")
	if err := os.MkdirAll(updateDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(installDir, 0o755); err != nil {
		t.Fatal(err)
	}
	newBinary := filepath.Join(updateDir, "release-windows-amd64.bin")
	if err := os.WriteFile(newBinary, []byte("new"), 0o600); err != nil {
		t.Fatal(err)
	}
	userFile := filepath.Join(installDir, "important-user-file.txt")
	if err := os.WriteFile(userFile, []byte("keep"), 0o600); err != nil {
		t.Fatal(err)
	}
	err := validateUpdateHelperRequest(newBinary, userFile, strconv.Itoa(os.Getpid()), filepath.Join(updateDir, "apply-update.log"))
	if err == nil {
		t.Fatal("the update helper accepted an arbitrary overwrite target")
	}
	if data, readErr := os.ReadFile(userFile); readErr != nil || string(data) != "keep" {
		t.Fatalf("rejected update changed the user file: %q, %v", data, readErr)
	}
}

func writeSafetyMarkedUninstaller(t *testing.T, directory string) {
	t.Helper()
	data := append([]byte("mock PE resource\x00"), utf16LEBytes(windowsSafeUninstallerMarker)...)
	if err := os.WriteFile(filepath.Join(directory, "uninstall.exe"), data, 0o600); err != nil {
		t.Fatal(err)
	}
}

func mustRead(t *testing.T, path string) []byte {
	t.Helper()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	return data
}
