---
title: Match Properties — Kopiér Entitetsegenskaber i KulmanLab CAD
description: MatchProperties-kommandoen kopierer farve, lag og andre delte egenskaber fra en kildeentitet til én eller flere målentiteter. Matcher egenskaber på samme måde som desktop CAD-værktøjer gør.
keywords: [match properties CAD, kopiér entitetsegenskaber, MATCHPROP, match lagfarve, overfør egenskaber, kulmanlab match properties, mal egenskaber, kopiér lag CAD]
group: style
order: 1
---

# Match Properties

Kommandoen `KopierEgenskaber` kopierer **visuelle og lagrelaterede egenskaber** fra en kildeentitet til én eller flere målentiteter. Kun egenskaber der deles mellem kilde- og måltypen overføres — geometri ændres aldrig.

## Sådan aktiverer du den

Klik på **Match Properties**-knappen (malerulleikon) i Streg-panelet, eller skriv `KopierEgenskaber` i terminalen.

## Arbejdsgang

**Aktivér først, vælg derefter kilde:**

1. Skriv `KopierEgenskaber` eller klik på værktøjslinjeknappen med intet forhåndsmarkeret.
2. **Klik kildeentiteten** — den hvis egenskaber du vil kopiere.
3. **Klik hver målentitet** for at anvende kildeegenskaberne. Du kan klikke flere entiteter én ad gangen.
4. For at anvende på en gruppe på én gang, **klik to hjørner af en markeringsboks** rundt om målene.
5. Tryk **Enter** eller **Escape** for at afslutte.

**Markér kilden først, aktivér derefter:**

1. Klik én enkelt entitet for at markere den.
2. Aktivér `KopierEgenskaber`. Den markerede entitet bruges automatisk som kilde.
3. Klik målentiteter eller træk-markér, derefter **Enter** eller **Escape** for at afslutte.

## Hvilke egenskaber der kopieres

Hvad der kopieres, afhænger af, hvad kilden og målet har til fælles:

| Egenskab | Kopieres mellem |
|----------|-------------|
| **Farve**, **Lag** | Alle to entiteter |
| **Linjetykkelse**, **Linetype**, **Linetype Scale** | To vilkårlige af: linjer, polylinjer, cirkler, buer, ellipser, splines, mål, henvisninger — de behøver ikke være af samme type |

Når kilden og målet er af samme slags (for eksempel begge mål), kopieres deres typespecifikke egenskaber også — teksthøjde, pilstørrelse, hjælpelinjeindstillinger og lignende, eller en skraverings mønster, skala og vinkel.

Geometri (koordinater, radius, længde osv.) påvirkes aldrig.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Afslut kommandoen (når en kilde er valgt) |
| `Escape` | Afslut anvendelse (hvis kilde er sat) eller annullér |

## Adfærdsdetaljer

- Selve kildeentiteten ændres aldrig.
- Hvert klik eller træk-markering anvender kildeegenskaberne straks — der er intet bekræftelsestrin.
- Områdemarkering følger standardreglerne: træk **mod højre** for streng markering (helt omsluttet), træk **mod venstre** for krydsningsmarkering (enhver krydsning).
- At klikke kildeentiteten som et mål ignoreres.
- For entiteter med tekst bliver selve teksten, skrifttypen, fed og kursiv aldrig kopieret. **Text** og **Multileaders** overtager kildens teksthøjde (stykker med egen højde skaleres tilsvarende); **Dimensions** kopierer den sammen med deres øvrige egenskaber, men ikke en tilpasset teksterstatning.

## Relaterede kommandoer

- [LayerMatch](../layer-match/) — flyt markerede entiteter til samme lag som en kilde (kun lagegenskab)
- [LayerMakeCurrent](../layer-make-current/) — sæt det aktuelle tegnelag fra en klikket entitet
