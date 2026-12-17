---
title: Comando Hatch Manager — Sfoglia e carica motivi .pat
description: Il comando Hatch Manager apre una finestra di dialogo per sfogliare i motivi hatch con anteprima dal vivo dei campioni, e per caricare i tuoi file di motivi .pat. I motivi caricati vengono salvati nel browser e oscurano i motivi integrati con lo stesso nome.
keywords: [hatch manager, motivo hatch personalizzato CAD, carica file pat, acad.pat, libreria motivi hatch, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Il comando `GestoreTratteggi` apre una finestra di dialogo per sfogliare i motivi hatch con anteprima dal vivo dei campioni, e per caricare i tuoi file di motivi `.pat` da usare con [Hatch](../hatch/).

## Aprire Hatch Manager

Digita `GestoreTratteggi` nel terminale, oppure clicca **Gestore tratteggi** in fondo al selettore di motivi. Questo è separato dal selettore di motivi che si apre quando clicchi sul chip **Pattern** di un hatch — il selettore sceglie un motivo per un singolo hatch, Hatch Manager è dove aggiungi o rimuovi file `.pat`.

## Gruppi di motivi

| Gruppo | Contenuto |
|--------|-----------|
| **User** | Motivi aggiunti da file `.pat`, elencati per nome (mostrato solo dopo averne aggiunto uno) |
| **Standard** | `SOLID` più la tabella dei motivi propria di questo disegno — ogni nuovo disegno inizia con la stessa libreria integrata, proprio come i suoi layer e tipi di linea |

Clicca su qualsiasi motivo nell'elenco (o usa `↑`/`↓`) per vederne l'anteprima a destra — un campione disegnato con lo stesso codice con cui viene riempita la lavagna, quindi è esattamente ciò che mostrerà il disegno, oltre al nome, alla descrizione e al numero di linee del motivo.

## Caricare un file di motivi personalizzato

1. Clicca su **Aggiungi file .pat** nel piè di pagina della finestra di dialogo.
2. Scegli un file `.pat` — il formato standard dei motivi hatch. Un singolo file spesso definisce molti motivi con nome contemporaneamente; appaiono tutti come voci separate nel gruppo **User**, elencate per nome. Il file in sé non viene conservato.
3. I motivi vengono salvati permanentemente nel browser (IndexedDB) e ricaricati automaticamente la prossima volta che apri KulmanLab CAD.

Caricare un file che definisce un motivo con lo stesso nome di uno integrato **oscura** il predefinito — questo è il modo supportato per ottenere le definizioni di riferimento dei motivi: carica un vero `acad.pat`, e le sue versioni di ANSI31 e degli altri nomi standard subentrano alle approssimazioni proprie di KulmanLab.

Se un disegno fa riferimento a un nome di motivo assente dalla tua libreria — importato da un DXF che usava un motivo da un `acad.pat` che non hai caricato — l'hatch viene comunque renderizzato, usando `ANSI31` come sostituto, invece di ricadere su un riempimento piatto e senza motivo.

## Rimuovere un motivo

Clicca sulla **×** accanto a un motivo nel gruppo **User** per rimuoverlo. Ogni motivo si rimuove singolarmente. Qualsiasi hatch che lo usa ricade su `ANSI31`, a meno che il disegno non abbia un motivo integrato con lo stesso nome. I motivi **Standard** integrati non possono essere rimossi.

## Riferimento tastiera

| Tasto | Azione |
|-------|--------|
| `↑` / `↓` | Sposta la selezione su o giù nell'elenco dei motivi |
| `Escape` | Chiude Hatch Manager |

## Comandi correlati

- [Hatch](../hatch/) — riempie un'area cliccata usando l'ultimo motivo scelto nel selettore di motivi
- [Font Manager](../font-manager/) — lo stesso modello di caricamento/sfoglia, per font personalizzati anziché motivi hatch
