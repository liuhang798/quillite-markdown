package imageguard

import (
	"strings"
	"testing"
)

func TestAIEmbeddedImageProtectionAndBoundedRestore(t *testing.T) {
	image := "data:image/webp;base64," + strings.Repeat("a", 2_000_005)
	input := "Title ![x](" + image + ")"
	protected, images, err := Protect(input, 64<<20)
	if err != nil || len(protected) > 100 || strings.Contains(protected, "data:image") {
		t.Fatalf("protection failed: %v", err)
	}
	restored, err := Restore(protected, images, 64<<20)
	if err != nil || restored != input {
		t.Fatal("image not restored")
	}
	if _, err := Restore(strings.Repeat(images[0].placeholder, 40), images, 64<<20); err == nil {
		t.Fatal("unbounded restoration accepted")
	}
}
