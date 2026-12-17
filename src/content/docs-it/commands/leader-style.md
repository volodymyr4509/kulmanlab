---
title: "Comando LeaderStyle — creare e gestire stili di direttrice con nome"
description: "Crea e gestisci stili di direttrice CAD con punta di freccia, dimensione, distanza di approdo, aggancio del testo, rotazione, font, altezza, formattazione e cornice."
keywords: [stile di direttrice CAD, stile multileader, MLEADERSTYLE, punta di freccia CAD, aggancio testo direttrice, stile direttrice DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Il comando `StileGuida` apre una finestra di dialogo per creare, modificare e scegliere stili di direttrice con nome. Ogni nuova [Direttrice](../leader/) copia le impostazioni di direttrice e testo dello stile *corrente* al momento della creazione.

## Aprire la finestra Stile linea di richiamo

- Digita `StileGuida` nel terminale, **oppure**
- Clicca l'etichetta del pannello **Annotazione** per aprirne le impostazioni, poi il pulsante **Stile linea di richiamo**.

L'elenco a sinistra contiene tutti gli stili di direttrice visibili. Un segno di spunta indica lo stile corrente. Clicca uno stile per modificarlo; usa la matita accanto al nome per rinominarlo.

## Impostazioni della direttrice

| Campo | Cosa controlla |
|---|---|
| Aggancio testo | Dove l'approdo incontra l'etichetta: in alto, al centro, in basso o sottolineato |
| Punta di freccia | Il simbolo in cima a ogni braccio, scelto dal selettore visivo |
| Dimensione freccia | Dimensione della punta in unità di disegno |
| Distanza di approdo | Spazio tra la fine dell'approdo e il testo |
| Rotazione testo | Rotazione dell'etichetta in gradi; svuotando il campo torna a `0` |

## Impostazioni del testo

| Campo | Cosa controlla |
|---|---|
| Stile di testo | Compila rapidamente Font, Altezza testo, Grassetto e Corsivo da uno [StileTesto](../text-style/) con nome |
| Font | Carattere dell'etichetta della nuova direttrice |
| Altezza testo | Altezza dell'etichetta in unità di disegno |
| Grassetto / Corsivo | Impostazioni di formattazione indipendenti |
| Testo incorniciato | Disegna una cornice rettangolare attorno all'etichetta |

Lo Stile di testo è una compilazione rapida una tantum, non un collegamento. Modificare un valore copiato non cambia lo stile di testo di origine, e le successive modifiche a quello stile non aggiornano lo stile di direttrice.

L'anteprima usa lo stesso renderer multileader della tela e si aggiorna subito. Il valore di zoom mostra la scala usata per far stare freccia, approdo e testo nell'anteprima.

## Creare, rinominare ed eliminare stili

- **Duplica** copia lo stile selezionato con il primo nome libero (`Leader1`, `Leader2`, …).
- Usa la matita nella riga dello stile per rinominarlo. `Standard` non può essere rinominato.
- **Elimina** rimuove lo stile selezionato solo se non è né `Standard` né lo stile corrente.

I nomi non devono essere vuoti, devono essere unici anche rispetto agli stili nascosti e validi per il DXF. I nomi che contengono `` < > / \ " : ; ? * | , = ` `` vengono rifiutati, e **OK** resta disattivato finché tutti gli stili visibili non hanno un nome valido.

Gli stili annotativi importati da DXF sono attualmente nascosti perché la scala annotativa non è ancora resa. I loro record restano nel disegno e vengono conservati.

## Impostare lo stile corrente

**Imposta corrente** rende lo stile selezionato quello predefinito per le direttrici future. Il menu a tendina accanto a **Stile linea di richiamo** nelle impostazioni del pannello Annotazione offre la stessa scelta senza aprire la finestra.

Lo stile di direttrice viene copiato al momento della creazione. Le direttrici esistenti non sono collegate e non cambiano quando uno stile viene modificato, rinominato o eliminato.

## Salvataggio delle modifiche

Non esiste l'annullamento: le modifiche vengono salvate mentre lavori — quando cambi stile, duplichi, elimini, imposti lo stile corrente o chiudi la finestra. **OK**, il pulsante **✕**, un clic sullo sfondo ed `Esc` la chiudono tutti mantenendo le modifiche. Nulla viene salvato finché un nome di stile non è valido, quindi correggilo prima di chiudere.

| Tasto | Azione |
|---|---|
| `↑` / `↓` | Si sposta nell'elenco degli stili quando il focus non è in un campo |
| `Esc` | Chiude la finestra mantenendo le modifiche |

## Compatibilità DXF

KulmanLab importa ed esporta i record `MLEADERSTYLE`. Nome, punta di freccia, dimensione della freccia, distanza di approdo, altezza del testo, aggancio del testo, cornice e flag annotativo vengono conservati come campi dello stile con nome. All'esportazione, il gruppo `342` punta allo StileTesto i cui font, grassetto, corsivo e altezza corrispondono allo stile di direttrice, oppure a `Standard` se nessuno corrisponde. Questo riferimento DXF non trasforma la compilazione rapida nell'app in un collegamento. La Rotazione testo non viene memorizzata nel record di stile. L'unica impostazione di Aggancio testo viene scritta sia nel campo di aggancio sinistro sia in quello destro, così resta corretta quando una direttrice cambia lato.

## Comandi correlati

| Comando | Cosa fa |
|---|---|
| [Leader](../leader/) | Traccia un multileader con lo stile di direttrice corrente |
| [LeaderAdd](../leader-add/) | Aggiunge un braccio con punta di freccia a una direttrice esistente |
| [LeaderRemove](../leader-remove/) | Rimuove un braccio da una direttrice con più bracci |
| [TextStyle](../text-style/) | Fornisce le impostazioni del testo tramite la compilazione rapida |
