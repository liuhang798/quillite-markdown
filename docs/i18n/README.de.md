<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lokale Markdown-Dateien in einem Fenster lesen, markieren und bearbeiten.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>Deutsch</strong> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Herunterladen</a> · <a href="../../CHANGELOG.md">Änderungsprotokoll</a> · <a href="../../screenshots/README.md#deutsch">Screenshots</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Problem melden</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite ist eine Desktop-App zum Lesen und Bearbeiten von Markdown, entwickelt mit Go und Wails. Öffne einen Projektordner, suche Notizen nach Dateinamen oder Inhalt und drücke `Ctrl / ⌘ + E`, um den Text direkt zu bearbeiten. Dafür brauchst du weder ein Konto noch einen Cloud-Import.

## Neuerungen · v3.5.0

Die Oberfläche ist in 11 Sprachen verfügbar. Lies an der letzten Stelle weiter, ergänze Markierungen um private Notizen und exportiere diese separat. Beim Bearbeiten kannst du die Gliederung anheften und direkt zu Suchtreffern springen. Lange Tabellen scrollen flüssiger, Zeilen und Spalten lassen sich per Rechtsklick löschen.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Die Installationsdateien für Windows und macOS sind nicht digital signiert. Beim ersten Start kann eine Systemwarnung erscheinen. Lade die Dateien von der offiziellen Website herunter.

## Erste Schritte

1. Öffne eine `.md`- oder `.txt`-Datei. Suche im Inhaltsverzeichnis rechts nach einer Überschrift und springe zum Abschnitt. Private Markierungen verändern den Originaltext nicht.
2. Bearbeite Absätze und Tabellen direkt in der Live-Ansicht oder wechsle zum Quelltext mit geteilter Vorschau, um die Markdown-Syntax zu sehen. Mit `Ctrl / ⌘ + S` speicherst du die Datei.
3. Wähle im Lesemodus Mehr → Nebeneinander lesen …, um ein zweites Dokument zu öffnen. Beide Bereiche lassen sich unabhängig scrollen. Der rechte Bereich ist schreibgeschützt und wird nicht mit exportiert.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/de/dark/04-live-editor.png">
  <img src="../../screenshots/readme/de/04-live-editor.png" alt="Absätze und Tabellen in der Live-Ansicht bearbeiten (Beispiel aus v3.5.0)">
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

## Benutzerhandbuch

### Lesen, Vergleichen und Anhänge

Wenn Markdown das Stapellimit des Parsers erreicht, zeigt der Reader die vollständige Quelle an, ohne die Datei zu ändern. In der Editor-Gliederung wird eine Überschrift, die diese Grenze erreicht, als Text angezeigt; andere Überschriften behalten ihre Formatierung. Einfache SVG-Zeichnungen aus der Zwischenablage, die als PNG eingefügt werden. Um das Original eines Vektors beizubehalten, speichern Sie die SVG-Datei als Datei und fügen Sie sie mithilfe lokaler Anhänge ein.

Wenn die gesamte Gliederung ihr Parser-Limit erreicht, ist die Gliederung vorübergehend nicht verfügbar, Sie können sie aber trotzdem bearbeiten. Wenn Sie zum Fenster zurückkehren, werden neuere Bearbeitungen oder Speicherungen nicht durch einen verzögerten Festplattenlesevorgang ersetzt. Für fehlende Dateien und verweigerten Lesezugriff gelten gesonderte Hinweise.

„Zurück nach oben“ verschiebt sich an den rechten Rand, wenn die Gliederung reduziert wird, und macht beim Erweitern wieder Platz dafür.

Beim nächsten Start wird ein normales oder maximiertes Fenster wiederhergestellt. Beim ersten Start bleibt die Standardgröße erhalten. Beim Öffnen eines anderen Dokuments bleibt das aktuelle Fensterlayout erhalten. Durch das Wechseln von Dokumenten während der Vorbereitung eines Exports wird dieser abgebrochen, sodass Dateiname und Inhalt nicht aus unterschiedlichen Dokumenten stammen können.

**Tabellenbilder:** Klicken Sie im Lesemodus auf ein nicht verknüpftes Bild, um es zu vergrößern, verwenden Sie „Originalgröße“, um Details zu überprüfen, und drücken Sie Esc, um zurückzukehren. Verwenden Sie bei der Live-Bearbeitung die Bildsteuerelemente, um nur dieses Bild anzuzeigen oder seine Größe zu ändern. Behalten Sie das Seitenverhältnis bei oder machen Sie eine Größenänderung rückgängig. Beim Betrachten wird die Datei nie verändert.

**Mitlesen:** Öffnen Sie ein Dokument, wählen Sie dann im Reader Mehr → Mitlesen… und wählen Sie eine zweite Datei aus. Sie können auch mit der rechten Maustaste auf eine Datei in „Zuletzt verwendet“, „Favoriten“ oder im Explorer klicken und rechts daneben „Lesen“ wählen. Die Referenz wird erst nach Auswahl geladen. Scrollen Sie unabhängig und ziehen Sie die Trennlinie (oder fokussieren Sie sie und verwenden Sie die Pfeiltasten). Die Referenz ist schreibgeschützt und vom Speichern, Drucken und Exportieren ausgeschlossen. Schließen Sie es mit ×, um die vorherige Gliederung und das vorherige Layout wiederherzustellen.

**Übersetzung lesen:** Klicken Sie mit der rechten Maustaste auf „Auswahl übersetzen“, um nur die Auswahl an Ihren konfigurierten KI-Dienst zu senden und die vereinfachte chinesische Übersetzung neben dem Original zu lesen. Verwenden Sie für Abschnitte oder das gesamte Dokument „Nebeneinander übersetzen“ und bestätigen Sie vor dem Senden. Nur fehlgeschlagene Abschnitte stoppen, fortsetzen oder erneut versuchen. Kopieren Sie das Ergebnis oder speichern Sie ein neues `name.zh-CN.md` neben dem Original, damit die entsprechenden Anhänge weiterhin funktionieren. Die Quelle wird niemals überschrieben. Ein eigenständiges Kapitel behält die verwendeten Referenzlinks, Bilder und Fußnoten bei. Formeln und Fußnotendefinitionen bleiben in ihrer ursprünglichen Form und werden nicht an den KI-Dienst gesendet. Anhänge werden nicht kopiert.

Platzieren Sie einen eigenständigen Roh-`<svg>…</svg>` in Markdown, um Kunstwerke beim Lesen, in der geteilten Vorschau und bei der Live-Bearbeitung anzuzeigen. Verwenden Sie `width` und `viewBox` entsprechend der vorgesehenen Breite und dem vorgesehenen Seitenverhältnis. Verwenden Sie stattdessen einen abgeschirmten Codeblock, um die Quelle anzuzeigen.

Der Dunkelmodus wird vor dem ersten Lackieren wiederhergestellt. Linux wartet auf die Bereitschaft der Seite, bevor es das Fenster anzeigt. Linux/Windows-Startaktivierungsanfragen warten auf den Abschluss der ersten Show. macOS behält das native Fensterverhalten bei und folgt dem Erscheinungsbild des Systems beim Start.

### Installation und Updates

