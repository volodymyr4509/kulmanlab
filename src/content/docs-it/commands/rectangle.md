---
title: Comando Rectangle — Disegnare Rettangoli Allineati agli Assi
description: Il comando Rectangle crea un rettangolo allineato agli assi da due angoli opposti. Il risultato è una LWPOLYLINE chiusa con quattro vertici — identica a qualsiasi altra polilinea una volta posizionata, quindi ogni comando di modifica delle polilinee si applica ad essa.
keywords: [CAD comando rectangle, disegna rettangolo CAD, rettangolo allineato agli assi, polilinea chiusa CAD, LWPOLYLINE DXF, modifica grip rettangolo, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Il comando `Rettangolo` disegna un rettangolo allineato agli assi definito da due clic su angoli opposti. Il risultato è memorizzato come una **`LWPOLYLINE` chiusa** con quattro vertici — uno per ogni angolo. Non esiste un tipo di entità rettangolo dedicato: dopo la creazione la forma si comporta esattamente come qualsiasi altra [Polilinea](../polyline/) e ogni modifica alle polilinee si applica ad essa.

## Disegnare un rettangolo

1. Digita `Rettangolo` nel terminale o clicca il pulsante **Rectangle** nella barra degli strumenti.
2. **Clicca il primo angolo**, oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. **Clicca l'angolo opposto** — il rettangolo viene posizionato istantaneamente e il comando termina. Anche qui è disponibile l'inserimento coordinate. Oppure premi `D` per digitare invece larghezza e altezza esatte — vedi [Inserimento dimensioni](#inserimento-dimensioni) più sotto.

```
  ● (primo clic)──────────────────┐
  |                               |
  |   anteprima live segue        |
  |   il cursore dopo il passo 2  |
  └───────────────────────────────● (secondo clic)
```

I due clic possono essere qualsiasi coppia di angoli diagonalmente opposti — alto-sinistra + basso-destra, o basso-sinistra + alto-destra, ecc. L'ordine non importa.

## Inserimento coordinate

In entrambi i passi degli angoli puoi digitare una posizione esatta:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per posizionare l'angolo.

## Inserimento dimensioni

Invece di cliccare un secondo angolo, premi `D` subito dopo il primo angolo per passare all'inserimento digitato di larghezza × altezza:

1. **Digita la larghezza** e premi **Invio**.
2. **Digita l'altezza** e premi **Invio** — il prompt ora chiede di scegliere una direzione per il rettangolo.
3. **Sposta il cursore** intorno al primo angolo — il rettangolo viene anteprima in tempo reale nel quadrante (alto-sinistra, alto-destra, basso-sinistra, basso-destra) su cui si trova il cursore.
4. **Clicca** per posizionarlo in quella direzione.

Premi `D` nel passaggio di scelta della direzione per disattivare Inserimento dimensioni e tornare a scegliere l'angolo opposto; premi di nuovo `D` per reinserire larghezza e altezza, precompilate con quanto appena digitato.

Larghezza e altezza vengono ricordate dall'ultimo rettangolo dimensionato: a entrambi i prompt il valore precedente appare precompilato e pronto per essere confermato con **Invio**, oppure puoi semplicemente iniziare a digitare per sostituirlo con un nuovo numero.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Inizia l'inserimento coordinata X, oppure (in modalità Inserimento dimensioni) il campo larghezza/altezza |
| `,` | Blocca X e passa all'inserimento Y |
| `D` | Dopo il primo angolo, attiva Inserimento dimensioni; premi di nuovo per disattivarlo |
| `Invio` / `Spazio` | Conferma la coordinata, larghezza o altezza digitata |
| `Esc` | Annulla |

I lati sono sempre orizzontali e verticali — non c'è blocco angolo per il comando rettangolo.

## Modifica con grip — ridisegnare dopo la creazione

Un rettangolo selezionato mostra grip in ogni vertice e al punto medio di ogni lato:

| Grip | Posizione | Funzione |
|------|-----------|---------|
| **Angolo** | Ognuno dei 4 vertici | Trascina per spostare quel vertice; i due lati adiacenti si allungano per seguire — l'angolo opposto rimane fisso |
| **Punto medio del lato** | Centro di ognuno dei 4 lati | Trascina per traslare entrambi gli endpoint di quel lato insieme, mantenendo lunghezza e angolo del lato |

Trascinare un grip d'angolo trasforma il rettangolo in un quadrilatero non rettangolare. Per ridimensionare un rettangolo mantenendolo rettangolare, trascina il punto medio di un lato dritto verso l'esterno, o usa [Stretch](../stretch/).

## Selezione dei rettangoli

Poiché il rettangolo è una polilinea, la selezione funziona allo stesso modo:

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Seleziona se il clic cade su uno dei quattro lati |
| **Trascina a destra** (rigoroso) | Tutti e quattro i vertici devono essere all'interno del riquadro di selezione |
| **Trascina a sinistra** (incrocio) | Qualsiasi lato che attraversa il bordo del riquadro seleziona l'intero rettangolo |

## Comandi di modifica supportati

Si applicano tutti i comandi di modifica delle polilinee. Un rettangolo è una polilinea chiusa, quindi [Trim](../trim/) può tagliarlo ma [Extend](../extend/) non ha estremità da allungare:

| Comando | Effetto sul rettangolo |
|---------|----------------------|
| [Move](../move/) | Trasla tutti e quattro i vertici dello stesso spostamento |
| [Copy](../copy/) | Crea un rettangolo identico in una nuova posizione |
| [Rotate](../rotate/) | Ruota tutti e quattro i vertici intorno al punto base scelto |
| [Mirror](../mirror/) | Riflette tutti e quattro i vertici rispetto all'asse speculare |
| [Scale](../scale/) | Scala tutti e quattro i vertici uniformemente dal punto base |
| [Offset](../offset/) | Crea un rettangolo parallelo (interno o esterno) a una distanza fissa |
| [Trim](../trim/) | Rimuove un tratto tra due intersezioni, lasciando una polilinea aperta |
| [Fillet](../fillet/) | Arrotonda un angolo con un arco tangente |
| [Chamfer](../chamfer/) | Smussa un angolo |
| [Explode](../explode/) | Scompone il rettangolo in quattro linee separate |
| [Delete](../delete/) | Rimuove il rettangolo dal disegno |

## Proprietà

Quando un rettangolo è selezionato il pannello proprietà mostra gli stessi campi di qualsiasi polilinea:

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
| Chiusa | `true` per un rettangolo appena disegnato |
| Vertici | Coordinate dei quattro angoli |

## Rectangle vs Polyline vs Linea

| | Rettangolo | Polilinea | Linea |
|---|-----------|---------|-------|
| Come disegnarlo | 2 clic (angoli) | Clic su ogni vertice | Clic su ogni endpoint |
| Tipo di entità | `LWPOLYLINE` chiusa | `LWPOLYLINE` aperta o chiusa | `LINE` per segmento |
| Lati sempre ortogonali | Sì (alla creazione) | No | No |
| Trim / Extend | Solo Trim | Trim; Extend se aperta | Sì |
| Ideale per | Riquadri, cornici, aree rettangolari | Contorni e percorsi arbitrari | Segmenti singoli, linee di costruzione |

## DXF — entità LWPOLYLINE

I rettangoli vengono salvati come entità `LWPOLYLINE` chiuse con quattro vertici. Tutte le proprietà — coordinate dei vertici, colore, livello, tipo di linea, scala del tipo di linea e spessore linea — vengono salvate e ripristinate senza perdita.

Non esiste un tipo `RECTANGLE` dedicato in DXF. Quando un file viene riaperto, la forma appare come una polilinea chiusa a quattro vertici anziché come un rettangolo. Qualsiasi visualizzatore o editor DXF che supporti `LWPOLYLINE` la visualizzerà correttamente.
