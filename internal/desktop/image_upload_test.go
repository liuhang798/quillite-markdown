package desktop

import (
	"context"
	"errors"
	"net/http"
	"testing"
)

func TestPicGoCloudCheckError(t *testing.T) {
	if picGoCloudCheckError(nil) != nil {
		t.Fatal("successful check reported a failure")
	}
	if got := picGoCloudCheckError(&picGoCloudAPIError{Status: http.StatusUnauthorized}); got.Error() != "PICGO_CLOUD_AUTH_REQUIRED" {
		t.Fatalf("identity rejection: %v", got)
	}
	for _, err := range []error{
		context.DeadlineExceeded, errors.New("offline"),
		&picGoCloudAPIError{Status: http.StatusForbidden},
		&picGoCloudAPIError{Status: http.StatusServiceUnavailable, Message: "PICGO_CLOUD_AUTH_REQUIRED"},
	} {
		if got := picGoCloudCheckError(err); got.Error() != "PICGO_CLOUD_CHECK_FAILED" {
			t.Fatalf("unexpected sign-in prompt for %v: %v", err, got)
		}
	}
}
