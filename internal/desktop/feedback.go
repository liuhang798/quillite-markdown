package desktop

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	goruntime "runtime"
	"strings"
	"time"

	wailsruntime "github.com/wailsapp/wails/v2/pkg/runtime"
)

var feedbackEndpoint = "https://qm.ssssa.cn/api/v1/feedback"

const (
	maxFeedbackImages    = 5
	maxFeedbackImageSize = 5 << 20
	maxFeedbackTotalSize = 15 << 20
)

// Stable local error codes: the Wails caller renders them in the active UI language.
var (
	errFeedbackImageLimits = errors.New("FEEDBACK_IMAGE_LIMITS")
	errFeedbackImageRead   = errors.New("FEEDBACK_IMAGE_READ")
)

type FeedbackSystemInfo struct {
	AppVersion    string `json:"appVersion"`
	OS            string `json:"os"`
	SystemVersion string `json:"systemVersion"`
}

type FeedbackImageSelection struct {
	Path string `json:"path"`
	Name string `json:"name"`
	Size int64  `json:"size"`
}

type FeedbackSubmission struct {
	Category   string   `json:"category"`
	Message    string   `json:"message"`
	Email      string   `json:"email"`
	Phone      string   `json:"phone"`
	ImagePaths []string `json:"imagePaths"`
}

func (a *App) GetFeedbackSystemInfo() FeedbackSystemInfo {
	return FeedbackSystemInfo{AppVersion: appVersion, OS: feedbackOS(), SystemVersion: detailedSystemVersion()}
}

func (a *App) SelectFeedbackImages() ([]FeedbackImageSelection, error) {
	a.mu.RLock()
	ctx := a.ctx
	a.mu.RUnlock()
	paths, err := wailsruntime.OpenMultipleFilesDialog(ctx, wailsruntime.OpenDialogOptions{
		Title: a.text("selectFeedbackImages"),
		Filters: []wailsruntime.FileFilter{
			{DisplayName: a.text("imageFile") + " (*.png;*.jpg;*.jpeg;*.webp)", Pattern: "*.png;*.jpg;*.jpeg;*.webp"},
		},
	})
	if err != nil {
		return nil, err
	}
	return feedbackImageSelections(paths)
}

func feedbackImageSelections(paths []string) ([]FeedbackImageSelection, error) {
	seen := make(map[string]bool)
	var total int64
	result := make([]FeedbackImageSelection, 0, len(paths))
	for _, selectedPath := range paths {
		cleanPath, err := filepath.Abs(filepath.Clean(selectedPath))
		if err != nil || selectedPath == "" {
			return nil, errFeedbackImageRead
		}
		if seen[cleanPath] {
			continue
		}
		if len(result) == maxFeedbackImages {
			return nil, errFeedbackImageLimits
		}
		seen[cleanPath] = true
		info, err := os.Stat(cleanPath)
		if err != nil || !info.Mode().IsRegular() {
			return nil, errFeedbackImageRead
		}
		if !validFeedbackSize(info.Size(), total) {
			return nil, errFeedbackImageLimits
		}
		total += info.Size()
		result = append(result, FeedbackImageSelection{Path: cleanPath, Name: filepath.Base(cleanPath), Size: info.Size()})
	}
	return result, nil
}

func validFeedbackSize(size, total int64) bool {
	return size > 0 && size <= maxFeedbackImageSize && size <= maxFeedbackTotalSize-total
}

func writeFeedbackImage(writer *multipart.Writer, name string, input io.Reader, total int64) (int64, error) {
	// Never trust metadata alone: the selected file can grow or shrink before it is read.
	// Read at most one byte beyond the tighter remaining limit. No HTTP request exists yet.
	limit := min(int64(maxFeedbackImageSize), int64(maxFeedbackTotalSize)-total)
	if limit <= 0 {
		return 0, errFeedbackImageLimits
	}
	reader := io.LimitReader(input, limit+1)
	var prefix [512]byte
	n, err := io.ReadFull(reader, prefix[:])
	if err != nil && err != io.EOF && err != io.ErrUnexpectedEOF {
		return 0, errFeedbackImageRead
	}
	if n == 0 || int64(n) > limit {
		return 0, errFeedbackImageLimits
	}
	switch http.DetectContentType(prefix[:n]) {
	case "image/png", "image/jpeg", "image/webp":
	default:
		return 0, errFeedbackImageLimits
	}
	part, err := writer.CreateFormFile("images", name)
	if err != nil {
		return 0, errFeedbackImageRead
	}
	if _, err := part.Write(prefix[:n]); err != nil {
		return 0, errFeedbackImageRead
	}
	tail, err := io.Copy(part, reader)
	if err != nil {
		return 0, errFeedbackImageRead
	}
	size := int64(n) + tail
	if !validFeedbackSize(size, total) {
		return 0, errFeedbackImageLimits
	}
	return size, nil
}

