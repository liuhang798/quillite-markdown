<div align="center">

  <img src="../../build/appicon.png" width="84" alt="輕閱 Markdown">
  <h1>輕閱 Markdown</h1>
  <p><strong>在同一個視窗閱讀、標註與編輯本機的 Markdown 檔案。</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <strong>繁體中文</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">官網下載</a> · <a href="../../CHANGELOG.md">更新紀錄</a> · <a href="../../screenshots/README.md">介面截圖</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">回報問題</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

輕閱是以 Go 和 Wails 開發的桌面閱讀器與編輯器。開啟專案資料夾後，可以依檔名或內文搜尋筆記。讀到需要修改的地方，按 `Ctrl / ⌘ + E` 就能編輯。無須註冊帳號，也不用將文件匯入雲端。

## 本版新功能 · v3.4.0

首行縮排和段落間距只影響本機顯示，段落對齊則會儲存在文件中。螢光標記可以橫跨段落和清單，在表格上按右鍵即可插入列或欄。閱讀時可從「更多」選單開啟另一份文件對照，儲存大型 TextPack 時也能查看儲存狀態。

## 下載

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Windows 和 macOS 安裝程式尚未使用正式憑證簽署，首次開啟時系統可能顯示警告。請從官網下載。

## 快速入門

1. 開啟 `.md` 或 `.txt` 檔案，在右側目錄搜尋標題並跳到指定章節。選取文字即可加上私人標註，不會更動原文。
2. 使用即時渲染直接編輯段落和表格，或切換到原始碼模式並開啟分欄預覽，對照 Markdown 標記。按 `Ctrl / ⌘ + S` 儲存。
3. 在閱讀頁選擇「更多 → 對照閱讀…」，再開啟第二份文件。兩欄可以分別捲動，右欄僅供閱讀，不會一併匯出。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/dark/04-live-editor.png">
  <img src="../../screenshots/04-live-editor.png" alt="即時編輯段落和表格（v3.0.0 範例）">
</picture>

## 常用功能

- **文件與圖片** — 直接開啟及儲存 TextPack 和 TextBundle，或匯出 Markdown 檔案與 `assets` 圖片資料夾。打包時不會自動下載網路圖片。
- **圖表與公式** — 提供 41 種圖表和 95 個公式範本，支援 Mermaid、ECharts、LaTeX 及化學式。
- **匯出** — 可匯出 DOCX、HTML、PDF 或 PNG/JPEG 長圖。EPUB、ODT 等延伸格式需在本機安裝 Pandoc。

## 隱私與網路連線

閱讀、編輯與公式排版都在本機完成。AI 翻譯會將選取的內容傳送給設定的服務，譯文為簡體中文。上傳圖片、載入網路資源和檢查更新需要連線。匿名每日活躍統計與可選的錯誤回報分開運作。

## 開發與貢獻

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[建置與測試](../../docs/testing.md) · [貢獻指南](../../CONTRIBUTING.md) · [安全性政策](../../SECURITY.md)

使用手冊 · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
