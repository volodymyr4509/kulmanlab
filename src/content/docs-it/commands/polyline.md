---
title: Polyline — Disegnare Percorsi Multi-Segmento come Entità Singola
description: Il comando Polyline disegna un numero qualsiasi di segmenti retti o ad arco connessi, memorizzati come una singola entità LWPOLYLINE. Attiva la modalità Arc con A per archi a continuazione tangente. I grip di vertice e di punto medio del segmento permettono di ridisegnare qualsiasi parte del percorso, dritta o curva, dopo la creazione.
keywords: [CAD comando polyline, disegna polilinea CAD, percorso multi-segmento CAD, LWPOLYLINE DXF, ridisegna polilinea, grip vertice CAD, offset polilinea, kulmanlab]
group: shapes
order: 2
---

# Polyline

Il comando `Polilinea` disegna un percorso connesso di un numero qualsiasi di segmenti retti o ad arco, tutti memorizzati come una singola entità `LWPOLYLINE`. Poiché l'intero percorso è un unico oggetto, selezionarlo seleziona ogni segmento contemporaneamente — sposta, ruota o scala l'intera forma in un'unica operazione. Questa è la distinzione chiave dalle [Linee](../line/) concatenate, dove ogni segmento è un'entità indipendente.

Le polilinee possono anche essere **chiuse**: il comando [Rettangolo](../rectangle/) usa la stessa entità `LWPOLYLINE` con un flag di chiusura impostato.

## Disegnare una polilinea

1. Digita `Polilinea` nel terminale o clicca il pulsante **Polyline** nella barra degli strumenti.
2. **Clicca il primo punto**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. **Clicca ogni punto successivo** — ogni clic aggiunge un segmento. L'inserimento coordinate funziona ad ogni passo.
4. Premi **Invio** o **Spazio** per terminare (richiede almeno 2 punti posizionati).

```
  ●──────●
  1°    2°
          \
           \  segmento 3 (in corso — cursore qui)
            ●  ← clic per aggiungere, Invio/Spazio per terminare
```

Premendo **Esc** in qualsiasi momento si scartano tutti i punti posizionati e si esce dal comando.

## Chiudi e Annulla

- **Indietro** (`I`), dal primo segmento in poi, annulla l'ultimo segmento e riprende dal vertice precedente.
- **Chiudi** (`C`), dal secondo segmento in poi, traccia un altro segmento fino al primo vertice e termina una polilinea chiusa. In modalità Arc il segmento di chiusura è un arco tangente all'ultimo.

Le lettere seguono la lingua dell'interfaccia.

## Disegnare un segmento ad arco

Premi **A** in qualsiasi momento dopo il primo vertice per attivare/disattivare la modalità Arc — lo stesso modello di opzione inline usato dall'opzione Copia di [Rotate](../rotate/). Il prompt mostra lo stato attuale come `[Arco=attivato]` / `[Arco=disattivato]`; premere di nuovo **A** lo inverte, così i segmenti dritti e ad arco possono essere liberamente mescolati in una polilinea.

```
  ●──────●
  1°     2°  ← premi A: [Arco=attivato]
          ╲
           ╲   segmento ad arco (in corso)
            ●  ← clic per aggiungere
```

