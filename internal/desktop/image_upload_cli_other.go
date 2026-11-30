//go:build !windows

package desktop

import "os/exec"

func configurePicGoCLICommand(cmd *exec.Cmd) {}
