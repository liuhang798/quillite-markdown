// Quillite Markdown's Wails entry point. Keep both the binary and its JS
// binding namespace stable when moving backend implementation between packages.
package main

import (
	"embed"

	"github.com/liuhang798/quillite-markdown/v2/internal/desktop"
)

//go:embed all:frontend/dist
var assets embed.FS

// App exposes the desktop service as window.go.main.App.
type App struct{ *desktop.App }

func main() {
	desktop.Run(assets, func(service *desktop.App) interface{} { return &App{service} })
}
