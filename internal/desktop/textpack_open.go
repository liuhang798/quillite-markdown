package desktop

import (
	"archive/zip"
	"bufio"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"os"
	"path"
	"path/filepath"
	"strings"

	"golang.org/x/text/encoding"
	"golang.org/x/text/transform"
)

// The reader receipt only needs the body and a validated recovery workspace.
// Do not materialise either the entire archive or a map of every attachment.
type textPackIndex struct {
	file        *os.File
	size, total int64
	snapshot    editableBundleSnapshot
	archive     *zip.Reader
	digests     map[string]string
}

func copyHashed(dst io.Writer, src io.Reader, size int64, buf []byte) (string, error) {
	h := sha256.New()
	if dst != nil {
		dst = io.MultiWriter(dst, h)
	} else {
		dst = h
	}
	n, err := io.CopyBuffer(dst, io.LimitReader(src, size+1), buf)
	if err != nil {
		return "", err
	}
	if n != size {
		return "", textPackError("TEXTPACK_CHANGED")
	}
	return hex.EncodeToString(h.Sum(nil)), nil
}

func withTextPackIndex(source string, use func(*textPackIndex) error) error {
	absolute, err := filepath.Abs(filepath.Clean(source))
	if err != nil {
		return err
	}
	if err := textPackNoLinks(absolute); err != nil {
		return err
	}
	root, err := textPackOpenRoot(filepath.Dir(absolute))
	if err != nil {
		return err
	}
	defer root.Close()
	return withTextPackRootFile(root, filepath.Base(absolute), textPackMaxBytes, func(f *os.File, size int64) error {
		z, err := zip.NewReader(f, size)
		if err != nil {
			return textPackError("TEXTPACK_INVALID: invalid ZIP")
		}
		buf := make([]byte, 64*1024)
		revision, err := copyHashed(nil, io.NewSectionReader(f, 0, size), size, buf)
		if err != nil {
			return err
		}
		idx := &textPackIndex{file: f, size: size, archive: z, digests: map[string]string{}}
		layout := map[string][]byte{}
		if len(z.File) > textPackMaxEntries {
			return textPackError("TEXTPACK_LIMIT")
		}
		prefix := ""
		for _, e := range z.File {
			if e.Name == "info.json" {
				prefix = ""
				break
			}
			if strings.Count(e.Name, "/") == 1 && strings.HasSuffix(e.Name, ".textbundle/info.json") {
				prefix = strings.TrimSuffix(e.Name, "info.json")
			}
		}
		seenText := false
		err = visitEditableArchive(z, func(e *zip.File) error {
			r, err := e.Open()
			if err != nil {
				return err
			}
			defer r.Close()
			n := int64(e.UncompressedSize64)
			idx.total += n
			name := path.Base(e.Name)
			if e.Name == prefix+name && (name == "info.json" || strings.HasPrefix(name, "text.")) {
				if strings.HasPrefix(name, "text.") {
					if seenText {
						return textPackError("TEXTPACK_INVALID: ambiguous text")
					}
					seenText = true
				}
				data, err := textPackReadSized(r, n, textPackFileLimit(e.Name))
				if err != nil {
					return err
				}
				layout[e.Name] = data
				idx.digests[e.Name] = documentRevision(data)
			} else {
				layout[e.Name] = nil
				sum, err := copyHashed(nil, r, n, buf)
				if err != nil {
					return err
				}
				idx.digests[e.Name] = sum
			}
			return nil
		})
		if err != nil {
			return err
		}
		parsed, err := parseTextBundleLayout(layout, true)
		if err != nil {
			return err
		}
		idx.snapshot = editableBundleSnapshot{SourcePath: absolute, Kind: "textpack", Revision: revision, Content: parsed.Content, TextEntry: parsed.TextEntry,
			Files: map[string][]byte{parsed.TextEntry: layout[parsed.TextEntry]}}
		return use(idx)
	})
}

