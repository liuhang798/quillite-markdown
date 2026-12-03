package desktop

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"strings"
	"sync"
	"time"
	"unicode/utf8"

	"github.com/liuhang798/quillite-markdown/v2/internal/exportimage"
	wr "github.com/wailsapp/wails/v2/pkg/runtime"
)

// Offsets are UTF-8 byte boundaries produced by the Markdown parser. Failed
// downloads keep the entire original source span, including titles/escaping.
type OfflinePictureEdit struct {
	Start  int    `json:"start"`
	End    int    `json:"end"`
	Index  int    `json:"index"`
	Before string `json:"before"`
	After  string `json:"after"`
}
type OfflinePictureRequest struct {
	ID       string               `json:"id"`
	Source   string               `json:"source"`
	Session  string               `json:"session"`
	Revision string               `json:"revision"`
	Content  string               `json:"content"`
	Links    []string             `json:"links"`
	Edits    []OfflinePictureEdit `json:"edits"`
	Local    []TextPackImage      `json:"local"`
	Required []string             `json:"required"`
}
type OfflinePictureResult struct {
	Path     string            `json:"path"`
	Saved    int               `json:"saved"`
	Failed   int               `json:"failed"`
	Warnings []TextPackWarning `json:"warnings"`
}

var offlineJobs sync.Map

type offlineJob struct {
	id     string
	cancel context.CancelFunc
}

func (a *App) CancelOfflinePictures(id string) {
	if job, ok := offlineJobs.Load(a); ok && job.(*offlineJob).id == id {
		job.(*offlineJob).cancel()
	}
}

func offlineURL(raw string) (*url.URL, error) {
	if strings.HasPrefix(raw, "//") {
		raw = "https:" + raw
	}
	u, e := url.Parse(raw)
	if e != nil || len(raw) > 8192 || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || (u.Port() != "" && u.Port() != "443") {
		return nil, errors.New("OFFLINE_IMAGE_URL")
	}
	return u, nil
}
func offlineClient() *http.Client {
	c := exportimage.NewClient()
	check := c.CheckRedirect
	c.CheckRedirect = func(r *http.Request, via []*http.Request) error {
		if _, err := offlineURL(r.URL.String()); err != nil {
			return err
		}
		r.Header.Del("Referer")
		return check(r, via)
	}
	return c
}
func fetchOfflinePicture(ctx context.Context, c *http.Client, ref string, remaining *int64) ([]byte, string, error) {
	if *remaining <= 0 {
		return nil, "", errors.New("OFFLINE_IMAGE_LIMIT")
	}
	u, err := offlineURL(ref)
	if err != nil {
		return nil, "", err
	}
	req, err := http.NewRequestWithContext(ctx, "GET", u.String(), nil)
	if err != nil {
		return nil, "", errors.New("OFFLINE_IMAGE_URL")
	}
	req.Header.Set("Accept", "image/png,image/jpeg,image/gif,image/webp,image/bmp")
	resp, err := c.Do(req)
	if err != nil {
		return nil, "", errors.New("OFFLINE_IMAGE_FETCH")
	}
	defer resp.Body.Close()
	limit := min(int64(maxImportedImageSize), *remaining)
	if resp.StatusCode != http.StatusOK || resp.ContentLength > limit || limit <= 0 {
		return nil, "", errors.New("OFFLINE_IMAGE_FETCH")
	}
	data, err := io.ReadAll(io.LimitReader(resp.Body, limit+1))
	*remaining -= int64(len(data))
	if err != nil || int64(len(data)) > limit {
		return nil, "", errors.New("OFFLINE_IMAGE_LIMIT")
	}
	ext := validatedOfflineRaster(data)
	if ext == "" {
		return nil, "", errors.New("OFFLINE_IMAGE_TYPE")
	}
	return data, ext, nil
}
func (r *OfflinePictureRequest) validate() error {
	if !validBundleID(r.ID) || !filepath.IsAbs(r.Source) || len(r.Content) > maxSupportedDocumentBytes || !utf8.ValidString(r.Content) || len(r.Links) > 512 || len(r.Edits) > 4096 || len(r.Local) > 512 || isEditableBundlePath(r.Source) != (r.Session != "") {
		return textPackError("TEXTPACK_INVALID")
	}
	if len(r.Required) > 4096 || r.Session != "" && (!validBundleID(r.Session) || !validBundleRevision(r.Revision) || len(r.Local) != 0) {
		return textPackError("BUNDLE_SESSION_INVALID")
	}
	seen := map[string]bool{}
	used := make([]bool, len(r.Links))
	for _, s := range r.Links {
		if len(s) > 8192 || seen[s] || s == "" {
			return textPackError("TEXTPACK_LIMIT")
		}
		seen[s] = true
	}
	last, extra := 0, 0
	for _, e := range r.Edits {
		extra += len(e.Before) + len(e.After)
		if e.Start < last || e.End <= e.Start || e.End > len(r.Content) || e.Index < 0 || e.Index >= len(used) || !utf8.RuneStart(r.Content[e.Start]) || e.End < len(r.Content) && !utf8.RuneStart(r.Content[e.End]) || extra > maxSupportedDocumentBytes {
			return textPackError("TEXTPACK_INVALID")
		}
		used[e.Index] = true
		last = e.End
	}
	for _, u := range used {
		if !u {
			return textPackError("TEXTPACK_INVALID")
		}
	}
	return nil
}
func (r *OfflinePictureRequest) body(names []string) (string, error) {
	var b strings.Builder
	last := 0
	for _, e := range r.Edits {
		if names[e.Index] == "" {
			continue
		}
		b.WriteString(r.Content[last:e.Start])
		b.WriteString(e.Before)
		b.WriteString(names[e.Index])
		b.WriteString(e.After)
		last = e.End
		if b.Len() > maxSupportedDocumentBytes {
			return "", textPackError("TEXTPACK_LIMIT")
		}
	}
	b.WriteString(r.Content[last:])
	if b.Len() > maxSupportedDocumentBytes {
		return "", textPackError("TEXTPACK_LIMIT")
	}
	return b.String(), nil
}
func (a *App) SaveOfflinePicture(source, id, revision, ref string) (string, error) {
	client := offlineClient()
	defer client.CloseIdleConnections()
	return a.stageOfflinePicture(a.ctx, client, source, id, revision, ref)
}

