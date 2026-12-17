---
title: Arc — Disegna Archi a Tre Punti con il Metodo della Circonferenza
description: Il comando Arc disegna un arco circolare attraverso tre punti, o in altri nove modi a partire da inizio, centro, fine, angolo, lunghezza, direzione o raggio. I grip di inizio e fine permettono di trascinare i punti finali a un nuovo angolo e raggio dopo il posizionamento. Compatibilità DXF completa come entità ARC.
keywords: [comando arc CAD, arco a tre punti CAD, arco circonferenza, disegna arco CAD, entità ARC DXF, modifica grip arco, kulmanlab]
group: shapes
order: 5
---

# Arc

Per impostazione predefinita il comando `Arco` disegna un arco circolare attraverso tre punti cliccati. Quell'arco viene calcolato come la circonferenza unica che passa per tutti e tre i punti — non è necessario specificare direttamente centro o raggio. L'arco va dal primo clic al terzo clic, passando per il secondo.

## Disegnare un arco

1. Digita `Arco` nel terminale o clicca il pulsante **Arc** nella barra degli strumenti.
2. **Clicca il primo punto** — un'estremità dell'arco. Oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. **Clicca il secondo punto** — un punto per cui l'arco deve passare (controlla curvatura e direzione). L'inserimento di coordinate funziona anche qui.
4. **Clicca il terzo punto** — l'altra estremità dell'arco. L'arco viene posizionato e il comando termina. L'inserimento di coordinate funziona anche qui.

```
           ● (2° clic — punto intermedio sulla curva)
          / \
         /   \
        ●     ●
     1°         3°
```

Un'anteprima a linea collega i primi due clic mentre si posiziona il terzo. Dal secondo clic in poi un'anteprima dell'arco in tempo reale segue il cursore.

> **Punti collineari**: se tutti e tre i punti giacciono su una linea retta l'arco non può essere calcolato, non viene posizionata alcuna entità e il comando termina. Esegui di nuovo `Arco` con il secondo punto fuori dalla linea.

## Altri modi per disegnare un arco

La freccia sul pulsante **Arco** (o la pressione prolungata sul pulsante) elenca tutti i modi, ciascuno con un'icona: 3 punti; Inizio, centro, fine / angolo / lunghezza; Inizio, fine, angolo / direzione / raggio; e Centro, inizio, fine / angolo / lunghezza. Scegliendone uno si inizia un arco in quel modo, e il pulsante lo mostra. Il comando parte nel modo in cui è stato disegnato l'ultimo arco, finché la pagina non viene ricaricata.

Tre punti è il metodo predefinito. A certi prompt il terminale mostra opzioni tra parentesi quadre, come `[Centro=disattivato]` — digita la lettera dell’opzione per attivarla (`[Centro=attivato]`) e di nuovo per disattivarla. Combinate, disegnano l’arco in altri sei modi:

| Metodo | Attiva | Ultimo passo |
|---|---|---|
| Inizio, centro, fine | `C` | punto finale |
| Inizio, centro, angolo | `C`, `A` | angolo |
| Inizio, centro, lunghezza | `C`, `L` | lunghezza della corda |
| Inizio, fine, angolo | `F` | angolo |
| Inizio, fine, direzione | `F`, `D` | direzione della tangente |
| Inizio, fine, raggio | `F`, `R` | raggio |

- Nell’ultimo passo di ogni metodo tranne Inizio, centro, fine, digita un numero e premi **Invio** o **Spazio**, oppure muovi il cursore e fai clic — il cursore viene letto come quel numero (una direzione per un angolo o una direzione della tangente, una distanza per una lunghezza della corda o un raggio).
- Un angolo positivo procede in senso antiorario dall’inizio, uno negativo in senso orario. Un angolo di 0° o giri completi non genera alcun arco e il terminale lo segnala.
- Una lunghezza della corda o un raggio positivo prende la via breve, uno negativo quella lunga. Una corda più lunga del diametro o un raggio inferiore alla metà della corda viene rifiutato e il terminale indica il limite.
- Inizio, centro, fine usa solo la direzione del punto finale dal centro: l’arco va in senso antiorario dall’inizio fino a dove quella direzione incontra la circonferenza. La direzione della tangente è la direzione, in gradi dall’asse X, con cui l’arco lascia il suo inizio.
- Per scegliere il centro prima del punto iniziale, digita `C` al primissimo prompt.
- Le lettere delle opzioni seguono la lingua dell’interfaccia; qui sono mostrate quelle italiane.