func (a *App) SubmitFeedback(input FeedbackSubmission) error {
	input.Category = strings.TrimSpace(input.Category)
	input.Message = strings.TrimSpace(input.Message)
	input.Email = strings.TrimSpace(input.Email)
	input.Phone = strings.TrimSpace(input.Phone)
	if input.Category != "feature" && input.Category != "bug" {
		return errors.New("请选择反馈类型")
	}
	if len([]rune(input.Message)) < 5 {
		return errors.New("请至少填写 5 个字的反馈说明")
	}
	info := a.GetFeedbackSystemInfo()
	return submitFeedback(feedbackEndpoint, input, info, &http.Client{Timeout: 30 * time.Second})
}

func submitFeedback(endpoint string, input FeedbackSubmission, info FeedbackSystemInfo, client *http.Client) error {
	if endpoint == "" || client == nil {
		return errors.New("反馈服务地址不可用")
	}
	var body bytes.Buffer
	writer := multipart.NewWriter(&body)
	fields := map[string]string{
		"category": input.Category, "message": input.Message, "email": input.Email, "phone": input.Phone,
		"appVersion": info.AppVersion, "os": info.OS, "systemVersion": info.SystemVersion,
	}
	for name, value := range fields {
		if err := writer.WriteField(name, value); err != nil {
			return err
		}
	}
	var total int64
	selections, err := feedbackImageSelections(input.ImagePaths)
	if err != nil {
		return err
	}
	for _, selection := range selections {
		file, err := os.Open(selection.Path)
		if err != nil {
			return errFeedbackImageRead
		}
		info, err := file.Stat()
		if err != nil || !info.Mode().IsRegular() {
			file.Close()
			return errFeedbackImageRead
		}
		size, err := writeFeedbackImage(writer, selection.Name, file, total)
		file.Close()
		if err != nil {
			return err
		}
		total += size
	}
	if err := writer.Close(); err != nil {
		return err
	}
	request, err := http.NewRequest(http.MethodPost, endpoint, &body)
	if err != nil {
		return err
	}
	request.Header.Set("Content-Type", writer.FormDataContentType())
	request.Header.Set("User-Agent", "QuilliteMarkdown/"+appVersion)
	response, err := client.Do(request)
	if err != nil {
		return errors.New("无法连接反馈服务，请检查网络后重试")
	}
	defer response.Body.Close()
	if response.StatusCode >= 200 && response.StatusCode < 300 {
		return nil
	}
	var failure struct {
		Error string `json:"error"`
	}
	_ = json.NewDecoder(io.LimitReader(response.Body, 16<<10)).Decode(&failure)
	if failure.Error == "" {
		failure.Error = "提交失败，请稍后重试"
	}
	return errors.New(failure.Error)
}

func feedbackOS() string {
	if goruntime.GOOS == "darwin" {
		return "macos"
	}
	if goruntime.GOOS == "windows" || goruntime.GOOS == "linux" {
		return goruntime.GOOS
	}
	return "linux"
}

func detailedSystemVersion() string {
	var value string
	switch goruntime.GOOS {
	case "windows":
		// Do not use `cmd /C ver` here. Its output follows the active Windows
		// OEM code page (for example GBK on Simplified Chinese systems), while
		// Wails expects UTF-8 strings. Passing those bytes through directly made
		// labels such as "版本" appear as replacement characters in the UI.
		value = windowsSystemVersion()
	case "darwin":
		if output, err := feedbackSystemCommand("sw_vers", "-productVersion").CombinedOutput(); err == nil {
			value = "macOS " + string(output)
		}
	case "linux":
		if content, err := os.ReadFile("/etc/os-release"); err == nil {
			for _, line := range strings.Split(string(content), "\n") {
				if strings.HasPrefix(line, "PRETTY_NAME=") {
					value = strings.Trim(strings.TrimPrefix(line, "PRETTY_NAME="), `"`)
					break
				}
			}
		}
	}
	value = strings.Join(strings.Fields(value), " ")
	if value == "" {
		value = goruntime.GOOS
	}
	return value + " · " + goruntime.GOARCH
}
