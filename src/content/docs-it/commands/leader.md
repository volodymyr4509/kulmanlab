---
title: Leader — Disegnare Annotazioni Multileader con Freccia e Testo
description: "Il comando Leader disegna un multileader con punta, gomito e testo. Le nuove direttrici usano lo StileGuida corrente e vengono salvate in DXF."
keywords: [CAD comando leader, annotazione multileader, leader CAD, annotazione con freccia, dogleg leader, direzione testo CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Il comando `Direttrice` disegna un'annotazione multileader in quattro passaggi: una freccia che tocca un elemento, una linea guida che si piega al dogleg, un'ancora del testo e un'etichetta digitata. L'etichetta si digita nell'editor di testo.

## Anatomia di un multileader

```
  ◄── punta freccia  (passo 2 — tocca l'elemento)
      \
       \  linea guida
        \
         ●──── dogleg (passo 3) ──── ancora testo (passo 4)
                                     Testo etichetta  (passo 5)
```

- **Punta freccia** — l'estremità a punta posizionata sull'elemento da annotare.
- **Dogleg** — il gomito dove la linea guida si piega verso il testo.
- **Ancora testo** — dove è posizionata l'etichetta. Il testo si allinea a sinistra o destra automaticamente.

## Disegnare un leader

1. Digita `Direttrice` nel terminale o clicca il pulsante **Leader** nella barra degli strumenti.
2. **Clicca la punta della freccia**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. **Clicca il dogleg** — la piega nel leader. Si applica il blocco angolare (con il passo impostato con **ANGL**, 45° per impostazione predefinita); digita una lunghezza e premi **Invio** per il posizionamento preciso. Oppure digita `X,Y` per una coordinata assoluta.
4. **Clicca la posizione del testo** — dove si ancora l'etichetta. Valgono le stesse opzioni: clic, blocco angolo + lunghezza, o `X,Y`.
5. **Digita l'etichetta** nell'editor di testo, che si apre nella posizione del testo. Premi **Escape** per confermarla e chiudere l'editor.

## Inserimento coordinate (tutte le fasi di posizionamento punto)

In qualsiasi fase di selezione punto (punta, dogleg, posizione testo) puoi digitare una coordinata esatta invece di cliccare:

1. Digita il valore X (cifre, `.` o `-`).
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]` confermando che X è bloccato.
3. Digita il valore Y.
4. Premi **Invio** per posizionare il punto.

## Blocco angolo (passi 3 e 4)

Dopo ogni punto posizionato, il comando si aggancia al passo di puntamento angolare (45° per impostazione predefinita) quando il cursore è sufficientemente lontano. Mentre è bloccato:
- L'anteprima si aggancia all'asse.
- Digita una lunghezza e premi **Invio** per posizionare il punto successivo a quella distanza esatta.

Il blocco angolo e l'inserimento coordinate si escludono a vicenda — una volta digitata una cifra senza una `,` precedente, il comando la interpreta come distanza (il blocco angolo deve essere attivo). Per inserire una coordinata assoluta invece, inizia con il numero X seguito da una virgola.

## Modifica dell'etichetta di testo

L'etichetta si digita nello stesso [editor di testo](../../interface/text-editor/) usato da [Text](../text/), in **rich** mode: **Invio** inserisce un'interruzione di riga ed **Escape** conferma l'etichetta e chiude l'editor.

## Direzione automatica del testo

L'allineamento del testo si regola in base alla posizione del cursore rispetto al dogleg:

| Posizione cursore | Direzione testo |
|------------------|----------------|
| A **destra** del dogleg | Da sinistra a destra dall'ancora del testo |
| A **sinistra** del dogleg | Da destra a sinistra (ancorato sul lato destro) |

Nessuna regolazione manuale necessaria — sposta il cursore nel lato dove vuoi l'etichetta e si allinea correttamente.

## Riferimento tastiera

**Fasi di posizionamento punto (punta, dogleg, posizione testo)**

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Inizia a digitare la coordinata X (poi `,` per bloccare X e inserire Y) |
| `,` | Conferma X e passa all'inserimento Y |
| `0`–`9`, `.`, `-` | Accumula la distanza quando è bloccato ad angolo |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` | Conferma la coordinata o la distanza digitata |

Mentre l'editor di testo è aperto valgono i suoi tasti — vedi [Editor di Testo](../../interface/text-editor/).

| Tasto | Azione |
|-------|--------|
| `Esc` | Annulla il comando (fasi dei punti), oppure conferma l'etichetta (editor di testo) |

## Modifica di un leader esistente

**Doppio clic** su un multileader posizionato per riaprire l'editor di testo in **rich** mode. In rich mode puoi applicare grassetto, corsivo, sottolineato e barrato, insieme a sostituzioni di font o altezza per carattere, e inserire interruzioni di riga con `Enter`. Premi **Esc** per confermare e chiudere.

Vedi [Editor di Testo — rich mode](../../interface/text-editor/#rich-mode) per il riferimento completo.

## Aggiungere e rimuovere bracci

- Per aggiungere un braccio con freccia extra a un leader esistente: [LeaderAdd](../leader-add/)
- Per rimuovere un braccio da un leader con due o più: [LeaderRemove](../leader-remove/)
- Per scegliere punta, approdo, aggancio e testo predefiniti delle nuove direttrici: [LeaderStyle](../leader-style/)

## Compatibilità DXF

KulmanLab legge e scrive entità `MULTILEADER` e record `MLEADERSTYLE` con nome. Punta, bracci, geometria dell’approdo, testo e formattazione, aggancio, rotazione e cornice sono conservati dove DXF li supporta. Una direttrice non è collegata a uno stile con nome: le direttrici esportate fanno riferimento a `Standard`.
