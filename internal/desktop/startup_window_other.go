//go:build !windows

package desktop

import "context"

func startupWindowReady() func(context.Context) { return nil }
