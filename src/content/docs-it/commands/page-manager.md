---
title: Comando PageManager — Modificare Formato Carta e Scala del Layout
description: Il comando PageManager apre il pannello delle impostazioni di pagina per un layout, dove puoi modificare il formato carta, l'orientamento e la scala delle unità di disegno.
keywords: [page manager, impostazioni layout, formato carta, scala disegno, spazio layout, kulmanlab]
group: layouts
order: 3
---

# PageManager

Il comando `GestorePagine` apre la finestra di dialogo delle impostazioni di pagina per un layout, permettendoti di modificare il formato carta, l'orientamento e la scala tra le unità di disegno e la carta.

## Aprire il Page Manager

- Digita `GestorePagine` nel terminale, **oppure**
- Fai clic destro su una scheda layout in basso (o sul canvas mentre sei in quel layout) e scegli **Impostazione pagina**.

## Impostazioni

| Impostazione | Descrizione |
|-------------|-------------|
| **Layout** | A quale layout si applicano le impostazioni |
| **Formato pagina** | Dimensione foglio standard (A4, A3, A2, Lettera, ecc.) |
| **Orientamento** | Verticale o Orizzontale |
| **Scala** | Come le unità di disegno si mappano sulla carta: scegli dall'elenco, oppure digita la tua come tanti mm o pollici = tante unità |

Clicca **OK** o premi `Invio` per applicare; **Annulla**, `Esc` o un clic fuori dalla finestra la chiudono senza modifiche.

Cambiare la scala ridimensiona proporzionalmente tutti i viewport esistenti nel layout, che restano nello stesso punto del foglio. Cambiando solo il formato pagina i viewport restano come sono.

## Note

- PageManager si applica solo ai layout carta. Eseguito dallo spazio Modello, si apre sul primo layout; scegline un altro nella riga **Layout**.
- Passare tra Model e un layout termina il comando in corso, come Esc, perché i suoi punti appartengono allo spazio in cui è iniziato.
- Per aggiungere un nuovo layout, clicca il pulsante **+** nella barra delle schede in basso.
- Per rinominare o eliminare un layout, fai clic destro sulla sua scheda.
- Per riordinare i layout, trascina una scheda lungo la barra delle schede e rilasciala dove deve stare; Model resta per primo. Il nuovo ordine viene salvato, si può annullare e viene scritto nel DXF.
