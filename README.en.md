<div align="center">

  <img src="build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Read, annotate and edit local Markdown files in one window.</strong></p>
  <p><a href="README.md">简体中文</a> · <strong>English</strong> · <a href="docs/i18n/README.zh-TW.md">繁體中文</a> · <a href="docs/i18n/README.ja.md">日本語</a> · <a href="docs/i18n/README.ko.md">한국어</a> · <a href="docs/i18n/README.es.md">Español</a> · <a href="docs/i18n/README.fr.md">Français</a> · <a href="docs/i18n/README.de.md">Deutsch</a> · <a href="docs/i18n/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/i18n/README.it.md">Italiano</a> · <a href="docs/i18n/README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Download</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="screenshots/README.md#english">Screenshots</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Report an issue</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite is a desktop reader and editor built with Go and Wails. Open a project folder, find notes by filename or content, then press `Ctrl / ⌘ + E` to edit what you’re reading. No account or cloud import required.

## What’s new · v3.5.0

Choose from 11 interface languages. Resume reading where you left off, add private notes to highlights and export them separately. Pin the outline while editing, jump straight to search matches and right-click to delete rows or columns in smoother-scrolling tables.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

The Windows and macOS builds are unsigned. Your system may show a warning the first time you open the app. Download the installer from the official site.

## Quick start

1. Open a `.md` or `.txt` file. Search the outline on the right to jump to a section. Select text to add a private highlight without changing the file.
2. Edit paragraphs and tables directly in live mode, or switch to source mode with a split preview to see the markup. Press `Ctrl / ⌘ + S` to save.
3. In reading mode, choose More → Read alongside… and open a second file. Scroll each pane independently. The right pane is read-only and excluded from exports.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/readme/en/dark/04-live-editor.png">
  <img src="screenshots/readme/en/04-live-editor.png" alt="Live editing of paragraphs and a table (v3.5.0 example)">
</picture>

## Features

- **Documents and images** — Open and save TextPack and TextBundle files directly, or export Markdown with an `assets` folder. Packaging does not fetch remote images.
- **Charts and equations** — Choose from 41 diagram and chart types and 95 formula templates, with support for Mermaid, ECharts, LaTeX and chemical notation.
- **Export** — Save as DOCX, HTML, PDF or a full-length PNG/JPEG. EPUB, ODT and other extended formats require a local installation of Pandoc.

## Privacy and network access

Reading, editing and math rendering run locally. AI translation sends the selected content to your configured provider and translates it into Simplified Chinese. Image uploads, online resources and update checks use the network. Anonymous daily activity counts are independent of optional error reporting.

## Development and contributions

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](LICENSE)

[Build and test](docs/testing.md) · [Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md)