func (a *App) stageOfflinePicture(ctx context.Context, client *http.Client, source, id, revision, ref string) (string, error) {
	m, _, err := a.bundleManifest(id)
	if err != nil || !sameFilesystemPath(source, m.SourcePath) || revision != m.CurrentRevision {
		return "", textPackError("BUNDLE_SESSION_INVALID")
	}
	budget := int64(maxImportedImageSize)
	data, ext, err := fetchOfflinePicture(ctx, client, ref, &budget)
	if err != nil {
		return "", err
	}
	// The network request may outlive a save or rebase. Stage only in the same
	// revision checked before the fetch, under the normal package allocation lock.
	bundleDocumentMu.Lock()
	defer bundleDocumentMu.Unlock()
	m, dir, err := a.bundleManifest(id)
	if err != nil || !sameFilesystemPath(source, m.SourcePath) || revision != m.CurrentRevision {
		return "", errDocumentConflict
	}
	if err = a.checkBundleRevision(m, revision); err != nil {
		return "", err
	}
	resource := filepath.Join(dir, "work", filepath.FromSlash(m.TextEntry))
	return a.writeBundleImageAssetLocked(resource, "offline-"+documentRevision(data)[:16]+"."+ext, data)
}
func (a *App) ExportOfflineTextPack(r OfflinePictureRequest) (*OfflinePictureResult, error) {
	if err := r.validate(); err != nil {
		return nil, err
	}
	ctx, cancel := context.WithTimeout(a.ctx, 15*time.Minute)
	defer cancel()
	j := &offlineJob{r.ID, cancel}
	if _, loaded := offlineJobs.LoadOrStore(a, j); loaded {
		return nil, errors.New("OFFLINE_EXPORT_BUSY")
	}
	defer offlineJobs.CompareAndDelete(a, j)
	options := a.documentSaveDialogOptions(r.Source)
	options.Title = a.textPackLabel("另存为离线 TextPack", "Save offline TextPack copy")
	options.DefaultFilename = strings.TrimSuffix(filepath.Base(r.Source), filepath.Ext(r.Source)) + "-offline.textpack"
	options.Filters = []wr.FileFilter{{DisplayName: "TextPack", Pattern: "*.textpack"}}
	target, err := wr.SaveFileDialog(a.ctx, options)
	if err != nil || target == "" {
		return nil, err
	}
	_ = a.rememberMacSecurityScopedPath(target, false)
	var result *OfflinePictureResult
	c := offlineClient()
	defer c.CloseIdleConnections()
	write := func(dest string) error {
		var e error
		result, e = a.offlineCopy(ctx, r, dest, c, func(done, total int) {
			wr.EventsEmit(a.ctx, "offline:pictures", map[string]any{"id": r.ID, "done": done, "total": total})
		})
		return e
	}
	_, found, err := a.withMacSecurityScopedPath(target, write)
	if !found {
		err = write(target)
	}
	if err == nil {
		a.rememberSaveDirectory(filepath.Dir(target))
	}
	return result, err
}

