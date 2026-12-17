---
title: Print Manager — Esportare il Disegno come PNG, JPEG, WebP o PDF
description: Il comando PrintManager apre il Print Manager — una finestra di esportazione dedicata con anteprima live che corrisponde esattamente al file esportato, un'impostazione Qualità/DPI, selettore di formato, uno stile di stampa Default/Monochrome/Blueprint e selezione area opzionale. Supporta PNG, JPEG, WebP e PDF.
keywords: [CAD esporta PNG, CAD esporta PDF, stampa disegno CAD, print manager, qualità di stampa DPI, esporta monocromatico, stile di stampa blueprint, kulmanlab export]
group: file
order: 4
---

# Print Manager

Il comando `GestoreStampa` apre il **Print Manager** — una finestra di esportazione dedicata con canvas di anteprima live, selettore di formato (PNG / JPEG / WebP / PDF), un selettore di Stile di stampa (Default / Monochrome / Blueprint) e ritaglio area opzionale. Nulla viene inviato a una stampante fisica; l'output viene scaricato come file. Gli oggetti nascosti con [Isolate](../isolate/) o [Hide](../hide/) non vengono stampati, e l'area "adatta tutto" della finestra li esclude, così una parte isolata riempie la pagina.

## Aprire il Print Manager

Clicca il pulsante **Gestore stampa** nella barra degli strumenti, digita `GestoreStampa` nel terminale o premi `Ctrl`+`P` (`Cmd`+`P` su macOS). Il Print Manager si apre immediatamente con un'anteprima dell'[area di esportazione](#selezione-di-unarea-di-esportazione-personalizzata).

L'anteprima viene renderizzata attraverso esattamente lo stesso percorso di codice, alla stessa identica risoluzione in pixel, del file che alla fine esporterai — cambiare Qualità, Stile o l'area di esportazione ri-renderizza subito l'anteprima, quindi ciò che vedi è ciò che viene scaricato, non un'approssimazione.

## Layout del Print Manager

La finestra ha due pannelli:
- **Barra laterale sinistra** — tutti i controlli di esportazione.
- **Pannello destro** — canvas di anteprima live che si aggiorna al cambio delle impostazioni. Scorri sopra di esso per zoomare e trascina per spostare; questo cambia solo l'anteprima, non l'esportazione.

### Controlli della barra laterale

| Controllo | Descrizione |
|-----------|-------------|
| **Change Area** | Ritaglia su un rettangolo personalizzato sul canvas (vedi sotto) — ritaglia effettivamente l'immagine esportata, anche su un layout con spazio carta, non solo l'anteprima a schermo |
| Menu a tendina **Quality** | Imposta la risoluzione di esportazione (vedi sotto) |
| Menu a tendina **Style** | Default, Monochrome o Blueprint — vedi *Stili di stampa* sotto. Monochrome per impostazione predefinita per un output di stampa pulito |
| Menu a tendina **Format** | PNG, JPEG, WebP o PDF |
| Pulsante **Export** | Genera e scarica il file |
| Pulsante **Annulla** | Chiude il Print Manager |

## Stili di stampa

Il menu a tendina **Style** controlla sia il colore d'inchiostro con cui vengono disegnate le entità sia lo sfondo della pagina:

| Stile | Inchiostro | Sfondo pagina |
|-------|-----------|----------------|
| **Default** | Il colore proprio di ogni entità | Bianco |
| **Monochrome** *(predefinito)* | Nero pieno, indipendentemente dal colore di entità/layer | Bianco |
| **Blueprint** | Bianco pieno, indipendentemente dal colore di entità/layer | Blu Prussia profondo, con una griglia di riferimento tenue |

Blueprint riproduce l'aspetto di una tradizionale stampa architettonica cianotipica — tratti bianchi su un foglio blu scuro. La sua griglia di riferimento è dimensionata in relazione alla pagina anziché ai DPI, quindi appare con la stessa densità a qualsiasi impostazione di Qualità invece di infittirsi all'aumentare della risoluzione.

## Qualità e risoluzione

Il menu a tendina **Quality** imposta il DPI a cui viene renderizzata l'esportazione:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(predefinito)* | 150 |
| Presentation | 300 |
| Max | 600 |

Su carta grande i DPI vengono abbassati quanto basta perché il foglio stia in un’unica tela del browser, così la stampa non esce mai vuota: A1 in Max viene stampato a 568 DPI e A0 a 401. I DPI mostrati accanto al menu Quality sono quelli effettivamente usati, e da essi si ricavano gli spessori di linea e il formato della pagina PDF.

Una Qualità più alta produce un'immagine più grande e nitida alla stessa dimensione fisica — gli spessori delle linee si scalano insieme alla risoluzione, quindi una linea mantiene lo stesso spessore *fisico* su carta a qualsiasi impostazione di Qualità, invece di apparire più sottile all'aumentare del DPI. Le linee capillari (spessore `0`) e quelle con spessore Default si scalano allo stesso modo. Con **Mostra spessori linea** disattivato nella barra di controllo, le linee sono invece disegnate con una larghezza sottile fissa in pixel che non si scala con la Qualità.

Cambiare la Qualità ri-renderizza immediatamente l'anteprima, così vedi la nitidezza reale (e il compromesso sulla dimensione del file) prima di esportare.

## Selezione di un'area di esportazione personalizzata

Per impostazione predefinita l'anteprima mostra il riquadro di delimitazione di tutte le entità nello spazio Modello — la stessa estensione a cui fa zoom [Fit](../fit/) — o l'intero foglio in un layout. Per esportare una regione specifica:

1. Clicca **Change Area** — il Print Manager si nasconde e il canvas diventa interattivo.
2. **Clicca il primo angolo** del rettangolo di esportazione.
3. **Clicca l'angolo opposto** — il Print Manager si riapre con l'area selezionata nell'anteprima.

Premi `Esc` durante la selezione dell'area per annullare e ripristinare l'area precedente.

Il canvas di anteprima si ridimensiona dinamicamente per corrispondere al **rapporto d'aspetto esatto** dell'area selezionata, in modo che l'anteprima sia accurata al pixel.

L'area scelta viene ricordata separatamente per lo spazio Modello e per ogni layout finché non apri un altro disegno o ricarichi la pagina.

## Formati di esportazione

| Formato | Ideale per | Note |
|---------|-----------|------|
| **PNG** | Senza perdita, linee nitide | Sfondo della pagina secondo lo Stile, senza trasparenza |
| **JPEG** | File più piccolo per la condivisione | Qualità 95%, leggera compressione |
| **WebP** | File più piccolo per il web | Stessa qualità 95%, compressione migliore di JPEG |
| **PDF** | Documenti pronti per la stampa | Immagine incorporata in un contenitore PDF al DPI della Qualità selezionata, dimensionata perché la pagina venga stampata alla vera scala fisica |

Il file esportato si chiama `kulman-<numero>.<est>` — il numero è l’istante dell’esportazione in millisecondi e i file JPEG terminano in `.jpg` — e viene scaricato subito.

## Risoluzione e sfondo di esportazione

- **Esportazione dallo spazio Modello**: il lato più lungo dell'area selezionata è di 2000 pixel alla Qualità Normal predefinita (150 DPI), e l'altro lato segue le sue proporzioni. Questo si scala con la Qualità — 960 con Draft, 4000 con Presentation, 8000 con Max.
- **Esportazione layout (spazio carta)**: dimensionata direttamente dalle dimensioni carta del layout al DPI selezionato — es. un foglio A4 (210 × 297 mm) a Qualità Normal esporta a circa 1240 × 1754 px — quindi la dimensione in pixel dello spazio Modello non si applica.
- Lo sfondo segue lo **Style** di stampa selezionato — bianco per Default e Monochrome, blu Prussia profondo per Blueprint (vedi *Stili di stampa* sopra).
- I livelli contrassegnati come **non-plotting** sono esclusi dall'esportazione, tranne gli oggetti del modello visti attraverso il viewport di un layout.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Esc` (durante la selezione area) | Annulla la selezione area, ripristina l'area precedente |
| `Esc` (nel Print Manager) | Chiude il Print Manager |
