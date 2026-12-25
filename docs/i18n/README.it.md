<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Leggi, annota e modifica i file Markdown locali in un’unica finestra.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <strong>Italiano</strong> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Scarica</a> · <a href="../../CHANGELOG.md">Cronologia delle modifiche</a> · <a href="../../screenshots/README.md#italiano">Schermate</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Segnala un problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite è un’applicazione desktop sviluppata con Go e Wails per leggere e modificare file Markdown. Apri la cartella di un progetto, cerca gli appunti per nome o contenuto e premi `Ctrl / ⌘ + E` per modificare il testo che stai leggendo. Non serve un account e non devi caricare i documenti sul cloud.

## Novità · v3.5.0

L’interfaccia è disponibile in 11 lingue. Riprendi la lettura da dove l’avevi interrotta, aggiungi note private alle evidenziazioni ed esportale separatamente. Fissa l’indice durante la modifica e passa direttamente ai risultati della ricerca. Le tabelle lunghe scorrono più fluidamente e puoi eliminare righe o colonne con un clic destro.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Le versioni per Windows e macOS non sono firmate digitalmente. Al primo avvio il sistema potrebbe mostrare un avviso. Scarica il programma di installazione dal sito ufficiale.

## Primi passi

1. Apri un file `.md` o `.txt` e cerca un titolo nell’indice a destra per passare alla sezione desiderata. Seleziona il testo per aggiungere un’annotazione privata senza modificare l’originale.
2. Modifica paragrafi e tabelle direttamente nella vista formattata o passa al codice sorgente con anteprima affiancata per controllare la sintassi Markdown. Salva con `Ctrl / ⌘ + S`.
3. In modalità lettura scegli Altro → Lettura affiancata… per aprire un secondo documento. I due riquadri scorrono in modo indipendente. Quello di destra è di sola lettura e non viene esportato.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/it/dark/04-live-editor.png">
  <img src="../../screenshots/readme/it/04-live-editor.png" alt="Modifica diretta di paragrafi e tabelle (esempio della v3.5.0)">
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

## Manuale d’uso

### Lettura, confronto e allegati

Se Markdown raggiunge il limite dello stack del parser, il lettore mostra la fonte completa senza modificare il file. Nella struttura dell'editor, un'intestazione che raggiunge questo limite viene mostrata come testo; le altre intestazioni mantengono la loro formattazione. I semplici disegni SVG degli appunti vengono incollati come PNG. Per mantenere un vettore originale, salva l'SVG come file e inseriscilo utilizzando gli allegati locali.

Se l'intera struttura raggiunge il limite del parser, la struttura sarà temporaneamente non disponibile ma sarà comunque possibile modificarla. Il ritorno alla finestra non consente a una lettura ritardata del disco di sostituire le modifiche o i salvataggi più recenti. I file mancanti e l'accesso in lettura negato hanno avvisi separati.

Torna in alto si sposta sul bordo destro quando il contorno è compresso e gli fa nuovamente spazio quando viene espanso.

Il successivo avvio ripristina una finestra normale o ingrandita; il primo avvio mantiene la dimensione predefinita. L'apertura di un altro documento mantiene il layout della finestra corrente. Il cambio di documenti durante la preparazione di un'esportazione la annulla, pertanto il nome del file e il contenuto non possono provenire da documenti diversi.

**Immagini della tabella:** fai clic su un'immagine non collegata in modalità lettura per eseguire lo zoom, utilizza Dimensioni reali per esaminare i dettagli e premi Esc per tornare. Nella modifica dal vivo, utilizza i controlli dell'immagine per visualizzare o ridimensionare solo quell'immagine. Mantieni le proporzioni o annulla una modifica delle dimensioni; la visualizzazione non modifica mai il file.

**Leggi insieme:** apri un documento, quindi scegli Altro → Leggi insieme... nel lettore e scegli un secondo file. Puoi anche fare clic con il pulsante destro del mouse su un file in Recenti, Preferiti o Esplora risorse e scegliere Leggi accanto a destra. Il riferimento viene caricato solo dopo la selezione. Scorri in modo indipendente e trascina il divisore (o focalizzalo e usa i tasti freccia). Il riferimento è di sola lettura ed escluso da salvataggi, stampe ed esportazioni. Chiudetelo con × per ripristinare la struttura e il layout precedenti.

**Lettura della traduzione:** fai clic con il pulsante destro del mouse su Traduci selezione per inviare solo la selezione al servizio AI configurato e leggere la traduzione in cinese semplificato insieme all'originale. Per le sezioni o l'intero documento, utilizza Traduci affiancato e conferma prima dell'invio. Arresta, riprendi o riprova solo le sezioni non riuscite. Copia il risultato o salva un nuovo `name.zh-CN.md` accanto all'originale per mantenere funzionanti i relativi allegati; la fonte non viene mai sovrascritta. Un capitolo autonomo conserva i collegamenti di riferimento, le immagini e le note a piè di pagina che utilizza. Le formule e le definizioni delle note a piè di pagina rimangono nella loro forma originale e non vengono inviate al servizio AI. Gli allegati non vengono copiati.

Posiziona un `<svg>…</svg>` raw autonomo in Markdown per mostrare la grafica durante la lettura, l'anteprima divisa e l'editing dal vivo. Utilizza `width` e `viewBox` per la larghezza e le proporzioni previste. Utilizza invece un blocco di codice protetto per mostrare l'origine.

La modalità oscura viene ripristinata prima della prima verniciatura. Linux attende che la pagina sia pronta prima di mostrare la finestra; Le richieste di attivazione all'avvio di Linux/Windows attendono il completamento dello spettacolo iniziale. macOS mantiene il comportamento nativo della finestra e segue l'aspetto del sistema all'avvio.

### Installazione e aggiornamenti