func writeCheckedBundleStream(name string, r io.Reader, size int64, expected string, buf []byte) error {
	if err := textPackNoLinks(filepath.Dir(name)); err != nil {
		return err
	}
	f, err := os.OpenFile(name, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
	if err != nil {
		return err
	}
	sum, err := copyHashed(f, r, size, buf)
	if err == nil && sum != expected {
		err = textPackError("TEXTPACK_CHANGED")
	}
	if err == nil {
		err = f.Sync()
	}
	if e := f.Close(); err == nil {
		err = e
	}
	return err
}

func (idx *textPackIndex) unpack(dir, work string) error {
	buf := make([]byte, 64*1024)
	if err := writeCheckedBundleStream(filepath.Join(dir, "base.textpack"), io.NewSectionReader(idx.file, 0, idx.size), idx.size, idx.snapshot.Revision, buf); err != nil {
		return err
	}
	for _, e := range idx.archive.File {
		if strings.HasSuffix(e.Name, "/") {
			continue
		}
		target := filepath.Join(work, filepath.FromSlash(e.Name))
		if err := os.MkdirAll(filepath.Dir(target), 0700); err != nil {
			return err
		}
		r, err := e.Open()
		if err != nil {
			return err
		}
		err = writeCheckedBundleStream(target, r, int64(e.UncompressedSize64), idx.digests[e.Name], buf)
		closeErr := r.Close()
		if err != nil {
			return err
		}
		if closeErr != nil {
			return closeErr
		}
	}
	return nil
}

type bundleAssetDigest struct {
	size int64
	sum  string
}

// Raster type detection uses at most 512 bytes. Keep the legacy SVG rules
// (XML root, no directive, valid UTF-8 including trailing data) without
// materializing the entire file just to fingerprint a workspace.
func checkedWorkspaceImage(f *os.File, size int64, buf []byte) (string, error) {
	if size <= 0 || size > maxImportedImageSize {
		return "", textPackError("BUNDLE_ASSET_CONFLICT")
	}
	// Validate exactly the stream being hashed, not a second read of the path.
	src := &io.LimitedReader{R: f, N: size + 1}
	h := sha256.New()
	r := bufio.NewReader(io.TeeReader(src, h))
	head, err := r.Peek(int(min(size, 512)))
	if err != nil {
		return "", err
	}
	if textPackRasterType(head) == "" {
		r = bufio.NewReader(transform.NewReader(r, encoding.UTF8Validator))
		if _, err := textPackSVGRoot(r); err != nil {
			return "", err
		}
	}
	if _, err = io.CopyBuffer(io.Discard, r, buf); err != nil {
		return "", err
	}
	if src.N != 1 {
		return "", textPackError("TEXTPACK_CHANGED")
	}
	return hex.EncodeToString(h.Sum(nil)), nil
}

// A regular open may reuse only a clean published workspace. Save/recovery
// may also include checked, as-yet unpublished assets in this same session.
func (idx *textPackIndex) workspaceAssets(m bundleSessionManifest, dir string, includeNew bool) (map[string]bundleAssetDigest, error) {
	if m.BaseRevision != idx.snapshot.Revision || m.BaseArchiveHash != m.BaseRevision || m.TextEntry != idx.snapshot.TextEntry {
		return nil, textPackError("BUNDLE_SESSION_CHANGED")
	}
	assets := strings.TrimSuffix(m.TextEntry, path.Base(m.TextEntry)) + "assets/"
	for name, sum := range m.CommittedAssets {
		if _, exists := idx.digests[name]; exists || !strings.HasPrefix(name, assets) || !validBundleRevision(sum) {
			return nil, textPackError("BUNDLE_ASSET_CONFLICT")
		}
	}
	buf := make([]byte, 64*1024)
	count := 0
	added := map[string]bundleAssetDigest{}
	err := visitTextBundleHandles(filepath.Join(dir, "work"), nil, func(name string, f *os.File, size int64) error {
		want, ok := idx.digests[name]
		if !ok {
			want, committed := m.CommittedAssets[name]
			if !strings.HasPrefix(name, assets) || (!committed && !includeNew) {
				return textPackError("BUNDLE_SESSION_CHANGED")
			}
			got, err := checkedWorkspaceImage(f, size, buf)
			if err != nil {
				return textPackError("BUNDLE_SESSION_CHANGED")
			}
			if committed && got != want {
				return textPackError("BUNDLE_ASSET_CONFLICT")
			}
			added[name] = bundleAssetDigest{size, got}
			return nil
		}
		got, err := copyHashed(nil, f, size, buf)
		if err != nil {
			return err
		}
		if got != want {
			return textPackError("BUNDLE_SESSION_CHANGED")
		}
		count++
		return nil
	})
	if err != nil {
		return nil, err
	}
	if count != len(idx.digests) {
		return nil, textPackError("BUNDLE_SESSION_CHANGED")
	}
	for name := range m.CommittedAssets {
		if _, ok := added[name]; !ok {
			return nil, textPackError("BUNDLE_ASSET_CONFLICT")
		}
	}
	return added, nil
}

func (idx *textPackIndex) cleanWorkspace(m bundleSessionManifest, dir string) error {
	_, err := idx.workspaceAssets(m, dir, false)
	return err
}

func (a *App) openIndexedTextPack(source string) (*Document, error) {
	var doc *Document
	err := withTextPackIndex(source, func(idx *textPackIndex) error {
		snap := &idx.snapshot
		entries, _ := os.ReadDir(a.bundleWorkspaceRoot())
		for _, e := range entries {
			m, dir, err := a.bundleManifest(e.Name())
			if err != nil || m.Kind != "textpack" || !sameFilesystemPath(m.SourcePath, snap.SourcePath) || m.CurrentRevision != snap.Revision {
				continue
			}
			published := true
			for name, sum := range m.CommittedAssets {
				if idx.digests[name] != sum {
					published = false
					break
				}
			}
			if !published {
				continue
			}
			base := filepath.Join(dir, "base.textpack")
			if m.BaseArchiveHash == snap.Revision {
				if err = textPackNoLinks(base); err == nil {
					err = checkDocumentRevisionWithLimit(base, snap.Revision, textPackMaxBytes)
				}
				if err == nil {
					err = idx.cleanWorkspace(m, dir)
				}
			} else {
				err = withTextPackIndex(base, func(original *textPackIndex) error { return original.cleanWorkspace(m, dir) })
			}
			if err == nil {
				doc = bundleDocumentReceipt(&bundleSession{manifest: m, dir: dir}, snap.Content, snap.Revision)
				return nil
			}
		}
		s, err := a.createBundleSession(snap, snap.Revision, idx.size+idx.total, idx.unpack)
		if err != nil {
			return err
		}
		doc = bundleDocumentReceipt(s, snap.Content, snap.Revision)
		return nil
	})
	if err != nil {
		return nil, err
	}
	return doc, nil
}
