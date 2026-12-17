---
title: Distance — Misura la Distanza in Linea Retta tra Due Punti
description: Il comando Distance misura la distanza euclidea (in linea retta) tra due punti cliccati e mostra il risultato nel terminale con 4 decimali.
keywords: [CAD misura distanza, comando distance, misurazione punto a punto, distanza in linea retta, kulmanlab]
group: measure
order: 2
---

# Distance

Il comando `Distanza` misura la distanza in linea retta (euclidea) tra due punti cliccati e stampa il risultato nel terminale con 4 decimali. Oltre a [Measure](../measure/), che legge il disegno senza punti cliccati, ce ne sono altri due: [Angle](../angle/) misura l'apertura angolare in un vertice, e [Area](../area/) misura l'area racchiusa e il perimetro di un poligono.

## Anatomia di una misurazione di distanza

```
  ● primo punto
   \
    \  linea di anteprima (in tempo reale)
     \
      ● secondo punto    →  terminale: "Distance: 12.3456"
```

- **Primo punto** — punto di origine della misurazione.
- **Secondo punto** — punto finale; il suo posizionamento stampa immediatamente il risultato.
- **Risultato** — mostrato nel terminale, non posizionato sul canvas.

## Misurare una distanza

1. Digita `Distanza` nel terminale o clicca il pulsante **Distance** nella barra degli strumenti.
2. **Clicca il primo punto**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. **Clicca il secondo punto** — la distanza misurata appare nel terminale. L'inserimento di coordinate funziona anche qui.
4. **Clicca ovunque o premi un tasto qualsiasi** per nascondere il risultato e terminare il comando.

Premi `Escape` in qualsiasi momento per annullare il comando.

## Dopo il risultato

Il risultato rimane nel prompt fino al clic o alla pressione di un tasto successivi, che terminano il comando. Per misurare di nuovo, esegui ancora `Distanza` (**Invio** o **Spazio** senza nulla digitato ripete l'ultimo comando).

## Distance vs Angle

| | Distance | Angle |
|---|---------|-------|
| Cosa misura | Lunghezza in linea retta | Angolo interno in un vertice |
| Numero di clic | 2 | 3 |
| Formato risultato | `12.3456` (unità) | `45.0000°` |
| Anteprima canvas | Linea dal primo punto al cursore | Due linee dal vertice al cursore |
| Ideale per | Lunghezza di un segmento o intervallo | Apertura angolare tra due elementi |

## Inserimento coordinate

Invece di cliccare, digita una posizione esatta per uno dei due punti:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per confermare.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Avvia inserimento coordinata X, o digita una lunghezza mentre il cursore è bloccato sull'angolo |
| `,` | Blocca X e passa all'inserimento Y |
| `Backspace` | Elimina l'ultimo carattere digitato |
| `Invio` / `Spazio` | Conferma la coordinata o la lunghezza digitata |
| `Escape` | Annulla ed esce |

## Note

- I risultati vengono mostrati solo nel **terminale** — nulla viene aggiunto al disegno.
- Il risultato è espresso nelle stesse unità delle coordinate del disegno (nessuna conversione di unità).
- La precisione è sempre di 4 decimali.
