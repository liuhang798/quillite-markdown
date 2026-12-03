package desktop

import (
	"archive/zip"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"
)

// Never keep a handle to the public original open across the replacement.
func (a *App) currentTextPackBody(m bundleSessionManifest, revision string) (string, error) {
	var body string
	read := func(source string) error {
		if !sameFilesystemPath(source, m.SourcePath) {
			return errDocumentConflict
		}
		return withTextPackIndex(source, func(idx *textPackIndex) error {
			if idx.snapshot.Revision != revision || idx.snapshot.TextEntry != m.TextEntry {
				return errDocumentConflict
			}
			for name, sum := range m.CommittedAssets {
				if idx.digests[name] != sum {
					return textPackError("BUNDLE_ASSET_CONFLICT")
				}
			}
			body = idx.snapshot.Content
			return nil
		})
	}
	_, found, err := a.withMacSecurityScopedPath(m.SourcePath, read)
	if !found {
		err = read(m.SourcePath)
	}
	return body, err
}

func (a *App) saveIndexedTextPack(s *bundleSession, source, content, revision string) (*Document, error) {
	if err := bundleSourceMatches(s, source); err != nil {
		return nil, err
	}
	m := s.manifest
	if revision != m.CurrentRevision {
		return nil, errDocumentConflict
	}
	current, err := a.currentTextPackBody(m, revision)
	if err != nil {
		return nil, fmt.Errorf("%w: %v", errDocumentConflict, err)
	}
	base := filepath.Join(s.dir, "base.textpack")
	var assets map[string]bundleAssetDigest
	inspect := func(idx *textPackIndex) error {
		var e error
		assets, e = idx.workspaceAssets(m, s.dir, true)
		return e
	}
	// A text-only no-op must not replace the original or silently ignore
	// staged images. Changed text goes straight through the stage callback:
	// validate the baseline once, on the handle used to generate the ZIP.
	if current == content {
		if err := withTextPackIndex(base, inspect); err != nil {
			return nil, err
		}
		if len(assets) == len(m.CommittedAssets) {
			if err := a.checkBundleRevision(m, revision); err != nil {
				return nil, errDocumentConflict
			}
			return a.finishBundleSave(s, content, revision), nil
		}
	}
	var next string
	write := func(target string) error {
		if !sameFilesystemPath(target, m.SourcePath) {
			return errDocumentConflict
		}
		return writeBundleDocumentStream(target, revision, textPackMaxBytes, filepath.Dir(target), nil, func(out io.Writer) error {
			h := sha256.New()
			e := withTextPackIndex(base, func(idx *textPackIndex) error {
				if err := inspect(idx); err != nil {
					return err
				}
				return idx.writeEdited(io.MultiWriter(out, h), content, filepath.Join(s.dir, "work"), assets)
			})
			if e == nil {
				next = hex.EncodeToString(h.Sum(nil))
				_ = a.captureKnownDocumentVersion(m.SourcePath, []byte(current), content)
			}
			return e
		})
	}
	_, found, e := a.withMacSecurityScopedPath(m.SourcePath, write)
	if !found {
		e = write(m.SourcePath)
	}
	if e != nil {
		return nil, e
	}
	for name, asset := range assets {
		s.manifest.CommittedAssets[name] = asset.sum
	}
	return a.finishBundleSave(s, content, next), nil
}

func (idx *textPackIndex) writeEdited(dst io.Writer, content, work string, assets map[string]bundleAssetDigest) error {
	return idx.writeEditedWithDownloads(dst, content, work, assets, "", nil)
}

func (idx *textPackIndex) writeEditedWithDownloads(dst io.Writer, content, work string, assets map[string]bundleAssetDigest, stage string, downloads map[string]string) error {
	buf := make([]byte, 64*1024)
	if content == idx.snapshot.Content && len(assets) == 0 {
		sum, e := copyHashed(dst, io.NewSectionReader(idx.file, 0, idx.size), idx.size, buf)
		if e == nil && sum != idx.snapshot.Revision {
			return textPackError("BUNDLE_SESSION_CHANGED")
		}
		return e
	}
	text, err := editableBundleTextBytes(&idx.snapshot, content)
	if err != nil {
		return err
	}
	total := idx.total + int64(len(text)-len(idx.snapshot.Files[idx.snapshot.TextEntry]))
	if len(idx.archive.File)+len(assets) > textPackMaxEntries {
		return textPackError("TEXTPACK_LIMIT")
	}
	var tree textPackPathTree
	for _, entry := range idx.archive.File {
		if err := tree.add(entry.Name, strings.HasSuffix(entry.Name, "/")); err != nil {
			return err
		}
	}
	names := make([]string, 0, len(assets))
	for name, asset := range assets {
		if err := tree.add(name, false); err != nil {
			return err
		}
		total += asset.size
		names = append(names, name)
	}
	if total > textPackMaxBytes {
		return textPackError("TEXTPACK_LIMIT")
	}
	sort.Strings(names)
	z := zip.NewWriter(dst)
	if err := z.SetComment(idx.archive.Comment); err != nil {
		return err
	}
	for _, entry := range idx.archive.File {
		if entry.Name != idx.snapshot.TextEntry {
			// Copy the validated compressed bytes and all original header fields.
			raw, err := entry.OpenRaw()
			if err != nil {
				return err
			}
			header := entry.FileHeader
			out, err := z.CreateRaw(&header)
			if err != nil {
				return err
			}
			n, err := io.CopyBuffer(out, raw, buf)
			if err != nil {
				return err
			}
			if uint64(n) != entry.CompressedSize64 {
				return textPackError("BUNDLE_SESSION_CHANGED")
			}
			continue
		}
		header := entry.FileHeader
		out, err := z.CreateHeader(&header)
		if err != nil {
			return err
		}
		if _, err = out.Write(text); err != nil {
			return err
		}
	}
	root, err := textPackOpenRoot(work)
	if err != nil {
		return err
	}
	defer root.Close()
	var staged *os.Root
	if len(downloads) > 0 {
		staged, err = textPackOpenRoot(stage)
		if err != nil {
			return err
		}
		defer staged.Close()
	}
	for _, name := range names {
		h := zip.FileHeader{Name: name, Method: zip.Store}
		h.SetMode(0600)
		w, err := z.CreateHeader(&h)
		if err != nil {
			return err
		}
		local := filepath.FromSlash(name)
		base, handle := work, root
		if tmp, ok := downloads[name]; ok {
			base, handle, local = stage, staged, tmp
		}
		if err := textPackNoLinks(filepath.Join(base, local)); err != nil {
			return err
		}
		err = withTextPackRootFile(handle, local, maxImportedImageSize, func(f *os.File, size int64) error {
			asset := assets[name]
			if size != asset.size {
				return textPackError("BUNDLE_ASSET_CONFLICT")
			}
			sum, err := copyHashed(w, f, size, buf)
			if err == nil && sum != asset.sum {
				return textPackError("BUNDLE_ASSET_CONFLICT")
			}
			return err
		})
		if err != nil {
			return err
		}
	}
	return z.Close()
}
