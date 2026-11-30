//go:build !windows

package desktop

func isWindowsUninstallerSafe() bool {
	return true
}

func prepareWindowsUninstallerForUpdate() bool {
	return true
}
