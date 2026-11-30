// Package trash moves authorized files to the platform recycle bin.
// Its implementations never fall back to permanent deletion.
package trash

import "errors"

var ErrUnavailable = errors.New("LIBRARY_TRASH_UNAVAILABLE")
