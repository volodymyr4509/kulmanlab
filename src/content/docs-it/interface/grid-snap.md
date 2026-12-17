---
title: Griglia e Snap — Allineare i Disegni a una Griglia Regolare
description: I pulsanti Griglia e Snap nella barra di controllo di KulmanLab CAD sovrappongono una griglia di riferimento sul canvas e bloccano il cursore ai punti della griglia. La spaziatura della griglia si adatta automaticamente al livello di zoom corrente in modo da mostrare sempre valori modello arrotondati.
keywords: [CAD griglia, snap alla griglia, spaziatura griglia, ausili disegno, kulmanlab, punti griglia, snap ortogonale]
group: interface
order: 1
---

# Griglia e Snap

Due pulsanti nella barra di controllo consentono di sovrapporre una griglia di riferimento e di bloccare il cursore alle sue intersezioni durante il disegno.

| Pulsante | Cosa fa |
|----------|---------|
| **Griglia** (*Mostra griglia*) | Mostra una griglia di linee sul canvas |
| **Snap** (*Snap alla griglia*) | Blocca il cursore al punto della griglia più vicino quando non si applica alcuno snap geometrico, e mostra quei punti come puntini |

I due pulsanti sono indipendenti: puoi mostrare la griglia senza snap, o fare snap con Griglia disattivata. Finché Snap è attivo, i suoi puntini vengono mostrati in ogni caso.

## Abilitare griglia e snap

Clicca il pulsante **Mostra griglia** o **Snap alla griglia** nella barra di controllo (i pulsanti sono simboli; passaci sopra per vederne il nome). Lo stato attivo è evidenziato. Le impostazioni persistono tra le sessioni. **Griglia** è attiva e **Snap** disattivato all'inizio. Entrambi si trovano anche nel gruppo **Griglia** della finestra [Impostazioni disegno](../../commands/object-snap-settings/), dove sono trattati anche gli snap ad oggetto, compreso l'interruttore **Snap ad oggetto**, **F3**.

Quando lo **Snap** è attivo, la griglia passa automaticamente dalla visualizzazione a linee a **punti** — i punti segnano i punti esatti su cui il cursore si aggancerà.

## Spaziatura griglia adattiva

La spaziatura della griglia si regola automaticamente mentre zoomi in modo che le linee della griglia siano sempre a una distanza comoda sullo schermo (~40 px). Il passo è sempre un numero "tondo" — un multiplo di 1, 2 o 5 a qualsiasi potenza di dieci:

| Zoom di esempio / scala modello | Passo griglia |
|---------------------------------|--------------|
| Zoom indietro (area grande) | 100, 500, 1000 … |
| Zoom medio | 10, 20, 50 … |
| Zoom avanti (dettaglio fine) | 1, 2, 5 … |
| Molto vicino | 0,1, 0,2, 0,5 … |

Questo significa che ogni punto di snap cade su una coordinata tonda nello spazio modello — nessun offset in virgola mobile si accumula.

## Priorità dello snap

**Gli snap al disegno hanno sempre la priorità sulla griglia.** Il cursore si aggancia a un punto della griglia solo quando non è vicino a nessun candidato snap geometrico (endpoint, punto medio, centro, intersezione o uno snap ad oggetto che hai attivato, come tangente o perpendicolare). Uno snap alla griglia è contrassegnato da un più color accento, mentre gli snap al disegno sono verdi.

Questo significa che puoi disegnare con lo snap alla griglia attivo e comunque agganciarti con precisione alla geometria esistente quando il cursore passa abbastanza vicino a essa. La griglia è un fallback, non un override.

## Modalità layout

- **Spazio modello** — i punti o le linee riempiono l'intera area del canvas visibile.
- **Spazio layout (carta)** — con Snap attivo, i puntini coprono il rettangolo del foglio, spaziati e agganciati in unità carta. Con la sola Griglia attiva, il foglio non ha griglia.
- **Finestre di visualizzazione** — con Griglia attiva e Snap disattivato, ogni finestra mostra linee di griglia in coordinate modello alla scala della finestra.

## Flusso di lavoro tipico

1. Attiva **Griglia** e **Snap** prima di iniziare un disegno che richiede spaziatura regolare.
2. Zooma al livello in cui il passo della griglia corrisponde all'incremento desiderato (es. zooma finché i punti sono a 10 unità di distanza).
3. Disegna — il cursore si aggancia automaticamente ai punti della griglia. La geometria esistente si aggancia normalmente quando sei abbastanza vicino a essa.
4. Disattiva **Snap** quando hai bisogno del movimento libero del cursore o vuoi agganciarti solo alla geometria.