User guides · [简体中文](README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](README.en.md#user-guide)

## User guide

### Reading, comparison and attachments

If Markdown hits the parser's stack limit, the reader shows the complete source without changing the file. In the editor outline, a heading that hits this limit is shown as text; other headings keep their formatting. Simple clipboard SVG drawings paste as PNG. To keep a vector original, save the SVG as a file and insert it using local attachments.

If the entire outline reaches its parser limit, the outline is temporarily unavailable but you can still edit. Returning to the window does not let a delayed disk read replace newer edits or saves. Missing files and denied read access have separate notices.

Back to top moves to the right edge when the outline is collapsed and makes room for it again when expanded.

The next launch restores a normal or maximized window; the first launch keeps its default size. Opening another document keeps the current window layout. Switching documents while an export is preparing cancels it so the file name and content cannot come from different documents.

**Table images:** click a non-linked image in reading mode to zoom, use **Actual size** to inspect details and press Esc to return. In live editing, use the image controls to view or resize just that image. Keep its aspect ratio or undo a size change; viewing never modifies the file.

**Read alongside:** open a document, then choose **More → Read alongside…** in the reader and pick a second file. You can also right-click a file in Recent, Favorites or Explorer and choose **Read alongside on the right**. The reference loads only after selection. Scroll independently and drag the divider (or focus it and use the arrow keys). The reference is read-only and excluded from saves, prints and exports. Close it with × to restore the previous outline and layout.

**Reading translation:** right-click **Translate selection** to send just the selection to your configured AI service and read the Simplified Chinese translation alongside the original. For sections or the whole document, use **Translate side by side** and confirm before sending. Stop, resume or retry failed sections only. Copy the result or save a new `name.zh-CN.md` beside the original to keep relative attachments working; the source is never overwritten and attachments are not copied. A standalone chapter keeps the reference links, images and footnotes it uses. Formulas and footnote definitions remain in their original form and are not sent to the AI service.

Place a standalone raw `<svg>…</svg>` in Markdown to show artwork in reading, split preview and live editing. Use `width` and `viewBox` for its intended width and aspect ratio. Use a fenced code block to show the source instead.

Dark mode is restored before first paint. Linux waits for page readiness before showing the window; Linux/Windows startup activation requests wait for the initial show to finish. macOS retains native window behavior and follows system appearance at launch.

### Installation and updates

- **[qm.ssssa.cn](https://qm.ssssa.cn/)** is the official website and the app's only update/download channel. GitHub retains source code, release records and build assets.
- Windows installation shows the final destination before confirmation. A custom ordinary folder is treated as a parent for a dedicated product directory. Upgrades reuse only a validated installation directory; uninstalling preserves user documents.
- Formal Windows Authenticode / Apple Developer ID certificates are not configured. SmartScreen or Gatekeeper may display warnings. Updates or file access may require authorization depending on the operating system; a prompt-free experience is not guaranteed.
- Windows and macOS support in-app downloading, verification and updates. V3.0.0 users can check for updates to V3.5.0; use the full official installer when an update cannot be applied safely. **Replacing a release under the same version does not trigger a newer-version notification**.
- New releases appear in a banner without opening a dialog automatically. Dismiss the banner to pause automatic reminders for seven days; manual checks are still available. Open it to see missed-version notes and use **Update now** when supported, or open the official download link.

### Editing and saving

Leaving the editor restores your earlier reading position. Quillite also remembers positions locally for up to 100 documents and resumes unchanged files. Renaming a file in the editor also preserves its reading position.

Open the outline with the top-right arrow and click the pin to keep it on the right. Drag the divider to resize it. The outline stays open after jumps, switches to a drawer in narrow windows and docks again when widened.

Click a sidebar excerpt to jump to the match. Filter Highlights by color or text to revisit a passage. Narrow windows keep common tools visible and group other commands under More formats.

Highlight text in tables, code and links. You can also highlight table headers, text across cells, HTML prose and expanded details. Mixed selections skip formulas, diagrams and collapsed content but keep the surrounding text. Review highlights by section, add private notes, copy selected excerpts or export all notes to a separate Markdown file. Regular exports and printing omit annotations. Sidebar search includes unsaved edits to the current file. Click “…” for more matches. Use `Alt + ← / →` to go back or forward while reading.

Before renaming, Quillite checks common relative links in the open Explorer folder without rewriting them. Document safety shows package recovery storage and lets you save valid recovery copies with their attachments.

1. Choose Open document to read a file, or New document to start editing. Ctrl / ⌘ + S saves directly to the displayed location, including new and autosaved documents. Use Save As or Ctrl / ⌘ + Shift + S to choose a different name or folder.
2. Use Live editing / Source at the lower right of the editor header. The table below describes explicit mode actions.
3. Insert tables, images, equations or charts from the toolbar; additional actions move into More formatting when space is limited.
4. Press `Ctrl + S` (`⌘ + S` on macOS). Autosave runs every 10 seconds while editing, but pauses automatic overwriting when external changes require conflict resolution.
5. Choose Export document for output options. The home screen and lower sidebar provide chart, equation and formatting examples.

Local Markdown/text links resolve against the current file's directory and open inside the app, including Unicode, spaces, parent directories and section anchors. Web links still use the default browser; missing targets leave the current document open.

| Action | Editing area | Split preview |
|---|---|---|
| Click Live editing | Edit rendered Markdown directly | Closes automatically for full-width editing |
| Click Source | Show Markdown syntax; long Base64 image payloads still use compact labels | Opens automatically in the remembered orientation |
| Click Restore preview or the preview close button | Keep the current editing mode | Open or close independently; subsequent typing preserves this choice |
| Press `Ctrl / ⌘ + E` | Switch between editing and the full reading preview | Separate from the Live editing / Source control |

If you click a mode while an input method is composing, the editor waits for the candidate to be committed or cancelled, then switches automatically.

Click the blank line below a rendered table to continue editing the document. Typing keeps the blank line required to separate the table from prose.

In live editing, an image loading above the active line does not push the caret out of view.

The split preview keeps space for unchanged local images during text edits. When the image count or column width changes, it uses the new layout instead of reusing the old size.

For regular Markdown, click Insert video beside the image icon (under More formats when space is limited). Choose or drop an MP4 or WebM in Local file, or paste a direct HTTPS video URL in Online link, then select Insert video. You can also drop a local video directly into the editor. Relative paths are preferred; files outside the document folder can be referenced for this session or explicitly copied to `assets`. Videos load only on click in reading, split preview, and live editing. Each standalone live-editor card can expose its source without switching the whole editor. Unrelated edits preserve playback state, position, and volume. Playback depends on the system's codecs; use the system player if a local clip cannot play inline. Insert platform pages as ordinary links. Simple Typora-style `<video src>` references are recognized, and exports do not collect videos.

Live editing reuses existing layout where possible. Moving to the next cell after editing plain text in a large table refreshes just that cell; complex formatting still uses a full table render.

Switching modes preserves content, selection and undo history. The app remembers the mode and layout; leaving and reentering editing retains manual choices. Clicking a mode button again reapplies its automatic preview behavior. Swap the split orientation or drag the divider to adjust pane widths.

## Key features

**AI model selection:** Refresh models in AI settings to select newly listed compatible models without waiting for a release. Known retirements show a date; one-click switching requires a replacement listed for the current credentials. A failed refresh does not change your selection, and an explicit model-unavailable error does not automatically resend your text.

Select text across paragraphs or list items, then right-click and choose one of eight colors. Only the selected words in each passage are highlighted. Click an individual highlight to recolor or remove it; highlighted headings have a matching dot in the sidebar outline. Highlights are stored locally by document path, never in the Markdown file, document package, printout or export. Uncertain matches after edits are offered for manual re-anchoring. Moving or renaming a file does not migrate its highlights.

Rendered exports such as Word, PDF and styled HTML stop if a local image cannot be read. Check the path, location and read permissions, then export again without reopening the document. “Package document with images” still explicitly reports missing resources without promising complete offline use.

Auto, English (US) and English (UK) are listed directly in the Spell check submenu. Click an item to select it; the current dictionary is checked, with no dropdown.

More → Spell check groups misspelling marks, dictionary language and clearing the personal dictionary. Export and Print remain in the reading-page actions (the document actions menu in narrow windows), without duplicate entries in More. Ctrl / ⌘ + P remains available.

Heading equations retain subscripts, superscripts and fractions in the reading outline, editing outline and inline `[TOC]`. Search accepts formula source text; existing section anchors and document content remain unchanged.

V3.1.0 preserves `\(...\)`, `\[...\]`, `$...$`, and `$$...$$` formulas pasted from rich text and makes formulas with escaped table pipes consistent across reading and live editing.

Mixed rich-text paste avoids nested math delimiters and can use verified alternate Markdown from the clipboard without rewriting existing files.

Live mode loads cell editors on demand when scrolling through larger or consecutive tables. Click a cell to edit inline. Regular tables retain **Edit table**; **Edit table source** opens the Markdown for large tables. Drag selections include cells skipped by the pointer. Search highlights matching text in inactive plain cells and marks the whole cell for rich content.

On Windows, refreshing a locked file retries once after a short delay and keeps the open content if the lock persists. Startup flags non-file paths. When applying an update, a version check that times out retries once and is reported separately from a download timeout.

Other occurrences of selected text use a subtle underline and are not part of the selection.

Reading-outline tracking coalesces scroll events per frame, measures only a bounded selection of headings and updates only changed active sections. Browser regressions cover the optimization; native Ubuntu behavior still needs device-level verification.

### Live-rendered and source editing

The 2026-10-30 rebuild of v3.0.2 fixes false installation-repair prompts for portable EXEs, header overlap from the sidebar opener, and preview positioning for same-line cursor moves and long code blocks. Portable updates offer manual portable EXE downloads without requiring installation. Download this same-version rebuild again; save documents and fully quit the old process before installing or launching it, so single-instance handling does not bring back the old window.

This rebuild also excludes app-owned export dialogs and backdrops from PDF system-print fallback, preserving document content and its legitimate HTML components.

The 2026-10-29 rebuild of v3.0.2 fixes editor tile traversal when rendered widgets change length, preserving document content, undo history and IME safeguards.

- Reading and editing resume at the current viewport in both directions, using source-block anchors instead of an old editing position. Unsaved content and undo history are preserved.
- A collapsible editing outline offers heading search, tree/flat views and chapter navigation. It starts closed and overlays the page without reducing editor width.
- The outline trigger has dedicated space in the rightmost header, keeping version history and preview close controls accessible in either split direction.
- Headings, prose, emphasis, lists, quotes, tasks, code and tables render in the editing area. The text-style menu offers prose and H1–H6.
- Click, select and type inside table cells and code without expanding an entire block into source. Code retains its background, and block controls appear on hover or keyboard focus.
- View source / Return to rendered view operates on individual blocks. Complex or unfinished syntax keeps an editable source fallback.
- Whole-chart selection uses a card border without stray top/left color bars; source-text highlighting and chart copy, delete and undo remain available.
- Shared undo/redo, IME input, formatting shortcuts, multiple selections, find/replace and rich-text paste from web pages or Word.
- Live editing is not a promise of full WYSIWYG support for every Markdown extension: plain text, some complex syntax and oversized prose use source fallback.

### Tables, images and attachments

- The visual table designer supports row/column changes and ordering, column alignment and widths. In-place cells can be emptied and edited again.
- In live editing, right-click a cell to insert a row above or below, insert a column on either side, or delete the current row or column. The header row and the last remaining column cannot be deleted. Each action can be undone in one step. Click outside the menu or press Esc to dismiss it. Clicking another cell lets you edit it immediately.
- Long tables keep the header visible and highlight the active row and column. Right-click a body row to duplicate it or move it up or down. Each action is undoable.
- Highlight multiple lines of prose in one edit using portable HTML `<mark>`, or toggle off a legacy `==highlight==`. Personal reading annotations remain private and do not change the document.
- Live editing also displays a single `<mark>…</mark>` pair across lines of the same paragraph. Source mode keeps the original tags and line breaks.
- Highlighting leaves formulas, code, front matter and footnote identifiers untouched. Select the full label to highlight a shortcut reference link. To remove only part of a highlight, select those words and click Highlight again; the remaining highlights and bold formatting are preserved.
- Legacy `==highlights==` across soft line breaks can also be partially cleared. Highlighting bold or italic words within a sentence preserves both styles in the reader. Toggle a full reference label again to clear its highlight without changing its target.
- Live editing preserves original layout traversal ranges when reusing replacement blocks whose lengths change, without rewriting text or undo history or automatically switching to source mode.
- Paste regular TSV or HTML text tables with empty cells, alignment and undo preserved. Unsupported merged cells or complex media tables are rejected with feedback instead of overwriting content.
- Use local attachments, online URLs, reference images or embedded Base64 images. Adjust size, alignment and image rows, including images inside tables.
- Long Base64 image payloads appear as format/size labels even in source mode. **Only their display is condensed; copying and saving preserve the complete image data.**
- Reading time and word or character counts exclude Base64 image data but still include image descriptions.
- Images default to the document's `assets` directory. Embedded storage, PicGo Cloud, local PicGo Server and PicGo CLI are optional; failed uploads fall back to the saved local attachment.
- If you used the managed PicGo CLI in an earlier v3.5.0 build, prepare it again, verify uploads, then save and enable it after installing this rebuild. Custom CLI tools and local images are unaffected.
- In v3.0.2, “Save configuration draft” keeps CLI paths and HTTP preferences offline across closing and restarting, without changing active upload settings or uploading a test image. Successfully verify uploading, then explicitly choose “Save & enable” to apply the configuration.
- v3.0.2 reduces idle waiting after managed CLI uploads and shows phases plus elapsed time; transfer speed still depends on the network and host. Successful uploads use online URLs while retaining `assets` backups. Failed uploads and images inserted before hosting was enabled keep local references; existing images are never automatically uploaded.
- In v3.0.2, PicGo CLI login checks existing authorization first and shows separate browser-authorization and validity-check phases. Closing, cancelling or timing out retains the separate profile. Use “Reauthorize / switch account” to change accounts. Login alone does not validate uploads or enable hosting; test and save explicitly.
- CLI “Verify upload settings” automatically uses a built-in test image; no image selection is needed. Success prompts you to “Save & enable”. Cancel or Escape leaves uploading disabled, with a prominent unsaved status and manual saving available while verification remains valid.
- CLI preparation shows real download bytes/percentage, stages and elapsed time. Dependency installation uses an activity indicator rather than a simulated overall percentage. Manual executable paths are in collapsed Advanced settings.
- PicGo CLI runs on demand without a background Server. “Prepare CLI automatically” downloads pinned versions from official Node.js/npm sources after confirmation, verifies them, and installs privately without changing system Node.js, PATH or npm configuration. Windows x64, macOS Intel/Apple Silicon and Linux x64 are supported; internet and several hundred MB of free space are required. Then sign in to PicGo Cloud through the CLI in your browser (a separate profile preserves existing settings), or select a trusted configured CLI `config.json`; blank reuses `~/.picgo/config.json`. Other hosts can still be configured with `picgo set` / `picgo use`. Version detection cannot enable uploading: explicitly upload the built-in test PNG, obtain a valid URL, then save within 10 minutes. The test image remains on the host until you remove it. Existing absolute CLI paths are supported, including Windows `picgo.cmd` without command arguments. Actual uploads always execute `picgo upload`; HTTPS is required by default. In v3.0.2, HTTP hosts require explicit “Allow HTTP image URLs” risk confirmation, re-verification and saving. URLs are never silently upgraded. Successful uploads insert the original URL while keeping local backups, and failures preserve local assets without retries. Existing local images are not uploaded automatically. v3.0.2 remembers prepared components independently, rediscovers them after closing settings or restarting, and recognizes complete legacy components without automatically enabling uploads.
- Portable Markdown embeds supported local images into a new copy without modifying the original or deleting attachments. Online, missing or complex references stop the export with feedback.

### 41 chart types and 95 equation templates

Charts support an enlarged viewer in reading mode, split preview and the live editor. Click **Enlarge chart**, scroll or use +/− to zoom, and drag to pan; **Fit to window** and **Actual size** reset the view. Mermaid diagrams in reading mode also open on click; data charts retain their legend interactions. Press Esc to close. Viewing does not change document content, chart configuration or export dimensions.

Gantt charts retain their schedule viewport: out-of-range today markers do not stretch the canvas or hide chart content in fitted and actual-size views.

Live editing records composition start without immediately updating the editor view or resetting the native selection. The first native input transaction adopts this state, and rendering resumes after commit. Nonessential focus, spelling, equation, image and diagram updates wait until composition ends. Nested-editor settings replay in order, and disposal cancels stale callbacks. Code blocks, cross-block input, dragging and mode switching also protect the first phonetic key. The reported macOS candidate-window interruption has been confirmed fixed by the user on their device; other OS/IME combinations still require ongoing regression testing.

Live equations no longer disappear at 300,000 document characters or stop after 256 equations. Large documents are scanned locally in a background worker, and visible equations are typeset in small batches. Choosing Live restores rendered equations; More → Equation display → Equation source and each equation's source action remain available. Source fallback for other complex blocks and equation syntax safety limits are unchanged.

- **22 Mermaid types + 19 ECharts data charts**: flowcharts, sequence diagrams, Gantt charts, mind maps, bar/line charts, pie charts, histograms, calendar heatmaps and more.
- Common types provide canvas or data-table editing; complex syntax retains source editing and preview. Flowcharts include input/output parallelograms.
- Charts render directly in the editor. Edit chart / View source updates the original engine and Markdown fence.
- **95 equation templates** cover mathematics, physics and chemistry, with visual structures, parameters, inline/display/numbered output, and local KaTeX / mhchem rendering.
- Built-in examples are organized by category. The current selector and examples define supported templates; not every advanced chart configuration can be converted to a visual form.

### Reading and document management

Choose from eight reading highlight colors: yellow, green, violet, cobalt, orange, cerise, cyan, and graphite. Highlights and heading dots use matching colors without changing the Markdown file.

The sidebar automatically remembers its last expanded or collapsed state and restores it before first paint, without extra settings or a collapse animation. Split preview follows the caret at a similar relative height; manual preview scrolling pauses following until the next editor interaction.

- Searchable, collapsible document outlines, document search, zoom, eight accent colors and light/dark themes.
- More → Interface language offers Simplified and Traditional Chinese, English, Japanese, Korean, Spanish, French, German, Brazilian Portuguese, Italian and Russian. When the window is tall enough, all options are visible without scrolling. New installations follow the system; existing selections are preserved. Search all 95 formula and 41 diagram templates by localized name. Diagrams also support English names and technical IDs. Some specialized parameter hints fall back to English. Changing the interface does not translate documents or change the AI translation target or spelling dictionary.
- Body & math settings independently control body style, equation size and four body line-spacing presets. Preview before saving or cancel to restore; inline code uses a theme-aware neutral background in reading and live editing.
- The same panel offers first-line indent (none or two characters) and paragraph spacing (compact, standard or loose). These local preferences never insert spaces or blank lines into the file.
- To save alignment in the file, place the cursor in prose or select multiple paragraphs. Open **Paragraph alignment** after **Charts** on the toolbar to align left, center, right, or clear alignment. When the toolbar is too narrow, the same actions appear in **More formats**. Undo in one step. Headings, lists, quotes, tables and code blocks are skipped. Other Markdown readers may ignore the alignment marker; the prose, emphasis and links remain regular Markdown.
  Display equations are skipped. If the editor cannot verify formula boundaries, it leaves the document unchanged and explains why.
- Editor controls for alignment, color, column widths, math and diagrams include brief notes about other viewers. Before sharing, use **More → Document tools → Check → Check document** to see which supported extensions your document uses and how often. Compatibility notes are not errors and do not change the document.
- Windows Show in Folder selects the full file path without guessing the target from same-named window titles.
- Document lists show the name without its extension on the first line and a type badge plus location on the second, distinguishing TextPack, TextBundle and ordinary Markdown. Long paths truncate without hiding the badge; hover to see complete names and paths. Actual files are never renamed.
- Recent, Favorites and a folder explorer. Recent supports pinning, ordering and `Ctrl / ⌘` multi-selection removal. `Shift + click` selects an inclusive range; `Ctrl / ⌘ + Shift + click` adds a range to the selection. Removing records does not delete files.
- Recent keeps 100 unpinned files, plus your pins. The field below the tabs searches filenames and saved text in the active list; switching tabs applies the same query to the new list. Searches stay local and do not open documents or load package attachments.
- The library and document outline share a slim scrollbar that fades when the pointer leaves and brightens on hover or keyboard navigation, without shifting list text.
- Search is case-insensitive: exact filename (extension optional), filename prefix, other filename matches, then content-only matches. Ties keep their list order. Clearing the query restores the original list and pin groups.
- **Remove from Recent** only clears a record. To move one local document to the system Trash, right-click it, choose **Delete local file…**, and confirm its full path. Separate attachments are not touched. Bulk deletion and TextBundle folders are not supported.
- Long lists render only rows near the viewport. Content matches appear in batches and can be opened before the scan finishes.
- Bulk removal uses a macOS-compatible in-app confirmation dialog from the toolbar, context menu or Delete key. Cancel preserves the selection; failures remain retryable without affecting Favorites or the unsaved document.
- Rename, Save As, history versions and crash recovery. Restored content first enters the editor and is written to disk only after saving.
- Compare disk changes with current edits, save a separate copy or merge manually instead of silently overwriting another application's changes.
- Deferred highlighting and preview optimizations for large documents. Hidden split previews stop automatic rendering and show fresh content when restored.
- Large documents no longer enter a read-only safe mode because of character count or embedded Base64 images: reading, editing, search, printing and export remain available. Marker-free prose avoids redundant parsing; offscreen prose layout and code highlighting are deferred, with lazy image loading. Printing/export explicitly load complete images. Complex large documents may still take time; opening never truncates or rewrites the source.
- Document opening shows a lightweight indicator in the reading area after 300 ms, with an additional waiting hint after 3 seconds. It reports opening, processing and displaying stages without fabricated percentages. The existing page and file list stay visible; rendering yields between stages, and switching/closing documents invalidates stale UI updates.

### Export and optional assistance

- TextPack/TextBundle use the ordinary opening, editing and saving workflow, without separate import/direct-edit modes. Open `.textpack` through **Open**; drag in a TextBundle, select its `.textbundle` directory through **Open folder**, or enter the package in the file picker and select its text document. Ctrl/Command+S and 10-second autosave update the current original package.
- While the original package is being saved, the editor shows “Saving package…”. You can keep typing; if the write finishes with newer edits still in the editor, the status tells you they still need saving.
- If you type during preparation and the manual save stops before writing, you are asked to save again. The status is also visible in reading mode and tells you when a previous document is still being saved.
- Package previews load nearby images first and reuse reads. Local `srcset` candidates retain a valid `src` fallback on high-DPI screens; print/export materializes offscreen images. TextPack saves and crash recovery stream package data and preserve attachments, metadata and conflict checks.
- Document Check looks for images inside the package, including attachments added during the current edit. In the reader or split preview, grant access next to a blocked online image to refresh it in the instant editor as well. Select multiple local files or paste multiple images supplied by the clipboard (up to 32 per action); they are inserted in order with a single undo step.
- The Windows installer registers the TextPack icon, double-click command and Open With candidate; replacing the editor executable alone does not update these system registrations, so run the new installer. Portable users can explicitly choose **More → Set as default MD app** to register candidates and open Windows Settings. Registration never runs automatically at startup or forcibly replaces a chosen default application.
- **Save As** offers Markdown, TextBundle and TextPack, plus **Plain text** for a current TXT document. It defaults to the current format and extension before opening the system location dialog. Ordinary same-format Markdown backups do not force image collection; TXT copies preserve the exact text without parsing image syntax. Cross-folder Markdown copies still rebase supported image references. Editing continues in the new copy only after success; canceling leaves the current document unchanged. Package-to-package copies retain all resources and third-party metadata without overwriting an existing target. **Markdown (with images)** in the export panel creates an ordinary `.md + assets` copy without switching the current document; **Pack document (with images)** still creates a new `.textpack`. Neither export changes the source.
- Package revisions cover text, images and metadata. External changes pause autosave and require comparison, an explicit merge or a complete copy. Unchanged ZIP entries and original `info.json` bytes are retained; directory saves safely replace only the text and create new images without deleting existing resources.
- Recovery stores the original identity and base revision; complete baselines and new assets remain in the configuration directory’s `bundle-sessions`, with no automatic cleanup. Missing originals can be recovered into complete copies, never silently recreated or overwritten. Up to 64 workspaces can use a combined total of 2 GiB. The total is checked before inserting images, too. Limits are 256 MiB per package, 64 MiB of text and 25 MiB per image. Directory saves explicitly report partial attachment publication if text commit fails, retaining recovery material.
- Online resources still require opt-in and are never downloaded automatically. Outline headings are parsed in inert containers, preventing heading images from bypassing consent when entering the editor. Local image reads stay inside the controlled workspace. Conversion preserves a single UTF-8 BOM without duplicating it on later saves. Portable Markdown, Markdown-with-images and package export/copy destinations cannot be inside the current original package or managed workspaces, and destination-directory symlinks/junctions are not followed; select the real directory directly. Direct package rename and Pandoc-based exports are not supported yet: close the document before renaming in the file manager, or export portable Markdown before using Pandoc. Ordinary rendered exports remain available.
- Version history restores Markdown text while retaining the current package’s attachments and metadata; it is not full-package historical rollback. Crash-recovery baselines and new assets are preserved separately in the durable workspace.
- Online pictures are blocked by default. Choose **Load images once** or **Always allow for this document**, or change the default and clear remembered documents in Settings. This permission does not allow network styles or charts. Normal packing never downloads external images.
- Packaging and format conversion never download remote images. Missing, outside-package and unverified resources are reported; complete offline availability is not promised. Online images require explicit loading after opening a package. Ordinary Markdown, reference, HTML `img src` and footnote images are supported; complex responsive images such as `srcset` are not supported yet. Conversions create new targets only and reject unsafe paths, links and oversized archives. To keep a picture, right-click it in a package reader or split preview and confirm the undoable replacement. For bulk conversion, choose **Export → Pack document (with images) → Save offline TextPack copy…**. Only public HTTPS raster images are fetched; failed links are retained and reported, complex responsive images are not supported, and the original document is unchanged.
- Offline saving decodes images before replacing links. Damaged images and images over the decode limits stay linked. Autosaving the same text does not interrupt a bulk export; changes to the source package by another program still stop it. Escape returns to the export panel from confirmation, or requests cancellation during a bulk download.
- Until network resources are allowed in the package-document session, charts show source and potentially network-bearing styles are disabled; ordinary image layout styles remain. Opting in restores rendering. Printing and rendered exports request permission first. This session-only policy never rewrites the source document.
- One export entry point provides Word, styled/unstyled HTML, PDF, high-resolution PNG/JPEG and portable Markdown.
- PDF prefers installed Edge / Chrome / Chromium, with system printing as fallback. Optional local Pandoc adds EPUB, RTF, ODT, LaTeX and other formats.
- Printing and rendered exports stop if a local image is corrupt. Repair or replace the file at the original path and retry without reopening the document.
- Offline English spell checking and a personal dictionary, plus document checks, folder search and preview-confirmed batch replacement.
- Optional AI editing and review use your configured provider and API key. Select the scope and confirm sending; review and undo the result. Keys use system credential storage, not documents or ordinary preferences.

## Markdown support

| Category | Main formats |
|---|---|
| Text | Bold, italic, strikethrough (`~~text~~`; single tildes stay literal in ranges like `0~200`), highlight, text color, underline, superscript/subscript, inline code |
| Structure | H1–H6, lists, tasks, quotes, rules, code blocks, tables, HTML/collapsible blocks |
| References | Links, reference links, images, footnotes, standalone `[TOC]` |
| Equations and charts | LaTeX, mhchem chemistry, `\tag{…}` numbering, Mermaid, ECharts |

Preview builds on CommonMark/GFM with extensions such as highlights and footnotes. DOMPurify sanitizes HTML; unsafe scripts and URLs are not retained as executable content. Other readers may differ in their support for colors, image layouts, equations and charts.

Quillite supports simple Chinese bold spans such as `**另一行（列）**的` without rewriting the source. Other readers may display this syntax literally.

## Privacy and network boundaries

- Ordinary reading, editing and equation rendering run locally. Online images, update checks and explicitly enabled cloud features require a network connection.
- The product improvement switch controls error reports only. When enabled, reports include path-sanitized errors, system type, version and server-resolved region. Disabling it stops error reporting.
- Anonymous daily activity reporting runs independently, at most once per installation per day, with an installation identifier, version, system type and architecture. The server stores an irreversible identifier hash and resolved region, not the source IP. Documents, names, paths, contact details and specific actions are excluded.
- Feedback sends only user-entered content, explicitly uploaded screenshots, optional contact details and app/system versions. The server records its request IP and region for administrators; the current document is not automatically attached.
- Confirmed AI requests go to the selected provider; image hosting uploads follow the chosen storage mode. Check each provider's privacy and billing policies before use.

## Screenshots

Actual V3.5.0 interface captured with sample documents. Images follow the browser's light/dark preference.

Live-rendered editing: type directly in rendered prose, lists and tables.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/readme/en/dark/04-live-editor.png">
  <img src="screenshots/readme/en/04-live-editor.png" alt="V3.5.0 live editing with full-width content, an in-place table and the Live editing / Source switch">
</picture>

| Home | Reader |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/readme/en/dark/01-home.png"><img src="screenshots/readme/en/01-home.png" alt="V3.5.0 home with chart, equation and formatting examples"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/readme/en/dark/02-reader.png"><img src="screenshots/readme/en/02-reader.png" alt="V3.5.0 reader with a searchable document outline"></picture> |

Source editing with split preview: clicking Source restores the preview, and either pane orientation is available.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/readme/en/dark/03-split-editor.png">
  <img src="screenshots/readme/en/03-split-editor.png" alt="V3.5.0 Markdown source editing beside an independent reading preview">
</picture>

The [screenshot gallery](screenshots/README.md#english) includes light and dark screenshots in all 11 languages. See Quick start for the controls.

## Development

Requires Go 1.26.11, Node.js 22, Wails 2.13 and the platform dependencies for Wails. From the repository root:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

[main.go](main.go) embeds the frontend and binds the [desktop backend](internal/desktop). For a clean checkout, follow the [test and build order](docs/testing.md); Go needs the built frontend. To produce a complete installer without publishing a release, follow [Local Windows packaging](RELEASING.md#local-windows-packaging).

## Project documentation

- [Repository layout](docs/repository-layout.md): where to find the desktop entry point, backend modules, frontend, tests and release tooling.

- [Changelog](CHANGELOG.md) · [Complete v3.0.0 record](docs/releases/3.0.0-details.md)
- [Contributing](CONTRIBUTING.md) · [Testing notes](docs/testing.md) · [Security policy](SECURITY.md)
- [AI contributor entry point](AGENTS.md) · [Maintainer handbook (Chinese)](docs/maintainer-guide.md) · [Release guide](RELEASING.md)
- [Development-branch memory optimization, print-image readiness and validation](docs/resource-lifecycle.md)
- [Website source](https://github.com/liuhang798/quillite-markdown-website)
- [MIT License](LICENSE)

Security maintenance: after upgrading, prepare, verify and save an older app-managed PicGo CLI component again. Hosting configuration and local images are preserved. Update custom CLI installations separately. Windows installers still lack Authenticode signing; patched dependencies do not certify antivirus detections as false positives.
