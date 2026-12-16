---
title: "Comando NascondiOggetti — Nascondere gli oggetti che scegli"
description: "Il comando Hide nasconde gli oggetti che scegli e lascia il resto com'è, solo per la sessione — nulla viene eliminato, modificato o salvato."
keywords: ["nascondere oggetti CAD", "nascondere entità", "kulmanlab"]
group: layer
order: 7
---

# Hide

Il comando `NascondiOggetti` nasconde **gli oggetti che scegli**, lasciando tutto il resto com'è. Nulla viene eliminato o modificato. Usa [Unisolate](../unisolate/) per mostrarli di nuovo.

## Utilizzo

1. Digita `NascondiOggetti`, oppure scegli **NascondiOggetti** dall'elenco sotto il simbolo di isolamento sulla barra.
2. Clicca gli oggetti da nascondere, o clicca due angoli di un riquadro. Clicca di nuovo un oggetto scelto per toglierlo dall'elenco.
3. Premi **Invio** o **Spazio**. Gli oggetti scelti scompaiono e il terminale dice quanti sono stati nascosti.

Se all'avvio ci sono già oggetti selezionati, il comando agisce subito su di essi.

## Cosa significa nascosto

Gli oggetti nascosti non vengono disegnati, cliccati, selezionati, usati per lo snap, stampati o usati come contorni di tratteggio. Anche [Fit](../fit/) e l'area "adatta tutto" della finestra di stampa li escludono.

## Solo per la sessione

L'occultamento non viene mai salvato. Aprendo un altro disegno, o riaprendo questo, si rivede tutto, e l'[esportazione](../export-manager/) include ogni oggetto. Finché qualcosa è nascosto, il simbolo di isolamento sulla barra è acceso nel colore di risalto.

---

*Correlati: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
