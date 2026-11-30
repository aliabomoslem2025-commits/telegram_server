package offlineprobe

import (
	"net"
	"os"
	"testing"
)

// Runs only in the explicitly network-isolated CI namespace.
func TestIsolatedNetwork(t *testing.T) {
	if os.Getuid() == 0 {
		t.Fatal("build process is root")
	}
	interfaces, err := net.Interfaces()
	if err != nil {
		t.Fatal(err)
	}
	for _, iface := range interfaces {
		if iface.Flags&net.FlagLoopback == 0 {
			t.Fatalf("unexpected non-loopback interface: %s", iface.Name)
		}
	}
}
