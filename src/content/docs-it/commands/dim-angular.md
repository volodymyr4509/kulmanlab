---
title: Dimension Angular — Misura Angoli tra Linee, Archi e Cerchi
description: Il comando DimensionAngular posiziona una quota angolare su linee, archi o cerchi. Supporta le modalità angolo tra due linee, estensione arco e settore cerchio.
keywords: [quota angolare CAD, dimensione angolo, misura angolo tra linee, DimensionAngular, quota arco, annotazione angolo, kulmanlab]
group: markup
order: 9
---

# Dimension Angular

Il comando `QuotaAngolare` posiziona una **quota angolare** ad arco sul disegno. Misura e annota l'angolo tra due linee, l'estensione di un arco, o un settore di un cerchio.

## Come attivare

Clicca il pulsante **Dimension Angular** nella barra degli strumenti nel pannello Annotazione, oppure digita `QuotaAngolare` (o `dan`) nel terminale.

## Tre modalità di input

Il primo clic determina quale modalità viene usata:

### Due linee

1. **Clicca la prima linea.** La posizione del cursore determina quale lato della linea viene usato.
2. **Clicca la seconda linea.** Le due linee devono intersecarsi (l'intersezione viene calcolata automaticamente; non deve essere visibile sullo schermo).
3. **Clicca per posizionare** l'arco di quota. Sposta il cursore per scegliere il raggio e quale settore angolare viene etichettato — l'annotazione segue il cursore sul lato del vertice su cui ti trovi.

Le linee parallele non possono formare una quota angolare; il comando ignora il secondo clic se le linee non si intersecano.

### Arco

1. **Clicca un arco.** La quota viene creata immediatamente dall'angolo iniziale all'angolo finale dell'arco, usando il centro dell'arco come vertice.
2. **Clicca per posizionare** l'arco di quota al raggio desiderato.

### Cerchio

1. **Clicca un cerchio.** Il primo punto angolare si aggancia al punto più vicino sul cerchio.
2. **Clicca un secondo punto** sul cerchio per definire il secondo punto angolare.
3. **Clicca per posizionare** l'arco di quota.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Escape` | Annulla il comando |

## Dettagli di comportamento

- L'arco di quota viene sempre tracciato sul lato del vertice dove lo posizioni — sposta il cursore attraverso il vertice per passare all'angolo supplementare.
- L'angolo misurato è scritto nel formato di unità angolare dello stile corrente (gradi decimali per impostazione predefinita) e si aggiorna in tempo reale mentre sposti il cursore durante il posizionamento.
- L'annotazione risultante è un'entità `QuotaAngolare` completa memorizzata sul layer corrente. Le proprietà di aspetto (dimensione freccia, altezza testo, lunghezza linea di estensione) possono essere regolate nel pannello Proprietà.
- Le quote angolari si esportano sia in JSON sia in DXF, e in DXF vengono scritte come normali entità `DIMENSION`.

## Modifica dell'etichetta — simple mode

**Doppio clic** su una quota angolare posizionata per aprire l'editor di testo in **simple** mode. L'editor è precompilato con il valore visualizzato corrente in modo da poter posizionare il cursore e modificarlo direttamente.

| Feature | Comportamento |
|---------|--------------|
| Bold / Italic / Font / Height | Si applica all'**intera** etichetta in una volta |
| Formattazione per carattere | Non supportata |
| `Enter` | Conferma il valore e chiude l'editor |
| Multiriga | Non supportato |

Vedi [Editor di Testo — simple mode](../../interface/text-editor/#simple-mode) per il riferimento completo.

## Comandi correlati

- [Dimension Linear](../dim-linear/) — quota orizzontale o verticale
- [Dimension Aligned](../dim-aligned/) — quota allineata a due punti
- [Dimension Radius](../dim-radius/) — quota raggio per archi e cerchi
- [Dimension Diameter](../dim-diameter/) — quota diametro per cerchi


## Formato delle unità e precisione

La proprietà **Unit Format** sceglie come viene scritto l’angolo: Decimal Degrees (predefinito), Deg/Min/Sec, Gradians o Radians. **Precision** segue il formato; per Deg/Min/Sec elenca solo le precisioni che si leggono in modo diverso. **Ext Line Offset** imposta lo spazio all’inizio di ogni linea di estensione e viene preso dal [DimensionStyle](../dimension-style/) quando la quota viene disegnata.

## Stile di quota

Le nuove quote copiano lo [stile di quota](../dimension-style/) corrente, incluse frecce, linee di estensione, testo, precisione, allineamento, distanza e cornice. I valori vengono copiati alla creazione, quindi le modifiche successive allo stile non cambiano le quote esistenti.
