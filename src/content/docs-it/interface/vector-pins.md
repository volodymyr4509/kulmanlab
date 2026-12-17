---
title: Puntamento Snap ad Oggetto — Agganciare alle Linee dei Punti Fissati
description: Il puntamento snap ad oggetto permette di fissare un punto di snap tenendo il cursore fermo su di esso per mezzo secondo, e poi di tracciare il cursore lungo linee di riferimento orizzontali e verticali tratteggiate passanti per il punto fissato — allinea la nuova geometria ai punti esistenti senza linee di costruzione.
keywords: [vector pins, puntamento snap oggetti, linee di riferimento, tracciamento allineamento, tracciamento snap CAD, linee di costruzione, kulmanlab]
group: interface
order: 2
---

# Puntamento snap ad oggetto

Il **puntamento snap ad oggetto** è un aiuto al disegno che permette di allineare la nuova geometria ai punti esistenti senza disegnare linee di costruzione. Tieni il cursore su un punto di snap per mezzo secondo per *fissarlo* — il pin proietta quindi linee di riferimento orizzontali e verticali invisibili, e il cursore vi si aggancia ogni volta che si avvicina.

La funzione è controllata dal pulsante **Puntamento snap ad oggetto** (`OTRACK`) nella barra di controllo. È **attiva per impostazione predefinita**, e l'impostazione persiste tra le sessioni. È elencata anche sotto **Puntamento** nella finestra [Impostazioni disegno](../../commands/object-snap-settings/).

## Fissare un punto

1. Avvia un comando che richiede un punto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/) e così via.
2. Sposta il cursore su un punto di snap della geometria esistente — un indicatore di estremità, punto medio o centro.
3. **Tieni il cursore fermo per 500 ms.** Sull'indicatore compare un **più** verde — il punto è ora fissato.
4. Ripeti per fissare tutti i punti necessari. Ogni pin continua a proiettare le sue linee di riferimento.

Il fissaggio funziona anche fuori da un comando: passare il cursore su un **grip** di un'entità selezionata lo fissa allo stesso modo. Durante un comando, per fissare un punto serve **Snap ad oggetto** attivo, perché è quello che porta il cursore sui punti di snap.

## Tracciamento lungo le linee di riferimento

Ogni punto fissato proietta due linee di riferimento invisibili — una **orizzontale** e una **verticale** — attraverso le sue coordinate esatte. Muovendo il cursore:

- Entro **12 px** dalla linea verticale di un pin, il cursore vi si aggancia: una linea tratteggiata color accento viene disegnata attraverso il pin per tutta la vista, e un **indicatore X** mostra la posizione agganciata. La tua coordinata X è ora *esattamente* la X del pin.
- Lo stesso vale per la linea orizzontale e la coordinata Y del pin.
- Vicino a una linea per ciascun orientamento — anche di **due pin diversi** — il cursore si aggancia alla loro **intersezione**, e vengono mostrate entrambe le linee tratteggiate. Questo posiziona un punto esattamente in (X del pin A, Y del pin B).

```
                    ┆ (tratteggiata, linea verticale del pin ■)
                    ┆
   ■ pin A ┄┄┄┄┄┄┄┄ ✕ ← cursore agganciato all'intersezione:
                    ┆    X del pin B, Y del pin A
                    ┆
                    ■ pin B
```

Le coordinate agganciate sono prese direttamente dal pin, quindi l'allineamento è esatto — senza arrotondamenti né derive in virgola mobile.

## Priorità di snap

Gli snap geometrici — estremità, punto medio, centro, intersezione, tangente e perpendicolare — **hanno la precedenza** sulle linee di riferimento dei pin. Se il cursore è più vicino a uno snap puntuale che a una linea di riferimento, vince lo snap puntuale. Il tracciamento dei pin riempie gli spazi tra le geometrie; non blocca mai l'aggancio alla geometria stessa.

## Combinazione con il blocco angolare

Il puntamento snap ad oggetto lavora insieme al tracciamento angolare (il pulsante **ANGL** nella barra di controllo). Quando un comando ha bloccato il cursore su un raggio di tracciamento angolare:

- Il cursore rimane vincolato alla direzione bloccata.
- L'aggancio ai pin passa a puntare alle **intersezioni del raggio bloccato con le linee di riferimento dei pin** (solo davanti all'origine del raggio).

Questo risponde a domande come *"dove la direzione a 45° dal mio ultimo punto incrocia l'altezza del centro di quel cerchio?"* — blocca l'angolo, e il cursore scatta nel punto di incrocio. L'aggancio al raggio funziona nei comandi con blocco angolare, come Line, Polyline, Arc, Circle, Move, Copy, Area, Leader e ViewportCopy.

## Ciclo di vita dei pin

I pin sono pensati per l'operazione in corso, non come marcatori permanenti. Tutti i pin vengono cancellati quando:

| Evento | Motivo |
|--------|--------|
| Parte un **nuovo comando** | Ogni operazione inizia con un insieme pulito di riferimenti |
| Il comando in corso **termina** | I suoi riferimenti non servono più |
| Si preme **Escape** | Comportamento standard di annullamento totale |
| Il **puntamento snap ad oggetto** viene disattivato | Spegnere la funzione ne rimuove lo stato |
| Si passa tra **spazio modello e spazio carta** | Le coordinate dei pin sono specifiche di uno spazio |

All'interno di un singolo comando puoi fissare, disegnare, fissare di nuovo e continuare — i pin sopravvivono a ogni clic di un comando multi-punto come Polyline.

## Flusso di lavoro tipico

Disegnare una linea che parte direttamente sotto il centro di un cerchio:

1. Digita `line` (o clicca il pulsante Line).
2. Tieni il cursore sull'**indicatore di centro** del cerchio per mezzo secondo — diventa un più verde.
3. Sposta il cursore verso il basso: vicino alla verticale del cerchio, il cursore si blocca sulla linea di riferimento tratteggiata.
4. Clicca — la linea inizia esattamente alla coordinata X del cerchio.
5. Continua la linea come al solito; il pin resta disponibile per i punti successivi.

## Note

- L'attesa di 500 ms funziona sui punti di snap della geometria, come estremità, punti medi e centri — compresi quelli disegnati a metà comando. Non fissa gli snap di intersezione, tangente, perpendicolare, più vicino o griglia.
- Passare il cursore su un punto già fissato non fa nulla; non esiste lo sblocco tramite hover. Cancella i pin con **Escape** o disattivando il **puntamento snap ad oggetto**.
- La distanza di aggancio delle linee di riferimento è la stessa dei normali snap puntuali, 12 pixel di schermo, quindi la sensazione è coerente a qualsiasi livello di zoom.
- I punti fissati sono contrassegnati da più verdi. Mentre il cursore è fermo su uno di essi, attorno al più compare il quadrato di snap.
- Con lo snap **Estensione** attivo, una linea retta che termina in un punto fissato prosegue oltre di esso come prolungamento punteggiato che il cursore può seguire.
