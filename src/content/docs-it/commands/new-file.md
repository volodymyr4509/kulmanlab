---
title: New File — Avviare un Disegno Vuoto in KulmanLab CAD
description: Il comando New File svuota il canvas e apre un disegno vuoto. Un nome file semplice viene generato automaticamente e salvato nell'archivio del browser.
keywords: [nuovo file CAD, nuovo disegno, canvas vuoto CAD, crea nuovo disegno online, nuovo DXF, KulmanLab nuovo file, reimposta canvas, cancella disegno]
group: file
order: 2
---

# New File

Il comando **New File** svuota il canvas e avvia un disegno vuoto. Un nome file univoco viene generato automaticamente.

## Come creare un nuovo file

Clicca il pulsante **New File** nella barra degli strumenti (icona nuova pagina) nel pannello File. Il canvas si svuota immediatamente — nessuna richiesta o finestra di conferma.

## Cosa contiene il nuovo file

Un file appena creato inizia con:

- **Nessuna entità** sul canvas.
- **Un livello predefinito** chiamato `0` con colore bianco e tipo di linea `Continuous`.
- **Una scheda layout**, `layout1`, un foglio A4 con un viewport.
- Un **nome file generato**, `kulman.dxf` — oppure `kulman (2).dxf`, `kulman (3).dxf`, … se quel nome è già in uso.
Layer, colore, tipo di linea, spessore e stili correnti tornano ai valori predefiniti, qualunque cosa usasse l'ultimo disegno.


Il file viene salvato automaticamente nell'archivio del browser e appare nel [File Manager](../file-manager/), e può essere [rinominato](../file-manager/#rinominare-un-file) in qualsiasi momento.

## Il disegno precedente viene conservato

Cliccare **New File** svuota il canvas senza chiedere conferma, ma non si perde nulla: il disegno che avevi aperto è già salvato nell'archivio del browser e si può riaprire dal [File Manager](../file-manager/). Per conservarne una copia fuori dal browser, [esportalo](../export-manager/).

## Quando usare New File vs Importa

| Situazione | Azione consigliata |
|------------|-------------------|
| Iniziare un disegno da zero | **New File** |
| Aprire un file DXF o JSON esistente | [Importa](../import/) |
| Copiare un disegno per lavorare su una variante | [Esporta](../export-manager/) il file corrente, poi [Importa](../import/) la copia |

## Comandi correlati

- [Importa](../import/) — apri un disegno DXF o JSON esistente
- [Esporta](../export-manager/) — scarica il disegno prima di iniziarne uno nuovo
- [File Manager](../file-manager/) — ripristina un disegno precedente dall'archivio del browser
