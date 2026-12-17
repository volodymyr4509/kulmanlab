---
title: Scale — Ridimensionare Entità Attorno a un Punto Base
description: Il comando Scale ridimensiona le entità selezionate uniformemente per un fattore attorno a un punto base fisso. Digita il fattore o impostalo muovendo il cursore, con anteprima dal vivo. Un fattore maggiore di 1 ingrandisce; minore di 1 riduce. Tutti i tipi di entità sono supportati.
keywords: [CAD comando scale, ridimensiona entità CAD, scala oggetti CAD, scala uniforme CAD, fattore scala CAD, ingrandisci riduci CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Il comando `Scala` ridimensiona le entità selezionate uniformemente attorno a un punto base. Tutte le distanze dal punto base vengono moltiplicate per il fattore di scala — un fattore di `2` raddoppia tutte le dimensioni, `0.5` le dimezza. Puoi digitare il fattore o impostarlo con il cursore.

## Due modi per iniziare

**Preseleziona, poi scala** — seleziona le entità prima, poi attiva:

1. Seleziona una o più entità sul canvas.
2. Digita `Scala` nel terminale o clicca il pulsante **Scale** nella barra degli strumenti.
3. **Clicca il punto base** — il punto fisso che non si sposta durante la scalatura. Oppure digita `X,Y` e premi **Invio** per una coordinata esatta.
4. **Muovi il cursore e clicca** per impostare il fattore, oppure **digitalo** e premi **Invio**.

**Attiva, poi seleziona** — avvia il comando senza nulla selezionato:

1. Digita `Scala` o clicca il pulsante della barra degli strumenti.
2. **Seleziona gli oggetti** — clicca per alternare, o trascina per selezionare per area.
3. Premi **Invio** o **Spazio** per confermare la selezione.
4. **Clicca il punto base** (inserimento coordinate disponibile), poi trascina o digita il fattore.

```
  Base ●                Base ●
        [entità]   →          [entità più grande]
  fattore = 2 → le distanze da ● vengono raddoppiate
```

## Digitare il fattore di scala

Dopo che il punto base è posizionato il terminale mostra `Immettere il fattore di scala o [Copia=disattivato]:` e attende l'input da tastiera:

| Tasto | Azione |
|-------|--------|
| `0`–`9`, `.` | Aggiunge cifra al fattore |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `C` | Attiva o disattiva Copia |
| `Invio` / `Spazio` | Applica la scala al fattore digitato |

Il fattore deve essere un numero positivo; il segno meno viene ignorato. Valori comuni:

| Fattore | Effetto |
|---------|---------|
| `2` | Raddoppia tutte le dimensioni |
| `0.5` | Dimezza tutte le dimensioni |
| `1.5` | Aumenta del 50% |

La selezione viene mostrata in anteprima alla nuova dimensione mentre muovi il cursore o digiti. Durante il trascinamento il fattore è 1 quando il cursore dista dal punto base la metà del lato più lungo della selezione, 2 al doppio di quella distanza, e il prompt lo mostra.

## Opzione Copia

Al prompt del fattore, digita `C` per passare da `[Copia=disattivato]` a `[Copia=attivato]`: gli oggetti scalati vengono aggiunti come copie e gli originali restano come sono. Ogni Scale parte con Copia disattivata.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Invio` / `Spazio` | Conferma la selezione |
| `0`–`9`, `.`, `-` | Inizia l'inserimento coordinata X (fase punto base) |
| `0`–`9`, `.` | Digita il fattore di scala (fase fattore) |
| `,` | Blocca X e passa all'inserimento Y (fase punto base) |
| `C` | Attiva o disattiva Copia (fase fattore) |
| `Canc ←` | Elimina l'ultimo carattere digitato |
| `Invio` | Conferma la coordinata o applica la scala |
| `Esc` | Annulla e ripristina |

## Selezione durante il comando

| Metodo | Comportamento |
|--------|--------------|
| **Clic** | Alterna l'entità sotto il cursore |
| **Trascina a destra** (stretta) | Aggiunge le entità completamente dentro il riquadro |
| **Trascina a sinistra** (incrociante) | Aggiunge le entità che intersecano il riquadro |
| **Invio** / **Spazio** | Conferma la selezione |

## Cosa viene scalato

Tutti i tipi di entità sono supportati. Ogni entità scala la sua geometria relativa al punto base:

| Entità | Cosa cambia |
|--------|------------|
| Linea | Entrambi gli endpoint scalati dal punto base |
| Cerchio | Centro scalato dal punto base; raggio moltiplicato per il fattore |
| Arco | Centro scalato; raggio moltiplicato per il fattore; angoli invariati |
| Ellisse | Centro scalato; entrambe le lunghezze dei semi-assi moltiplicate per il fattore |
| Polilinea / Rettangolo | Ogni vertice scalato dal punto base |
| Testo | Punto di ancoraggio scalato; altezza moltiplicata per il fattore |
| Spline | Tutti i vertici di controllo / punti di adattamento scalati |
