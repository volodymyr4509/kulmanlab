---
title: Export Manager — Salvare Disegni come DXF o JSON sul Computer o su Google Drive
description: "Salva il disegno corrente come DXF o JSON, sul tuo computer o sul tuo Google Drive, spuntando quali tipi di entità e stili includere. Entrambi contengono geometria, testo, quote, guide, tratteggi, solidi e riferimenti a blocco, oltre a layer e tipi di linea."
keywords: [esporta DXF, salva DXF su Google Drive, esporta su Google Drive, esporta file CAD, scarica DXF browser, salva DXF online, esporta JSON CAD, esportazione KulmanLab, scarica file CAD, esportazione DXF, salva disegno su file, download DXF]
group: file
order: 6
---

# Export Manager

Il comando `GestoreEsportazione` salva il disegno corrente come **DXF** per la compatibilità con altri strumenti CAD o come **JSON** per salvataggi a fedeltà piena dentro KulmanLab CAD. Va sul tuo computer come download, oppure in una cartella KulmanLab del tuo [Google Drive](#salvare-su-google-drive). Un'unica lista di caselle decide che cosa finisce nel file.

## Come esportare

1. Clicca sul pulsante **Export** della barra degli strumenti (icona di download) nel pannello file, oppure digita `GestoreEsportazione` nel terminale.
2. Si apre la finestra **Gestore esportazione**. A sinistra ci sono le schede **Formato** e **Salva in**; a destra, sotto **Scegli cosa includere**, un elenco dei tipi di entità del disegno e un elenco dei suoi stili, ogni riga con una casella e un conteggio. Una riga sopra di essi dice, ad esempio, *12 di 12 oggetti*.
3. Scegli **DXF** o **JSON** sotto **Formato** e controlla l'elenco **Unità** accanto.
4. Sotto **Salva in**, scegli **Questo computer** oppure **Google Drive**.
5. Deseleziona ciò che vuoi lasciare fuori. All'inizio è tutto selezionato.
6. Clicca **Esporta**. La finestra si chiude quando il file è stato scaricato o salvato su Drive.

Premi `Esc`, clicca **Annulla** o la ✕, oppure clicca fuori dalla finestra per chiuderla senza esportare. La finestra mantiene sempre la stessa dimensione, qualunque formato o destinazione scegli. **Formato** e **Salva in** vengono ricordati per la volta successiva; chi arriva per la prima volta parte da JSON e Google Drive.

## Scegliere che cosa esportare

L'elenco **Oggetto** ha una riga per ogni tipo effettivamente presente nel disegno, tra:

Linea · Cerchio · Arco · Ellisse · Polilinea · Spline · Punto · Testo · QuotaRaggio · QuotaDiametro · QuotaAngolare · QuotaLineare · Direttrice · Tratteggio · Solido 2D · Riferimento a blocco

L'elenco **Stile** ha tre righe: stili di testo, stili di linea di richiamo e stili di quota. Togliendo la spunta a una riga, nel file restano solo i suoi stili integrati, come `Standard`.

- **Una sola selezione vale per entrambi i formati.** Ciò che deselezioni resta fuori sia che il formato sia **JSON** o **DXF**.
- **La casella nell'intestazione di un elenco** spunta o toglie la spunta a tutto l'elenco.
- **I conteggi sono un'istantanea.** Sono presi all'apertura. Chiudi e riapri per rinfrescarli.
- **L'elenco Entity riguarda lo spazio modello.** Conta e filtra solo le entità dello spazio modello. Tutto ciò che è disegnato su un layout, o dentro una definizione di blocco, finisce nel file qualunque cosa sia spuntata.
- **Non viene cancellato nulla.** Togliere la spunta modella solo il file esportato; il disegno resta intatto.

**QuotaLineare** copre quote lineari, allineate e continue: un unico tipo di entità creato da tre comandi diversi. Raggio, diametro e angolo hanno ciascuno la propria riga.

Per un file di taglio, togli la spunta a Testo, alle righe delle quote, a Direttrice e a Tratteggio, e l'esportazione come **DXF** lascia nello spazio modello la sola geometria di taglio — vedi [preparare un DXF per il taglio laser](/it/blog/prepare-dxf-for-laser-cutting/).

## Scegliere un formato

L’interruttore **Formato** in cima alla colonna di sinistra sceglie il tipo di file per l’unico pulsante **Esporta**.

| Formato | Estensione | Ideale per | Limitazioni |
|---------|-----------|-----------|-------------|
| **JSON** *(nativo)* | `.json` | Salvare il lavoro da riaprire in KulmanLab CAD | Non compatibile con altri strumenti CAD |
| **DXF** | `.dxf` | Condivisione con FreeCAD, LibreCAD, ecc. | Quanto sopravvive dipende dall'applicazione che lo riceve |

**Quando usare JSON:** ogni volta che vuoi salvare una copia completa del tuo lavoro. JSON è il formato nativo di KulmanLab e preserva ogni entità esattamente — incluse quote, leader, hatch e tutti i dati dei layer.

**Quando usare DXF:** quando devi consegnare il disegno a qualcuno che usa un'altra applicazione CAD. Il file esportato usa il formato DXF AC1032 e può essere aperto nella maggior parte degli strumenti compatibili con DXF.

## Salvare su Google Drive

Sotto **Salva in**, scegli **Google Drive** per mettere il file nel tuo Drive invece di scaricarlo. Una nota sotto la scelta dice dove va a finire.

- **Una cartella KulmanLab.** Il file finisce in una cartella chiamata KulmanLab nel tuo Drive. KulmanLab chiede a Google solo l'accesso ai file che salva da sé (il permesso `drive.file`), quindi non può raggiungere nient'altro nel tuo Drive.
- **Salvare di nuovo aggiorna il file.** Esportare di nuovo lo stesso disegno nello stesso formato sovrascrive il suo file su Drive invece di aggiungere una copia. Un DXF e un JSON dello stesso disegno sono due file separati.
- **Accesso.** La prima volta Google apre una finestra di accesso che chiede quell'autorizzazione. Poi KulmanLab riutilizza l'accesso finché dura, quindi ti viene chiesto meno spesso. Puoi revocare l'accesso in qualsiasi momento nelle autorizzazioni del tuo account Google.
- **A operazione conclusa.** Il terminale riporta *Salvato su Google Drive* con il nome del file.

Se il salvataggio fallisce, accanto a **Esporta** compare un messaggio e la finestra resta aperta per riprovare:

| Messaggio | Cosa fare |
|---|---|
| L’accesso a Google Drive non è stato consentito | Hai chiuso o rifiutato la finestra di Google. Esporta di nuovo e consenti l'accesso. |
| La finestra di accesso Google è stata bloccata | Consenti i pop-up per il sito, poi riprova. |
| Impossibile salvare su Google Drive | Controlla la connessione e riprova. |

Scegli invece **Questo computer** e il browser scarica il file, di solito nella cartella Download, e ogni esportazione crea un nuovo file.

:::note Non disponibile ovunque
Google non è raggiungibile da alcuni paesi. Lì la scheda **Salva in** è nascosta e l'Export Manager si limita a scaricare.
:::

## Cosa viene esportato per formato

### Esportazione JSON

Ogni tipo di entità è incluso:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Quote (lineare, allineata, continuata, raggio, diametro, angolo)
- Leaders (multileader)
- Hatches, incluso il loro motivo, scala, angolo e origine
- Layers e Linetypes
- I layout con i loro viewport, e gli stili di testo, direttrice e quota
- Solidi e riferimenti a blocco, con i blocchi che disegnano

### Esportazione DXF

Ogni tipo di entità è incluso:

- Lines, Circles, Arcs, Ellipses, Polylines (esportate come `LWPOLYLINE`), Splines, Points
- Text
- Quote (lineare, allineata, continuata, raggio, diametro, angolo)
- Leaders (multileader)
- Hatches, incluso il loro motivo, scala, angolo e origine
- Layers e Linetypes
- Layout, con nome, formato carta e ordine delle schede, tutto ciò che è disegnato su ciascuno e le loro finestre con scala e blocco — così un layout torna intatto quando il file viene riaperto
- Solidi come `SOLID` e riferimenti a blocco come `INSERT` con i valori degli attributi; i loro blocchi vengono scritti come definizioni di blocco

Il file viene scritto come DXF AC1032, così un disegno esportato da KulmanLab si apre negli altri strumenti compatibili DXF con la sua annotazione intatta, invece di arrivare come geometria nuda.

Che cosa ne faccia poi ciascuna applicazione ricevente continua a variare: il supporto DXF cambia da strumento a strumento, e uno più vecchio può ignorare entità che uno più recente legge. Se un disegno deve apparire identico ovunque, [Print Manager](../print-manager/) lo cattura invece come PDF o immagine.

## Unità

L'elenco **Unità** sotto **Formato** indica quale unità dichiara un DXF: millimetri (predefinito), centimetri, metri, pollici, piedi o senza unità. I numeri vengono scritti esattamente come disegnati; cambia solo l'unità dichiarata, che è ciò che una macchina di taglio laser o un altro programma CAD legge per dimensionare il pezzo. Viene mostrato anche per JSON, ma solo un DXF è scritto in un'unità.

L’elenco parte dalla riga **Unità** delle [Opzioni](../options/) a ogni apertura di Export Manager; un’unità scelta qui vale solo per quell’esportazione, e la successiva riparte dalle Opzioni.

## Nome del file esportato

Il file prende il nome dal file di disegno corrente (es. `myplan.json`), con l'estensione cambiata in base al formato scelto, sia che venga scaricato sia che venga salvato su Drive. Un disegno mai nominato viene esportato come `drawing.dxf` o `drawing.json`.

## Differenza tra Export Manager e Print Manager

| Funzione | Export Manager | Print Manager |
|----------|-----------------|-----------------|
| Output | File sorgente vettoriale (.dxf / .json) | Immagine raster (.png / .jpeg / .webp / .pdf) |
| Modificabile in altri strumenti | Sì (DXF) | No |
| Preserva layer e linetype | Sì | No (renderizzato piatto) |
| Cattura quote e leader | Sì | Sì |

Usa **Export Manager** quando hai bisogno di un file modificabile. Usa [Print Manager](../print-manager/) quando hai bisogno di un'istantanea visiva.

## Comandi correlati

- [Import](../import/) — apri un file DXF o JSON, dal tuo computer o da Google Drive
- [Share](../share/) — crea un link che apre una copia del disegno
- [Print Manager](../print-manager/) — esporta la tela come immagine PNG, JPEG, WebP o PDF
- [File Manager](../file-manager/) — sfoglia i disegni salvati nell'archiviazione del browser
