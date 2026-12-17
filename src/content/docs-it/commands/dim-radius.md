---
title: Comando Dimension Radius — Annota i Raggi di Archi e Cerchi
description: Il comando Dimension Radius posiziona una quota radiale con prefisso R su un arco o cerchio. Clicca l'entità, poi sposta il cursore per orientare la linea di quota dal centro alla circonferenza. Compatibilità DXF completa come entità DIMENSION raggio.
keywords: [CAD quota raggio, dimradius, annota raggio cerchio, quota raggio arco, quota con prefisso R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Il comando `QuotaRaggio` (alias `dra`) posiziona una quota raggio su un arco o cerchio. La punta di freccia sta sulla circonferenza nella direzione del cursore rispetto al centro, e una direttrice radiale la unisce all'etichetta, dentro o fuori dal cerchio. L'etichetta riporta `R<valore>`. Per quotare un diametro completo invece, usa [Dimension Diameter](../dim-diameter/).

## Anatomia di una quota raggio

```
  ● (centro)
   \
    \  R5.00
     \
      ●────── testo (lato cursore)
   (punto arco)
```

- **Linea di quota** — una direttrice lungo la direzione radiale, dalla punta di freccia sull'arco fino al cursore, con un breve tratto orizzontale che porta l'etichetta.
- **Etichetta** — `R` seguito dal valore del raggio.

## Posizionamento di una quota raggio

1. Digita `QuotaRaggio` (o `dra`) nel terminale o clicca il pulsante **Dimension Radius** nella barra degli strumenti.
2. **Clicca un arco o cerchio** per selezionarlo.
3. **Sposta il cursore** per orientare la linea di quota — il punto dell'arco segue la direzione del cursore dal centro.
4. **Clicca** per posizionare la quota.

Solo le entità **Arc** e **Circle** possono essere selezionate. Cliccare qualsiasi altro tipo di entità non fa nulla.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Escape` | Annulla |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Misura | Raggio (centro al bordo) | Diametro (bordo a bordo attraverso il centro) |
| Linea di quota | Direttrice radiale dall'arco all'etichetta | Attraverso il cerchio passando per il centro, o una direttrice dall'arco quando l'etichetta è all'esterno |
| Prefisso etichetta | `R` | `⌀` |
| Punte di freccia | Una (nel punto dell'arco) | Due con l'etichetta all'interno, una con l'etichetta all'esterno |
| Ideale per | Annotare un lato di un elemento curvo | Annotare quote circolari complete |

## Modifica dell'etichetta — simple mode

**Doppio clic** su una quota raggio posizionata per aprire l'editor di testo in **simple** mode. L'editor è precompilato con il valore visualizzato corrente (es. `R5.00`) in modo da poter posizionare il cursore e modificarlo direttamente.

| Feature | Comportamento |
|---------|--------------|
| Bold / Italic / Font / Height | Si applica all'**intera** etichetta in una volta |
| Formattazione per carattere | Non supportata |
| `Enter` | Conferma il valore e chiude l'editor |
| Multiriga | Non supportato |

Vedi [Editor di Testo — simple mode](../../interface/text-editor/#simple-mode) per il riferimento completo.

## DXF — entità DIMENSION raggio

Le quote raggio vengono salvate come entità `DIMENSION` con geometria di tipo raggio, memorizzando le coordinate del centro, la posizione del punto dell'arco e il valore del raggio misurato. Tutte le proprietà vengono mantenute senza perdita.


## Formato delle unità e precisione

La proprietà **Unit Format** nella finestra delle proprietà sceglie come viene scritta la misura: Scientific, Decimal (predefinito), Engineering, Architectural, Fractional o System, che segue lo stile numerico del tuo sistema. **Precision** elenca le sue scelte come le scrive il formato selezionato — per esempio frazioni di pollice per Architectural e Fractional. Il formato delle unità proprio di un DXF viene letto e le nuove quote prendono entrambe le impostazioni dal [DimensionStyle](../dimension-style/) corrente. Le frazioni sono scritte su una sola riga, non impilate.

## Stile di quota

Le nuove quote copiano lo [stile di quota](../dimension-style/) corrente, incluse frecce, linee di estensione, testo, precisione, allineamento, distanza e cornice. I valori vengono copiati alla creazione, quindi le modifiche successive allo stile non cambiano le quote esistenti.
