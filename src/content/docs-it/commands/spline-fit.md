---
title: Spline Fit — Spline Interpolatrici Attraverso Punti Cliccati
description: Il comando Spline Fit disegna una spline cubica che passa esattamente per ogni punto cliccato. Internamente la curva è memorizzata sia con punti di adattamento che con vertici di controllo calcolati. Trascinare un grip del punto di adattamento ri-interpola l'intera curva. Round-trip DXF completo come entità SPLINE.
keywords: [CAD comando spline fit, spline interpolatrice CAD, spline per punti, disegna curva liscia CAD, SPLINE DXF punti adattamento, modifica grip spline, kulmanlab]
group: shapes
order: 9
---

# Spline Fit

Il comando `SplinePunti` disegna una spline cubica che passa per ogni punto cliccato — una curva interpolatrice. A differenza di [Spline CV](../spline-cv/), dove la curva è solo attratta verso i vertici di controllo, qui la curva è costretta a toccare ogni coordinata cliccata esattamente. Internamente l'editor adatta i vertici di controllo per raggiungere questo risultato, e quei CV vengono memorizzati insieme ai punti di adattamento nel file DXF.

## Disegnare una spline per punti di adattamento

1. Digita `SplinePunti` nel terminale o clicca il pulsante **Spline Fit** nella barra degli strumenti.
2. **Clicca per posizionare i punti di adattamento** — la curva passerà per ciascuno di essi. Oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
3. Premi **Invio** o **Spazio** per terminare (almeno 2 punti richiesti).

```
  ●──────●──────●──────●  ← la curva passa esattamente per ogni clic
  p1     p2     p3     p4
```

L'anteprima live mostra la curva interpolata corrente mentre sposti il cursore, incluso il prospettico punto successivo nella posizione del cursore. Premi **Esc** per scartare tutti i punti posizionati e uscire.

## Inserimento coordinate

Invece di cliccare, digita una posizione esatta per qualsiasi punto di adattamento:

1. Digita il valore X.
2. Premi `,` — il terminale mostra `[X], [Y{cursore}]`.
3. Digita il valore Y.
4. Premi **Invio** per posizionare il punto di adattamento.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.`, `-` | Inizia l'inserimento coordinata X |
| `,` o `Spazio` | Blocca X e passa all'inserimento Y |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` / `Spazio` | Conferma la coordinata digitata, o termina la spline se nessun input è in corso e ≥ 2 punti esistono |
| `Esc` | Scarta tutti i punti ed esce |

## Modifica con grip — ridisegnare tramite punti di adattamento

Una spline fit selezionata espone un grip per ogni punto di adattamento:

| Grip | Posizione | Funzione |
|------|-----------|---------|
| **Punto di adattamento** | In ogni posizione cliccata | Trascina per spostare quel punto — l'intera curva si ri-interpola per passare per la nuova posizione |

Trascinare un grip ri-adatta l'intera curva, non solo i segmenti adiacenti. Questo è diverso dalla modifica dei grip delle polilinee, dove spostare un vertice ridisegna solo i due segmenti adiacenti.

Non esiste un grip "sposta tutta la spline". Per traslare l'intera spline, usa il comando [Move](../move/).

## Selezione delle spline fit

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Seleziona se il clic è vicino a un punto qualsiasi della curva |
| **Trascina a destra** (rigoroso) | Tutti i punti campione lungo la curva devono essere all'interno del riquadro di selezione |
| **Trascina a sinistra** (incrocio) | Qualsiasi parte della curva che attraversa il bordo del riquadro di selezione la seleziona |

## Comandi di modifica supportati

| Comando | Effetto sulla spline |
|---------|---------------------|
| [Move](../move/) | Trasla tutti i punti di adattamento e i CV dello stesso spostamento |
| [Copy](../copy/) | Crea una spline identica in una nuova posizione |
| [Rotate](../rotate/) | Ruota tutti i punti di adattamento attorno al punto base scelto |
| [Mirror](../mirror/) | Riflette tutti i punti di adattamento rispetto all'asse speculare |
| [Scale](../scale/) | Scala tutti i punti di adattamento uniformemente dal punto base |
| [Trim](../trim/) | Taglia la spline alle sue intersezioni — ogni parte è la stessa curva su un tratto più breve, ed è una spline per vertici di controllo senza punti di adattamento |
| [Offset](../offset/) | Crea una spline a una distanza impostata da questa |
| [Delete](../delete/) | Rimuove la spline |

Le spline supportano **Trim** e **Offset**, ma non **Extend**.

## Proprietà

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
| Grado | Grado polinomiale — 3 (cubica) per una spline tracciata con questo comando; una spline importata mantiene il proprio |
| Punti di adattamento | Coordinate di tutti i punti di passaggio cliccati |
| Vertici di controllo | CV calcolati internamente usati per disegnare la curva |

## Spline Fit vs Spline CV — quale usare

| | Spline Fit | Spline CV |
|---|------------|-----------|
| La curva passa attraverso i punti | Ogni punto cliccato esattamente | Solo primo e ultimo (bloccati) |
| Effetto modifica grip | Il punto di adattamento si sposta → intera curva ri-interpolata | Il CV si sposta → curva attratta verso la nuova posizione |
| Prevedibilità della forma | Alta — la curva segue i clic | Più bassa — la curva segue i CV con ritardo |
| Ideale per | Curve che devono passare per coordinate specifiche | Curve estetiche morbide, percorsi a forma libera |

## DXF — entità SPLINE (forma a punti di adattamento)

Le spline fit vengono salvate come entità `SPLINE` nel file DXF, memorizzando sia le coordinate dei punti di adattamento che i vertici di controllo calcolati. I punti di adattamento vengono conservati al ricaricamento, quindi restano i grip modificabili. Tutte le proprietà — colore, livello, tipo di linea, scala del tipo di linea e spessore linea — vengono salvate e ripristinate senza perdita. Le applicazioni DXF che supportano le spline per punti (LibreCAD, FreeCAD) mostrano i punti di adattamento come dati modificabili principali.