- [qm.ssssa.cn](https://qm.ssssa.cn/) è il sito Web ufficiale e l'unico canale di aggiornamento/download dell'app. Il codice sorgente, la cronologia delle versioni e i file di compilazione sono disponibili su GitHub.
- L'installazione di Windows mostra la destinazione finale prima della conferma. Una cartella ordinaria personalizzata viene trattata come padre per una directory di prodotto dedicata. Gli aggiornamenti riutilizzano solo una directory di installazione convalidata; la disinstallazione preserva i documenti dell'utente.
- I certificati formali Windows Authenticode/Apple Developer ID non sono configurati. SmartScreen o Gatekeeper potrebbero visualizzare avvisi. Gli aggiornamenti o l'accesso ai file potrebbero richiedere l'autorizzazione a seconda del sistema operativo; non è garantita un'esperienza immediata.
- Windows e macOS supportano il download, la verifica e gli aggiornamenti in-app. Gli utenti V3.0.0 possono verificare la disponibilità di aggiornamenti per V3.5.0; utilizzare il programma di installazione ufficiale completo quando non è possibile applicare un aggiornamento in modo sicuro. La sostituzione di una versione con la stessa versione non attiva una notifica di versione più recente.
- Le nuove versioni vengono visualizzate in un banner senza aprire automaticamente una finestra di dialogo. Ignora il banner per mettere in pausa i promemoria automatici per sette giorni; i controlli manuali sono ancora disponibili. Aprilo per visualizzare le note sulla versione persa e utilizza Aggiorna ora quando supportato oppure apri il collegamento di download ufficiale.

### Modifica e salvataggio

All’uscita dall’editor si torna alla posizione di lettura precedente. Quillite ricorda sul dispositivo le posizioni di 100 documenti e riprende la lettura se il file non è cambiato. La posizione di lettura viene mantenuta anche se si rinomina il file nell’editor.

In questa versione, nell’editor apri l’indice con la freccia in alto a destra e fissalo a destra con la puntina. Trascina il divisore per regolarne la larghezza. L’indice resta aperto quando cambi sezione. Nelle finestre strette si sovrappone al testo e torna fisso quando allarghi la finestra.

Fai clic su un estratto nella barra laterale per andare al risultato. Filtra le evidenziazioni per colore e testo per ritrovare un passaggio. Nelle finestre strette restano visibili gli strumenti più usati e gli altri sono raggruppati nel menu di formattazione.

In questa versione puoi evidenziare testo in tabelle, codice e link. Puoi anche evidenziare intestazioni, testo su più celle, testo HTML e sezioni espanse. Formule, diagrammi e contenuti compressi vengono ignorati, mantenendo il testo circostante. Rivedi le evidenziazioni per sezione, aggiungi note private, copia gli estratti selezionati o esporta tutte le note in un file Markdown separato. La stampa e l’esportazione normale escludono le annotazioni. La ricerca laterale include le modifiche non salvate del file corrente. Fai clic su «…» per altri risultati. In lettura usa `Alt + ← / →` per tornare indietro o andare avanti.

Prima di rinominare, l’app controlla i comuni link relativi nella cartella aperta senza modificarli. Nella sezione sicurezza del documento puoi verificare lo spazio di recupero dei pacchetti e salvare le copie valide con gli allegati.

1. Scegli Apri documento per leggere un file o Nuovo documento per iniziare a modificarlo. Ctrl / ⌘ + S salva direttamente nella posizione visualizzata, inclusi i documenti nuovi e salvati automaticamente. Utilizzare Salva con nome o Ctrl / ⌘ + Shift + S per scegliere un nome o una cartella diversa.
2. Utilizza Modifica dal vivo/Sorgente in basso a destra nell'intestazione dell'editor. La tabella seguente descrive le azioni in modalità esplicita.
3. Inserisci tabelle, immagini, equazioni o grafici dalla barra degli strumenti; le azioni aggiuntive vengono spostate in Più formattazione quando lo spazio è limitato.
4. Premi `Ctrl + S` (`⌘ + S` su macOS). Il salvataggio automatico viene eseguito ogni 10 secondi durante la modifica, ma sospende la sovrascrittura automatica quando le modifiche esterne richiedono la risoluzione dei conflitti.
5. Scegli Esporta documento per le opzioni di output. La schermata iniziale e la barra laterale inferiore forniscono esempi di grafici, equazioni ed formattazione.

I collegamenti Markdown/testo locali si risolvono nella directory del file corrente e si aprono all'interno dell'app, inclusi Unicode, spazi, directory principali e ancoraggi di sezione. I collegamenti Web utilizzano ancora il browser predefinito; i target mancanti lasciano aperto il documento corrente.

| Azione | Area di modifica | Anteprima affiancata |
|---|---|---|
| Modifica in tempo reale | Modifica il Markdown formattato | Si chiude per usare tutta la larghezza |
| Sorgente | Mostra la sintassi e abbrevia le immagini Base64 lunghe con etichette | Si apre sul lato scelto in precedenza |
| Ripristina o chiudi l’anteprima | Mantiene la modalità di modifica | Si apre o si chiude separatamente e conserva la scelta durante la digitazione |
| `Ctrl / ⌘ + E` | Passa dalla modifica alla lettura a pagina intera e viceversa | Non cambia la modalità di modifica |

Se si fa clic su una modalità mentre un metodo di input è in fase di composizione, l'editor attende che il candidato venga confermato o annullato, quindi cambia automaticamente.

Fare clic sulla riga vuota sotto una tabella renderizzata per continuare a modificare il documento. La digitazione mantiene la riga vuota necessaria per separare la tabella dalla prosa.

Nell'editing dal vivo, il caricamento di un'immagine sopra la linea attiva non spinge il cursore fuori dalla vista.

L'anteprima divisa mantiene lo spazio per le immagini locali invariate durante le modifiche del testo. Quando il conteggio delle immagini o la larghezza delle colonne cambiano, viene utilizzato il nuovo layout invece di riutilizzare la dimensione precedente.

Per il Markdown normale, fai clic su Inserisci video accanto all'icona dell'immagine (sotto Altri formati quando lo spazio è limitato). Scegli o rilascia un MP4 o WebM nel file locale oppure incolla l'URL di un video HTTPS diretto nel collegamento online, quindi seleziona Inserisci video. Puoi anche trascinare un video locale direttamente nell'editor. Si preferiscono percorsi relativi; è possibile fare riferimento ai file esterni alla cartella dei documenti per questa sessione o copiarli esplicitamente su `assets`. I video vengono caricati solo facendo clic in lettura, anteprima divisa e modifica dal vivo. Ogni scheda indipendente dell'editor live può esporre la propria fonte senza cambiare l'intero editor. Le modifiche non correlate preservano lo stato, la posizione e il volume della riproduzione. La riproduzione dipende dai codec del sistema; utilizzare il lettore di sistema se una clip locale non può essere riprodotta in linea. Inserisci le pagine della piattaforma come collegamenti ordinari. Vengono riconosciuti i semplici riferimenti `<video src>` in stile Typora e le esportazioni non raccolgono video.

La modifica dal vivo riutilizza il layout esistente ove possibile. Lo spostamento alla cella successiva dopo aver modificato il testo normale in una tabella di grandi dimensioni aggiorna solo quella cella; la formattazione complessa utilizza ancora il rendering della tabella completa.

Il cambio di modalità preserva il contenuto, la selezione e la cronologia degli annullamenti. L'app ricorda la modalità e il layout; l'uscita e il rientro nella modifica mantengono le scelte manuali. Facendo nuovamente clic su un pulsante di modalità si riapplica il suo comportamento di anteprima automatica. Scambia l'orientamento della divisione o trascina il divisore per regolare la larghezza del riquadro.

## Funzioni in dettaglio

**Selezione del modello AI:** aggiorna i modelli nelle impostazioni AI per selezionare i modelli compatibili appena elencati senza attendere un rilascio. I pensionamenti noti mostrano una data; il passaggio con un clic richiede una sostituzione elencata per le credenziali correnti. Un aggiornamento non riuscito non modifica la selezione e un errore esplicito di modello non disponibile non invia automaticamente di nuovo il testo.

Seleziona il testo nei paragrafi o negli elementi dell'elenco, quindi fai clic con il pulsante destro del mouse e scegli uno degli otto colori. Vengono evidenziate solo le parole selezionate in ciascun passaggio. Fare clic su una singola evidenziazione per ricolorarla o rimuoverla; le intestazioni evidenziate hanno un punto corrispondente nel contorno della barra laterale. Le evidenziazioni vengono archiviate localmente per percorso del documento, mai nel file Markdown, nel pacchetto di documenti, nella stampa o nell'esportazione. Le corrispondenze incerte dopo le modifiche vengono offerte per il riancoraggio manuale. Lo spostamento o la ridenominazione di un file non ne comporta la migrazione dei punti salienti.

Le esportazioni renderizzate come Word, PDF e HTML con stile si interrompono se non è possibile leggere un'immagine locale. Controlla il percorso, la posizione e i permessi di lettura, quindi esporta nuovamente senza riaprire il documento. Il "documento del pacchetto con immagini" segnala ancora esplicitamente le risorse mancanti senza promettere il completo utilizzo offline.

Auto, Inglese (USA) e Inglese (Regno Unito) sono elencati direttamente nel sottomenu Controllo ortografico. Fare clic su un elemento per selezionarlo; viene controllato il dizionario corrente, senza menu a discesa.

Altro → Il controllo ortografico raggruppa i segni di errori di ortografia, la lingua del dizionario e la cancellazione del dizionario personale. Esporta e Stampa rimangono nelle azioni della pagina di lettura (il menu delle azioni del documento nelle finestre strette), senza voci duplicate in Altro. Ctrl/⌘ + P rimane disponibile.

Le equazioni di intestazione mantengono pedici, apici e frazioni nello schema di lettura, nello schema di modifica e in `[TOC]` in linea. La ricerca accetta il testo sorgente della formula; gli ancoraggi delle sezioni esistenti e il contenuto del documento rimangono invariati.

V3.1.0 conserva le formule `\(...\)`, `\[...\]`, `$...$` e `$$...$$` incollate da rich text e rende le formule con pipe di tabella con escape coerenti durante la lettura e la modifica in tempo reale.

L'inserimento di testo misto misto evita delimitatori matematici nidificati e può utilizzare Markdown alternativo verificato dagli appunti senza riscrivere i file esistenti.

Il rendering delle tabelle di grandi dimensioni rimane in modalità live. Fare clic su una cella per modificarla in linea; Modifica origine tabella apre esplicitamente il Markdown.

Altre occorrenze del testo selezionato utilizzano una sottile sottolineatura e non fanno parte della selezione.

Il tracciamento del tracciato di lettura unisce gli eventi di scorrimento per fotogramma, misura solo una selezione limitata di intestazioni e aggiorna solo le sezioni attive modificate. Le regressioni del browser coprono l'ottimizzazione; il comportamento nativo di Ubuntu necessita ancora di verifica a livello di dispositivo.

### Modifica in tempo reale e codice sorgente

La ricostruzione del 30/10/2026 di v3.0.2 corregge i falsi prompt di installazione-riparazione per EXE portatili, la sovrapposizione dell'intestazione dall'apertura della barra laterale e il posizionamento dell'anteprima per gli spostamenti del cursore sulla stessa riga e i blocchi di codice lunghi. Gli aggiornamenti portatili offrono download EXE portatili manuali senza richiedere installazione. Scarica di nuovo questa ricostruzione della stessa versione; salvare i documenti e uscire completamente dal vecchio processo prima di installarlo o avviarlo, in modo che la gestione di un'istanza singola non riporti la vecchia finestra.

Questa ricostruzione esclude inoltre le finestre di dialogo e gli sfondi di esportazione di proprietà dell'app dal fallback della stampa del sistema PDF, preservando il contenuto del documento e i suoi componenti HTML legittimi.

La ricostruzione del 29-10-2026 di v3.0.2 corregge l'attraversamento dei riquadri dell'editor quando i widget sottoposti a rendering cambiano la lunghezza, preservando il contenuto del documento, annullando la cronologia e le protezioni IME.

- La lettura e la modifica riprendono nella finestra corrente in entrambe le direzioni, utilizzando gli ancoraggi del blocco sorgente invece della vecchia posizione di modifica. I contenuti non salvati e la cronologia degli annullamenti vengono conservati.
- Una struttura di modifica comprimibile offre la ricerca di titoli, visualizzazioni ad albero/piatte e navigazione nei capitoli. Inizia chiuso e si sovrappone alla pagina senza ridurre la larghezza dell'editor.
- Il trigger di struttura ha uno spazio dedicato nell'intestazione più a destra, mantenendo la cronologia delle versioni e i controlli di chiusura dell'anteprima accessibili in entrambe le direzioni di divisione.
- Titoli, prosa, enfasi, elenchi, citazioni, attività, codice e tabelle vengono visualizzati nell'area di modifica. Il menu in stile testo offre prosa e H1–H6.
- Fai clic, seleziona e digita all'interno delle celle della tabella e del codice senza espandere un intero blocco nell'origine. Il codice conserva lo sfondo e i controlli del blocco vengono visualizzati al passaggio del mouse o al focus della tastiera.
- Visualizza sorgente/Ritorna alla vista renderizzata opera su singoli blocchi. La sintassi complessa o incompleta mantiene un fallback di origine modificabile.
- La selezione dell'intero grafico utilizza il bordo della carta senza barre di colore sparse in alto/a sinistra; l'evidenziazione del testo sorgente e la copia, eliminazione e annullamento del grafico rimangono disponibili.
- Annulla/ripeti condiviso, input IME, scorciatoie di formattazione, selezioni multiple, trova/sostituisci e incolla rich-text da pagine Web o Word.
- L'editing dal vivo non è una promessa di supporto WYSIWYG completo per ogni estensione Markdown: testo semplice, sintassi complessa e prosa sovradimensionata utilizzano il fallback della fonte.

### Tabelle, immagini e allegati

- Il progettista visivo della tabella supporta modifiche e ordinamento di righe/colonne, allineamento e larghezze delle colonne. Le celle sul posto possono essere svuotate e modificate nuovamente.
- Nella modifica in tempo reale, fai clic con il pulsante destro su una cella per inserire una riga sopra o sotto, aggiungere una colonna a sinistra o a destra oppure eliminare la riga o la colonna corrente. Non puoi eliminare la riga di intestazione né l’unica colonna rimasta. Puoi annullare ogni operazione in un solo passaggio.
- Nelle tabelle lunghe l’intestazione resta visibile e la riga e la colonna attive sono evidenziate. Fai clic destro su una riga di dati per duplicarla o spostarla in alto o in basso. Ogni azione può essere annullata.
- Evidenzia più righe di prosa in una sola modifica utilizzando HTML portatile `<mark>` o disattiva un `==highlight==` legacy. Le annotazioni di lettura personali rimangono private e non modificano il documento.
- La modifica dal vivo visualizza anche una singola coppia `<mark>…</mark>` su righe dello stesso paragrafo. La modalità sorgente mantiene i tag e le interruzioni di riga originali.
- L'evidenziazione lascia intatti le formule, il codice, la parte introduttiva e gli identificatori delle note a piè di pagina. Seleziona l'etichetta completa per evidenziare un collegamento di riferimento rapido. Per rimuovere solo parte di un'evidenziazione, seleziona quelle parole e fai nuovamente clic su Evidenzia; le restanti evidenziazioni e la formattazione in grassetto vengono preservate.
- Anche il Legacy `==highlights==` attraverso interruzioni di linea morbide può essere parzialmente cancellato. Evidenziare le parole in grassetto o corsivo all'interno di una frase preserva entrambi gli stili nel lettore. Attiva nuovamente un'etichetta di riferimento completa per cancellarne l'evidenziazione senza modificarne la destinazione.
- La modifica in tempo reale preserva gli intervalli trasversali del layout originale quando si riutilizzano blocchi sostitutivi la cui lunghezza cambia, senza riscrivere il testo o annullare la cronologia o passare automaticamente alla modalità sorgente.
- Incolla normali tabelle di testo TSV o HTML con celle vuote, allineamento e annullamento conservati. Le celle unite non supportate o le tabelle multimediali complesse vengono rifiutate con feedback invece di sovrascrivere il contenuto.
- Utilizza allegati locali, URL online, immagini di riferimento o immagini Base64 incorporate. Regola le dimensioni, l'allineamento e le righe delle immagini, comprese le immagini all'interno delle tabelle.
- I payload di immagini Base64 lunghi vengono visualizzati come etichette di formato/dimensione anche in modalità sorgente. Solo la loro esposizione è condensata; la copia e il salvataggio preservano i dati completi dell'immagine.
- Per impostazione predefinita le immagini sono nella directory `assets` del documento. Lo storage integrato, PicGo Cloud, il server PicGo locale e PicGo CLI sono opzionali; i caricamenti non riusciti ricadono nell'allegato locale salvato.
- In v3.0.2, "Salva bozza di configurazione" mantiene i percorsi CLI e le preferenze HTTP offline durante la chiusura e il riavvio, senza modificare le impostazioni di caricamento attive o caricare un'immagine di prova. Verifica con successo il caricamento, quindi scegli esplicitamente "Salva e attiva" per applicare la configurazione.
- v3.0.2 riduce l'attesa di inattività dopo i caricamenti CLI gestiti e mostra le fasi più il tempo trascorso; la velocità di trasferimento dipende ancora dalla rete e dall'host. I caricamenti riusciti utilizzano URL online conservando i backup `assets`. I caricamenti non riusciti e le immagini inserite prima dell'abilitazione dell'hosting mantengono i riferimenti locali; le immagini esistenti non vengono mai caricate automaticamente.
- In v3.0.2, l'accesso PicGo CLI controlla prima l'autorizzazione esistente e mostra fasi separate di autorizzazione del browser e di controllo della validità. La chiusura, l'annullamento o il timeout mantengono il profilo separato. Utilizza "Riautorizza/cambia account" per cambiare account. Il solo accesso non convalida i caricamenti né abilita l'hosting; testare e salvare esplicitamente.
- La CLI "Verifica impostazioni di caricamento" utilizza automaticamente un'immagine di prova integrata; non è necessaria alcuna selezione di immagini. Il successo ti chiede di "Salvare e abilitare". Annulla o Esci lascia il caricamento disabilitato, con uno stato non salvato in evidenza e il salvataggio manuale disponibile mentre la verifica rimane valida.
- La preparazione della CLI mostra i byte/percentuale di download reali, le fasi e il tempo trascorso. L'installazione delle dipendenze utilizza un indicatore di attività anziché una percentuale complessiva simulata. I percorsi eseguibili manualmente si trovano nelle Impostazioni avanzate compresse.
- PicGo CLI funziona su richiesta senza un server in background. "Prepara CLI automaticamente" scarica le versioni aggiunte dalle fonti ufficiali Node.js/npm dopo la conferma, le verifica e le installa privatamente senza modificare la configurazione del sistema Node.js, PATH o npm. Sono supportati Windows x64, macOS Intel/Apple Silicon e Linux x64; sono necessari Internet e diverse centinaia di MB di spazio libero. Quindi accedi a PicGo Cloud tramite la CLI nel tuo browser (un profilo separato conserva le impostazioni esistenti) o seleziona una CLI `config.json` configurata attendibile; il vuoto riutilizza `~/.picgo/config.json`. Altri host possono ancora essere configurati con `picgo set` / `picgo use`. Il rilevamento della versione non può abilitare il caricamento: carica esplicitamente il PNG di prova integrato, ottieni un URL valido, quindi salva entro 10 minuti. L'immagine di prova rimane sull'host finché non la rimuovi. Sono supportati i percorsi CLI assoluti esistenti, incluso Windows `picgo.cmd` senza argomenti di comando. I caricamenti effettivi eseguono sempre `picgo upload`; HTTPS è richiesto per impostazione predefinita. In v3.0.2, gli host HTTP richiedono la conferma, la nuova verifica e il salvataggio dei rischi "Consenti URL immagine HTTP" espliciti. Gli URL non vengono mai aggiornati automaticamente. I caricamenti riusciti inseriscono l'URL originale mantenendo i backup locali, mentre gli errori preservano le risorse locali senza nuovi tentativi. Le immagini locali esistenti non vengono caricate automaticamente. v3.0.2 ricorda i componenti preparati in modo indipendente, li riscopre dopo la chiusura delle impostazioni o il riavvio e riconosce i componenti legacy completi senza abilitare automaticamente i caricamenti.
- Portable Markdown incorpora le immagini locali supportate in una nuova copia senza modificare l'originale o eliminare gli allegati. Online, riferimenti mancanti o complessi interrompono l'esportazione con feedback.

### 41 tipi di grafici e 95 modelli di formule

I grafici supportano un visualizzatore ingrandito in modalità lettura, anteprima divisa e editor live. Fare clic su Ingrandisci grafico, scorrere o utilizzare +/- per ingrandire e trascinare per eseguire la panoramica; Adatta alla finestra e Dimensioni reali reimpostano la vista. Al clic si aprono anche gli schemi Mermaid in modalità lettura; i grafici dei dati mantengono le interazioni della legenda. Premi Esc per chiudere. La visualizzazione non modifica il contenuto del documento, la configurazione del grafico o le dimensioni dell'esportazione.

I diagrammi di Gantt mantengono la visualizzazione della pianificazione: gli indicatori odierni fuori intervallo non allungano l'area di disegno né nascondono il contenuto del grafico nelle visualizzazioni adattate e a dimensioni reali.

La modifica in tempo reale della composizione dei record inizia senza aggiornare immediatamente la vista dell'editor o reimpostare la selezione nativa. La prima transazione di input nativa adotta questo stato e il rendering riprende dopo il commit. Gli aggiornamenti non essenziali di messa a fuoco, ortografia, equazioni, immagini e diagrammi attendono il termine della composizione. Le impostazioni dell'editor nidificato vengono riprodotte in ordine e lo smaltimento annulla i callback obsoleti. I blocchi di codice, l'immissione di blocchi incrociati, il trascinamento e il cambio di modalità proteggono anche la prima chiave fonetica. L'interruzione segnalata della finestra candidata di macOS è stata confermata risolta dall'utente sul proprio dispositivo; altre combinazioni sistema operativo/IME richiedono ancora test di regressione continui.

Le equazioni attive non scompaiono più a 300.000 caratteri del documento né si fermano dopo 256 equazioni. I documenti di grandi dimensioni vengono scansionati localmente in un lavoratore in background e le equazioni visibili vengono composte in piccoli batch. La scelta di Live ripristina le equazioni renderizzate; Altro → Visualizzazione equazione → Sorgente dell'equazione e l'azione della sorgente di ciascuna equazione rimangono disponibili. Il fallback dell'origine per altri blocchi complessi e i limiti di sicurezza della sintassi delle equazioni rimangono invariati.

- 22 tipi Mermaid + 19 grafici dati ECharts: diagrammi di flusso, diagrammi di sequenza, diagrammi di Gantt, mappe mentali, grafici a barre/linee, grafici a torta, istogrammi, mappe di calore del calendario e altro ancora.
- I tipi comuni forniscono la modifica della tela o della tabella dati; la sintassi complessa mantiene la modifica e l'anteprima del codice sorgente. I diagrammi di flusso includono parallelogrammi di input/output.
- I grafici vengono visualizzati direttamente nell'editor. Modifica grafico / Visualizza sorgente aggiorna il motore originale e la recinzione Markdown.
- 95 modelli di equazioni coprono matematica, fisica e chimica, con strutture visive, parametri, output in linea/visualizzato/numerato e rendering KaTeX/mhchem locale.
- Gli esempi incorporati sono organizzati per categoria. Il selettore corrente e gli esempi definiscono i modelli supportati; non tutte le configurazioni grafiche avanzate possono essere convertite in una forma visiva.

### Lettura e gestione dei documenti

Scegli tra otto colori di evidenziazione della lettura: giallo, verde, viola, cobalto, arancione, ciliegia, ciano e grafite. Le evidenziazioni e i punti dell'intestazione utilizzano i colori corrispondenti senza modificare il file Markdown.

La barra laterale ricorda automaticamente il suo ultimo stato espanso o compresso e lo ripristina prima della prima verniciatura, senza impostazioni aggiuntive o un'animazione di compressione. L'anteprima divisa segue il cursore a un'altezza relativa simile; lo scorrimento manuale dell'anteprima si ferma fino alla successiva interazione con l'editor.

- Profili di documenti ricercabili e comprimibili, ricerca di documenti, zoom, otto colori principali, temi chiaro/scuro e interfacce cinese/inglese.
- Le impostazioni del corpo e della matematica controllano in modo indipendente lo stile del corpo, la dimensione dell'equazione e quattro preimpostazioni di spaziatura della linea del corpo. Anteprima prima di salvare o annullare per ripristinare; il codice in linea utilizza uno sfondo neutro basato sul tema nella lettura e nella modifica dal vivo.
- Lo stesso pannello offre il rientro della prima riga (nessuno o due caratteri) e la spaziatura del paragrafo (compatta, standard o libera). Queste preferenze locali non inseriscono mai spazi o righe vuote nel file.
- Per salvare l'allineamento nel file, posiziona il cursore in prosa o seleziona più paragrafi. Apri Allineamento paragrafo dopo Grafici sulla barra degli strumenti per allineare a sinistra, al centro, a destra o cancellare l'allineamento. Quando la barra degli strumenti è troppo stretta, le stesse azioni vengono visualizzate in Altri formati. Annulla in un solo passaggio. Intestazioni, elenchi, virgolette, tabelle e blocchi di codice vengono saltati. Altri lettori Markdown potrebbero ignorare l'indicatore di allineamento; la prosa, l'enfasi e i collegamenti rimangono quelli normali di Markdown.
  Le equazioni visualizzate vengono saltate. Se l'editor non può verificare i limiti della formula, lascia il documento invariato e ne spiega il motivo.
- I controlli dell'editor per allineamento, colore, larghezza delle colonne, matematica e diagrammi includono brevi note su altri visualizzatori. Prima di condividere, utilizza Altro → Strumenti documento → Controlla → Controlla il documento per vedere quali estensioni supportate utilizza il tuo documento e con quale frequenza. Le note di compatibilità non sono errori e non modificano il documento.
- Mostra nella cartella di Windows seleziona il percorso completo del file senza indovinare la destinazione dai titoli delle finestre con lo stesso nome.
- Gli elenchi dei documenti mostrano il nome senza la sua estensione sulla prima riga e un badge di tipo più posizione sulla seconda, distinguendo TextPack, TextBundle e Markdown ordinario. I lunghi percorsi troncano senza nascondere il distintivo; passa il mouse per vedere nomi e percorsi completi. I file effettivi non vengono mai rinominati.
- Recenti, Preferiti e un esploratore di cartelle. Recente supporta il blocco, l'ordinamento e la rimozione della selezione multipla `Ctrl / ⌘`. `Shift + click` seleziona un intervallo inclusivo; `Ctrl / ⌘ + Shift + click` aggiunge un intervallo alla selezione. La rimozione dei record non elimina i file.
- Recenti conserva 100 file sbloccati, più i tuoi segnaposti. Il campo sotto le schede ricerca i nomi dei file e il testo salvato nell'elenco attivo; cambiando scheda si applica la stessa query al nuovo elenco. Le ricerche rimangono locali e non aprono documenti né caricano allegati di pacchetti.
- La libreria e la struttura del documento condividono una sottile barra di scorrimento che si attenua quando il puntatore si allontana e si illumina al passaggio del mouse o durante la navigazione tramite tastiera, senza spostare il testo dell'elenco.
- La ricerca non fa distinzione tra maiuscole e minuscole: nome file esatto (estensione facoltativa), prefisso nome file, altre corrispondenze di nomi file, quindi corrispondenze solo contenuto. I pareggi mantengono l'ordine della lista. La cancellazione della query ripristina l'elenco originale e i gruppi di pin.
- Rimuovi da recenti cancella solo un record. Per spostare un documento locale nel Cestino di sistema, fai clic con il pulsante destro del mouse su di esso, scegli Elimina file locale... e conferma il percorso completo. Gli allegati separati non vengono toccati. L'eliminazione di massa e le cartelle TextBundle non sono supportate.
- Gli elenchi lunghi eseguono il rendering solo delle righe vicine alla finestra. Le corrispondenze dei contenuti vengono visualizzate in batch e possono essere aperte prima del completamento della scansione.
- La rimozione collettiva utilizza una finestra di dialogo di conferma in-app compatibile con macOS dalla barra degli strumenti, dal menu contestuale o dal tasto Elimina. Annulla conserva la selezione; gli errori rimangono riproducibili senza influenzare i Preferiti o il documento non salvato.
- Rinomina, Salva con nome, versioni della cronologia e ripristino da crash. Il contenuto ripristinato entra prima nell'editor e viene scritto su disco solo dopo il salvataggio.
- Confronta le modifiche del disco con le modifiche correnti, salva una copia separata o unisci manualmente invece di sovrascrivere silenziosamente le modifiche di un'altra applicazione.
- Evidenziazione differita e ottimizzazioni dell'anteprima per documenti di grandi dimensioni. Le anteprime divise nascoste interrompono il rendering automatico e mostrano nuovi contenuti una volta ripristinati.
- I documenti di grandi dimensioni non entrano più in modalità sicura di sola lettura a causa del conteggio dei caratteri o delle immagini Base64 incorporate: lettura, modifica, ricerca, stampa ed esportazione rimangono disponibili. La prosa priva di marcatori evita l'analisi ridondante; Il layout della prosa fuori schermo e l'evidenziazione del codice vengono rinviati, con caricamento lento delle immagini. La stampa/esportazione carica esplicitamente le immagini complete. Documenti complessi e di grandi dimensioni potrebbero comunque richiedere tempo; l'apertura non tronca né riscrive mai la fonte.
- L'apertura del documento mostra un indicatore leggero nell'area di lettura dopo 300 ms, con un ulteriore suggerimento di attesa dopo 3 secondi. Riporta le fasi di apertura, elaborazione e visualizzazione senza percentuali fabbricate. La pagina esistente e l'elenco dei file rimangono visibili; il rendering produce tra le fasi e il cambio/chiusura dei documenti invalida gli aggiornamenti obsoleti dell'interfaccia utente.

### Esportazione e strumenti facoltativi

- TextPack/TextBundle utilizzano il normale flusso di lavoro di apertura, modifica e salvataggio, senza modalità separate di importazione/modifica diretta. Apri `.textpack` tramite Apri; trascina in un TextBundle, seleziona la sua directory `.textbundle` tramite Apri cartella o inserisci il pacchetto nel selettore file e seleziona il suo documento di testo. Ctrl/Comando+S e il salvataggio automatico di 10 secondi aggiornano il pacchetto originale corrente.
- Durante il salvataggio del pacchetto originale, l'editor mostra "Salvataggio pacchetto...". Puoi continuare a digitare; se la scrittura termina con le modifiche più recenti ancora nell'editor, lo stato ti dice che devono ancora essere salvate.
- Se digiti durante la preparazione e il salvataggio manuale si interrompe prima della scrittura, ti verrà chiesto di salvare nuovamente. Lo stato è visibile anche in modalità lettura e indica quando un documento precedente è ancora in fase di salvataggio.
- Le anteprime dei pacchetti caricano prima le immagini vicine e riutilizzano le letture. I candidati `srcset` locali mantengono un fallback `src` valido su schermi ad alto DPI; stampa/esporta materializza le immagini fuori schermo. TextPack salva e ripristina in streaming i dati del pacchetto in caso di arresto anomalo e conserva allegati, metadati e controlli dei conflitti.
- Document Check cerca le immagini all'interno del pacchetto, inclusi gli allegati aggiunti durante la modifica corrente. Nel lettore o nell'anteprima divisa, concedi l'accesso accanto a un'immagine online bloccata per aggiornarla anche nell'editor istantaneo. Seleziona più file locali o incolla più immagini fornite dagli appunti (fino a 32 per azione); vengono inseriti in ordine con un unico passaggio di annullamento.
- Il programma di installazione di Windows registra l'icona TextPack, il comando doppio clic e il candidato Apri con; la sostituzione del solo eseguibile dell'editor non aggiorna queste registrazioni di sistema, quindi esegui il nuovo programma di installazione. Gli utenti della versione portatile possono scegliere esplicitamente Altro → Imposta come app MD predefinita per registrare i candidati e aprire le Impostazioni di Windows. La registrazione non viene mai eseguita automaticamente all'avvio né sostituisce forzatamente un'applicazione predefinita scelta.
- Salva con nome offre Markdown, TextBundle e TextPack, oltre a testo normale per un documento TXT corrente. Per impostazione predefinita viene utilizzato il formato e l'estensione correnti prima di aprire la finestra di dialogo della posizione del sistema. I normali backup Markdown dello stesso formato non forzano la raccolta delle immagini; Le copie TXT preservano il testo esatto senza analizzare la sintassi dell'immagine. Le copie Markdown a cartelle incrociate continuano a ribasare i riferimenti alle immagini supportate. La modifica continua nella nuova copia solo dopo aver avuto successo; l'annullamento lascia il documento corrente invariato. Le copie da pacchetto a pacchetto conservano tutte le risorse e i metadati di terze parti senza sovrascrivere una destinazione esistente. Markdown (con immagini) nel pannello di esportazione crea una normale copia `.md + assets` senza cambiare il documento corrente; Il documento Pack (con immagini) crea comunque un nuovo `.textpack`. Nessuna delle due esportazioni modifica la fonte.
- Le revisioni del pacchetto riguardano testo, immagini e metadati. Le modifiche esterne interrompono il salvataggio automatico e richiedono un confronto, un'unione esplicita o una copia completa. Le voci ZIP invariate e i byte `info.json` originali vengono conservati; La directory salva in modo sicuro, sostituisce solo il testo e crea nuove immagini senza eliminare le risorse esistenti.
- Lo snapshot di ripristino identifica il pacchetto originale e la versione di partenza. La copia iniziale completa e i nuovi allegati restano in `bundle-sessions` nella cartella di configurazione, senza eliminazione automatica. Se manca l’originale puoi recuperare la bozza e salvarne una copia completa. L’app non ricrea né sovrascrive l’originale senza avvisarti. Sono consentite al massimo 64 aree di lavoro per un totale di 2 GiB. La quota viene controllata anche prima di inserire immagini. Limiti: 256 MiB per pacchetto, 64 MiB di testo e 25 MiB per immagine. Se in un pacchetto in formato cartella il salvataggio del testo fallisce dopo l’aggiunta degli allegati, l’app segnala il salvataggio parziale e conserva i dati di ripristino.
- Le risorse online richiedono ancora l'attivazione e non vengono mai scaricate automaticamente. I titoli del contorno vengono analizzati in contenitori inerti, impedendo alle immagini dei titoli di ignorare il consenso quando si accede all'editor. Le letture dell'immagine locale rimangono all'interno dell'area di lavoro controllata. La conversione preserva un solo BOM UTF-8 senza duplicarlo nei salvataggi successivi. Le destinazioni portatili Markdown, Markdown con immagini e di esportazione/copia dei pacchetti non possono trovarsi all'interno del pacchetto originale corrente o degli spazi di lavoro gestiti e i collegamenti simbolici/giunzioni della directory di destinazione non vengono seguiti; seleziona direttamente la directory reale. La ridenominazione diretta del pacchetto e le esportazioni basate su Pandoc non sono ancora supportate: chiudi il documento prima di rinominarlo nel file manager o esporta Markdown portatile prima di utilizzare Pandoc. Le esportazioni renderizzate ordinarie rimangono disponibili.
- La cronologia delle versioni ripristina il testo Markdown mantenendo gli allegati e i metadati del pacchetto corrente; non è un rollback storico completo del pacchetto. Le linee di base per il ripristino in caso di arresto anomalo del sistema e le nuove risorse vengono conservate separatamente nell'area di lavoro durevole.
- Le immagini online sono bloccate per impostazione predefinita. Scegli Carica immagini una volta o Consenti sempre questo documento oppure modifica l'impostazione predefinita e cancella i documenti ricordati in Impostazioni. Questa autorizzazione non consente stili di rete o grafici. L'imballaggio normale non scarica mai immagini esterne.
- Il packaging e la conversione del formato non scaricano mai immagini remote. Vengono segnalate risorse mancanti, esterne al pacchetto e non verificate; non è promessa la completa disponibilità offline. Le immagini online richiedono il caricamento esplicito dopo l'apertura di un pacchetto. Sono supportate le immagini Markdown ordinarie, di riferimento, HTML `img src` e delle note a piè di pagina; le immagini reattive complesse come `srcset` non sono ancora supportate. Le conversioni creano solo nuovi target e rifiutano percorsi non sicuri, collegamenti e archivi di grandi dimensioni. Per conservare un'immagine, fai clic con il pulsante destro del mouse su di essa in un lettore di pacchetti o in un'anteprima divisa e conferma la sostituzione annullabile. Per la conversione in blocco, scegli Esporta → Comprimi documento (con immagini) → Salva copia TextPack offline…. Vengono recuperate solo le immagini raster HTTPS pubbliche; i collegamenti non riusciti vengono conservati e segnalati, le immagini reattive complesse non sono supportate e il documento originale rimane invariato.
- Il salvataggio offline decodifica le immagini prima di sostituire i collegamenti. Le immagini danneggiate e quelle che superano i limiti di decodifica rimangono collegate. Il salvataggio automatico dello stesso testo non interrompe un'esportazione in blocco; le modifiche al pacchetto sorgente da parte di un altro programma lo interrompono comunque. Escape ritorna al pannello di esportazione dalla conferma o richiede l'annullamento durante un download in blocco.
- Fino a quando le risorse di rete non sono consentite nella sessione pacchetto-documento, i grafici mostrano l'origine e gli stili potenzialmente portanti della rete sono disabilitati; rimangono gli stili di layout delle immagini normali. L'attivazione ripristina il rendering. La stampa e le esportazioni renderizzate richiedono prima l'autorizzazione. Questa policy di sola sessione non riscrive mai il documento di origine.
- Un punto di ingresso di esportazione fornisce Word, HTML con/senza stile, PDF, PNG/JPEG ad alta risoluzione e Markdown portatile.
- PDF preferisce Edge/Chrome/Chromium installato, con la stampa di sistema come fallback. Il Pandoc locale opzionale aggiunge EPUB, RTF, ODT, LaTeX e altri formati.
- Controllo ortografico inglese offline e dizionario personale, oltre a controlli di documenti, ricerca di cartelle e sostituzione batch confermata in anteprima.
- La modifica e la revisione AI opzionali utilizzano il provider configurato e la chiave API. Selezionare l'ambito e confermare l'invio; rivedere e annullare il risultato. Le chiavi utilizzano l'archiviazione delle credenziali del sistema, non i documenti o le preferenze ordinarie.

## Supporto per Markdown

| Categoria | Sintassi supportata |
|---|---|
| Testo | Grassetto, corsivo, barrato, evidenziato, colore del testo, sottolineato, apice, pedice, codice in linea |
| Struttura | H1–H6, Elenchi, attività, virgolette, regole orizzontali, blocchi di codice, tabelle, HTML e blocchi comprimibili |
| Collegamenti e risorse | Collegamenti, collegamenti di riferimento, immagini, note a piè di pagina, sommario autonomo `[TOC]` |
| Equazioni e diagrammi | LaTeX, mhchem (Formule chimiche), `\tag{…}` (Numerazione delle equazioni), Mermaid, ECharts |

L'anteprima si basa su CommonMark/GFM con estensioni come evidenziazioni e note a piè di pagina. DOMPurify disinfetta l'HTML; gli script e gli URL non sicuri non vengono conservati come contenuto eseguibile. Altri lettori potrebbero differire nel supporto di colori, layout di immagini, equazioni e grafici.

Quillite supporta semplici span cinesi in grassetto come `**另一行（列）**的` senza riscrivere la fonte. Altri lettori potrebbero visualizzare questa sintassi letteralmente.

## Privacy e accesso alla rete

- La lettura ordinaria, la modifica e il rendering delle equazioni vengono eseguiti localmente. Le immagini online, i controlli degli aggiornamenti e le funzionalità cloud abilitate esplicitamente richiedono una connessione di rete.
- L'opzione di miglioramento del prodotto controlla solo le segnalazioni di errori. Se abilitati, i report includono errori di pulizia del percorso, tipo di sistema, versione e regione risolta dal server. Disabilitandolo si interrompe la segnalazione degli errori.
- Il reporting anonimo delle attività giornaliere viene eseguito in modo indipendente, al massimo una volta al giorno per installazione, con un identificatore di installazione, versione, tipo di sistema e architettura. Il server memorizza un hash dell'identificatore irreversibile e una regione risolta, non l'IP di origine. Sono esclusi documenti, nomi, percorsi, recapiti e azioni specifiche.
- Il feedback invia solo contenuti inseriti dall'utente, screenshot caricati esplicitamente, dettagli di contatto opzionali e versioni di app/sistemi. Il server registra l'IP e la regione della richiesta per gli amministratori; il documento corrente non viene allegato automaticamente.
- Le richieste AI confermate vanno al fornitore selezionato; i caricamenti dell'hosting delle immagini seguono la modalità di archiviazione scelta. Controlla le politiche sulla privacy e sulla fatturazione di ciascun fornitore prima dell'uso.

## Schermate

Schermate di documenti di esempio nella versione 3.5.0. Le immagini si adattano al tema chiaro o scuro del tuo browser.

Modifica in tempo reale: digita direttamente paragrafi, elenchi e tabelle formattati.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/it/dark/04-live-editor.png">
  <img src="../../screenshots/readme/it/04-live-editor.png" alt="v3.5.0 · Lettura e modifica">
</picture>

| Schermata iniziale | Vista di lettura |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/it/dark/01-home.png"><img src="../../screenshots/readme/it/01-home.png" alt="v3.5.0 · Schermata iniziale"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/it/dark/02-reader.png"><img src="../../screenshots/readme/it/02-reader.png" alt="v3.5.0 · Vista di lettura"></picture> |

La modalità sorgente ripristina l'anteprima divisa. È possibile scambiare i due riquadri.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/it/dark/03-split-editor.png">
  <img src="../../screenshots/readme/it/03-split-editor.png" alt="v3.5.0 · Codice sorgente e anteprima">
</picture>

La [galleria di schermate](../../screenshots/README.md#italiano) mostra i temi chiaro e scuro in tutte le 11 lingue. Per i comandi, consulta la guida rapida.

## Sviluppo locale

Installa Go 1.25, Node.js 22, Wails 2.13 e le dipendenze di sistema per Wails. Esegui i seguenti comandi dalla root del repository:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

Il punto di ingresso principale incorpora il frontend e lo collega al backend desktop. Costruisci il frontend prima di eseguire i controlli Go. Puoi anche creare un programma di installazione di Windows senza pubblicare una versione. [main.go](../../main.go) · [Back-end desktop](../../internal/desktop) · [Costruisci e testa le istruzioni](../../docs/testing.md) · [Crea il programma di installazione di Windows localmente](../../RELEASING.md#local-windows-packaging)

## Documentazione del progetto

- [Layout del repository e codice sorgente](../../docs/repository-layout.md) — Punto di ingresso desktop, moduli backend, frontend, test e strumenti di rilascio.

- [Registro delle modifiche](../../CHANGELOG.md) · [Note dettagliate per la versione 3.0.0](../../docs/releases/3.0.0-details.md)
- [Guida al contributo](../../CONTRIBUTING.md) · [Test](../../docs/testing.md) · [Politica di sicurezza](../../SECURITY.md)
- [Guida per gli assistenti di codifica AI](../../AGENTS.md) · [Manuale di manutenzione (cinese)](../../docs/maintainer-guide.md) · [Guida alla liberazione](../../RELEASING.md)
- [Ottimizzazioni della memoria, stampa delle immagini e verifica sul ramo di sviluppo](../../docs/resource-lifecycle.md)
- [Codice sorgente del sito ufficiale](https://github.com/liuhang798/quillite-markdown-website)
- [Licenza del MIT](../../LICENSE)
