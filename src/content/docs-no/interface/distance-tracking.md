---
title: Avstandssporing — Skriv en eksakt lengde fra et festet punkt
description: "Med objektfestsporing på kan det sist festede punktet fungere som ankeret vinkelsporingen måler fra, slik at du kan skrive en nøyaktig lengde og plassere et punkt i en presis avstand og vinkel fra et eksisterende punkt — inkludert det første punktet i en form."
keywords: [avstandssporing CAD, skrive nøyaktig avstand CAD, objektfestsporing, avstandssporing fra pins, polar sporing CAD, nøyaktig lengdeinndata, direkte avstandsinndata, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Avstandssporing** lar deg plassere et punkt ved å skrive en nøyaktig lengde i stedet for å klikke. Den har ingen egen knapp: den er en del av [Objektfestsporing](../vector-pins/), som er **på som standard** med innstillingen lagret mellom økter.

Det den tilfører er smalt, men nyttig: det **sist festede punktet** fungerer som et anker vinkelsporingen måler fra. Uten det kan en kommando bare måle fra et punkt den allerede har samlet selv — noe som betyr at det *første* punktet i en form ikke har noe å måle fra.

## De to bryterne virker sammen

| Bryter | Rolle |
|---|---|
| **Objektfestsporing** (`OTRACK`) | Gir referansepunktet. Hold markøren over et festepunkt i 500 ms for å feste det — se [Objektfestsporing](../vector-pins/). |
| **ANGL** | Gir vinkelen. Du kan skrive en lengde når markøren er vinkellåst, så sett ANGL til et trinn (10°, 20°, 30°, 45°, 90° eller et egendefinert) i stedet for Off. |

Med ANGL på **Off** finnes det ikke noe vinkeltrinn å låse til, og dermed ingen låst retning å måle en lengde langs fra pinnen.

## Plassere et punkt i en nøyaktig avstand

1. Slå på **Objektfestsporing** og sett **ANGL** til et vinkeltrinn.
2. Start en kommando som ber om et punkt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) og så videre.
3. **Fest et referansepunkt**: hold markøren over et eksisterende festepunkt til et grønt pluss vises på det.
4. Flytt markøren bort fra pinnen i omtrent den vinkelen du vil ha. Når den kommer nær et av ANGL-trinnene, **låses** retningen — en sporingsindikator vises fra pinnen.
5. **Skriv lengden** og trykk **Enter** eller **Space**. Punktet plasseres nøyaktig så langt fra pinnen, langs den låste vinkelen.

Ledeteksten i terminalen forteller når du kan skrive. Mens den er låst står det:

```
Velg startpunkt eller skriv inn lengde:
```

og verdien du skriver vises etter den.

## Hvorfor det første punktet betyr noe

Dette er tilfellet som ellers ville vært umulig. Tenk deg at en linje skal starte nøyaktig 250 enheter til høyre for et eksisterende hjørne:

1. Start [Line](../../commands/line/).
2. Fest det eksisterende hjørnet.
3. Flytt mot høyre til retningen låses på 0°.
4. Skriv `250`, trykk **Enter**.

Linjen starter nå 250 enheter fra hjørnet, uten hjelpegeometri og uten regning. Uten pinnen har Line-kommandoen ennå ikke samlet noen punkter, så det er ingenting å måle en inntastet lengde *fra* — du kunne bare klikket omtrentlig, eller tegnet en hjelpelinje og slettet den etterpå.

For det **andre og senere** punktet har kommandoen allerede sitt eget anker (forrige punkt), og det brukes først. Pinnen vurderes som alternativ bare når ditt eget anker ikke er låst, så å feste noe kaprer ikke en lås du allerede har.

## Skriving fryser låsen

Så snart du begynner å skrive sifre, slutter ankeret å endre seg. Det punktet som var låst da det første sifferet kom, forblir ankeret til du bekrefter eller tømmer feltet — å flytte musen midt i inntastingen bytter ikke ubemerket målingen til en annen pin eller kommandoens eget punkt.

## Tastaturreferanse

| Tast | Handling |
|---|---|
| `0`–`9`, `.` | Legg til i lengden |
| `-` | Negativ lengde — snur retningen langs den låste vinkelen (bare som første tegn) |
| `Backspace` | Slett siste tegn |
| `Enter` / `Space` | Plasser punktet ved den inntastede lengden |
| `Escape` | Avbryt kommandoen; låsen og den inntastede verdien tømmes |

Å skrive en lengde er valgfritt. Med retningen låst kan du fortsatt klikke, og punktet projiseres på den låste vinkelen.

## Hvor det virker

Avstandssporing er tilgjengelig i de fleste kommandoer som ber deg velge punkter, blant dem:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) og [ViewportCopy](../../commands/viewport-copy/).

## Se også

- [Objektfestsporing](../vector-pins/) — å feste punkter og spore langs referanselinjene deres
- [Grid & Snap](../grid-snap/) — de andre presisjonshjelpemidlene i kontrollinjen
- [Distance](../../commands/distance/) — å måle en eksisterende avstand i stedet for å skrive en ny