Con la modalità Arc attiva, ogni nuovo segmento è un **arco a continuazione tangente** — il comportamento predefinito, senza sotto-opzioni per centro, raggio o direzione. Inizia tangente a ciò che è venuto subito prima (la direzione del segmento di linea precedente, o la tangente finale dell'arco precedente); il primissimo segmento punta per impostazione predefinita verso est, non avendo nulla a cui essere tangente.

Tornando a `[Arco=disattivato]` riprendono i segmenti dritti dall'ultimo vertice, e puoi attivare di nuovo l'opzione per un altro arco — non c'è limite al numero di cambi in una polilinea.

## Inserimento coordinate

Invece di cliccare, digita una posizione esatta per qualsiasi vertice:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per posizionare il vertice.

## Blocco angolo e lunghezza segmento esatta

La stessa logica di blocco angolare del comando [Linea](../line/#blocco-angolo-e-inserimento-lunghezza-esatta) si applica tra due punti consecutivi. Quando è bloccato su un asse:

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.` | Aggiunge cifra alla lunghezza del segmento |
| `-` | Lunghezza negativa — inverte la direzione lungo l'asse (solo primo carattere) |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` | Posiziona il punto successivo alla distanza digitata |

La lunghezza accumulata attuale appare nel prompt del terminale in tempo reale. Cliccare mentre è bloccato si proietta sull'asse in modo che il nuovo vertice si trovi esattamente su di esso.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Inizia l'inserimento coordinata X, o la lunghezza del segmento con angolo bloccato |
| `,` | Blocca X e passa all'inserimento Y |
| `A` | Attiva/disattiva la modalità Arc per il segmento successivo (dopo il primo vertice, senza inserimento in corso) |
| `I` | Annulla l'ultimo segmento (dal primo segmento in poi, senza input in corso) |
| `C` | Chiude la polilinea e termina (dal secondo segmento in poi, senza input in corso) |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` | Conferma la coordinata o la lunghezza digitata, o termina la polilinea se nulla è digitato e ≥ 2 punti esistono |
| `Spazio` | Termina la polilinea (come Invio quando nessun input è in corso) |
| `Esc` | Scarta tutti i punti ed esce |

## Modifica con grip — vertici e punti medi dei segmenti

Una polilinea selezionata mostra due tipi di grip:

| Grip | Posizione | Funzione |
|------|-----------|---------|
| **Vertice** | In ogni punto posizionato | Trascina per riposizionare quel vertice; tutti i segmenti connessi si allungano per seguire |
| **Punto medio del segmento** | Al centro di ogni segmento | Su un segmento dritto, trascina per traslare **entrambi** gli endpoint insieme mantenendo lunghezza e angolo; su un segmento ad arco, trascina per piegarlo |

Il grip del punto medio permette di far scorrere lateralmente un singolo segmento dritto senza modificarne la lunghezza. Su una [Linea](../line/), il grip del punto medio attiva invece il comando Move per l'intera entità.

Su un **segmento ad arco**, trascinando uno dei vertici estremi l'arco viene ridisegnato mantenendo costante il bulge (angolo incluso) e riadattandolo alla nuova posizione. Trascinando il grip del punto medio l'arco invece si piega: i due vertici estremi restano fermi e l'arco passa per il punto trascinato.

Non esiste un grip "sposta tutta la polilinea". Per spostare l'intero percorso usa il comando [Move](../move/).

## Selezione delle polilinee

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Seleziona la polilinea se il clic cade entro la distanza di hit-test da qualsiasi segmento |
| **Trascina a destra** (stretta) | L'intero percorso, archi compresi, deve essere dentro il riquadro |
| **Trascina a sinistra** (incrociante) | Qualsiasi segmento che tocca il bordo del riquadro seleziona l'intera polilinea |

Poiché una polilinea è un'unica entità, una selezione incrociante che tocca qualsiasi segmento seleziona tutti i segmenti.

## Comandi di modifica supportati

Le polilinee supportano ogni trasformazione generale, oltre a offset, trim, extend, fillet e chamfer — i segmenti ad arco sono pienamente supportati da tutti tranne Chamfer, che sceglie solo segmenti **dritti** (un segmento ad arco non si può smussare: usa [Fillet](../fillet/), oppure taglialo prima):

| Comando | Effetto sulla polilinea |
|---------|------------------------|
| [Move](../move/) | Trasla tutti i vertici dello stesso spostamento |
| [Copy](../copy/) | Crea una polilinea identica in una nuova posizione |
| [Rotate](../rotate/) | Ruota tutti i vertici intorno al punto base scelto |
| [Mirror](../mirror/) | Riflette tutti i vertici rispetto all'asse speculare |
| [Scale](../scale/) | Scala tutti i vertici uniformemente dal punto base |
| [Offset](../offset/) | Crea una polilinea parallela a una distanza perpendicolare fissa |
| [Trim](../trim/) | Rimuove la porzione tra due intersezioni, sia per segmenti dritti che ad arco |
| [Extend](../extend/) | Estende il primo o l'ultimo segmento fino al limite successivo |
| [Fillet](../fillet/) | Arrotonda un angolo tra due segmenti **adiacenti**, dritti o ad arco, con un arco tangente inserito nella polilinea come nuovo segmento bulge |
| [Chamfer](../chamfer/) | Smussa un angolo tra due segmenti dritti adiacenti |
| [Explode](../explode/) | Scompone la polilinea in entità linea e arco indipendenti, una per segmento |
| [Delete](../delete/) | Rimuove la polilinea dal disegno |

Raccordare un segmento di una polilinea contro qualcosa di diverso dal proprio segmento vicino non resta una semplice modifica sul posto — vedi [Fillet](../fillet/) per il risultato (fusione in un'unica nuova polilinea, collegata dall'arco di raccordo).

## Proprietà

Quando una polilinea è selezionata il pannello proprietà mostra:

**Generali**

| Proprietà | Predefinito | Significato |
|-----------|-------------|-------------|
| Colore | 256 (ByLayer) | Indice colore ACI |
| Layer | `0` | Assegnazione layer |
| Tipo di linea | ByLayer | Pattern tipo linea con nome |
| Scala tipo di linea | 1 | Fattore di scala sul pattern tipo linea |
| Lineweight | ByLayer | Spessore del tratto a schermo e in stampa |

**Geometria**

| Proprietà | Significato |
|-----------|-------------|
| Chiusa | Se l'ultimo vertice si ricollega al primo |
| Vertici | Elenco delle coordinate di tutti i vertici |

## Polyline vs Linea — quando usare quale

| | Polilinea | Linea |
|---|---------|-------|
| Conteggio entità | Una `LWPOLYLINE` per l'intero percorso | Una `LINE` per segmento |
| Forma chiusa | Sì (flag di chiusura) | No |
| Segmenti ad arco | Sì, per segmento tramite l'opzione `Arc` | No — un segmento curvo richiede un'entità [Arc](../arc/) separata |
| Trim / Extend | Sì | Sì — segmento per segmento |
| Grip punto medio del segmento | Trasla l'intero segmento | Attiva Move per l'entità |
| Ideale per | Contorni, profili, forme da tenere intere | Linee di costruzione, geometria da tagliare |

## DXF — entità LWPOLYLINE

Le polilinee vengono salvate come entità `LWPOLYLINE` nel file DXF. Tutte le proprietà — coordinate dei vertici, flag di chiusura, colore, livello, tipo di linea, scala del tipo di linea e spessore linea — vengono salvate e ripristinate senza perdita. I rettangoli disegnati con il comando [Rettangolo](../rectangle/) vengono anche salvati come `LWPOLYLINE` (chiusa, quattro vertici) e sono indistinguibili a livello DXF.

Ogni vertice porta anche un **bulge** (codice di gruppo DXF 42): 0 per un segmento dritto verso il vertice successivo, oppure il valore con segno della tangente di un quarto dell'angolo per un segmento curvo (positivo in senso antiorario, negativo in senso orario). I bulge viaggiano senza perdita, quindi una polilinea con segmenti ad arco importata dal DXF di un'altra applicazione CAD si visualizza, si seleziona, si modifica con i grip, si taglia, si estende e si campisce esattamente come una disegnata qui con l'opzione Arc.

Le entità `LWPOLYLINE` da qualsiasi applicazione compatibile DXF (LibreCAD, FreeCAD, ecc.) vengono lette nell'editor come polilinee completamente modificabili.
