// Package picgo embeds the pinned manifest and lockfile for the managed CLI.
package picgo

import _ "embed"

//go:embed package.json
var PackageJSON []byte

//go:embed package-lock.json
var PackageLock []byte