type offlineWriter struct {
	context.Context
	io.Writer
}

func (w offlineWriter) Write(b []byte) (int, error) {
	if err := w.Err(); err != nil {
		return 0, err
	}
	return w.Writer.Write(b)
}

// A save of the exact export snapshot may finish while the user chooses a
// destination or waits for downloads. Only the backend's own save receipt
// can advance this revision; the on-disk package is checked before publish.
func (r *OfflinePictureRequest) matchesManifest(m bundleSessionManifest) bool {
	return r.Session == m.ID && sameFilesystemPath(r.Source, m.SourcePath) &&
		(r.Revision == m.CurrentRevision || r.Revision == m.LastSaveFrom && m.LastSaveText == documentRevision([]byte(r.Content)))
}

func (a *App) offlineCopy(ctx context.Context, r OfflinePictureRequest, target string, c *http.Client, progress func(int, int)) (*OfflinePictureResult, error) {
	if err := r.validate(); err != nil {
		return nil, err
	}
	check := func() error {
		if err := ctx.Err(); err != nil {
			return err
		}
		if !filepath.IsAbs(target) || !strings.EqualFold(filepath.Ext(target), ".textpack") || sameFilesystemPath(target, r.Source) {
			return textPackError("TEXTPACK_INVALID")
		}
		if err := a.validateDocumentCopyTarget(r.Source, target); err != nil {
			return err
		}
		if _, err := os.Lstat(target); !os.IsNotExist(err) {
			return textPackError("TEXTPACK_EXISTS")
		}
		return nil
	}
	if e := check(); e != nil {
		return nil, e
	}
	if r.Session == "" {
		if _, _, scoped, _ := a.bundleWorkspaceContext(r.Source); scoped {
			return nil, textPackError("BUNDLE_SESSION_REQUIRED")
		}
	}
	if r.Session != "" {
		m, _, e := a.bundleManifest(r.Session)
		if e != nil || !r.matchesManifest(m) {
			return nil, errDocumentConflict
		}
	}
	dir, err := os.MkdirTemp(filepath.Dir(target), ".quillite-offline-")
	if err != nil {
		return nil, err
	}
	// Only remove this invocation's private staging directory, never the public output.
	original, err := os.Lstat(dir)
	if err != nil {
		return nil, err
	}
	defer func() {
		if now, e := os.Lstat(dir); e == nil && now.IsDir() && os.SameFile(original, now) {
			_ = os.RemoveAll(dir)
		}
	}()
	result := &OfflinePictureResult{Warnings: []TextPackWarning{}}
	names := make([]string, len(r.Links))
	staged := map[string]bundleAssetDigest{}
	budget := int64(textPackMaxBytes)
	for i, link := range r.Links {
		if err = ctx.Err(); err != nil {
			return nil, err
		}
		data, ext, e := fetchOfflinePicture(ctx, c, link, &budget)
		if ctx.Err() != nil {
			return nil, ctx.Err()
		}
		if e != nil {
			result.Failed++
			label := fmt.Sprintf("#%d", i+1)
			if u, parseErr := url.Parse(link); parseErr == nil && u.Hostname() != "" {
				label += " · " + u.Hostname() + "/" + path.Base(u.EscapedPath())
			}
			result.Warnings = append(result.Warnings, textPackWarning("REMOTE_IMAGE", label))
		} else {
			file := fmt.Sprintf("net-%s-%03d.%s", r.ID, i+1, ext)
			if e = writeBundleWorkspaceFile(filepath.Join(dir, file), data); e != nil {
				return nil, e
			}
			names[i] = "assets/" + file
			staged[file] = bundleAssetDigest{int64(len(data)), documentRevision(data)}
			result.Saved++
		}
		if progress != nil {
			progress(i+1, len(names))
		}
	}
	body, err := r.body(names)
	if err != nil {
		return nil, err
	}
	base, work := filepath.Join(dir, "base.textpack"), dir
	var m bundleSessionManifest
	var sessionDir string
	if r.Session != "" {
		bundleDocumentMu.Lock()
		defer bundleDocumentMu.Unlock()
		m, sessionDir, err = a.bundleManifest(r.Session)
		if err != nil || !r.matchesManifest(m) {
			return nil, errDocumentConflict
		}
		base = filepath.Join(sessionDir, "base.textpack")
		work = filepath.Join(sessionDir, "work")
	} else {
		f, e := os.OpenFile(base, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
		if e != nil {
			return nil, e
		}
		rep, e := a.writeTextPack(&bundleBoundedWriter{offlineWriter{ctx, f}, textPackMaxBytes}, r.Source, r.Content, r.Local)
		ce := f.Close()
		if e != nil {
			return nil, e
		}
		if ce != nil {
			return nil, ce
		}
		result.Warnings = append(result.Warnings, rep.Warnings...)
	}
	candidate := filepath.Join(dir, "result.textpack")
	err = withTextPackIndex(base, func(idx *textPackIndex) error {
		assets := map[string]bundleAssetDigest{}
		if r.Session != "" {
			// A directory package's source revision hashes its directory rather than
			// the ZIP; its immutable workspace baseline has a separate archive hash.
			if m.Kind == "textbundle" {
				m.BaseRevision = m.BaseArchiveHash
			}
			var e error
			assets, e = idx.workspaceAssets(m, sessionDir, true)
			if e != nil {
				return e
			}
			prefix := strings.TrimSuffix(idx.snapshot.TextEntry, path.Base(idx.snapshot.TextEntry))
			for _, ref := range r.Required {
				u, e := url.Parse(ref)
				if e != nil || u.Scheme != "" || u.Host != "" || u.RawQuery != "" || u.Fragment != "" {
					result.Warnings = append(result.Warnings, textPackWarning("UNSAFE_REFERENCE", ref))
					continue
				}
				name := u.Path
				for strings.HasPrefix(name, "./") {
					name = strings.TrimPrefix(name, "./")
				}
				if validateTextPackPath(name, false) != nil {
					result.Warnings = append(result.Warnings, textPackWarning("UNSAFE_REFERENCE", ref))
					continue
				}
				_, original := idx.digests[prefix+name]
				_, added := assets[prefix+name]
				if !original && !added {
					result.Warnings = append(result.Warnings, textPackWarning("MISSING_IMAGE", ref))
				}
			}
		}
		extra := map[string]string{}
		prefix := strings.TrimSuffix(idx.snapshot.TextEntry, path.Base(idx.snapshot.TextEntry))
		for file, asset := range staged {
			name := prefix + "assets/" + file
			if _, exists := assets[name]; exists {
				return textPackError("BUNDLE_ASSET_CONFLICT")
			}
			assets[name] = asset
			extra[name] = file
		}
		f, e := os.OpenFile(candidate, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
		if e != nil {
			return e
		}
		e = idx.writeEditedWithDownloads(&bundleBoundedWriter{offlineWriter{ctx, f}, textPackMaxBytes}, body, work, assets, dir, extra)
		if e == nil {
			e = f.Sync()
		}
		ce := f.Close()
		if e != nil {
			return e
		}
		return ce
	})
	if err != nil {
		return nil, err
	}
	if r.Session != "" {
		if err = a.checkBundleRevision(m, m.CurrentRevision); err != nil {
			return nil, err
		}
	}
	if err = check(); err != nil {
		return nil, err
	}
	if err = publishDocumentFile(candidate, target); err != nil {
		return nil, err
	}
	result.Path = target
	return result, nil
}
