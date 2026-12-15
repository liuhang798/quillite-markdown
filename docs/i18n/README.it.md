<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Leggi, annota e modifica i file Markdown locali in un’unica finestra.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <strong>Italiano</strong> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Scarica</a> · <a href="../../CHANGELOG.md">Cronologia delle modifiche</a> · <a href="../../screenshots/README.md">Schermate</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Segnala un problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite è un’applicazione desktop sviluppata con Go e Wails per leggere e modificare file Markdown. Apri la cartella di un progetto, cerca gli appunti per nome o contenuto e premi `Ctrl / ⌘ + E` per modificare il testo che stai leggendo. Non serve un account e non devi caricare i documenti sul cloud.

## Novità · v3.4.0

Il rientro della prima riga e la spaziatura tra paragrafi cambiano solo la visualizzazione locale. L’allineamento viene salvato nel documento. Ora puoi evidenziare il testo anche su più paragrafi ed elenchi e inserire righe o colonne con un clic destro sulla tabella. Il menu di lettura permette di affiancare un secondo documento. La barra di stato indica se il salvataggio di un file TextPack di grandi dimensioni è ancora in corso.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Le versioni per Windows e macOS non sono firmate digitalmente. Al primo avvio il sistema potrebbe mostrare un avviso. Scarica il programma di installazione dal sito ufficiale.

## Primi passi

1. Apri un file `.md` o `.txt` e cerca un titolo nell’indice a destra per passare alla sezione desiderata. Seleziona il testo per aggiungere un’annotazione privata senza modificare l’originale.
2. Modifica paragrafi e tabelle direttamente nella vista formattata o passa al codice sorgente con anteprima affiancata per controllare la sintassi Markdown. Salva con `Ctrl / ⌘ + S`.
3. In modalità lettura scegli More → Read alongside… per aprire un secondo documento. I due riquadri scorrono in modo indipendente. Quello di destra è di sola lettura e non viene esportato.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Modifica diretta di paragrafi e tabelle (esempio della v3.0.0)">
</picture>

## Funzioni principali

- **Documenti e immagini** — Apri e salva direttamente i documenti TextPack e TextBundle oppure esporta il file Markdown con le immagini nella cartella `assets`. La creazione del pacchetto non scarica automaticamente le immagini remote.
- **Grafici e formule** — Scegli tra 41 tipi di grafici e diagrammi e 95 modelli di formule. Sono supportati Mermaid, ECharts, LaTeX e la notazione chimica.
- **Esportazione** — Salva in DOCX, HTML o PDF oppure crea un’immagine PNG/JPEG dell’intero documento. Per EPUB, ODT e altri formati aggiuntivi devi installare Pandoc sul computer.

## Privacy e rete

La lettura, la modifica e la visualizzazione delle formule avvengono in locale. La traduzione con IA invia il contenuto selezionato al servizio configurato e lo traduce in cinese semplificato. Il caricamento di immagini, le risorse online e la ricerca di aggiornamenti richiedono una connessione. Il conteggio giornaliero anonimo degli utenti attivi è indipendente dall’invio facoltativo dei rapporti di errore.

## Sviluppo e contributi

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Compilazione e test](../../docs/testing.md) · [Come contribuire](../../CONTRIBUTING.md) · [Politica di sicurezza](../../SECURITY.md)

Guide all’uso · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
