---
title: "Comando Stretch — Spostare Parte di una Forma e Lasciare il Resto al suo Posto"
description: "Il comando Stretch sposta i punti degli oggetti selezionati che si trovano dentro la finestra di selezione e lascia gli altri dove sono, così che una linea, polilinea, rettangolo, arco, spline o tratteggio cambia forma."
keywords: ["CAD comando stretch", "stirare oggetti CAD", "finestra intersecante stira", "stirare vertici polilinea", "allargare rettangolo CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Il comando `Stira` sposta i punti degli oggetti selezionati che si trovano **dentro la finestra con cui li hai selezionati** e lascia il resto dov’è. Usalo per allungare un pezzo, allargare un rettangolo o spostare un’estremità di un disegno senza ridisegnarlo.

## Stirare oggetti

1. Digita `Stira` (o solo `s`) nel terminale, oppure scegli **Stretch** dal menu a discesa del pannello Edit.
2. **Seleziona con una finestra trascinata verso sinistra** (selezione incrociante) attorno ai punti che vuoi spostare. Puoi aggiungere altre finestre; premi **Invio** o **Spazio** per confermare.
3. **Clicca il punto base**, oppure digita `X,Y` e premi **Invio**.
4. **Clicca la destinazione**. I punti dentro le finestre si spostano della distanza dal punto base alla destinazione, e l’anteprima mostra il risultato prima del clic.

Un oggetto che si trova interamente dentro una finestra si sposta per intero, come con [Move](../move/). Lo stesso vale per un oggetto selezionato con un clic. Per cambiare una forma, la finestra deve prendere alcuni dei suoi punti e lasciarne fuori altri.

## Selezionare prima

Se selezioni oggetti con una finestra o un lazo e poi esegui `Stira`, il comando usa quelle aree e passa direttamente al punto base. Se la selezione contiene qualcosa che nessuna finestra o clic giustifica — dopo Seleziona tutto, o dopo una modifica —, la selezione viene azzerata e ti viene chiesto di scegliere di nuovo.

## Cosa si sposta

| Oggetto | Cosa fa Stretch |
|---------|-----------------|
| [Line](../line/) | Sposta ogni estremità che si trova dentro |
| [Polyline](../polyline/) e [Rectangle](../rectangle/) | Sposta i vertici che si trovano dentro; i segmenti ad arco mantengono la loro curvatura (bulge), quindi quello tra un vertice spostato e uno fermo cambia forma |
| [Arc](../arc/) e archi ellittici | Con un’estremità dentro, sposta quell’estremità e mantiene l’angolo percorso dall’arco; con entrambe dentro, sposta l’intero arco. Un arco ellittico mantiene anche la direzione e il rapporto dei suoi assi |
| Spline | Sposta i punti di adattamento che si trovano dentro, o i punti di controllo se la spline non ha punti di adattamento |
| Riempimenti solidi | Sposta gli angoli che si trovano dentro |
| [Hatch](../hatch/) | Sposta gli angoli del contorno che si trovano dentro, oppure segue le forme stirate insieme a esso — vedi sotto |
| [Circle](../circle/) ed [Ellipse](../ellipse/) intera | Si spostano per intero quando il centro è dentro |
| [Text](../text/), [Point](../point/) e riferimenti a blocco | Si spostano per intero quando il loro punto di inserimento è dentro |
| Quote [lineari](../dim-linear/) e [allineate](../dim-aligned/) | Spostano i punti misurati che si trovano dentro e mostrano il nuovo valore. La linea di quota si sposta quando una delle sue estremità è dentro. Il testo lasciato fuori dalla finestra mantiene la sua posizione rispetto al centro della linea |
| Quote di [raggio](../dim-radius/), [diametro](../dim-diameter/) e [angolari](../dim-angular/) | Spostano ciascuno dei loro punti di definizione e il testo che si trovano dentro, e misurano di nuovo |
| [Direttrici](../leader/) | Spostano le punte delle frecce che si trovano dentro. Il testo e il suo approdo si spostano insieme quando uno dei due è dentro |

## Stirare un tratteggio con le sue forme

Seleziona un tratteggio insieme agli oggetti che ne formano il contorno, e i suoi lati li seguono:

- Un lato che giace su un oggetto stirato segue quell’oggetto. Due lati di questo tipo si incontrano dove ora si incrociano i loro oggetti.
- Un lato il cui oggetto è rimasto fermo non viene piegato: l’angolo si sposta lungo di esso, così un lato su un cerchio resta sul cerchio.
- Un lato che non giace su alcun oggetto stirato si sposta secondo i propri angoli.

Il motivo si sposta solo quando l’intero contorno è dentro le finestre.

Gli oggetti su layer congelati o bloccati non possono essere selezionati, quindi non vengono modificati.

## Direzione e distanza

Al passo della destinazione la direzione si blocca sul passo di puntamento angolare impostato con **ANGL**, come in [Move](../move/). Mentre è bloccata, digita una distanza e premi **Invio** per stirare esattamente di quella distanza.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Invio` / `Spazio` | Conferma la selezione |
| `0`–`9`, `.`, `-` | Digita una coordinata X, o una distanza quando la direzione è bloccata |
| `,` | Blocca X e passa all’inserimento Y |
| `Canc ←` | Elimina l’ultimo carattere digitato |
| `Invio` | Conferma la coordinata o la distanza digitata |
| `Esc` | Annulla |

Gli oggetti restano selezionati dopo lo stiramento. [Undo](../undo/) annulla l’intero stiramento.

---

*Vedi anche: [Move](../move/) per spostare oggetti interi, [Scale](../scale/) per ridimensionarli ed [Extend](../extend/) per allungare una linea fino a un limite.*
