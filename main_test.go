package main

import (
	"os"
	"reflect"
	"regexp"
	"strings"
	"testing"
)

// A renamed Go package must not silently switch the JS bridge to another
// namespace (which would make the installed app fall back to browser mode).
func TestDesktopBridgeMatchesGeneratedJS(t *testing.T) {
	js, err := os.ReadFile("frontend/wailsjs/go/main/App.js")
	if err != nil {
		t.Fatal(err)
	}
	api := reflect.TypeOf((*App)(nil))
	methods := regexp.MustCompile(`export function (\w+)\(([^)]*)\) \{\s*return window\['go'\]\['main'\]\['App'\]\['(\w+)'\]`).FindAllStringSubmatch(string(js), -1)
	if len(methods) != api.NumMethod() || len(methods) == 0 {
		t.Fatalf("JS bindings: %d; methods on main.App: %d", len(methods), api.NumMethod())
	}
	seen := make(map[string]bool)
	for _, entry := range methods {
		name, args := entry[1], entry[2]
		n := 0
		if args != "" {
			n = 1 + strings.Count(args, ",")
		}
		m, ok := api.MethodByName(name)
		if seen[name] || !ok || name != entry[3] || m.Type.NumIn()-1 != n {
			t.Errorf("stale JS binding for %s(%s)", name, args)
		}
		seen[name] = true
	}
}
