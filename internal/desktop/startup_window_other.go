//go:build !windows && !linux

package desktop

import "context"

func startupWindowReady(_ *App) func(context.Context) { return nil }