- [qm.ssssa.cn](https://qm.ssssa.cn/) ist die offizielle Website und der einzige Update-/Download-Kanal der App. Auf GitHub finden Sie den Quellcode, den Versionsverlauf und die Build-Artefakte.
- Bei der Windows-Installation wird vor der Bestätigung das endgültige Ziel angezeigt. Ein benutzerdefinierter gewöhnlicher Ordner wird als übergeordneter Ordner für ein dediziertes Produktverzeichnis behandelt. Bei Upgrades wird nur ein validiertes Installationsverzeichnis wiederverwendet. Bei der Deinstallation bleiben Benutzerdokumente erhalten.
- Formale Windows Authenticode-/Apple Developer ID-Zertifikate sind nicht konfiguriert. SmartScreen oder Gatekeeper zeigen möglicherweise Warnungen an. Für Updates oder Dateizugriffe kann je nach Betriebssystem eine Autorisierung erforderlich sein; Ein reibungsloses Erlebnis kann nicht garantiert werden.
- Windows und macOS unterstützen In-App-Downloads, -Überprüfungen und -Updates. V3.0.0-Benutzer können nach Updates für V3.5.0 suchen; Verwenden Sie das vollständige offizielle Installationsprogramm, wenn ein Update nicht sicher angewendet werden kann. Das Ersetzen einer Version unter derselben Version löst keine Benachrichtigung über eine neuere Version aus.
- Neuerscheinungen werden in einem Banner angezeigt, ohne dass automatisch ein Dialog geöffnet wird. Schließen Sie das Banner, um die automatischen Erinnerungen für sieben Tage zu pausieren. Manuelle Prüfungen sind weiterhin möglich. Öffnen Sie es, um Hinweise zu verpassten Versionen anzuzeigen und verwenden Sie „Jetzt aktualisieren“, wenn dies unterstützt wird, oder öffnen Sie den offiziellen Download-Link.

### Bearbeiten und Speichern

Nach dem Bearbeiten kehren Sie zur bisherigen Leseposition zurück. Quillite speichert die Position für bis zu 100 Dokumente lokal und setzt die Lektüre fort, wenn die Datei unverändert ist. Auch beim Umbenennen der Datei im Editor bleibt die Leseposition erhalten.

Im Editor öffnen Sie die Gliederung über den Pfeil oben rechts und heften sie mit der Stecknadel rechts an. Ziehen Sie die Trennlinie, um die Breite anzupassen. Beim Abschnittswechsel bleibt die Gliederung offen. In schmalen Fenstern erscheint sie als Einblendung, beim Verbreitern wird sie wieder angeheftet.

Ein Klick auf einen Textauszug in der Seitenleiste führt zum Treffer. Markierungen lassen sich nach Farbe und Text filtern und direkt aufrufen. In schmalen Fenstern bleiben häufig verwendete Werkzeuge sichtbar, die übrigen sind im Formatmenü gruppiert.

Markiere Text in Tabellen, Code und Links. Auch Tabellenköpfe, Text über mehrere Zellen hinweg, HTML-Text und aufgeklappte Abschnitte lassen sich markieren. Formeln, Diagramme und eingeklappte Inhalte werden übersprungen, der übrige Text bleibt markiert. Sieh dir Markierungen nach Abschnitt an, füge private Notizen hinzu, kopiere ausgewählte Auszüge oder exportiere alle Notizen als separate Markdown-Datei. Im normalen Export und beim Drucken bleiben Anmerkungen ausgeblendet. Die Suche in der Seitenleiste berücksichtigt ungespeicherte Änderungen der aktuellen Datei. Klicke auf „…“ für weitere Treffer. Mit `Alt + ← / →` springst du beim Lesen zurück oder vor.

Vor dem Umbenennen prüft die App gängige relative Links im geöffneten Ordner, ohne sie zu ändern. Unter Dokumentsicherheit sehen Sie den Speicherbedarf der Paketwiederherstellung und können gültige Kopien mit Anhängen separat speichern.

1. Wählen Sie „Dokument öffnen“, um eine Datei zu lesen, oder „Neues Dokument“, um mit der Bearbeitung zu beginnen. Ctrl / ⌘ + S speichert direkt am angezeigten Ort, einschließlich neuer und automatisch gespeicherter Dokumente. Verwenden Sie Speichern unter oder Ctrl / ⌘ + Shift + S, um einen anderen Namen oder Ordner auszuwählen.
2. Verwenden Sie „Live-Bearbeitung/Quelle“ unten rechts in der Kopfzeile des Editors. In der folgenden Tabelle werden Aktionen im expliziten Modus beschrieben.
3. Fügen Sie Tabellen, Bilder, Gleichungen oder Diagramme über die Symbolleiste ein. Zusätzliche Aktionen werden in „Mehr Formatierung“ verschoben, wenn der Platz begrenzt ist.
4. Drücken Sie `Ctrl + S` (`⌘ + S` unter macOS). Die automatische Speicherung wird während der Bearbeitung alle 10 Sekunden ausgeführt, pausiert jedoch das automatische Überschreiben, wenn externe Änderungen eine Konfliktlösung erfordern.
5. Wählen Sie Dokument exportieren für Ausgabeoptionen. Der Startbildschirm und die untere Seitenleiste bieten Beispiele für Diagramme, Gleichungen und Formatierungen.

Lokale Markdown/Text-Links werden anhand des Verzeichnisses der aktuellen Datei aufgelöst und innerhalb der App geöffnet, einschließlich Unicode, Leerzeichen, übergeordneten Verzeichnissen und Abschnittsankern. Weblinks verwenden weiterhin den Standardbrowser; Fehlende Ziele lassen das aktuelle Dokument geöffnet.

| Aktion | Bearbeitungsbereich | Geteilte Vorschau |
|---|---|---|
| Live-Ansicht | Formatierten Markdown-Text direkt bearbeiten | Schließt sich für volle Breite |
| Quelltext | Markdown-Syntax anzeigen, lange Base64-Bilddaten als kompakte Beschriftung | Öffnet sich auf der zuletzt gewählten Seite |
| Vorschau wiederherstellen oder schließen | Bearbeitungsmodus beibehalten | Unabhängig ein- und ausblendbar, auch beim Weiterschreiben |
| `Ctrl / ⌘ + E` | Zwischen Bearbeitung und Leseansicht wechseln | Unabhängig vom Wechsel zwischen Live-Ansicht und Quelltext |

Wenn Sie beim Verfassen einer Eingabemethode auf einen Modus klicken, wartet der Editor darauf, dass der Kandidat festgeschrieben oder abgebrochen wird, und wechselt dann automatisch.

Klicken Sie auf die leere Zeile unter einer gerenderten Tabelle, um mit der Bearbeitung des Dokuments fortzufahren. Beim Tippen bleibt die Leerzeile erhalten, die erforderlich ist, um die Tabelle von der Prosa zu trennen.

Bei der Live-Bearbeitung wird die Einfügemarke nicht aus dem Sichtfeld verschoben, wenn ein Bild oberhalb der aktiven Zeile geladen wird.

Die geteilte Vorschau bietet Platz für unveränderte lokale Bilder während der Textbearbeitung. Wenn sich die Anzahl der Bilder oder die Spaltenbreite ändert, wird das neue Layout verwendet, anstatt die alte Größe wiederzuverwenden.

Klicken Sie für normales Markdown neben dem Bildsymbol auf „Video einfügen“ (unter „Weitere Formate, wenn der Platz begrenzt ist“). Wählen Sie eine MP4- oder WebM-Datei aus oder legen Sie sie in der lokalen Datei ab, oder fügen Sie eine direkte HTTPS-Video-URL in den Online-Link ein und wählen Sie dann Video einfügen aus. Sie können ein lokales Video auch direkt im Editor ablegen. Relative Pfade werden bevorzugt; Dateien außerhalb des Dokumentordners können für diese Sitzung referenziert oder explizit nach `assets` kopiert werden. Videos werden nur beim Klicken beim Lesen, bei der geteilten Vorschau und bei der Live-Bearbeitung geladen. Jede eigenständige Live-Editor-Karte kann ihre Quelle offenlegen, ohne den gesamten Editor wechseln zu müssen. Unabhängige Bearbeitungen behalten den Wiedergabestatus, die Position und die Lautstärke bei. Die Wiedergabe hängt von den Codecs des Systems ab; Verwenden Sie den Systemplayer, wenn ein lokaler Clip nicht inline abgespielt werden kann. Fügen Sie Plattformseiten als normale Links ein. Einfache `<video src>`-Referenzen im Typora-Stil werden erkannt und beim Export werden keine Videos erfasst.

Bei der Live-Bearbeitung wird nach Möglichkeit das vorhandene Layout wiederverwendet. Wenn Sie nach der Bearbeitung von reinem Text in einer großen Tabelle zur nächsten Zelle wechseln, wird nur diese Zelle aktualisiert. Bei komplexer Formatierung wird immer noch eine vollständige Tabellendarstellung verwendet.

Beim Wechseln der Modi bleiben Inhalt, Auswahl und Rückgängig-Verlauf erhalten. Die App merkt sich den Modus und das Layout; Beim Verlassen und erneuten Aufrufen der Bearbeitung bleiben die manuellen Auswahlmöglichkeiten erhalten. Durch erneutes Klicken auf eine Modusschaltfläche wird das automatische Vorschauverhalten erneut angewendet. Tauschen Sie die Teilungsausrichtung aus oder ziehen Sie die Trennlinie, um die Bereichsbreite anzupassen.

## Funktionsübersicht

**KI-Modellauswahl:** Aktualisieren Sie Modelle in den KI-Einstellungen, um neu aufgelistete kompatible Modelle auszuwählen, ohne auf eine Veröffentlichung warten zu müssen. Bekannte Pensionierungen weisen ein Datum auf; Ein Klickwechsel erfordert einen Ersatz für die aktuellen Anmeldeinformationen. Eine fehlgeschlagene Aktualisierung ändert Ihre Auswahl nicht und ein expliziter Fehler „Modell nicht verfügbar“ führt nicht automatisch dazu, dass Ihr Text erneut gesendet wird.

Wählen Sie Text in Absätzen oder Listenelementen aus, klicken Sie dann mit der rechten Maustaste und wählen Sie eine von acht Farben. Nur die ausgewählten Wörter in jeder Passage werden hervorgehoben. Klicken Sie auf eine einzelne Hervorhebung, um sie neu einzufärben oder zu entfernen. Hervorgehobene Überschriften haben einen entsprechenden Punkt im Umriss der Seitenleiste. Hervorhebungen werden lokal nach Dokumentpfad gespeichert, niemals in der Markdown-Datei, im Dokumentpaket, im Ausdruck oder im Export. Unsichere Übereinstimmungen nach Bearbeitungen werden zur manuellen Neuverankerung angeboten. Durch das Verschieben oder Umbenennen einer Datei werden deren Markierungen nicht migriert.

Gerenderte Exporte wie Word, PDF und formatiertes HTML werden angehalten, wenn ein lokales Bild nicht gelesen werden kann. Überprüfen Sie den Pfad, den Speicherort und die Leseberechtigungen und exportieren Sie dann erneut, ohne das Dokument erneut zu öffnen. „Paketdokument mit Bildern“ meldet weiterhin explizit fehlende Ressourcen, ohne eine vollständige Offline-Nutzung zu versprechen.

Auto, Englisch (USA) und Englisch (UK) werden direkt im Untermenü „Rechtschreibprüfung“ aufgeführt. Klicken Sie auf ein Element, um es auszuwählen. Das aktuelle Wörterbuch wird ohne Dropdown überprüft.

Mehr → Rechtschreibprüfung gruppiert Rechtschreibfehler, Wörterbuchsprache und Löschen des persönlichen Wörterbuchs. „Exportieren“ und „Drucken“ verbleiben in den Leseseitenaktionen (dem Dokumentaktionsmenü in schmalen Fenstern), ohne doppelte Einträge in „Mehr“. Strg / ⌘ + P bleibt verfügbar.

Überschriftengleichungen behalten tiefgestellte, hochgestellte und Brüche in der Lesegliederung, Bearbeitungsgliederung und Inline-`[TOC]` bei. Die Suche akzeptiert Formelquelltext; Vorhandene Abschnittsanker und Dokumentinhalte bleiben unverändert.

V3.1.0 behält die aus Rich Text eingefügten `\(...\)`-, `\[...\]`-, `$...$`- und `$$...$$`-Formeln bei und sorgt dafür, dass Formeln mit maskierten Tabellenpipes beim Lesen und bei der Live-Bearbeitung konsistent sind.

Gemischtes Rich-Text-Einfügen vermeidet verschachtelte mathematische Trennzeichen und kann verifizierte alternative Markdown aus der Zwischenablage verwenden, ohne vorhandene Dateien neu zu schreiben.

Große Tabellen bleiben im Live-Modus gerendert. Klicken Sie auf eine Zelle, um sie direkt zu bearbeiten. Beim Bearbeiten der Tabellenquelle wird Markdown explizit geöffnet.

Andere Vorkommen des ausgewählten Textes werden dezent unterstrichen und sind nicht Teil der Auswahl.

Die Nachverfolgung der Lesekonturen führt Scroll-Ereignisse pro Frame zusammen, misst nur eine begrenzte Auswahl an Überschriften und aktualisiert nur geänderte aktive Abschnitte. Browser-Regressionen decken die Optimierung ab; Das native Ubuntu-Verhalten erfordert weiterhin eine Überprüfung auf Geräteebene.

### Live-Ansicht und Quelltext

Der Neuaufbau von v3.0.2 vom 30.10.2026 behebt falsche Installations- und Reparaturaufforderungen für portable EXEs, Header-Überlappungen beim Seitenleistenöffner und die Vorschaupositionierung für Cursorbewegungen in derselben Zeile und lange Codeblöcke. Tragbare Updates bieten manuelle tragbare EXE-Downloads, ohne dass eine Installation erforderlich ist. Laden Sie diesen Neuaufbau mit derselben Version erneut herunter. Speichern Sie Dokumente und beenden Sie den alten Prozess vollständig, bevor Sie ihn installieren oder starten, sodass durch die Einzelinstanzbehandlung das alte Fenster nicht wiederhergestellt wird.

Diese Neuerstellung schließt auch App-eigene Exportdialoge und Hintergründe vom PDF-Systemdruck-Fallback aus, wodurch der Dokumentinhalt und seine legitimen HTML-Komponenten erhalten bleiben.

Der Neuaufbau von v3.0.2 vom 29.10.2026 behebt das Durchlaufen von Editorkacheln, wenn sich die Länge gerenderter Widgets ändert, wobei der Dokumentinhalt, der Rückgängig-Verlauf und IME-Sicherheitsmaßnahmen erhalten bleiben.

- Das Lesen und Bearbeiten wird im aktuellen Ansichtsfenster in beide Richtungen fortgesetzt, wobei Quellblockanker anstelle einer alten Bearbeitungsposition verwendet werden. Nicht gespeicherte Inhalte und der Rückgängig-Verlauf bleiben erhalten.
- Eine zusammenklappbare Bearbeitungsübersicht bietet Überschriftensuche, Baum-/Flachansichten und Kapitelnavigation. Es startet geschlossen und überlagert die Seite, ohne die Editorbreite zu verringern.
- Der Gliederungsauslöser verfügt über einen eigenen Platz in der Kopfzeile ganz rechts, so dass der Versionsverlauf und die Steuerelemente zum Schließen der Vorschau in beide Richtungen zugänglich bleiben.
- Überschriften, Prosa, Hervorhebungen, Listen, Zitate, Aufgaben, Code und Tabellen werden im Bearbeitungsbereich angezeigt. Das Menü im Textstil bietet Prosa und H1–H6.
- Klicken, wählen und geben Sie Tabellenzellen und Code ein, ohne einen ganzen Block in die Quelle zu erweitern. Der Code behält seinen Hintergrund und Blocksteuerelemente werden angezeigt, wenn der Mauszeiger oder der Tastaturfokus aktiviert ist.
- „Quelle anzeigen/zur gerenderten Ansicht zurückkehren“ funktioniert für einzelne Blöcke. Komplexe oder unvollständige Syntax sorgt für einen bearbeitbaren Quell-Fallback.
- Bei der Auswahl des gesamten Diagramms wird ein Kartenrand ohne vereinzelte obere/linke Farbbalken verwendet. Die Hervorhebung des Quelltexts sowie das Kopieren, Löschen und Rückgängigmachen von Diagrammen bleiben weiterhin verfügbar.
- Gemeinsames Rückgängigmachen/Wiederherstellen, IME-Eingabe, Formatierungsverknüpfungen, Mehrfachauswahl, Suchen/Ersetzen und Rich-Text-Einfügen aus Webseiten oder Word.
- Die Live-Bearbeitung ist kein Versprechen auf vollständige WYSIWYG-Unterstützung für jede Markdown-Erweiterung: Einfacher Text, einige komplexe Syntax und übergroße Prosa verwenden Quell-Fallback.

### Tabellen, Bilder und Anhänge

- Der visuelle Tabellendesigner unterstützt Zeilen-/Spaltenänderungen und -reihenfolge, Spaltenausrichtung und -breiten. Vorhandene Zellen können geleert und erneut bearbeitet werden.
- Per Rechtsklick auf eine Zelle können Sie in der Live-Bearbeitung eine Zeile darüber oder darunter bzw. eine Spalte links oder rechts einfügen oder die aktuelle Zeile oder Spalte löschen. Die Kopfzeile und die einzige verbleibende Spalte sind geschützt. Jede Aktion lässt sich in einem Schritt rückgängig machen.
- In langen Tabellen bleibt die Kopfzeile sichtbar. Die aktive Zeile und Spalte werden hervorgehoben. Per Rechtsklick können Sie Datenzeilen duplizieren oder nach oben oder unten verschieben. Jeder Schritt lässt sich rückgängig machen.
- Markieren Sie mehrere Prosazeilen in einer Bearbeitung mit dem tragbaren HTML-`<mark>` oder schalten Sie ein älteres `==highlight==` aus. Persönliche Leseanmerkungen bleiben privat und verändern das Dokument nicht.
- Bei der Live-Bearbeitung wird auch ein einzelnes `<mark>…</mark>`-Paar über mehrere Zeilen desselben Absatzes hinweg angezeigt. Der Quellmodus behält die ursprünglichen Tags und Zeilenumbrüche bei.
- Durch die Hervorhebung bleiben Formeln, Code, Titeltext und Fußnotenkennungen unberührt. Wählen Sie die vollständige Beschriftung aus, um einen Verknüpfungsreferenzlink hervorzuheben. Um nur einen Teil einer Hervorhebung zu entfernen, wählen Sie diese Wörter aus und klicken Sie erneut auf Hervorheben. Die übrigen Hervorhebungen und Fettformatierungen bleiben erhalten.
- Legacy-`==highlights==` über weiche Zeilenumbrüche hinweg können ebenfalls teilweise gelöscht werden. Durch die Hervorhebung fetter oder kursiver Wörter innerhalb eines Satzes bleiben beide Stile im Leser erhalten. Schalten Sie ein vollständiges Referenzetikett erneut um, um seine Hervorhebung zu löschen, ohne sein Ziel zu ändern.
- Bei der Live-Bearbeitung bleiben die ursprünglichen Layout-Durchlaufbereiche erhalten, wenn Ersatzblöcke wiederverwendet werden, deren Länge sich ändert, ohne dass Text neu geschrieben oder der Verlauf rückgängig gemacht oder automatisch in den Quellmodus gewechselt werden muss.
- Fügen Sie normale TSV- oder HTML-Texttabellen mit leeren Zellen ein, wobei die Ausrichtung und das Rückgängigmachen beibehalten werden. Nicht unterstützte zusammengeführte Zellen oder komplexe Medientabellen werden mit Rückmeldung abgelehnt, anstatt Inhalte zu überschreiben.
- Verwenden Sie lokale Anhänge, Online-URLs, Referenzbilder oder eingebettete Base64-Bilder. Passen Sie Größe, Ausrichtung und Bildzeilen an, einschließlich Bildern in Tabellen.
- Lange Base64-Bildnutzlasten werden auch im Quellmodus als Format-/Größenbezeichnungen angezeigt. Lediglich ihre Darstellung ist verdichtet; Beim Kopieren und Speichern bleiben die gesamten Bilddaten erhalten.
- Bilder werden standardmäßig im `assets`-Verzeichnis des Dokuments gespeichert. Eingebetteter Speicher, PicGo Cloud, lokaler PicGo-Server und PicGo CLI sind optional; Bei fehlgeschlagenen Uploads wird auf den gespeicherten lokalen Anhang zurückgegriffen.
- In v3.0.2 hält „Konfigurationsentwurf speichern“ CLI-Pfade und HTTP-Einstellungen beim Schließen und Neustarten offline, ohne die aktiven Upload-Einstellungen zu ändern oder ein Testbild hochzuladen. Überprüfen Sie den Upload erfolgreich und wählen Sie dann explizit „Speichern und aktivieren“, um die Konfiguration anzuwenden.
- v3.0.2 reduziert das Warten im Leerlauf nach verwalteten CLI-Uploads und zeigt Phasen plus verstrichene Zeit an; Die Übertragungsgeschwindigkeit hängt immer noch vom Netzwerk und Host ab. Erfolgreiche Uploads verwenden Online-URLs unter Beibehaltung von `assets`-Backups. Fehlgeschlagene Uploads und eingefügte Bilder vor der Aktivierung des Hostings behalten lokale Referenzen; Vorhandene Bilder werden niemals automatisch hochgeladen.
- In v3.0.2 prüft die PicGo CLI-Anmeldung zunächst die vorhandene Autorisierung und zeigt separate Browser-Autorisierungs- und Gültigkeitsprüfungsphasen an. Beim Schließen, Abbrechen oder Timeout bleibt das separate Profil erhalten. Verwenden Sie „Konto erneut autorisieren / wechseln“, um das Konto zu ändern. Durch die alleinige Anmeldung werden weder Uploads validiert noch das Hosting aktiviert. explizit testen und speichern.
- CLI „Upload-Einstellungen überprüfen“ verwendet automatisch ein integriertes Testbild; Es ist keine Bildauswahl erforderlich. Bei Erfolg werden Sie zum „Speichern und Aktivieren“ aufgefordert. Durch „Abbrechen“ oder „Escape“ wird das Hochladen deaktiviert. Der Status „Ungespeichert“ wird deutlich hervorgehoben und das manuelle Speichern ist möglich, während die Bestätigung gültig bleibt.
- Die CLI-Vorbereitung zeigt tatsächliche Download-Bytes/Prozentsatz, Stufen und verstrichene Zeit an. Die Abhängigkeitsinstallation verwendet einen Aktivitätsindikator anstelle eines simulierten Gesamtprozentsatzes. Manuelle ausführbare Pfade befinden sich in den erweiterten Einstellungen.
- PicGo CLI läuft bei Bedarf ohne Hintergrundserver. „CLI automatisch vorbereiten“ lädt nach Bestätigung angeheftete Versionen von offiziellen Node.js/npm-Quellen herunter, verifiziert sie und installiert privat, ohne die Node.js-, PATH- oder npm-Konfiguration des Systems zu ändern. Windows x64, macOS Intel/Apple Silicon und Linux x64 werden unterstützt; Internet und mehrere hundert MB freier Speicherplatz sind erforderlich. Melden Sie sich dann über die CLI in Ihrem Browser bei PicGo Cloud an (ein separates Profil behält vorhandene Einstellungen bei) oder wählen Sie eine vertrauenswürdig konfigurierte CLI `config.json` aus; Leerzeichen verwendet `~/.picgo/config.json` wieder. Andere Hosts können weiterhin mit `picgo set` / `picgo use` konfiguriert werden. Die Versionserkennung kann das Hochladen nicht ermöglichen: Laden Sie explizit das integrierte Test-PNG hoch, rufen Sie eine gültige URL ab und speichern Sie dann innerhalb von 10 Minuten. Das Testbild verbleibt auf dem Host, bis Sie es entfernen. Vorhandene absolute CLI-Pfade werden unterstützt, einschließlich Windows `picgo.cmd` ohne Befehlsargumente. Tatsächliche Uploads führen immer `picgo upload` aus; HTTPS ist standardmäßig erforderlich. In v3.0.2 erfordern HTTP-Hosts eine explizite Risikobestätigung, erneute Überprüfung und Speicherung „HTTP-Bild-URLs zulassen“. URLs werden niemals stillschweigend aktualisiert. Bei erfolgreichen Uploads wird die ursprüngliche URL eingefügt, während lokale Backups beibehalten werden. Bei fehlgeschlagenen Uploads bleiben lokale Assets ohne Wiederholungsversuche erhalten. Vorhandene lokale Bilder werden nicht automatisch hochgeladen. v3.0.2 merkt sich vorbereitete Komponenten selbstständig, entdeckt sie nach dem Schließen von Einstellungen oder einem Neustart wieder und erkennt komplette Legacy-Komponenten, ohne Uploads automatisch zu ermöglichen.
- Portable Markdown bettet unterstützte lokale Bilder in eine neue Kopie ein, ohne das Original zu ändern oder Anhänge zu löschen. Online, fehlende oder komplexe Referenzen stoppen den Export mit Rückmeldung.

### 41 Diagrammtypen und 95 Formelvorlagen

Diagramme unterstützen einen vergrößerten Viewer im Lesemodus, eine geteilte Vorschau und den Live-Editor. Klicken Sie auf „Diagramm vergrößern“, scrollen Sie oder verwenden Sie +/− zum Zoomen und ziehen Sie zum Schwenken. An Fenster anpassen und Tatsächliche Größe setzen die Ansicht zurück. Mermaid-Diagramme im Lesemodus öffnen sich auch per Klick; Datendiagramme behalten ihre Legendeninteraktionen bei. Drücken Sie zum Schließen Esc. Durch die Anzeige werden der Inhalt des Dokuments, die Diagrammkonfiguration oder die Exportabmessungen nicht geändert.

Gantt-Diagramme behalten ihr Zeitplan-Ansichtsfenster: Markierungen, die heute außerhalb des Bereichs liegen, dehnen die Leinwand nicht aus und verbergen den Diagramminhalt in angepassten und tatsächlichen Ansichten nicht.

Die Live-Bearbeitung der Datensatzkomposition beginnt, ohne dass die Editoransicht sofort aktualisiert oder die native Auswahl zurückgesetzt werden muss. Die erste native Eingabetransaktion nimmt diesen Zustand an und das Rendern wird nach dem Festschreiben fortgesetzt. Unwesentliche Fokus-, Rechtschreib-, Gleichungs-, Bild- und Diagrammaktualisierungen warten, bis die Komposition beendet ist. Die Einstellungen des verschachtelten Editors werden der Reihe nach wiedergegeben und durch die Entsorgung werden veraltete Rückrufe abgebrochen. Codeblöcke, blockübergreifende Eingabe, Ziehen und Modusumschaltung schützen auch den ersten phonetischen Schlüssel. Die gemeldete Unterbrechung des macOS-Kandidatenfensters wurde vom Benutzer auf seinem Gerät behoben; Andere OS/IME-Kombinationen erfordern weiterhin laufende Regressionstests.

Live-Gleichungen verschwinden nicht mehr bei 300.000 Dokumentzeichen oder stoppen nach 256 Gleichungen. Große Dokumente werden lokal im Hintergrund gescannt und sichtbare Gleichungen werden in kleinen Stapeln gesetzt. Wenn Sie „Live“ auswählen, werden gerenderte Gleichungen wiederhergestellt. Mehr → Gleichungsanzeige → Gleichungsquelle und die Quellaktion jeder Gleichung bleiben verfügbar. Der Quell-Fallback für andere komplexe Blöcke und die Sicherheitsgrenzen für die Gleichungssyntax bleiben unverändert.

- 22 Mermaid-Typen + 19 ECharts-Datendiagramme: Flussdiagramme, Sequenzdiagramme, Gantt-Diagramme, Mindmaps, Balken-/Liniendiagramme, Kreisdiagramme, Histogramme, Kalender-Heatmaps und mehr.
- Gängige Typen ermöglichen die Bearbeitung von Canvas- oder Datentabellen. Die komplexe Syntax behält die Bearbeitung und Vorschau der Quelle bei. Flussdiagramme umfassen Eingabe-/Ausgabe-Parallelogramme.
- Diagramme werden direkt im Editor gerendert. Karte bearbeiten/Quelle anzeigen aktualisiert den ursprünglichen Motor und den Markdown-Zaun.
- 95 Gleichungsvorlagen decken Mathematik, Physik und Chemie ab, mit visuellen Strukturen, Parametern, Inline-/Anzeige-/nummerierter Ausgabe und lokalem KaTeX-/mhchem-Rendering.
- Integrierte Beispiele sind nach Kategorien geordnet. Der aktuelle Selektor und die Beispiele definieren unterstützte Vorlagen. Nicht jede erweiterte Diagrammkonfiguration kann in eine visuelle Form umgewandelt werden.

### Lesen und Dokumentverwaltung

Wählen Sie aus acht Lese-Highlight-Farben: Gelb, Grün, Violett, Kobalt, Orange, Kirschrot, Cyan und Graphit. Hervorhebungen und Überschriftenpunkte verwenden passende Farben, ohne die Markdown-Datei zu ändern.

Die Seitenleiste merkt sich automatisch ihren letzten erweiterten oder reduzierten Zustand und stellt ihn vor dem ersten Malen wieder her, ohne zusätzliche Einstellungen oder eine Minimierungsanimation. Die geteilte Vorschau folgt dem Cursor auf einer ähnlichen relativen Höhe; Das manuelle Scrollen in der Vorschau pausiert bis zur nächsten Interaktion mit dem Editor.

- Durchsuchbare, reduzierbare Dokumentgliederungen, Dokumentensuche, Zoom, acht Akzentfarben, helle/dunkle Themen und Chinesisch/Englisch-Schnittstellen.
- Die Körper- und Mathematikeinstellungen steuern unabhängig voneinander den Körperstil, die Gleichungsgröße und vier Voreinstellungen für den Körperlinienabstand. Vorschau vor dem Speichern oder Abbrechen zur Wiederherstellung; Inline-Code verwendet beim Lesen und Live-Bearbeiten einen themenbezogenen neutralen Hintergrund.
- Das gleiche Panel bietet einen Einzug der ersten Zeile (kein oder zwei Zeichen) und einen Absatzabstand (kompakt, Standard oder locker). Diese lokalen Einstellungen fügen niemals Leerzeichen oder Leerzeilen in die Datei ein.
- Um die Ausrichtung in der Datei zu speichern, platzieren Sie den Cursor in Prosa oder wählen Sie mehrere Absätze aus. Öffnen Sie „Absatzausrichtung“ nach „Diagramme“ in der Symbolleiste, um die Ausrichtung links, zentriert, rechts oder klar auszurichten. Wenn die Symbolleiste zu schmal ist, werden dieselben Aktionen unter „Weitere Formate“ angezeigt. In einem Schritt rückgängig machen. Überschriften, Listen, Zitate, Tabellen und Codeblöcke werden übersprungen. Andere Markdown-Lesegeräte ignorieren möglicherweise die Ausrichtungsmarkierung. Prosa, Betonung und Links bleiben regelmäßig Markdown.
  Anzeigegleichungen werden übersprungen. Wenn der Redakteur die Formelgrenzen nicht überprüfen kann, lässt er das Dokument unverändert und erklärt, warum.
- Zu den Editor-Steuerelementen für Ausrichtung, Farbe, Spaltenbreite, Mathematik und Diagramme gehören kurze Notizen zu anderen Viewern. Verwenden Sie vor dem Teilen „Mehr“ → „Dokumenttools“ → „Prüfen“ → „Dokument prüfen“, um zu sehen, welche unterstützten Erweiterungen Ihr Dokument wie oft verwendet. Kompatibilitätshinweise stellen keine Fehler dar und verändern das Dokument nicht.
- Windows „In Ordner anzeigen“ wählt den vollständigen Dateipfad aus, ohne das Ziel aus gleichnamigen Fenstertiteln zu erraten.
- In Dokumentenlisten wird in der ersten Zeile der Name ohne Erweiterung und in der zweiten Zeile ein Typenschild sowie die Position angezeigt, um zwischen TextPack, TextBundle und dem gewöhnlichen Markdown zu unterscheiden. Lange Wege werden abgeschnitten, ohne das Abzeichen zu verbergen; Bewegen Sie den Mauszeiger, um vollständige Namen und Pfade anzuzeigen. Tatsächliche Dateien werden niemals umbenannt.
- Zuletzt verwendet, Favoriten und ein Ordner-Explorer. Kürzlich unterstützt das Anheften, Sortieren und Entfernen von `Ctrl / ⌘`-Mehrfachauswahlen. `Shift + click` wählt einen inklusiven Bereich; `Ctrl / ⌘ + Shift + click` fügt der Auswahl einen Bereich hinzu. Durch das Entfernen von Datensätzen werden keine Dateien gelöscht.
- „Zuletzt verwendet“ speichert 100 nicht angeheftete Dateien sowie Ihre Pins. Das Feld unter den Registerkarten durchsucht Dateinamen und gespeicherten Text in der aktiven Liste. Beim Wechseln der Tabs wird dieselbe Abfrage auf die neue Liste angewendet. Die Suche bleibt lokal und es werden keine Dokumente geöffnet oder Paketanhänge geladen.
- Die Bibliothek und die Dokumentgliederung verfügen über eine schmale Bildlaufleiste, die beim Verlassen des Mauszeigers ausgeblendet und bei Hover- oder Tastaturnavigation heller wird, ohne dass der Listentext verschoben wird.
- Bei der Suche wird die Groß-/Kleinschreibung nicht beachtet: genauer Dateiname (Erweiterung optional), Dateinamenpräfix, andere Dateinamenübereinstimmungen, dann reine Inhaltsübereinstimmungen. Krawatten behalten ihre Listenreihenfolge bei. Durch das Löschen der Abfrage werden die ursprüngliche Liste und Pin-Gruppen wiederhergestellt.
- Mit „Aus Letzten entfernen“ wird nur ein Datensatz gelöscht. Um ein lokales Dokument in den Papierkorb des Systems zu verschieben, klicken Sie mit der rechten Maustaste darauf, wählen Sie „Lokale Datei löschen…“ und bestätigen Sie den vollständigen Pfad. Separate Anlagen werden nicht berührt. Massenlöschung und TextBundle-Ordner werden nicht unterstützt.
- Lange Listen rendern nur Zeilen in der Nähe des Ansichtsfensters. Inhaltsübereinstimmungen werden stapelweise angezeigt und können geöffnet werden, bevor der Scan abgeschlossen ist.
- Bei der Massenentfernung wird ein macOS-kompatibles In-App-Bestätigungsdialogfeld über die Symbolleiste, das Kontextmenü oder die Entf-Taste verwendet. Abbrechen behält die Auswahl bei; Fehler können weiterhin wiederholt werden, ohne dass dies Auswirkungen auf die Favoriten oder das nicht gespeicherte Dokument hat.
- Umbenennen, Speichern unter, Verlaufsversionen und Wiederherstellung nach einem Absturz. Der wiederhergestellte Inhalt gelangt zunächst in den Editor und wird erst nach dem Speichern auf die Festplatte geschrieben.
- Vergleichen Sie Festplattenänderungen mit aktuellen Bearbeitungen, speichern Sie eine separate Kopie oder führen Sie sie manuell zusammen, anstatt die Änderungen einer anderen Anwendung stillschweigend zu überschreiben.
- Verzögerte Hervorhebung und Vorschauoptimierungen für große Dokumente. Ausgeblendete geteilte Vorschauen stoppen das automatische Rendern und zeigen bei der Wiederherstellung neue Inhalte an.
- Große Dokumente wechseln aufgrund der Zeichenanzahl oder eingebetteter Base64-Bilder nicht mehr in den schreibgeschützten sicheren Modus: Lesen, Bearbeiten, Suchen, Drucken und Exportieren bleiben weiterhin verfügbar. Markierungsfreie Prosa vermeidet überflüssiges Parsen; Offscreen-Prosa-Layout und Code-Hervorhebung werden verzögert, mit verzögertem Laden von Bildern. Beim Drucken/Export werden vollständige Bilder explizit geladen. Komplexe große Dokumente können dennoch einige Zeit in Anspruch nehmen; Beim Öffnen wird die Quelle niemals abgeschnitten oder neu geschrieben.
- Beim Öffnen des Dokuments wird nach 300 ms eine leichte Anzeige im Lesebereich angezeigt, mit einem zusätzlichen Wartehinweis nach 3 Sekunden. Es meldet Eröffnungs-, Verarbeitungs- und Anzeigephasen ohne erfundene Prozentsätze. Die bestehende Seiten- und Dateiliste bleibt sichtbar; Das Rendern von Erträgen zwischen den Phasen und das Wechseln/Schließen von Dokumenten macht veraltete UI-Updates ungültig.

### Export und optionale Werkzeuge

- TextPack/TextBundle verwenden den normalen Arbeitsablauf zum Öffnen, Bearbeiten und Speichern ohne separate Import-/Direktbearbeitungsmodi. Öffnen Sie `.textpack` über Open; Ziehen Sie ein TextBundle hinein, wählen Sie dessen `.textbundle`-Verzeichnis über „Ordner öffnen“ aus oder geben Sie das Paket in die Dateiauswahl ein und wählen Sie sein Textdokument aus. Strg/Befehl+S und 10-sekündiges automatisches Speichern aktualisieren das aktuelle Originalpaket.
- Während das Originalpaket gespeichert wird, zeigt der Editor „Paket wird gespeichert…“ an. Sie können weiter tippen; Wenn der Schreibvorgang abgeschlossen ist und neuere Bearbeitungen noch im Editor vorhanden sind, informiert Sie der Status darüber, dass diese noch gespeichert werden müssen.
- Wenn Sie während der Vorbereitung tippen und das manuelle Speichern vor dem Schreiben stoppt, werden Sie aufgefordert, erneut zu speichern. Der Status ist auch im Lesemodus sichtbar und informiert Sie, wenn ein vorheriges Dokument noch gespeichert wird.
- Paketvorschauen laden zuerst Bilder in der Nähe und verwenden Lesevorgänge erneut. Lokale `srcset`-Kandidaten behalten einen gültigen `src`-Fallback auf Bildschirmen mit hoher DPI; Durch Drucken/Export entstehen Offscreen-Bilder. TextPack speichert und stürzt Wiederherstellungs-Stream-Paketdaten ab und behält Anhänge, Metadaten und Konfliktprüfungen bei.
- Document Check sucht nach Bildern im Paket, einschließlich Anhängen, die während der aktuellen Bearbeitung hinzugefügt wurden. Gewähren Sie in der Reader- oder Split-Vorschau neben einem blockierten Online-Bild Zugriff, um es auch im Soforteditor zu aktualisieren. Wählen Sie mehrere lokale Dateien aus oder fügen Sie mehrere aus der Zwischenablage bereitgestellte Bilder ein (bis zu 32 pro Aktion); Sie werden der Reihe nach mit einem einzigen Rückgängig-Schritt eingefügt.
- Das Windows-Installationsprogramm registriert das TextPack-Symbol, den Befehl für den Doppelklick und den Eintrag im Menü „Öffnen mit“. Durch das Ersetzen der ausführbaren Editordatei allein werden diese Systemregistrierungen nicht aktualisiert. Führen Sie daher das neue Installationsprogramm aus. Nutzer der portablen Version können explizit Mehr → Als Standard-MD-App festlegen wählen, um Kandidaten zu registrieren und die Windows-Einstellungen zu öffnen. Die Registrierung wird beim Start nie automatisch ausgeführt oder ersetzt zwangsweise eine ausgewählte Standardanwendung.
- Speichern unter bietet Markdown, TextBundle und TextPack sowie Nur-Text für ein aktuelles TXT-Dokument. Vor dem Öffnen des Systemspeicherortdialogs wird standardmäßig das aktuelle Format und die aktuelle Erweiterung verwendet. Gewöhnliche Markdown-Backups im gleichen Format erzwingen keine Image-Sammlung; TXT-Kopien bewahren den exakten Text, ohne die Bildsyntax zu analysieren. Ordnerübergreifende Markdown-Kopien unterstützen immer noch die Rebase der unterstützten Bildverweise. Erst nach Erfolg wird die Bearbeitung in der neuen Kopie fortgesetzt; Beim Abbrechen bleibt das aktuelle Dokument unverändert. Paket-zu-Paket-Kopien behalten alle Ressourcen und Metadaten von Drittanbietern bei, ohne ein vorhandenes Ziel zu überschreiben. Markdown (mit Bildern) im Exportfenster erstellt eine normale `.md + assets`-Kopie, ohne das aktuelle Dokument zu wechseln; Packdokument (mit Bildern) erstellt trotzdem einen neuen `.textpack`. Keiner der Exporte ändert die Quelle.
- Paketrevisionen umfassen Text, Bilder und Metadaten. Externe Änderungen unterbrechen die automatische Speicherung und erfordern einen Vergleich, eine explizite Zusammenführung oder eine vollständige Kopie. Unveränderte ZIP-Einträge und ursprüngliche `info.json`-Bytes bleiben erhalten; Verzeichnis speichert sicher nur den Text und erstellt neue Bilder, ohne vorhandene Ressourcen zu löschen.
- Die Wiederherstellung speichert die Kennung des Originalpakets und die Ausgangsversion. Der vollständige Ausgangsstand und neue Anhänge bleiben unter `bundle-sessions` im Konfigurationsordner erhalten. Eine automatische Löschung findet nicht statt. Fehlt das Original, kannst du den Entwurf als vollständige Kopie sichern. Am alten Speicherort wird nichts ungefragt erstellt oder überschrieben. Es gibt höchstens 64 Arbeitsbereiche mit zusammen 2 GiB. Das Kontingent wird auch vor dem Einfügen von Bildern geprüft. Grenzen: 256 MiB pro Paket, 64 MiB Text und 25 MiB pro Bild. Schlägt bei einem Ordnerpaket nach dem Hinzufügen der Anhänge das Speichern des Textes fehl, meldet die App die Teilspeicherung und behält die Wiederherstellungsdaten.
- Online-Ressourcen erfordern weiterhin eine Einwilligung und werden nie automatisch heruntergeladen. Gliederungsüberschriften werden in inerten Containern geparst, wodurch verhindert wird, dass Überschriftenbilder bei der Eingabe in den Editor die Zustimmung umgehen. Lokale Bildlesevorgänge bleiben innerhalb des kontrollierten Arbeitsbereichs. Bei der Konvertierung bleibt eine einzelne UTF-8-Bytereihenfolgemarkierung (BOM) erhalten, ohne sie bei späteren Speicherungen zu duplizieren. Portable Markdown-, Markdown mit Bildern- und Paketexport-/Kopierziele dürfen sich nicht innerhalb des aktuellen Originalpakets oder verwalteter Arbeitsbereiche befinden und Zielverzeichnis-Symlinks/Junctions werden nicht befolgt; Wählen Sie direkt das reale Verzeichnis aus. Direkte Paketumbenennungen und Pandoc-basierte Exporte werden noch nicht unterstützt: Schließen Sie das Dokument vor dem Umbenennen im Dateimanager oder exportieren Sie das tragbare Markdown, bevor Sie Pandoc verwenden. Normal gerenderte Exporte sind weiterhin verfügbar.
- Der Versionsverlauf stellt den Markdown-Text wieder her und behält dabei die Anhänge und Metadaten des aktuellen Pakets bei. Es handelt sich nicht um ein vollständiges historisches Rollback. Basislinien für die Wiederherstellung nach einem Absturz und neue Assets werden separat im dauerhaften Arbeitsbereich aufbewahrt.
- Online-Bilder sind standardmäßig blockiert. Wählen Sie „Bilder einmal laden“ oder „Dieses Dokument immer zulassen“ oder ändern Sie die Standardeinstellung und löschen Sie gespeicherte Dokumente in den Einstellungen. Diese Berechtigung erlaubt keine Netzwerkstile oder Diagramme. Beim normalen Packen werden niemals externe Bilder heruntergeladen.
- Durch Verpackung und Formatkonvertierung werden niemals Remote-Bilder heruntergeladen. Fehlende, außerhalb des Pakets liegende und nicht verifizierte Ressourcen werden gemeldet; Eine vollständige Offline-Verfügbarkeit wird nicht zugesichert. Online-Bilder müssen nach dem Öffnen eines Pakets explizit geladen werden. Gewöhnliche Markdown-, Referenz-, HTML-`img src`- und Fußnotenbilder werden unterstützt; Komplexe responsive Bilder wie `srcset` werden noch nicht unterstützt. Konvertierungen erstellen nur neue Ziele und lehnen unsichere Pfade, Links und übergroße Archive ab. Um ein Bild beizubehalten, klicken Sie in einem Paket-Reader oder einer geteilten Vorschau mit der rechten Maustaste darauf und bestätigen Sie die rückgängig zu machende Ersetzung. Wählen Sie für die Massenkonvertierung Exportieren → Dokument packen (mit Bildern) → Offline-TextPack-Kopie speichern…. Es werden nur öffentliche HTTPS-Rasterbilder abgerufen. Fehlgeschlagene Links werden beibehalten und gemeldet, komplexe responsive Bilder werden nicht unterstützt und das Originaldokument bleibt unverändert.
- Beim Offline-Speichern werden Bilder dekodiert, bevor Links ersetzt werden. Beschädigte Bilder und Bilder, die die Dekodierungsgrenzen überschreiten, bleiben verlinkt. Durch das automatische Speichern desselben Textes wird ein Massenexport nicht unterbrochen. Änderungen am Quellpaket durch ein anderes Programm stoppen es trotzdem. Escape kehrt von der Bestätigung zum Exportfenster zurück oder fordert den Abbruch während eines Massendownloads an.
- Bis Netzwerkressourcen in der Paketdokumentsitzung zulässig sind, sind die Quelldiagramme und möglicherweise netzwerktragende Stile deaktiviert. Die üblichen Bildlayoutstile bleiben erhalten. Durch die Aktivierung wird das Rendering wiederhergestellt. Für das Drucken und gerenderte Exporte ist zunächst eine Genehmigung erforderlich. Diese Nur-Sitzung-Richtlinie schreibt das Quelldokument niemals neu.
- Ein Export-Einstiegspunkt bietet Word, formatiertes/unformatiertes HTML, PDF, hochauflösendes PNG/JPEG und portables Markdown.
- PDF bevorzugt installiertes Edge/Chrome/Chromium, mit Systemdruck als Fallback. Das optionale lokale Pandoc fügt EPUB, RTF, ODT, LaTeX und andere Formate hinzu.
- Offline-Rechtschreibprüfung für Englisch und ein persönliches Wörterbuch sowie Dokumentprüfungen, Ordnersuche und in der Vorschau bestätigte Stapelersetzung.
- Optionale KI-Bearbeitung und -Überprüfung mithilfe Ihres konfigurierten Anbieters und API-Schlüssels. Wählen Sie den Bereich aus und bestätigen Sie den Versand. Überprüfen Sie das Ergebnis und machen Sie es rückgängig. Schlüssel verwenden den Speicher für Systemanmeldeinformationen, nicht für Dokumente oder normale Einstellungen.

## Markdown-Unterstützung

| Kategorie | Unterstützte Syntax |
|---|---|
| Text | Fett, kursiv, durchgestrichen, hervorgehoben, Textfarbe, unterstrichen, hochgestellt, tiefgestellt, Inline-Code |
| Struktur | H1–H6, Listen, Aufgaben, Zitate, horizontale Regeln, Codeblöcke, Tabellen, HTML und zusammenklappbare Blöcke |
| Links und Ressourcen | Links, Referenzlinks, Bilder, Fußnoten, eigenständiges Inhaltsverzeichnis `[TOC]` |
| Gleichungen und Diagramme | LaTeX, mhchem (Chemische Formeln), `\tag{…}` (Gleichungsnummerierung), Mermaid, ECharts |

Preview baut auf CommonMark/GFM mit Erweiterungen wie Hervorhebungen und Fußnoten auf. DOMPurify bereinigt HTML; Unsichere Skripte und URLs werden nicht als ausführbarer Inhalt beibehalten. Andere Reader unterscheiden sich möglicherweise in der Unterstützung von Farben, Bildlayouts, Gleichungen und Diagrammen.

Quillite unterstützt einfache chinesische Fettspannen wie `**另一行（列）**的`, ohne die Quelle neu zu schreiben. Andere Leser geben diese Syntax möglicherweise wörtlich an.

## Datenschutz und Netzwerkzugriffe

- Das normale Lesen, Bearbeiten und Rendern von Gleichungen erfolgt lokal. Online-Images, Update-Prüfungen und explizit aktivierte Cloud-Funktionen erfordern eine Netzwerkverbindung.
- Der Produktverbesserungsschalter steuert nur Fehlerberichte. Wenn diese Option aktiviert ist, enthalten Berichte pfadbereinigte Fehler, Systemtyp, Version und vom Server aufgelöste Region. Wenn Sie es deaktivieren, wird die Fehlerberichterstattung gestoppt.
- Die anonyme tägliche Aktivitätsberichterstattung erfolgt unabhängig, höchstens einmal pro Installation und Tag, mit Installationskennung, Version, Systemtyp und Architektur. Der Server speichert einen irreversiblen Identifikator-Hash und die aufgelöste Region, nicht die Quell-IP. Ausgenommen sind Dokumente, Namen, Pfade, Kontaktdaten und konkrete Aktionen.
- Feedback sendet nur vom Benutzer eingegebene Inhalte, explizit hochgeladene Screenshots, optionale Kontaktdaten und App-/Systemversionen. Der Server zeichnet seine Anforderungs-IP und -Region für Administratoren auf; Das aktuelle Dokument wird nicht automatisch angehängt.
- Bestätigte AI-Anfragen gehen an den ausgewählten Anbieter; Bild-Hosting-Uploads folgen dem gewählten Speichermodus. Überprüfen Sie vor der Nutzung die Datenschutz- und Abrechnungsrichtlinien jedes Anbieters.

## Screenshots

Screenshots von Beispieldokumenten in Version 3.5.0. Die Bilder passen sich dem hellen oder dunklen Design Ihres Browsers an.

Live-Bearbeitung: Geben Sie formatierte Absätze, Listen und Tabellen direkt ein.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/de/dark/04-live-editor.png">
  <img src="../../screenshots/readme/de/04-live-editor.png" alt="v3.5.0 · Lesen und Bearbeiten">
</picture>

| Startbildschirm | Leseansicht |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/de/dark/01-home.png"><img src="../../screenshots/readme/de/01-home.png" alt="v3.5.0 · Startbildschirm"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/de/dark/02-reader.png"><img src="../../screenshots/readme/de/02-reader.png" alt="v3.5.0 · Leseansicht"></picture> |

Der Quellmodus stellt die geteilte Vorschau wieder her. Sie können die beiden Fenster austauschen.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/de/dark/03-split-editor.png">
  <img src="../../screenshots/readme/de/03-split-editor.png" alt="v3.5.0 · Quellcode und Vorschau">
</picture>

Die [Screenshot-Galerie](../../screenshots/README.md#deutsch) zeigt alle 11 Sprachen im hellen und dunklen Design. Die Bedienung ist im Schnellstart erklärt.

## Lokale Entwicklung

Installieren Sie Go 1.25, Node.js 22, Wails 2.13 und die Systemabhängigkeiten für Wails. Führen Sie die folgenden Befehle im Repository-Stammverzeichnis aus:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

Der Haupteinstiegspunkt bettet das Frontend ein und verbindet es mit dem Desktop-Backend. Erstellen Sie das Frontend, bevor Sie die Go-Prüfungen ausführen. Sie können ein Windows-Installationsprogramm auch erstellen, ohne eine Version zu veröffentlichen. [main.go](../../main.go) · [Desktop-Backend](../../internal/desktop) · [Bau- und Testanweisungen](../../docs/testing.md) · [Erstellen Sie das Windows-Installationsprogramm lokal](../../RELEASING.md#local-windows-packaging)

## Projektdokumentation

- [Repository-Layout und Quellcode](../../docs/repository-layout.md) — Desktop-Einstiegspunkt, Backend-Module, Frontend, Tests und Release-Tools.

- [Änderungsprotokoll](../../CHANGELOG.md) · [Detaillierte Hinweise zur Version 3.0.0](../../docs/releases/3.0.0-details.md)
- [Beitragsleitfaden](../../CONTRIBUTING.md) · [Testen](../../docs/testing.md) · [Sicherheitspolitik](../../SECURITY.md)
- [Leitfaden für KI-Codierungsassistenten](../../AGENTS.md) · [Wartungshandbuch (Chinesisch)](../../docs/maintainer-guide.md) · [Release-Anleitung](../../RELEASING.md)
- [Speicheroptimierungen, Bilddruck und Verifizierung im Entwicklungszweig](../../docs/resource-lifecycle.md)
- [Quellcode der offiziellen Website](https://github.com/liuhang798/quillite-markdown-website)
- [MIT-Lizenz](../../LICENSE)
