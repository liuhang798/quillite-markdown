// Package modelcatalog shares bundled model recommendations with the settings UI.
package modelcatalog

import (
	_ "embed"
	"encoding/json"
)

//go:embed models.json
var data []byte

var entries = func() map[string]struct{ Recommended string } {
	var result map[string]struct{ Recommended string }
	if err := json.Unmarshal(data, &result); err != nil {
		panic(err)
	}
	return result
}()

func Recommended(provider string) string {
	entry, ok := entries[provider]
	if !ok {
		panic("missing built-in AI model policy: " + provider)
	}
	return entry.Recommended
}
