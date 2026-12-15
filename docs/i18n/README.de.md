<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lokale Markdown-Dateien in einem Fenster lesen, markieren und bearbeiten.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="../../README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>Deutsch</strong> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Herunterladen</a> · <a href="../../CHANGELOG.md">Änderungsprotokoll</a> · <a href="../../screenshots/README.md">Screenshots</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Problem melden</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite ist eine Desktop-App zum Lesen und Bearbeiten von Markdown, entwickelt mit Go und Wails. Öffne einen Projektordner, suche Notizen nach Dateinamen oder Inhalt und drücke `Ctrl / ⌘ + E`, um den Text direkt zu bearbeiten. Dafür brauchst du weder ein Konto noch einen Cloud-Import.

## Neuerungen · v3.4.0

Erstzeileneinzug und Absatzabstand ändern nur die lokale Ansicht. Die Absatzausrichtung wird im Dokument gespeichert. Hervorhebungen können sich über mehrere Absätze und Listen erstrecken. Per Rechtsklick fügst du Tabellenzeilen oder Spalten ein. Im Lesemenü lässt sich ein zweites Dokument daneben öffnen. Die Statusleiste zeigt an, ob eine große TextPack-Datei noch gespeichert wird.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Die Installationsdateien für Windows und macOS sind nicht digital signiert. Beim ersten Start kann eine Systemwarnung erscheinen. Lade die Dateien von der offiziellen Website herunter.

## Erste Schritte

1. Öffne eine `.md`- oder `.txt`-Datei. Suche im Inhaltsverzeichnis rechts nach einer Überschrift und springe zum Abschnitt. Private Markierungen verändern den Originaltext nicht.
2. Bearbeite Absätze und Tabellen direkt in der Live-Ansicht oder wechsle zum Quelltext mit geteilter Vorschau, um die Markdown-Syntax zu sehen. Mit `Ctrl / ⌘ + S` speicherst du die Datei.
3. Wähle im Lesemodus More → Read alongside…, um ein zweites Dokument zu öffnen. Beide Bereiche lassen sich unabhängig scrollen. Der rechte Bereich ist schreibgeschützt und wird nicht mit exportiert.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Absätze und Tabellen in der Live-Ansicht bearbeiten (Beispiel aus v3.0.0)">
</picture>

## Funktionen

- **Dokumente und Bilder** — Öffne und speichere TextPack und TextBundle direkt oder exportiere Markdown mit dem Bilderordner `assets`. Beim Erstellen eines Pakets lädt Quillite keine Bilder automatisch aus dem Netz.
- **Diagramme und Formeln** — 41 Diagrammtypen und 95 Formelvorlagen stehen zur Auswahl. Unterstützt werden Mermaid, ECharts, LaTeX und chemische Formeln.
- **Export** — Speichere das Dokument als DOCX, HTML, PDF oder als durchgehendes PNG/JPEG-Bild. Für EPUB, ODT und weitere Formate muss Pandoc lokal installiert sein.

## Datenschutz und Netzwerk

Lesen, Bearbeiten und Formelsatz erfolgen lokal. Die KI-Übersetzung sendet den ausgewählten Inhalt an den eingerichteten Dienst und übersetzt ihn ins vereinfachte Chinesisch. Bild-Uploads, Online-Inhalte und die Suche nach Updates benötigen eine Internetverbindung. Die anonyme tägliche Nutzungsstatistik ist von den optionalen Fehlerberichten unabhängig.

## Entwicklung und Mitarbeit

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Build und Tests](../../docs/testing.md) · [Mitwirken](../../CONTRIBUTING.md) · [Sicherheitsrichtlinie](../../SECURITY.md)

Handbücher · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
