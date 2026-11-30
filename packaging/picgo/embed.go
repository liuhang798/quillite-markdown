// Package picgo embeds the reviewed runtime inputs, without reading from the
// working directory at application startup.
package picgo

import _ "embed"

//go:embed package.json
var PackageJSON []byte

//go:embed package-lock.json
var PackageLock []byte

//go:embed picgo_upload_runner.cjs
var UploadRunner string
