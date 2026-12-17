package desktop

import (
	"errors"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
)

// This advisory scan is deliberately limited to common local Markdown destinations.
// Report only filenames and line numbers, never the contents of unrelated notes.
type RenameReference struct {
	File string `json:"file"`
	Line int    `json:"line"`
}
type RenameImpact struct {
	References []RenameReference `json:"references"`
	Partial    bool              `json:"partial"`
}

var markdownDestination = regexp.MustCompile(`(?:\]\([ \t]*|^[ \t]{0,3}\[[^\]]+\]:[ \t]*)(?:<([^>]+)>|((?:\\.|[^\s()\\]|\([^()]*\))+))`)
var inlineCodeSpan = regexp.MustCompile("`[^`]*`")

func linksToDocument(line, source, target string) bool {
	if !strings.Contains(line, "]") {
		return false
	}
	if strings.ContainsRune(line, 96) {
		line = inlineCodeSpan.ReplaceAllString(line, " ")
	}
	for _, match := range markdownDestination.FindAllStringSubmatch(line, -1) {
		dest := match[1] + match[2]
		if at := strings.IndexAny(dest, "?#"); at >= 0 {
			dest = dest[:at]
		}
		dest, err := url.PathUnescape(dest)
		if err != nil || dest == "" || strings.ContainsAny(dest, ":\x00") {
			continue
		}
		dest = strings.NewReplacer("\\(", "(", "\\)", ")", "\\ ", " ").Replace(dest)
		if filepath.IsAbs(dest) || strings.HasPrefix(filepath.ToSlash(dest), "/") {
			continue
		}
		if sameFilesystemPath(filepath.Join(filepath.Dir(source), filepath.FromSlash(dest)), target) {
			return true
		}
	}
	return false
}

func (a *App) InspectRenameReferences(path string) (RenameImpact, error) {
	result := RenameImpact{References: []RenameReference{}}
	prefs, err := a.readPreferences()
	if err != nil {
		return result, err
	}
	root := prefs.ExplorerRoot
	if !localLibraryPath(root) || !localLibraryPath(path) || !workspaceRegularPath(root, path) {
		return result, errors.New("LIBRARY_FOLDER_CHANGED")
	}
	query := WorkspaceQuery{Root: root, Query: filepath.Base(path)}
	_, skipped, limited, err := a.scanWorkspace(query, 2*1024*1024, func(file FolderFile, body string) bool {
		if sameFilesystemPath(path, file.Path) || strings.EqualFold(filepath.Ext(file.Path), ".txt") {
			return true
		}
		fence := ""
		number := 0
		for line := range strings.SplitSeq(body, "\n") {
			number++
			trimmed := strings.TrimSpace(line)
			if fence != "" {
				if strings.HasPrefix(trimmed, fence) && strings.Trim(trimmed, fence[:1]) == "" {
					fence = ""
				}
				continue
			}
			if strings.HasPrefix(trimmed, "~~~") || strings.HasPrefix(trimmed, "\x60\x60\x60") {
				fence = trimmed[:len(trimmed)-len(strings.TrimLeft(trimmed, trimmed[:1]))]
				continue
			}
			if linksToDocument(line, file.Path, path) {
				result.References = append(result.References, RenameReference{file.RelativePath, number})
				if len(result.References) >= 100 {
					return false
				}
			}
		}
		return true
	})
	result.Partial = limited || skipped > 0
	return result, err
}
