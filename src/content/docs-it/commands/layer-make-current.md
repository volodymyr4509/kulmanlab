---
title: LayerMakeCurrent — Imposta il Layer di un'Entità come Corrente
description: Il comando LayerMakeCurrent imposta il layer di disegno corrente in modo che corrisponda al layer dell'entità cliccata.
keywords: [layer make current, imposta layer corrente CAD, kulmanlab gestione layer]
group: layer
order: 2
---

# LayerMakeCurrent

Il comando `RendiLayerCorrente` imposta il **layer di disegno corrente** sul layer a cui appartiene l'entità cliccata. Le nuove entità verranno poi disegnate automaticamente su quel layer.

## Utilizzo

1. Digita `RendiLayerCorrente` nel terminale o clicca il pulsante **Rendi layer corrente** (icona di una pila di layer con spunta) nel pannello Layer.
2. **Clicca qualsiasi entità** sul canvas.
3. Il layer corrente viene aggiornato in modo che corrisponda al layer di quella entità. Il comando termina immediatamente.

Se hai già oggetti selezionati e sono tutti sullo stesso layer, eseguendo il comando quel layer diventa subito corrente, senza alcun clic.

## Dettagli di comportamento

- Se clicchi sul canvas vuoto (nessuna entità trovata), il terminale mostra `Nessun oggetto trovato` e il comando rimane attivo così puoi riprovare.
- Solo l'impostazione del layer corrente viene modificata — nessuna entità viene modificata.
- Il layer aggiornato si riflette nel selettore di layer nella barra degli strumenti.
