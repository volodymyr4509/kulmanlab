---
title: Selettore Tipo di Linea — Controllare gli Schemi di Tratteggio
description: Il selettore del tipo di linea nella barra degli strumenti di KulmanLab CAD imposta lo schema di tratteggio applicato a tutte le entità disegnate successivamente. Supporta tutti i tipi di linea caricati dal file DXF corrente più i tipi di linea integrati, From Layer (ByLayer) e Continuous.
keywords: [CAD tipo linea, schema tratteggio, linea tratteggiata, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Tipo di linea

Il selettore **tipo di linea** nella barra degli strumenti controlla lo schema di tratteggio assegnato a ogni nuova entità che disegni. Cliccalo per aprire il menu a tendina.

## Opzioni

| Valore | Significato |
|--------|------------|
| **Dal livello** | L'entità eredita il tipo di linea definito nel suo livello. Mostrato come `ByLayer` nel DXF. |
| **Continuous** | Linea continua senza interruzioni — nessuno schema di tratteggio. |
| **Tipi di linea nominati** | Qualsiasi tipo di linea tratteggiato presente nel disegno (es. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Il menu mostra un'anteprima live di ogni schema e la sua stringa di definizione. |

## Come si applica

Il tipo di linea selezionato viene applicato a ogni entità creata dopo la modifica. Non influenza retroattivamente le entità esistenti.

Per cambiare il tipo di linea delle entità esistenti, selezionale e modifica il campo **Tipo di linea** nel pannello proprietà, o usa [MatchProperties](../../commands/match-properties/) per copiarlo da un'altra entità.

## Scala tipo di linea

Ogni entità ha anche una proprietà **Scala tipo di linea** (predefinito `1`). Lo schema di tratteggio viene moltiplicato per questo fattore. Un valore di `2` rende i trattini il doppio più lunghi; `0,5` li rende la metà. Modificalo nel pannello proprietà dopo aver selezionato un'entità.

## Tipi di linea disponibili

Il menu elenca i tipi di linea del disegno corrente. Un nuovo disegno ha già l'insieme standard — da `ACAD_ISO02W100` a `ACAD_ISO15W100`, e `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` e `PHANTOM` con le loro misure `2` e `X2`. Quando importi un DXF, i tipi di linea della sua tabella `LTYPE` vengono per primi, seguiti da quelli standard che il file non nomina.

Se ti serve un tipo di linea che non è nell'elenco, importa un file DXF che lo contiene — il tipo di linea apparirà poi nel selettore per quel disegno.

## Compatibilità DXF

I nomi dei tipi di linea sono memorizzati come stringhe nei record entità. `ByLayer` e `ByBlock` sono i valori sentinel DXF standard. I tipi di linea nominati e i loro schemi di tratti, spazi e punti vengono conservati all'esportazione. Le forme o il testo incorporati in un tipo di linea complesso no.
