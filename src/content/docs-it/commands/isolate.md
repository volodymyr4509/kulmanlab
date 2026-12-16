---
title: "Comando IsolaOggetti — Mostrare solo gli oggetti che scegli"
description: "Il comando Isolate nasconde tutto ciò che sta nello spazio in cui disegni tranne gli oggetti che scegli, solo per la sessione — nulla viene eliminato, modificato o salvato."
keywords: ["isolare oggetti CAD", "nascondere tutto il resto", "concentrarsi sugli oggetti", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Il comando `IsolaOggetti` nasconde tutto ciò che sta nello spazio in cui disegni **tranne gli oggetti che scegli**, così puoi lavorare su una parte di un disegno affollato. Nulla viene eliminato o modificato. Usa [Unisolate](../unisolate/) per far ricomparire tutto.

## Utilizzo

1. Digita `IsolaOggetti`, oppure scegli **Isola oggetti** dall'elenco sotto il simbolo di isolamento sulla barra (un quadrato, un cerchio e un triangolo).
2. Clicca gli oggetti da tenere visibili, o clicca due angoli di un riquadro. Clicca di nuovo un oggetto scelto per toglierlo dall'elenco.
3. Premi **Invio** o **Spazio**. Tutto il resto scompare.

Se all'avvio ci sono già oggetti selezionati, il comando agisce subito su di essi. Se non è stato scelto nulla, Invio segnala che non ci sono oggetti selezionati.

## Cosa significa nascosto

Gli oggetti nascosti non vengono disegnati, cliccati, selezionati, usati per lo snap, stampati o usati come contorni di tratteggio. Anche [Fit](../fit/) e l'area "adatta tutto" della finestra di stampa li escludono, così la parte isolata riempie la vista e la pagina.

## Solo per la sessione

L'occultamento non viene mai salvato. Aprendo un altro disegno, o riaprendo questo, si rivede tutto, e l'[esportazione](../export-manager/) include ogni oggetto. Finché qualcosa è nascosto, il simbolo di isolamento sulla barra è acceso nel colore di risalto.

## Note

- Agisce sullo spazio in cui disegni: Modello o il layout corrente.
- Per nascondere invece gli oggetti che scegli, vedi [Hide](../hide/). Per lavorare con i layer anziché con gli oggetti, vedi [LayerIsolate](../layer-isolate/).

---

*Correlati: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
