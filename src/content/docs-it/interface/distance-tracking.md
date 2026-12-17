---
title: "Tracciamento della distanza — lunghezza esatta da un punto"
description: Con il puntamento snap ad oggetto attivo, l'ultimo punto fissato può fare da ancoraggio da cui il tracciamento angolare misura, così puoi digitare una lunghezza esatta e collocare un punto a distanza e angolo precisi da un punto esistente — compreso il primo punto di una forma.
keywords: [immissione distanza CAD, digitare distanza esatta CAD, puntamento snap ad oggetto, tracciamento distanza dai pin, tracciamento polare CAD, immissione diretta della distanza, kulmanlab]
group: interface
order: 3
---

# Tracciamento della distanza

**Il tracciamento della distanza** consente di collocare un punto digitando una lunghezza esatta invece di fare clic. Non ha un pulsante proprio: fa parte del [Puntamento snap ad oggetto](../vector-pins/), che è **attivo per impostazione predefinita**, con l'impostazione che persiste tra le sessioni.

Quello che aggiunge è circoscritto ma utile: l'**ultimo punto fissato** fa da ancoraggio da cui il tracciamento angolare misura. Senza di esso un comando può misurare solo da un punto che ha già raccolto per conto suo — il che significa che il *primo* punto di una forma non ha nulla da cui misurare.

## I due interruttori lavorano insieme

| Interruttore | Ruolo |
|--------------|-------|
| **Puntamento snap ad oggetto** (`OTRACK`) | Fornisce il punto di riferimento. Passa il cursore su un punto di aggancio per 500 ms per fissarlo — vedi [Puntamento snap ad oggetto](../vector-pins/). |
| **ANGL** | Fornisce l'angolo. Puoi digitare una lunghezza quando il cursore è bloccato sull'angolo, quindi imposta ANGL su un passo (10°, 20°, 30°, 45°, 90° o personalizzato) e non su Off. |

Con ANGL su **Off** non c'è alcun passo angolare su cui bloccarsi, e quindi nessuna direzione bloccata lungo cui misurare una lunghezza dal pin.

## Collocare un punto a distanza esatta

1. Attiva **Puntamento snap ad oggetto** e imposta **ANGL** su un passo angolare.
2. Avvia un comando che chiede un punto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) e così via.
3. **Fissa un punto di riferimento**: passa il cursore su un punto di aggancio esistente finché su di esso non compare un più verde.
4. Allontana il cursore dal pin all'incirca nell'angolo desiderato. Quando si avvicina a uno dei passi di ANGL la direzione si **blocca** — dal pin compare un indicatore di tracciamento.
5. **Digita la lunghezza** e premi **Enter** o **Space**. Il punto viene collocato esattamente a quella distanza dal pin, lungo l'angolo bloccato.

Il prompt del terminale indica quando puoi digitare. Mentre è bloccato recita:

```
Selezionare il punto iniziale o immettere la lunghezza:
```

e il valore digitato compare subito dopo.

## Perché il primo punto conta

È il caso che altrimenti sarebbe impossibile. Immagina di voler iniziare una linea esattamente 250 unità a destra di uno spigolo esistente:

1. Avvia [Line](../../commands/line/).
2. Fissa lo spigolo esistente.
3. Spostati a destra finché la direzione non si blocca a 0°.
4. Digita `250` e premi **Enter**.

La linea ora inizia in un punto a 250 unità dallo spigolo, senza geometria di costruzione e senza calcoli. Senza il pin il comando Line non ha ancora raccolto alcun punto, quindi non c'è nulla *da cui* misurare una lunghezza digitata — potresti solo fare clic approssimativamente, o tracciare una linea di costruzione e cancellarla dopo.

Per il **secondo punto e i successivi** il comando ha già il proprio ancoraggio (il punto precedente) ed è quello a essere usato per primo. Il pin viene consultato come alternativa solo quando il tuo ancoraggio non è bloccato, quindi fissare qualcosa non dirotta un blocco che hai già.

## Digitare congela il blocco

Appena inizi a digitare cifre, l'ancoraggio smette di cambiare. Qualunque punto fosse bloccato quando è arrivata la prima cifra resta l'ancoraggio finché non confermi o svuoti il campo — muovere il mouse a metà immissione non sposterà silenziosamente la misura su un altro pin o sul punto proprio del comando.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.` | Aggiunge alla lunghezza |
| `-` | Lunghezza negativa — inverte il verso lungo l'angolo bloccato (solo come primo carattere) |
| `Backspace` | Cancella l'ultimo carattere |
| `Enter` / `Space` | Colloca il punto alla lunghezza digitata |
| `Escape` | Annulla il comando; blocco e valore digitato vengono azzerati |

Digitare una lunghezza è facoltativo. Con la direzione bloccata puoi comunque fare clic, e il punto viene proiettato sull'angolo bloccato.

## Dove funziona

Il tracciamento della distanza è disponibile nella maggior parte dei comandi che chiedono di scegliere punti, tra cui:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) e [ViewportCopy](../../commands/viewport-copy/).

## Vedi anche

- [Puntamento snap ad oggetto](../vector-pins/) — fissare punti e seguirne le linee di riferimento
- [Grid & Snap](../grid-snap/) — gli altri ausili di precisione nella barra di controllo
- [Distance](../../commands/distance/) — misurare una distanza esistente invece di digitarne una nuova
