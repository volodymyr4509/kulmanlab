---
title: Comando Offset — Creare Copie Parallele a Distanza Fissa
description: Il comando Offset crea una copia parallela di una Linea, Cerchio, Arco, Ellisse, Polilinea o Spline a una distanza digitata. La distanza viene inserita una volta e riutilizzata per più offset. Un clic sul lato determina in quale direzione appare la copia.
keywords: [CAD comando offset, copia parallela CAD, offset linea CAD, offset cerchio CAD, offset polilinea CAD, offset concentrico, kulmanlab]
group: edit
order: 11
---

# Offset

Il comando `Offset` crea una copia parallela di un'entità a una distanza perpendicolare fissa, oppure sposta lì l'entità. Digiti la distanza una volta, poi clicchi le entità e scegli un lato — il comando rimane pronto alla stessa distanza per consentirti di scostare più oggetti in una sola sessione.

Tipi di entità supportati: **Linea, Cerchio, Arco, Ellisse, Polilinea** (inclusi i Rettangoli) e **Spline**.

Il prompt della distanza mostra `[Copia=attivato]`. Digita `C` per disattivarla: ogni offset prende allora il posto dell'oggetto scelto invece di aggiungersi accanto; al successivo avvio di Offset è di nuovo attivata. L'ultima distanza usata è già compilata: premi **Invio** per accettarla, oppure digitane una nuova.

L'offset di una spline viene disegnato come una nuova spline liscia passante per punti alla distanza impostata dall'originale. Dove la curva si piega troppo stretta per quella distanza, gli anelli vengono eliminati, quindi il risultato può risultare in più pezzi.

## Utilizzo dell'offset

1. Digita `Offset` nel terminale o clicca il pulsante **Offset** nella barra degli strumenti.
2. **Digita la distanza di offset** e premi **Invio** o **Spazio**.
3. **Clicca un'entità** da scostare — se l'entità non è di un tipo supportato, appare un messaggio di errore e puoi cliccare un'entità diversa.
4. **Sposta il cursore** sul lato dove deve apparire la copia — un'anteprima live segue.
5. **Clicca** per posizionare la copia in offset.

Dopo ogni posizionamento il comando torna al passo 3 alla **stessa distanza**, pronto per il prossimo offset. Premi **Invio** o **Spazio** mentre attende la scelta della prossima entità per terminare il comando, oppure **Esc** per annullarlo.

```
  Distanza: 10

  ─────────────────    ← linea originale
  ─────────────────    ← copia in offset (10 unità sotto)
```

## Comportamento dell'offset per entità

| Entità | Come viene calcolato l'offset |
|--------|------------------------------|
| **Linea** | Linea parallela spostata perpendicolarmente alla direzione originale |
| **Cerchio** | Cerchio concentrico; clic fuori → raggio maggiore, dentro → raggio minore |
| **Arco** | Arco concentrico a un nuovo raggio; lo stesso arco angolare viene conservato |
| **Ellisse** | Entrambi i semi-assi aumentati o diminuiti della stessa distanza |
| **Polilinea** | Ogni segmento scostato indipendentemente; i segmenti offset adiacenti vengono uniti agli angoli. Dove la polilinea è più stretta della distanza, il risultato può uscire in più parti, o non uscire affatto |
| **Spline** | Una curva parallela all'originale alla distanza di offset |

Per **Cerchio**, **Arco** ed **Ellisse**: se l'offset verso l'interno ridurrebbe qualsiasi raggio o semi-asse a zero o meno, l'offset non viene applicato.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.` | Aggiunge cifra al valore di distanza |
| `C` | Attiva o disattiva Copia (prompt della distanza) |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` / `Spazio` (durante la digitazione di una distanza) | Conferma la distanza digitata e avanza alla selezione entità |
| `Invio` / `Spazio` (a riposo, in attesa della prossima entità) | Termina il comando Offset |
| `Esc` | Annulla il comando |

## Nota sul flusso di lavoro

La distanza rimane impostata finché il comando è in esecuzione e viene riproposta al successivo avvio. Questo rende efficiente scostare molte entità alla stessa spaziatura — digita la distanza una volta, poi clicca e scegli il lato per ogni entità a turno.

## Offset vs Copia

| | Offset | Copia |
|---|--------|-------|
| Spostamento | Perpendicolare alla geometria dell'entità | Vettore arbitrario (base → destinazione) |
| Entità supportate | Linea, Cerchio, Arco, Ellisse, Polilinea, Spline | Tutti i tipi di entità |
| Inserimento distanza | Digitato prima di selezionare l'entità | Digitato o cliccato dopo la selezione |
| Ideale per | Linee parallele, cerchi concentrici, percorsi interni/esterni | Posizionare duplicati in posizioni arbitrarie |
