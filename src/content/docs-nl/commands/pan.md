---
title: Pan Commando — Klik-en-sleep Viewportnavigatie in KulmanLab CAD
description: Het Pan-commando activeert een aanhoudende sleep-om-te-scrollen modus. Klik en sleep overal op het canvas om het beeld te verschuiven zonder het zoomniveau te wijzigen. Middelklik-slepen werkt op elk moment zonder Pan te activeren.
keywords: [CAD pan viewport, pan commando, slepen om te navigeren, canvas scrollen CAD, viewportnavigatie, kulmanlab]
group: navigate
order: 1
---

# Pan

Het `Pannen`-commando activeert een aanhoudende sleep-om-te-scrollen modus — klik en sleep overal op het canvas om het beeld te verschuiven. Het zoomniveau blijft ongewijzigd. De Pan-modus blijft actief totdat u op `Escape` drukt, zodat u meerdere keren kunt slepen binnen één activering.

## Het beeld verschuiven

1. Typ `Pannen` in de terminal of klik op de **Pan**-werkbalkknop.
2. **Klik en sleep** overal op het canvas om het beeld te verschuiven.
3. Laat los en sleep zo vaak als nodig opnieuw.
4. Druk op `Escape` om de pan-modus te verlaten.

## Middelklik-slepen — verschuiven zonder het commando te activeren

De snelste manier om te pannen: **houd de middelste muisknop ingedrukt en sleep** op elk moment, zelfs terwijl een ander commando actief is. Geen activering van een commando nodig. Het loslaten van de middelste knop keert terug naar de vorige status.

Op een lay-out verschuift slepen met de middelste muisknop dat binnen een geselecteerd, niet-vergrendeld venster begint het model in dat venster in plaats van het blad.

## De rand van de tekenruimte

Het beeld kan in geen enkele richting verder dan 10.000.000.000 (10¹⁰) tekeneenheden van de oorsprong komen. Verschuiven of zoomen tegen die rand stopt het beeld en toont een rode lijn langs de kant die werd aangeduwd, die twee seconden na de laatste duw vervaagt.

Een verschuiving eindigt waar je de muisknop loslaat, ook boven de terminal of buiten het browservenster.

## Pan versus zoombediening

| Actie | Effect | Vereist Pan-modus? |
|--------|--------|-------------------|
| Linksklik slepen (Pan-modus) | Verschuift viewport | Ja |
| Middelklik slepen | Verschuift viewport | Nee — werkt altijd |
| Scrollwiel | Zoomt naar de cursor | Nee — werkt altijd |
| Dubbelklik middelste knop | Alle entiteiten passend maken | Nee — werkt altijd |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Zoomt stapsgewijs 1,5× | Nee |
| [Fit](../fit/) | Past alle entiteiten in beeld | Nee |

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `Escape` | Pan-modus verlaten |

## Tips

- Gebruik het scrollwiel om naar een doelgebied te zoomen en pan daarna om de positie fijn af te stellen.
- **Dubbelklikken op de middelste muisknop** activeert direct [Fit](../fit/) — de snelste manier om een verloren beeld te herstellen.
- Als u midden in een commando zit (bijv. het plaatsen van een lijneindpunt), gebruik dan middelklik-slepen om te pannen zonder het commando te annuleren.
