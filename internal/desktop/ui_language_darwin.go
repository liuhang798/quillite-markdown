//go:build darwin && cgo

package desktop

/*
#cgo LDFLAGS: -framework CoreFoundation
#include <CoreFoundation/CoreFoundation.h>

static CFStringRef quilliteLanguageAt(CFArrayRef a, CFIndex i) {
	return (CFStringRef)CFArrayGetValueAtIndex(a, i);
}
*/
import "C"

func preferredUILanguages() []string {
	list := C.CFLocaleCopyPreferredLanguages()
	if list == 0 {
		return environmentUILanguages()
	}
	defer C.CFRelease(C.CFTypeRef(list))
	var result []string
	for i, n := C.CFIndex(0), C.CFArrayGetCount(list); i < n; i++ {
		var tag [128]C.char
		if C.CFStringGetCString(C.quilliteLanguageAt(list, i), &tag[0], C.CFIndex(len(tag)), C.kCFStringEncodingUTF8) != 0 {
			result = append(result, C.GoString(&tag[0]))
		}
	}
	return result
}
