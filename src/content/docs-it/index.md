---
title: KulmanLab CAD — Riferimento comandi
description: Riferimento comandi KulmanLab CAD — guida completa a tutti i comandi di disegno, modifica, annotazione, livelli, misura e file in KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, comandi CAD, CAD gratuito browser, editor DXF online, comandi di disegno, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — Riferimento comandi

Benvenuto nel riferimento comandi di **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) è uno strumento CAD gratuito basato su browser per disegnare, modificare ed esportare file DXF — senza installazione richiesta. Usa la barra laterale per sfogliare tutti i comandi disponibili raggruppati per pannello.

## Forme

| Comando | Cosa fa |
|---------|---------|
| [Line](./commands/line/) | Traccia un segmento tra due punti |
| [Polyline](./commands/polyline/) | Traccia un percorso aperto multi-segmento |
| [Rectangle](./commands/rectangle/) | Traccia un rettangolo allineato agli assi |
| [Polygon](./commands/polygon/) | Disegna un poligono regolare dal centro o da un lato |
| [Circle](./commands/circle/) | Traccia un cerchio da centro e raggio o diametro, oppure per due o tre punti |
| [Arc](./commands/arc/) | Traccia un arco attraverso tre punti, o a partire da inizio, centro, fine, angolo, lunghezza, direzione o raggio |
| [Ellipse](./commands/ellipse/) | Traccia un'ellisse per centro e due assi |
| [Hatch](./commands/hatch/) | Riempie la regione che circonda un punto cliccato con un motivo |
| [Spline CV](./commands/spline-cv/) | Traccia una spline posizionando vertici di controllo |
| [Spline Fit](./commands/spline-fit/) | Traccia una spline che passa per i punti cliccati |
| [Point](./commands/point/) | Posiziona punti in posizioni cliccate o digitate |
| [Point Divide](./commands/point-divide/) | Posiziona punti che dividono un oggetto in lunghezze uguali |
| [Point Interval](./commands/point-interval/) | Posiziona punti a distanza fissa lungo un oggetto |

## Modifica

| Comando | Cosa fa |
|---------|---------|
| [Move](./commands/move/) | Sposta le entità selezionate in una nuova posizione |
| [Copy](./commands/copy/) | Copia le entità selezionate in una nuova posizione |
| [Rotate](./commands/rotate/) | Ruota le entità selezionate attorno a un punto base |
| [Mirror](./commands/mirror/) | Riflette le entità selezionate rispetto a una linea |
| [Scale](./commands/scale/) | Scala le entità selezionate attorno a un punto base |
| [Align](./commands/align/) | Trasla, ruota e scala facoltativamente le entità usando coppie di punti |
| [Stretch](./commands/stretch/) | Sposta i punti dentro la finestra di selezione e lascia il resto al suo posto |
| [Delete](./commands/delete/) | Elimina le entità selezionate dal disegno |
| [Trim](./commands/trim/) | Accorcia una linea, un arco, un cerchio, un'ellisse, una polilinea o una spline alle intersezioni |
| [Extend](./commands/extend/) | Prolunga una linea, un arco, un'ellisse o una polilinea aperta fino al limite più vicino |
| [Offset](./commands/offset/) | Crea una copia parallela di un'entità a una distanza data |
| [Fillet](./commands/fillet/) | Raccorda un angolo tra due linee, archi, cerchi o segmenti di polilinea con un arco tangente |
| [Chamfer](./commands/chamfer/) | Taglia un angolo diagonale tra due linee o polilinee |
| [Explode](./commands/explode/) | Scomporre una polilinea in linee e archi, o un blocco in ciò che disegna |
| [Clipboard Copy](./commands/clipboard-copy/) | Copia la selezione negli appunti di sistema |
| [Clipboard Paste](./commands/clipboard-paste/) | Incolla entità dagli appunti di sistema |
| [Undo](./commands/undo/) | Annulla l'ultima azione |
| [Redo](./commands/redo/) | Ripristina l'ultima azione annullata |
| [Array Grid](./commands/array-grid/) | Ripete le entità in una griglia rettangolare di righe e colonne |
| [Array Polar](./commands/array-polar/) | Ripete oggetti attorno a un punto centrale |

