---
title: "Comando DimensionStyle — creare e gestire stili di quota con nome"
description: "Crea e gestisci stili di quota CAD per frecce, linee di estensione, segni di centro, testo, precisione, allineamento e compatibilità DXF DIMSTYLE."
keywords: [stile di quota CAD, DIMSTYLE, gestore quote CAD, frecce di quota, precisione quote, segni di centro, stile di quota DXF, kulmanlab]
group: style
order: 8
---

# DimensionStyle

Il comando `StileQuota` apre una finestra di dialogo per creare, modificare, visualizzare in anteprima e scegliere stili di quota con nome. Ogni nuova quota lineare, allineata, di raggio, di diametro o angolare copia lo stile *corrente* al momento della creazione. Le quote esistenti non restano collegate allo stile.

## Aprire la finestra Stile di quotatura

- Digita `StileQuota` nel terminale, **oppure**
- Clicca l'etichetta del pannello **Annotazione** per aprirne le impostazioni, poi il pulsante **Stile di quotatura**.

L'elenco a sinistra contiene tutti gli stili di quota visibili. Un segno di spunta indica lo stile corrente. Clicca uno stile per modificarlo; usa la matita accanto al nome per rinominarlo.

## Linee e frecce

| Campo | Cosa controlla |
|---|---|
| Freccia 1 / Freccia 2 | I due simboli di punta di freccia, selezionabili separatamente. |
| Dimensione freccia | Dimensione della punta in unità di disegno. |
| Scostamento linea di estensione | Spazio tra la geometria misurata e l'inizio di ogni linea di estensione. |
| Prolungamento linea di estensione | Di quanto ogni linea di estensione prosegue oltre la linea di quota. |
| Segno di centro / Dimensione segno di centro | `Nessuno`, un `Segno` centrale o le `Linee` di centro per le quote di raggio e diametro, con la relativa dimensione. |

## Testo

| Campo | Cosa controlla |
|---|---|
| Stile di testo | Compilazione rapida, una tantum, di Font, Altezza testo, Grassetto, Corsivo e Testo incorniciato da uno [StileTesto](../text-style/) con nome. |
| Font / Altezza testo | Carattere e altezza dell'etichetta per le nuove quote. |
| Grassetto / Corsivo / Testo incorniciato | Formattazione dell'etichetta e cornice rettangolare facoltativa. |
| Distanza testo | Spazio tra la linea di quota e l'etichetta. |
| Allineamento testo | Una di nove posizioni attorno alla linea di quota. |
| Testo allineato | Ruota l'etichetta con la linea di quota invece di tenerla orizzontale. |
| Unit Format | Come vengono scritte le lunghezze: Scientific, Decimal, Engineering, Architectural, Fractional o System. |
| Precisione | Precisione dei valori lineari, allineati, di raggio e di diametro, letta come la scrive il formato delle unità di lunghezza. |
| Angular Unit Format | Come vengono scritti gli angoli: Decimal Degrees, Deg/Min/Sec, Gradians o Radians. |
| Precisione angolare | Precisione dei valori angolari, letta come la scrive il formato angolare. |

Lo Stile di testo è una compilazione rapida, non un collegamento. Modificare un campo copiato non cambia lo stile di testo di origine, e le successive modifiche allo stile di testo non aggiornano lo stile di quota.

L'anteprima usa gli stessi renderer della tela. Passa tra gli esempi lineare, raggio, diametro e angolare per controllare frecce, segni di centro, posizione del testo, precisione e cornici prima di salvare.

## Creare, rinominare ed eliminare stili

- **Duplica** copia lo stile selezionato con il primo nome libero (`DimStyle1`, `DimStyle2`, …).
- Usa la matita nella riga dello stile per rinominarlo. `Standard` non può essere rinominato.
- **Elimina** rimuove lo stile selezionato solo se non è né `Standard` né lo stile corrente.

I nomi non devono essere vuoti, devono essere unici anche rispetto agli stili nascosti e validi per il DXF. I nomi che contengono `` < > / \ " : ; ? * | , = ` `` vengono rifiutati, e **OK** resta disattivato finché tutti gli stili visibili non hanno un nome valido.

Gli stili annotativi importati da DXF sono nascosti perché la scala annotativa non è ancora resa. I loro record restano nel disegno e vengono conservati all'esportazione.

## Impostare lo stile corrente

**Imposta corrente** rende lo stile selezionato quello predefinito per le quote future. Il menu a tendina accanto a **Stile di quotatura** nelle impostazioni del pannello Annotazione offre la stessa scelta senza aprire la finestra.

Lo stile di quota viene copiato al momento della creazione. Le quote esistenti non cambiano quando lo stile di origine viene modificato, rinominato o eliminato. [Dimension Continue](../dim-continue/) copia invece gran parte del suo aspetto dalla quota di base.

## Salvataggio delle modifiche

Non esiste l'annullamento: le modifiche vengono salvate mentre lavori — quando cambi stile, duplichi, elimini, imposti lo stile corrente o chiudi la finestra. **OK**, il pulsante **✕**, un clic sullo sfondo ed `Esc` la chiudono tutti mantenendo le modifiche. Nulla viene salvato finché un nome di stile non è valido, quindi correggilo prima di chiudere.

## Compatibilità DXF

KulmanLab importa ed esporta i record di tabella `DIMSTYLE` con nome, comprese punte di freccia separate, dimensione delle frecce, scostamento e prolungamento delle linee di estensione, altezza e distanza del testo, aggancio e allineamento del testo, formato e precisione delle unità lineari e angolari, tipo e dimensione del segno di centro, cornici, riferimenti allo stile di testo e il flag annotativo. All'importazione di un DXF, le sostituzioni `DSTYLE` per entità hanno la precedenza sullo stile con nome. Font, grassetto e corsivo non sono campi `DIMSTYLE`: tornano solo tramite uno stile di testo referenziato diverso da `Standard` che corrisponda.

All'esportazione, i record `STYLE` referenziati usano altezza variabile (`40 = 0`) e conservano l'ultima altezza usata nel gruppo `42`. Questo impedisce a un'altezza fissa dello stile di testo di sovrascrivere l'altezza del testo propria dello stile di quota in altre applicazioni CAD.

## Comandi correlati

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
