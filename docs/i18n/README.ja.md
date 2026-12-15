<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>手元の Markdown を読み、印を付け、その場で編集。</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="../../README.en.md">English</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">ダウンロード</a> · <a href="../../CHANGELOG.md">変更履歴</a> · <a href="../../screenshots/README.md">画面例</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">問題を報告</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite は Go と Wails で開発したデスクトップ用の Markdown ビューアー兼エディターです。プロジェクトフォルダーを開き、ファイル名や本文からメモを検索できます。読んでいる途中で書き直したくなったら `Ctrl / ⌘ + E` で編集を開始。アカウント登録もクラウドへの取り込みも不要です。

## このバージョンの新機能 · v3.4.0

段落の先頭の字下げと段落間隔は、この端末での表示にのみ反映されます。段落の配置は文書に保存されます。複数の段落やリストにまたがるハイライト、表の右クリックによる行・列の挿入に対応しました。閲覧画面のメニューから別の文書を並べて開けるほか、大きな TextPack の保存状態も確認できます。

## ダウンロード

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Windows 版と macOS 版は未署名のため、初回起動時に警告が表示される場合があります。公式サイトからダウンロードしてください。

## はじめに

1. `.md` または `.txt` ファイルを開き、右側の目次で見出しを検索して目的の節へ移動します。文字を選んで自分用のマーカーを付けても、元の文書は変わりません。
2. ライブ編集では段落や表を直接編集できます。記法を確認するにはソース表示に切り替え、プレビューを並べます。保存は `Ctrl / ⌘ + S` です。
3. 閲覧画面で「More → Read alongside…」からもう一つの文書を開きます。左右は別々にスクロールできます。右側は閲覧専用で、エクスポートには含まれません。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="段落と表のライブ編集（v3.0.0 の例）">
</picture>

## 主な機能

- **文書と画像** — TextPack と TextBundle を直接開いて保存できます。画像を `assets` フォルダーにまとめて Markdown と一緒に書き出すこともできます。パッケージ作成時に外部の画像は自動取得しません。
- **図表と数式** — 41 種類の図表と 95 個の数式テンプレートを用意。Mermaid、ECharts、LaTeX、化学式に対応しています。
- **エクスポート** — DOCX、HTML、PDF、縦長の PNG/JPEG 画像に対応。EPUB や ODT などの形式には、端末に Pandoc をインストールする必要があります。

## プライバシーと通信

閲覧、編集、数式の描画は端末内で行います。AI 翻訳は選択した内容を設定済みのサービスに送り、中国語（簡体字）に翻訳します。画像のアップロード、外部リソースの読み込み、更新の確認には通信が必要です。匿名の日次利用集計は、任意のエラー報告とは別に行われます。

## 開発と貢献

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[ビルドとテスト](../../docs/testing.md) · [貢献ガイド](../../CONTRIBUTING.md) · [セキュリティポリシー](../../SECURITY.md)

使い方 · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