## Annotazione

| Comando | Cosa fa |
|---------|---------|
| [Text](./commands/text/) | Posiziona un'etichetta di testo sulla lavagna |
| [Leader](./commands/leader/) | Traccia un'annotazione multilinea guida con punta di freccia e testo |
| [LeaderAdd](./commands/leader-add/) | Aggiunge un braccio aggiuntivo a una linea guida multipla esistente |
| [LeaderRemove](./commands/leader-remove/) | Rimuove un braccio da una linea guida multipla esistente |
| [Dimension Linear](./commands/dim-linear/) | Aggiunge una quota orizzontale o verticale |
| [Dimension Aligned](./commands/dim-aligned/) | Aggiunge una quota allineata a due punti |
| [Dimension Continue](./commands/dim-continue/) | Concatena una nuova quota dall'ultima |
| [Dimension Radius](./commands/dim-radius/) | Aggiunge una quota di raggio a un cerchio o arco |
| [Dimension Diameter](./commands/dim-diameter/) | Aggiunge una quota di diametro a un cerchio o arco |
| [Dimension Angular](./commands/dim-angular/) | Aggiunge una quota angolare a due linee, un arco o un cerchio |

## Livello

| Comando | Cosa fa |
|---------|---------|
| [LayerManager](./commands/layer-manager/) | Aggiungi livelli e modifica per ciascuno congelamento, blocco, stampa, colore, spessore e tipo linea |
| [LayerMakeCurrent](./commands/layer-make-current/) | Imposta il livello attivo per corrispondere al livello dell'entità cliccata |
| [LayerMatch](./commands/layer-match/) | Riassegna le entità selezionate al livello di un'entità sorgente |
| [LayerIsolate](./commands/layer-isolate/) | Congela tutti i livelli tranne quelli delle entità selezionate |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Scongela tutti i livelli in un solo passaggio |
| [Isolate](./commands/isolate/) | Nasconde tutto tranne gli oggetti che scegli |
| [Hide](./commands/hide/) | Nasconde gli oggetti che scegli |
| [Unisolate](./commands/unisolate/) | Mostra di nuovo tutto ciò che Isolate e Hide hanno nascosto |

## Tavole

| Comando | Cosa fa |
|---------|---------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Crea una finestra di visualizzazione in un layout carta selezionando due angoli |
| [ViewportCopy](./commands/viewport-copy/) | Duplica una finestra di visualizzazione in una nuova posizione |
| [PageManager](./commands/page-manager/) | Modifica il formato carta e la scala di un layout |

## Blocchi

| Comando | Cosa fa |
|---------|---------|
| [Block Create](./commands/block-create/) | Creare un blocco da oggetti |
| [Block Insert](./commands/block-insert/) | Posizionare un blocco scelto tra le anteprime dei blocchi del disegno |

## Navigazione

| Comando | Cosa fa |
|---------|---------|
| [Pan](./commands/pan/) | Clicca e trascina per spostare la finestra di visualizzazione |
| [Zoom In](./commands/zoom-in/) | Esegue lo zoom avanti nella finestra di visualizzazione |
| [Zoom Out](./commands/zoom-out/) | Esegue lo zoom indietro nella finestra di visualizzazione |
| [Fit](./commands/fit/) | Adatta tutte le entità nella finestra di visualizzazione |
| [Object Snap Settings](./commands/object-snap-settings/) | Impostazioni disegno: snap ad oggetto, puntamento, griglia e input in un'unica finestra |
| [Options](./commands/options/) | Tema, colore di risalto, bagliore al passaggio, lingua e unità DXF |
| [Help](./commands/help/) | Indirizzo di contatto e dettagli tecnici necessari per segnalare un bug |

## Misura

| Comando | Cosa fa |
|---------|---------|
| [Measure](./commands/measure/) | Legge distanze, lunghezze, angoli e aree attorno al cursore |
| [Distance](./commands/distance/) | Misura la distanza tra due punti |
| [Angle](./commands/angle/) | Misura l'angolo tra tre punti |
| [Area](./commands/area/) | Misura l'area e il perimetro di un poligono |

