//go:build windows

package desktop

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
	"syscall"
	"testing"
)

func TestOpenRecentLockedDocumentIsNotMissing(t *testing.T) {
	a := testApp(t)
	name := filepath.Join(t.TempDir(), "file does not exist.md")
	if err := os.WriteFile(name, []byte("local fixture"), 0600); err != nil {
		t.Fatal(err)
	}
	path, err := syscall.UTF16PtrFromString(name)
	if err != nil {
		t.Fatal(err)
	}
	handle, err := syscall.CreateFile(path, syscall.GENERIC_READ, 0, nil, syscall.OPEN_EXISTING, syscall.FILE_ATTRIBUTE_NORMAL, 0)
	if err != nil {
		t.Fatal(err)
	}
	defer syscall.CloseHandle(handle)
	doc, err := a.OpenRecentFile(name)
	if doc != nil || !errors.Is(err, syscall.Errno(32)) || !strings.HasPrefix(err.Error(), "DOCUMENT_READ_BUSY:") {
		t.Fatalf("locked document: doc=%v err=%v", doc, err)
	}
	if doc, err := a.ReadFile(name); doc != nil || err == nil || !strings.HasPrefix(err.Error(), "DOCUMENT_READ_BUSY:") {
		t.Fatalf("locked refresh: doc=%v err=%v", doc, err)
	}
}
