---
title: Import — Apri File DXF o JSON dal Computer o da Google Drive
description: "Usa il comando Import per aprire file DXF o JSON di KulmanLab dal tuo computer o da Google Drive in KulmanLab CAD. Supporta linee, cerchi, archi, ellissi, polilinee, spline, punti, testo, quote, guide, tratteggi, solidi e riferimenti a blocco."
keywords: [importa file DXF, importa da Google Drive, apri DXF nel browser, importa file CAD online, apri file DXF, visualizzatore DXF browser, importa JSON CAD, KulmanLab import, carica disegno]
group: file
order: 1
---

# Import

Il comando **Import** carica un disegno esistente in KulmanLab CAD, dal tuo computer o dal tuo Google Drive. Sono supportati sia il formato **DXF** standard che il formato **JSON** nativo di KulmanLab.

## Come importare un file

1. Clicca il pulsante **Import** nella barra degli strumenti (icona cartella) nel pannello File in cima allo schermo. Si apre un piccolo menu con due voci: **Da questo computer** e **Da Google Drive**.
2. Scegli **Da questo computer**, oppure digita `Importa` nel terminale. Si apre il selettore file del browser. Naviga al tuo file di disegno e selezionalo.
3. Il disegno viene caricato sul canvas e la viewport si adatta automaticamente a tutte le entità. Per i file grandi una barra scorre sotto la barra degli strumenti finché il disegno non appare.

In alternativa, puoi trascinare e rilasciare un file direttamente sul canvas.

## Importare da Google Drive

Scegli **Da Google Drive** nel menu Import, oppure digita `ImportaGoogleDrive` nel terminale.

1. La prima volta Google apre una finestra di accesso che chiede l'autorizzazione. KulmanLab chiede solo i file che apre o salva da sé, mai il resto del tuo Drive.
2. Il selettore file di Google mostra i file DXF e JSON in **My Drive** e **Shared with me**. Scegline uno.
3. Il file viene scaricato e importato esattamente come un file dal tuo computer — stessi formati, stessi nomi, stessa barra di caricamento. L'originale su Drive viene solo letto, mai modificato.

Un DXF che Drive memorizza con un tipo di file generico non compare nell'elenco; scaricalo e importalo **da questo computer**.

Se l'importazione fallisce, il terminale ne dice il motivo: *Impossibile aprire il file da Google Drive: controlla la connessione e riprova*, oppure *Il file non è più disponibile su Google Drive* quando è stato spostato o eliminato. Dove Google non è raggiungibile, il pulsante Import salta il menu e apre direttamente il selettore file.

## Formati di file supportati

| Formato | Estensione | Quando usare |
|---------|------------|--------------|
| **DXF** | `.dxf` | Disegni da FreeCAD, LibreCAD, o altri strumenti CAD |
| **JSON** *(nativo)* | `.json` | Disegni salvati precedentemente da KulmanLab CAD — fedeltà completa |

## Cosa viene importato da DXF

KulmanLab analizza i seguenti tipi di entità DXF:

| Tipo di entità | Codice DXF | Note |
|----------------|------------|------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Le mesh poligonali e polyface vengono saltate |
| Spline | `SPLINE` | |
| Punto | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Letto come multilinea di richiamo senza testo proprio; l’annotazione accanto viene letta come testo |
| Hatch | `HATCH` | Vengono letti il nome, la scala e l'angolo del motivo; un nome assente dalla tua libreria di motivi ricade su ANSI31. Vedi [Hatch](../hatch/) |
| Block Reference | `INSERT` | Disegnato come il file l’ha salvato: valori degli attributi visibili, entità nascoste dallo stato di un blocco dinamico tralasciate |
| Solid | `SOLID` | Riempimento pieno a tre o quattro vertici, come i tratti neri di una barra di scala |

Le definizioni dei layer, le tabelle dei tipi di linea e gli stili di testo, direttrice e quota vengono importati dal file DXF quando presenti.

Vengono importati anche i layout, ciascuno con il proprio formato carta, le proprie finestre e le proprie entità, e le loro schede si aprono nell’ordine del file. Ciò che è disegnato su un layout — un cartiglio, una cornice, delle note — resta su quel layout invece di finire nello spazio modello.

Le entità che usano tipi DXF non supportati vengono ignorate — il resto del disegno viene comunque caricato, e il terminale elenca ogni tipo ignorato con un conteggio.

## Nomi file e archiviazione

Il file importato mantiene il suo nome originale. Se quel nome è già usato da un altro disegno salvato, viene aggiunto automaticamente un suffisso in stile Finder/Explorer (`miopiano (2)`, `miopiano (3)`, …), così la voce esistente non viene mai sovrascritta. Puoi rinominare il file in seguito dal [File Manager](../file-manager/#rinominare-un-file).

Il disegno viene automaticamente salvato nell'archivio del browser (IndexedDB) dopo l'importazione, quindi appare nel pannello [File Manager](../file-manager/) e sopravvive ai ricaricamenti della pagina. Se il browser non riesce a memorizzarlo (l’archiviazione è piena o bloccata), il terminale avvisa una sola volta che le modifiche andranno perse alla chiusura della scheda e di esportare il disegno per conservare il lavoro.

## Cosa succede al disegno corrente

L'importazione sostituisce il canvas corrente. Non c'è unione o aggiunta. Il disegno che avevi aperto è già salvato nell'archivio del browser e si può riaprire dal [File Manager](../file-manager/).

## All'avvio

KulmanLab riapre automaticamente il file più recentemente modificato quando la pagina viene caricata. Se non esistono file salvati, viene caricato un disegno di esempio predefinito.

## Risoluzione dei problemi

| Problema | Causa probabile | Soluzione |
|----------|----------------|-----------|
| Il canvas è vuoto dopo l'importazione | Il file contiene solo tipi di entità che non vengono letti | Vengono ignorati — il terminale elenca ogni tipo ignorato con un conteggio, ad esempio `Could not read 3DFACE: 12`. Un file che non è affatto un disegno valido segnala `Could not read <file>: not a valid drawing file` |
| Il pulsante Import non fa nulla | Il browser ha bloccato il selettore file | Clicca il pulsante ancora; alcuni browser richiedono un nuovo gesto utente |
| Le quote sembrano sbagliate | DXF da uno strumento che scrive geometria di quota non standard | Riesporta dall'applicazione sorgente usando una versione DXF attuale |

## Comandi correlati

- [Export Manager](../export-manager/) — salva il disegno corrente come DXF o JSON, sul computer o su Google Drive
- [Share](../share/) — invia un link che apre una copia del disegno
- [File Manager](../file-manager/) — sfoglia e ripristina i disegni salvati nel browser
- [New File](../new-file/) — inizia un disegno vuoto