## Stili

| Comando | Cosa fa |
|---------|---------|
| [Match Properties](./commands/match-properties/) | Copia il colore, il livello e altre proprietà da un'entità ad altre |
| [Font Manager](./commands/font-manager/) | Sfoglia, seleziona e carica font TTF personalizzati |
| [FontAdd](./commands/font-add/) | Carica un font TTF personalizzato direttamente dal terminale |
| [Hatch Manager](./commands/hatch-manager/) | Sfoglia la libreria di motivi hatch e carica file .pat |
| [HatchAdd](./commands/hatch-add/) | Carica un file di motivi .pat dal terminale |
| [StileTesto](./commands/text-style/) | Crea e gestisci stili di testo con nome per i nuovi testi |
| [StileGuida](./commands/leader-style/) | Crea e gestisci stili multileader con nome |
| [StileQuota](./commands/dimension-style/) | Crea e gestisce stili con nome per le nuove quote |

## File

| Comando | Cosa fa |
|---------|---------|
| [Import](./commands/import/) | Apre un file di disegno DXF o JSON, dal computer o da Google Drive |
| [New File](./commands/new-file/) | Avvia un nuovo disegno vuoto |
| [File Manager](./commands/file-manager/) | Sfoglia, rinomina o elimina i disegni salvati nel browser |
| [Print Manager](./commands/print-manager/) | Esporta un'area del disegno come immagine o PDF |
| [Share](./commands/share/) | Crea un link che apre una copia del disegno, tramite Google Drive |
| [Export Manager](./commands/export-manager/) | Salva il disegno come DXF o JSON, sul computer o su Google Drive |
| [Wipe Storage](./commands/wipestorage/) | Cancella tutti i disegni dall'archivio del browser |

## Ripristino

Se l'applicazione si blocca ad ogni avvio (ad esempio dopo aver lavorato con coordinate estremamente grandi), puoi cancellare tutti i dati archiviati localmente aggiungendo `?resetKulmanLocalStorage` all'URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Questo elimina tutto dal database locale del browser e apre il disegno di esempio con cui parte l'applicazione. Il parametro `?resetKulmanLocalStorage` si rimuove automaticamente dall'URL. Usalo come ultima risorsa quando [Wipe Storage](./commands/wipestorage/) non è accessibile perché l'applicazione non si carica del tutto.

## Come funzionano i comandi

Ogni comando segue lo stesso schema:

1. **Attiva** — clicca il pulsante nella barra degli strumenti o digita il nome del comando nel terminale in fondo allo schermo.
2. **Segui il prompt** — il terminale indica quale input è atteso successivamente.
3. **Termina o annulla** — la maggior parte dei comandi termina automaticamente dopo l'ultimo input. Premi **Esc** in qualsiasi momento per annullare.

I comandi digitati accettano anche gli alias brevi standard, come `L` per Line, `C` per Circle, `TR` per Trim e `X` per Explode.

## Selezionare oggetti

Diversi comandi di modifica (Move, Copy, Rotate, Mirror, Scale, Delete) condividono lo stesso comportamento di selezione:

- **Clicca** su un'entità per selezionarla o deselezionarla.
- **Riquadro verso destra** (clicca un punto vuoto, spostati da sinistra a destra e clicca di nuovo) per la selezione rigorosa — vengono selezionate solo le entità completamente all'interno del riquadro.
- **Riquadro verso sinistra** (da destra a sinistra) per la selezione incrociata — viene selezionata qualsiasi entità che interseca il riquadro.
- Premi **Invio** o **Spazio** per confermare la selezione e passare al passaggio successivo.

Senza comandi in corso puoi anche selezionare con il **lazo**: premi su un punto vuoto e trascina attorno a ciò che vuoi. Tracciato in senso orario prende solo ciò che sta interamente dentro; in senso antiorario anche ciò che tocca. È disattivato per impostazione predefinita: attivalo con l’interruttore **Lasso** nella barra di controllo.
