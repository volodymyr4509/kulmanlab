---
title: "Comando TextStyle — creare e gestire stili di testo con nome"
description: "Crea e gestisci stili di testo CAD con font, altezza, grassetto, corsivo, interlinea, allineamento e cornice. Il nuovo testo usa lo stile corrente."
keywords: [stile di testo CAD, font CAD, stile di testo con nome, gestore stili di testo, grassetto corsivo CAD, cornice testo CAD, interlinea CAD, allineamento testo CAD, stile di testo DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Il comando `StileTesto` apre una finestra di dialogo che elenca tutti gli stili di testo con nome del disegno. Crea stili, modificane le impostazioni di formattazione e scegli quale è *corrente*. Il nuovo [Testo](../text/) copia le impostazioni dello stile corrente al momento della creazione.

## Aprire la finestra Stile di testo

- Digita `StileTesto` nel terminale, **oppure**
- Clicca l'etichetta del pannello **Annotazione** per aprirne le impostazioni, poi il pulsante **Stile di testo**.

La finestra si apre come pannello mobile: tutti gli stili elencati a sinistra, le proprietà di quello selezionato a destra.

## L'elenco degli stili

Ogni riga mostra il nome dello stile. Un segno di spunta indica lo stile *corrente* — quello usato dal nuovo testo.

| Indicatore | Significato |
|--------|---------|
| ✓ | È lo stile *corrente* — il nuovo testo ne copia le impostazioni di formattazione |

Clicca una riga per selezionarla e modificarla; doppio clic per selezionarla **e** renderla corrente in un solo passaggio. Usa la matita accanto al nome per rinominare lo stile sul posto. `Standard` non può essere rinominato.

## Modificare uno stile

Con uno stile selezionato, le sue proprietà stanno a destra:

| Campo | Cosa controlla |
|-------|-------------------|
| Font | Il carattere, scelto dallo stesso elenco gestito dal [Gestore font](../font-manager/) — carica lì un font personalizzato e compare anche qui. |
| Altezza | Un'altezza del testo positiva, obbligatoria. Gli stili nuovi e precedenti con altezza zero o negativa usano `1`; il gestore accetta valori maggiori di `0`. |
| Grassetto / Corsivo | Si attivano separatamente; il riquadro di esempio in alto si aggiorna subito. |
| Interlinea | Moltiplicatore applicato tra le righe di testo. `1` è la spaziatura normale; valori maggiori distanziano di più le righe. |
| Allineamento orizzontale | Allineamento predefinito dei paragrafi per il nuovo testo: Left, Center, Right o Justify. |
| Cornice | Disegna una cornice rettangolare attorno al nuovo testo creato con lo stile. |

L'anteprima disegna un pangramma di due righe con lo stesso renderer del testo sulla tela. Font, altezza, grassetto, corsivo, cornice, interlinea e allineamento orizzontale si aggiornano subito; l'indicatore di zoom mostra la scala usata per adattare l'anteprima. I nuovi stili hanno come predefinito l'allineamento **Left**.

Gli stili annotativi importati da DXF sono attualmente nascosti perché la scala annotativa non è ancora resa. I loro record vengono conservati, ma non si possono selezionare né modificare in questa finestra.

Un nome vuoto, già usato da un altro stile o contenente un carattere che un file DXF non può contenere (`` < > / \ " : ; ? * | , = ` ``) viene rifiutato con un errore in linea, e **OK** resta disattivato finché tutti i nomi non sono validi.

## Creare ed eliminare stili

- **Duplica** copia lo stile selezionato — con tutte le sue impostazioni di formattazione — con il primo nome libero (`Style1`, `Style2`, …) e lo seleziona per la modifica.
- **Elimina** rimuove lo stile selezionato, ma solo se non è né `Standard` né lo stile corrente; altrimenti il pulsante è disattivato.

## Impostare lo stile corrente

**Imposta corrente** rende lo stile selezionato quello con cui viene creato il nuovo testo, ed è disattivato se lo stile è già corrente. La stessa scelta è disponibile senza aprire la finestra: il menu a tendina accanto a **Stile di testo** nelle impostazioni del pannello Annotazione elenca tutti gli stili visibili.

Uno stile è un *modello al momento della creazione*. Font, altezza, grassetto, corsivo, interlinea, allineamento e cornice vengono copiati nella nuova entità testo; l'entità non resta collegata allo stile. Modificare o eliminare lo stile in seguito non cambia il testo esistente.

## Salvataggio delle modifiche

Non esiste l'annullamento: le modifiche vengono salvate mentre lavori — quando cambi stile, duplichi, elimini, imposti lo stile corrente o chiudi la finestra. **OK**, il pulsante **✕**, un clic sullo sfondo ed `Esc` la chiudono tutti mantenendo le modifiche. Nulla viene salvato finché un nome di stile non è valido, quindi correggilo prima di chiudere.

## Riferimento tastiera

| Tasto | Azione |
|-----|--------|
| `↑` / `↓` | Sposta la selezione in alto o in basso nell'elenco degli stili |
| `Esc` | Chiude la finestra mantenendo le modifiche |

## Comandi correlati

| Comando | Cosa fa |
|---------|-------------|
| [Text](../text/) | Disegna un'etichetta di testo — prende font, spessore e altezza dallo stile di testo corrente |
| [Gestore font](../font-manager/) | Sfoglia, visualizza in anteprima e carica i font personalizzati usati dal campo Font di uno stile |
| [MatchProperties](../match-properties/) | Copia l'altezza di un testo su altri — non il font, il grassetto o il corsivo |

## Compatibilità DXF

Nome, file di font, grassetto, corsivo e flag annotativo appartengono ai record di stile di testo DXF e vengono conservati in importazione ed esportazione. KulmanLab scrive il gruppo `40` di STYLE come `0` (altezza variabile) e memorizza l'ultima altezza usata dello stile nel gruppo `42`; questo impedisce a un'altezza STYLE fissa di sovrascrivere l'altezza del testo propria di uno stile di quota in altre applicazioni CAD. Cornice, interlinea e allineamento orizzontale sono impostazioni per singolo testo in KulmanLab e non campi della tabella STYLE del DXF, quindi non vengono memorizzati nello stile con nome durante un passaggio DXF.
