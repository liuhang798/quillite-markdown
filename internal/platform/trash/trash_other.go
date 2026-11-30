//go:build (!windows && !darwin && !linux) || (darwin && !cgo)

package trash

func Move(string) error { return ErrUnavailable }