## Inserimento coordinate

In ognuno dei tre passi puoi digitare una posizione esatta invece di cliccare:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per posizionare il punto.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Avvia inserimento coordinata X, o digita il numero in un ultimo passaggio che ne accetta uno |
| `,` | Blocca X e passa all'inserimento Y |
| `Backspace` | Elimina l'ultimo carattere digitato |
| `Invio` / `Spazio` | Conferma la coordinata o il numero digitato |
| `C` `F` `A` `L` `D` `R` | Attivare o disattivare un’opzione: `C` Centro, `F` Fine, `A` Angolo, `L` Lunghezza, `D` Direzione, `R` Raggio |
| `Escape` | Scarta tutti i punti posizionati ed esce |

## Modifica con i grip — regolazione dei punti finali e del raggio

Un arco selezionato espone tre grip:

| Grip | Posizione | Funzione |
|------|-----------|----------|
| **Centro** | Centro geometrico della circonferenza | Sposta l'intero arco; raggio e angoli invariati |
| **Inizio** | Estremità all'angolo iniziale | Trascina per impostare un nuovo angolo iniziale e raggio |
| **Fine** | Estremità all'angolo finale | Trascina per impostare un nuovo angolo finale e raggio |

Trascinare un grip di inizio o fine lo riposiziona nella posizione di trascinamento e ricalcola sia l'angolo che il raggio da quella nuova posizione rispetto al centro. Il centro e l'angolo dell'estremità opposta restano invariati, quindi l'estremità opposta si sposta verso l'interno o l'esterno con il nuovo raggio.

## Selezione degli archi

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Seleziona se il clic è vicino alla curva dell'arco (non alla corda) |
| **Trascina a destra** (rigoroso) | I punti campione distribuiti lungo l'arco devono essere tutti all'interno del riquadro |
| **Trascina a sinistra** (incrocio) | Qualsiasi parte dell'arco che cade all'interno del riquadro o lo attraversa lo seleziona |

## Comandi di modifica supportati

| Comando | Effetto sull'arco |
|---------|-----------------|
| [Move](../move/) | Trasla il centro; raggio e angoli invariati |
| [Copy](../copy/) | Crea un arco identico in una nuova posizione |
| [Rotate](../rotate/) | Ruota il centro e sposta gli angoli di inizio/fine della quantità di rotazione |
| [Mirror](../mirror/) | Riflette il centro e inverte gli angoli di inizio/fine rispetto all'asse speculare |
| [Scale](../scale/) | Scala la posizione del centro e moltiplica il raggio per il fattore di scala |
| [Offset](../offset/) | Crea un arco concentrico a raggio maggiore o minore, stesso intervallo angolare |
| [Trim](../trim/) | Taglia via una parte dell'arco alle intersezioni |
| [Extend](../extend/) | Allunga un'estremità lungo il suo cerchio fino a un limite |
| [Fillet](../fillet/) | Unisce l'arco a un altro oggetto con un arco tangente |
| [Delete](../delete/) | Rimuove l'arco |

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
| Centro X / Centro Y | Centro della circonferenza |
| Raggio | Raggio della circonferenza |
| Angolo iniziale | Angolo in gradi dove inizia l'arco (misurato dall'asse X positivo) |
| Angolo finale | Angolo in gradi dove finisce l'arco |

## Arc vs Circle — quando usare quale

| | Arc | Circle |
|---|-----|--------|
| Estensione | Parziale — dal primo al terzo clic | 360° completo |
| Metodo di input | Tre punti sulla curva | Centro + raggio (clic o digitazione) |
| Input digitato | X,Y per i punti; in alcuni modi angolo, lunghezza della corda, raggio o direzione | Raggio o diametro |
| Ridimensionamento dopo posizionamento | Trascina i grip di inizio/fine | Trascina qualsiasi grip cardinale |
| Ideale per | Raccordi, angoli arrotondati, percorsi curvilinei | Fori completi, elementi rotondi |

## DXF — entità ARC

Gli archi vengono salvati come entità `ARC` nel file DXF, memorizzando coordinate centro, raggio, angolo iniziale e angolo finale. Tutte le proprietà — compreso colore, layer, tipo linea, scala tipo linea e spessore linea — vengono mantenute senza perdita. Qualsiasi applicazione compatibile con DXF (LibreCAD, FreeCAD, ecc.) li legge come archi standard.
