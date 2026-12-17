---
title: Match Properties — Copiare Proprietà delle Entità
description: Il comando MatchProperties copia colore, livello e altre proprietà condivise da un'entità sorgente a una o più entità di destinazione. Corrisponde alle proprietà nello stesso modo degli strumenti CAD desktop.
keywords: [match properties CAD, copia proprietà entità, MATCHPROP, corrispondi livello colore, trasferisci proprietà, kulmanlab match properties, vernice proprietà, copia livello CAD]
group: style
order: 1
---

# Match Properties

Il comando `CopiaProprietà` copia **proprietà visive e di livello** da un'entità sorgente a una o più entità di destinazione. Vengono trasferite solo le proprietà condivise tra i tipi di entità sorgente e destinazione — la geometria non viene mai modificata.

## Come attivarlo

Clicca il pulsante **Match Properties** nella barra degli strumenti (icona rullo di vernice) nel pannello Traccia, oppure digita `CopiaProprietà` nel terminale.

## Flusso di lavoro

**Attiva prima, poi seleziona la sorgente:**

1. Digita `CopiaProprietà` o clicca il pulsante della barra degli strumenti senza nulla preselezionato.
2. **Clicca l'entità sorgente** — quella le cui proprietà vuoi copiare.
3. **Clicca ogni entità di destinazione** per applicare le proprietà sorgente. Puoi cliccare più entità una alla volta.
4. Per applicare a un gruppo contemporaneamente, **clicca due angoli di un riquadro di selezione** attorno alle destinazioni.
5. Premi **Invio** o **Esc** per terminare.

**Preseleziona la sorgente, poi attiva:**

1. Clicca una singola entità per selezionarla.
2. Attiva `CopiaProprietà`. L'entità selezionata viene usata come sorgente automaticamente.
3. Clicca le entità di destinazione o trascina per selezionare, poi **Invio** o **Esc** per terminare.

## Quali proprietà vengono copiate

Cosa viene copiato dipende da ciò che sorgente e destinazione hanno in comune:

| Proprietà | Copiate tra |
|-----------|-------------|
| **Colore**, **Livello** | Due entità qualsiasi |
| **Spessore linea**, **Tipo di linea**, **Scala tipo di linea** | Due qualsiasi tra: linee, polilinee, cerchi, archi, ellissi, spline, quote, direttrici — non devono essere dello stesso tipo |

Quando sorgente e destinazione sono dello stesso genere (per esempio due quote), vengono copiate anche le proprietà specifiche del tipo: altezza del testo, dimensione della freccia, impostazioni delle linee di estensione e simili, oppure motivo, scala e angolo di un tratteggio.

La geometria (coordinate, raggio, lunghezza, ecc.) non viene mai influenzata.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `Invio` / `Spazio` | Termina il comando (una volta scelta la sorgente) |
| `Esc` | Termina l'applicazione (se la sorgente è impostata) o annulla |

## Dettagli di comportamento

- L'entità sorgente non viene mai modificata.
- Ogni clic o selezione per trascino applica immediatamente le proprietà sorgente — non c'è nessun passo di conferma.
- La selezione per area segue le regole standard: trascina **a destra** per la selezione stretta (completamente racchiusa), trascina **a sinistra** per la selezione incrociante (qualsiasi intersezione).
- Cliccare l'entità sorgente come destinazione viene ignorato.
- Per le entità con testo, il testo stesso, il suo font, il grassetto e il corsivo non vengono mai copiati. **Testo** e **Multileader** prendono l'altezza del testo della sorgente (i tratti con altezza propria vengono scalati di conseguenza); le **Quote** la copiano insieme alle altre proprietà, ma non un testo personalizzato.

## Comandi correlati

- [LayerMatch](../layer-match/) — sposta le entità selezionate sullo stesso livello di una sorgente (solo proprietà del livello)
- [LayerMakeCurrent](../layer-make-current/) — imposta il livello di disegno attuale da un'entità cliccata
