---
title: Export Manager — Scaricare Disegni come DXF o JSON
description: "Scarica il disegno corrente come DXF o JSON, spuntando quali tipi di entità e stili includere. Entrambi contengono geometria, testo, quote, guide, tratteggi, solidi e riferimenti a blocco, oltre a layer e tipi di linea."
keywords: [esporta DXF, esporta file CAD, scarica DXF browser, salva DXF online, esporta JSON CAD, esportazione KulmanLab, scarica file CAD, esportazione DXF, salva disegno su file, download DXF]
group: file
order: 6
---

# Export Manager

Il comando `GestoreEsportazione` scarica il disegno corrente sul tuo file system, come **DXF** per la compatibilità con altri strumenti CAD o come **JSON** per salvataggi a fedeltà piena dentro KulmanLab CAD. Un'unica lista di caselle decide che cosa finisce nel file.

## Come esportare

1. Clicca sul pulsante **Export** della barra degli strumenti (icona di download) nel pannello file, oppure digita `GestoreEsportazione` nel terminale.
2. La finestra **Gestore esportazione** si apre con un elenco dei tipi di entità del disegno e un elenco dei suoi stili, ogni riga con una casella e un conteggio.
3. Deseleziona ciò che vuoi lasciare fuori. All'inizio è tutto selezionato.
4. Clicca **Esporta JSON** o **Esporta DXF**. Il file scende nella cartella dei download e la finestra si chiude.

Premi `Esc` per chiudere il popup senza esportare.

## Scegliere che cosa esportare

L'elenco **Oggetto** ha una riga per ogni tipo effettivamente presente nel disegno, tra:

Linea · Cerchio · Arco · Ellisse · Polilinea · Spline · Punto · Testo · QuotaRaggio · QuotaDiametro · QuotaAngolare · QuotaLineare · Direttrice · Tratteggio · Solido 2D · Riferimento a blocco

L'elenco **Stile** ha tre righe: stili di testo, stili di linea di richiamo e stili di quota. Togliendo la spunta a una riga, nel file restano solo i suoi stili integrati, come `Standard`.

- **Una sola selezione vale per entrambi i formati.** Ciò che deselezioni resta fuori sia che tu clicchi **Esporta JSON** sia **Esporta DXF**.
- **La casella nell'intestazione di un elenco** spunta o toglie la spunta a tutto l'elenco.
- **I conteggi sono un'istantanea.** Sono presi all'apertura. Chiudi e riapri per rinfrescarli.
- **L'elenco Entity riguarda lo spazio modello.** Conta e filtra solo le entità dello spazio modello. Tutto ciò che è disegnato su un layout, o dentro una definizione di blocco, finisce nel file qualunque cosa sia spuntata.
- **Non viene cancellato nulla.** Togliere la spunta modella solo il file esportato; il disegno resta intatto.

**QuotaLineare** copre quote lineari, allineate e continue: un unico tipo di entità creato da tre comandi diversi. Raggio, diametro e angolo hanno ciascuno la propria riga.

Per un file di taglio, togli la spunta a Testo, alle righe delle quote, a Direttrice e a Tratteggio, e **Esporta DXF** lascia nello spazio modello la sola geometria di taglio — vedi [preparare un DXF per il taglio laser](/it/blog/prepare-dxf-for-laser-cutting/).

## Scegliere un formato

| Formato | Estensione | Ideale per | Limitazioni |
|---------|-----------|-----------|-------------|
| **JSON** *(nativo)* | `.json` | Salvare il lavoro da riaprire in KulmanLab CAD | Non compatibile con altri strumenti CAD |
| **DXF** | `.dxf` | Condivisione con FreeCAD, LibreCAD, ecc. | Quanto sopravvive dipende dall'applicazione che lo riceve |

**Quando usare JSON:** ogni volta che vuoi salvare una copia completa del tuo lavoro. JSON è il formato nativo di KulmanLab e preserva ogni entità esattamente — incluse quote, leader, hatch e tutti i dati dei layer.

**Quando usare DXF:** quando devi consegnare il disegno a qualcuno che usa un'altra applicazione CAD. Il file esportato usa il formato DXF AC1032 e può essere aperto nella maggior parte degli strumenti compatibili con DXF.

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

## Unità DXF

L'elenco **Unità DXF** sotto le liste indica quale unità dichiara il file: millimetri (predefinito), centimetri, metri, pollici, piedi o senza unità. I numeri vengono scritti esattamente come disegnati; cambia solo l'unità dichiarata, che è ciò che una macchina di taglio laser o un altro programma CAD legge per dimensionare il pezzo. L’elenco parte dalla riga **Unità** delle [Opzioni](../options/) a ogni apertura di Export Manager; un’unità scelta qui vale solo per quell’esportazione, e la successiva riparte dalle Opzioni.

## Nome del file esportato

Il file scaricato prende il nome dal file di disegno corrente (es. `myplan.json`). L'estensione cambia in base al formato scelto. Un disegno mai nominato viene esportato come `drawing.dxf` o `drawing.json`.

## Differenza tra Export Manager e Print Manager

| Funzione | Export Manager | Print Manager |
|----------|-----------------|-----------------|
| Output | File sorgente vettoriale (.dxf / .json) | Immagine raster (.png / .jpeg / .webp / .pdf) |
| Modificabile in altri strumenti | Sì (DXF) | No |
| Preserva layer e linetype | Sì | No (renderizzato piatto) |
| Cattura quote e leader | Sì | Sì |

Usa **Export Manager** quando hai bisogno di un file modificabile. Usa [Print Manager](../print-manager/) quando hai bisogno di un'istantanea visiva.

## Comandi correlati

- [Import](../import/) — apri un file DXF o JSON
- [Print Manager](../print-manager/) — esporta la tela come immagine PNG, JPEG, WebP o PDF
- [File Manager](../file-manager/) — sfoglia i disegni salvati nell'archiviazione del browser
