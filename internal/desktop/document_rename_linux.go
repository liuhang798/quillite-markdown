//go:build linux

package desktop

import (
	"golang.org/x/sys/unix"
	"os"
)

func moveDocumentNoReplace(source, target, revision string, info os.FileInfo) error {
	return unix.Renameat2(unix.AT_FDCWD, source, unix.AT_FDCWD, target, unix.RENAME_NOREPLACE)
}
