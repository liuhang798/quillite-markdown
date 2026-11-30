package exportimage

import (
	"net"
	"testing"
)

func TestRemoteImageAddressPolicy(t *testing.T) {
	for _, value := range []string{"127.0.0.1", "10.2.3.4", "172.16.1.1", "192.168.1.1", "169.254.169.254", "::1", "fc00::1", "fe80::1", "100.100.100.200", "0.0.0.0", "::ffff:127.0.0.1"} {
		if publicImageIP(net.ParseIP(value)) {
			t.Errorf("unsafe address accepted: %s", value)
		}
	}
	if !publicImageIP(net.ParseIP("8.8.8.8")) {
		t.Fatal("public address rejected")
	}
	client := NewClient()
	if _, err := client.Get("http://127.0.0.1:1/image.png"); err == nil {
		t.Fatal("loopback request accepted")
	}
}
