---
title: LeaderAdd — Aggiungere un Braccio con Freccia a un Multileader
description: Il comando LeaderAdd aggiunge un nuovo braccio con punta di freccia a un multileader esistente. Il nuovo braccio condivide il dogleg, il testo e tutto lo stile del leader selezionato. Due clic — seleziona il leader, posiziona la nuova punta.
keywords: [CAD leader aggiungi braccio, comando leaderadd, aggiungi freccia al leader, braccio multileader, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

Il comando `AggiungiBraccioDirettrice` aggiunge un nuovo braccio con punta di freccia a un multileader esistente. Il nuovo braccio parte dal dogleg esistente del leader fino a una nuova punta di freccia che clicchi. Tutto lo stile — posizione del dogleg, testo, tipo di freccia e dimensione — viene ereditato dal leader selezionato.

## Aggiungere un braccio

1. Digita `AggiungiBraccioDirettrice` nel terminale o clicca il pulsante **Aggiungi braccio direttrice** nella barra degli strumenti.
2. **Clicca un multileader esistente** per selezionarlo. Se è già selezionato esattamente un multileader, questo passaggio viene saltato.
3. **Clicca la nuova punta della freccia**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta. Una linea di anteprima mostra dal cursore al dogleg del leader.

Il braccio viene posizionato e il comando resta sulla stessa linea di richiamo, quindi ogni clic successivo le aggiunge un altro braccio. Premi **Invio** o **Spazio** per terminare dopo aver aggiunto almeno un braccio, oppure **Esc** in qualsiasi momento. Per lavorare su un'altra linea di richiamo, esegui di nuovo il comando.

```
  Prima:                         Dopo:
  ◄── braccio 1                  ◄── braccio 1
       \                               \
        ●──── dogleg ──── testo         ●──── dogleg ──── testo
                                       /
                                  braccio 2 ──►  (nuova punta cliccata)
```

## Inserimento coordinata per la punta

Invece di cliccare, puoi digitare una posizione esatta:

1. Digita il valore X.
2. Premi `,` — il terminale conferma che X è bloccato.
3. Digita il valore Y.
4. Premi **Invio** per posizionare.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Inizia a digitare la coordinata X |
| `,` | Blocca X e passa all'inserimento Y |
| `Invio` | Conferma la coordinata digitata e posiziona il braccio |
| `Invio` / `Spazio` | Termina (quando nessun input è in corso) |
| `Esc` | Annulla e ripristina |

## Note

- Solo le entità **Multileader** possono essere selezionate — cliccare qualsiasi altra cosa registra solo che non è stata trovata alcuna direttrice.
- Il nuovo braccio parte dal dogleg esistente; scegli solo dove va la punta della freccia.
- Non c'è limite al numero di bracci che un multileader può avere.

## Comandi correlati

| Comando | Funzione |
|---------|---------|
| [Leader](../leader/) | Crea un nuovo multileader da zero |
| [LeaderRemove](../leader-remove/) | Rimuove un braccio da un multileader con due o più bracci |
