---
title: Comando Circle — Centro, Diametro, 2 e 3 Punti
description: Il comando Circle disegna un cerchio da centro e raggio o diametro, dai due estremi di un diametro o per tre punti. I grip lo ridimensionano trascinando, e viene mantenuto nel DXF come entità CIRCLE.
keywords: [comando circle CAD, disegna cerchio CAD, input raggio cerchio, ridimensiona cerchio grip, entità CIRCLE DXF, kulmanlab]
group: shapes
order: 4
---

# Circle

Il comando `Cerchio` disegna un cerchio in uno di quattro modi; centro e raggio è quello iniziale. Dopo aver cliccato il centro puoi impostare il raggio cliccando un secondo punto sul canvas o digitando un numero esatto — entrambe le opzioni sono attive contemporaneamente.

## Disegnare un cerchio

1. Digita `Cerchio` nel terminale o clicca il pulsante **Circle** nella barra degli strumenti.
2. **Clicca il punto centrale**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. Imposta il raggio — scegli tra:
   - **Clicca qualsiasi punto** sul canvas — la distanza dal centro diventa il raggio, oppure
   - **Digita il raggio** e premi **Invio** per un valore esatto.

Il cerchio viene posizionato immediatamente e il comando termina.

```
  centro ●
          \  anteprima linea raggio
           \
            ● ← clicca qui, o digita un numero
```

Nella fase del raggio, l'anteprima in tempo reale mostra il cerchio alla distanza corrente del cursore e traccia anche una linea di raggio dal centro al punto corrente.

## Inserimento coordinate per il centro

Invece di cliccare, puoi digitare la posizione del centro:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per posizionare il centro e passare all'input del raggio.

## Input raggio digitato

Dopo aver posizionato il centro, digitare costruisce immediatamente un valore di raggio:

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.` | Aggiunge cifra al valore raggio |
| `Backspace` | Elimina l'ultimo carattere digitato |
| `Invio` | Posiziona il cerchio al raggio digitato |

Il valore accumulato viene mostrato nel prompt del terminale (dopo `Immettere il raggio o [Diametro=disattivato]:`). L'anteprima si aggiorna per mostrare il raggio digitato mentre il cursore controlla la direzione del marcatore della linea di raggio.

## Altri modi per disegnare un cerchio

| Modo | Come | Poi scegli |
|---|---|---|
| Centro, raggio | quello predefinito | il centro, poi il raggio |
| Centro, diametro | premi `D` al prompt del raggio | il centro, poi il diametro |
| 2 punti | digita `2P` al primo prompt | i due estremi di un diametro |
| 3 punti | digita `3P` al primo prompt | tre punti sul cerchio |

Puoi scegliere il modo anche dalla freccia sul pulsante **Cerchio**, o tenendo premuto il pulsante. Il comando parte nel modo in cui è stato disegnato l'ultimo cerchio, finché la pagina non viene ricaricata. Tre punti allineati non formano un cerchio, quindi puoi scegliere di nuovo il terzo. Le lettere delle opzioni seguono la lingua dell'interfaccia.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Avvia inserimento coordinata X (scelta di punti), o cifra del raggio (prompt del raggio; senza `-`) |
| `,` | Blocca X e passa all'inserimento Y (fase centro) |
| `2P`, `3P` | Passa al modo a 2 o a 3 punti (primo prompt) |
| `D` | Indica un diametro invece di un raggio (prompt del raggio) |
| `Backspace` | Elimina l'ultimo carattere digitato |
| `Invio` / `Spazio` | Conferma coordinata o raggio digitato |
| `Escape` | Annulla e reimposta |

## Modifica con i grip — ridimensionamento del raggio

Un cerchio selezionato espone cinque grip:

| Grip | Posizione | Funzione |
|------|-----------|----------|
| **Centro** | Punto centrale | Sposta l'intero cerchio; raggio invariato |
| **Sinistra** | Punto più a sinistra (centro − raggio) | Trascina per impostare nuovo raggio = distanza al centro |
| **Destra** | Punto più a destra (centro + raggio) | Trascina per impostare nuovo raggio = distanza al centro |
| **Su** | Punto più in alto | Trascina per impostare nuovo raggio = distanza al centro |
| **Giù** | Punto più in basso | Trascina per impostare nuovo raggio = distanza al centro |

Tutti e quattro i grip cardinali si comportano in modo identico — il nuovo raggio è uguale alla distanza dal centro alla posizione di trascinamento. Il centro rimane fisso.

## Selezione dei cerchi

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Seleziona se il clic è vicino alla circonferenza |
| **Trascina a destra** (rigoroso) | L'intero riquadro di delimitazione (centro ± raggio) deve essere all'interno del riquadro |
| **Trascina a sinistra** (incrocio) | Qualsiasi parte della circonferenza che attraversa o tocca il bordo del riquadro seleziona il cerchio |

## Comandi di modifica supportati

| Comando | Effetto sul cerchio |
|---------|-------------------|
| [Move](../move/) | Trasla il centro; raggio invariato |
| [Copy](../copy/) | Crea un cerchio identico in un nuovo centro |
| [Rotate](../rotate/) | Ruota il centro attorno al punto base; raggio invariato |
| [Mirror](../mirror/) | Riflette il centro rispetto all'asse speculare; raggio invariato |
| [Scale](../scale/) | Scala la posizione del centro e moltiplica il raggio per il fattore di scala |
| [Offset](../offset/) | Crea un cerchio concentrico a raggio maggiore o minore |
| [Trim](../trim/) | Taglia via una parte del cerchio tra le intersezioni, lasciando un arco |
| [Fillet](../fillet/) | Unisce il cerchio a un altro oggetto con un arco tangente |
| [Delete](../delete/) | Rimuove il cerchio |

## Proprietà

**Generali**

| Proprietà | Predefinito | Significato |
|-----------|-------------|-------------|
| Colore | 256 (ByLayer) | Indice colore ACI |
| Layer | `0` | Assegnazione layer |
| Tipo linea | ByLayer | Pattern tipo linea con nome |
| Scala tipo linea | 1 | Fattore di scala sul pattern tipo linea |
| Lineweight | ByLayer | Spessore del tratto a schermo e in stampa |

**Geometria**

| Proprietà | Significato |
|-----------|-------------|
| Centro X / Centro Y | Coordinate del punto centrale |
| Raggio | Raggio del cerchio in unità di disegno |

## Circle vs Arc — quando usare quale

| | Circle | Arc |
|---|--------|-----|
| Estensione | 360° completo | Parziale — definito da angolo iniziale e finale |
| Come disegnare | Centro + raggio | Tre punti sulla curva, o [altri modi](../arc/) |
| Input digitato | Raggio o diametro | Angolo, lunghezza della corda, raggio o direzione, secondo il modo |
| Grip ridimensionamento | 4 punti cardinali | Punti di inizio e fine (angolo + raggio) |
| Quotatura | Raggio: [Dim Radius](../dim-radius/) · Diametro: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Ideale per | Fori completi, cerchi di bulloni, elementi rotondi | Raccordi, curve parziali, percorsi curvilinei |

## DXF — entità CIRCLE

I cerchi vengono salvati come entità `CIRCLE` nel file DXF. Coordinate centro, raggio, colore, layer, tipo linea, scala tipo linea e spessore linea vengono tutti mantenuti senza perdita. Qualsiasi applicazione compatibile con DXF li legge come cerchi standard.
