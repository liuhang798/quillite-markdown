//go:build !windows && (!darwin || !cgo)

package desktop

func preferredUILanguages() []string { return environmentUILanguages() }
