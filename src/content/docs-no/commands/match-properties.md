---
title: Match Properties — Kopier Entitetsegenskaper i KulmanLab CAD
description: MatchProperties-kommandoen kopierer farge, lag og andre delte egenskaper fra en kildeentitet til én eller flere målentiteter. Matcher egenskaper på samme måte som desktop CAD-verktøy gjør.
keywords: [match properties CAD, kopier entitetsegenskaper, MATCHPROP, match lagfarge, overfør egenskaper, kulmanlab match properties, mal egenskaper, kopier lag CAD]
group: style
order: 1
---

# Match Properties

Kommandoen `KopierEgenskaper` kopierer **visuelle og lagrelaterte egenskaper** fra en kildeentitet til én eller flere målentiteter. Kun egenskaper som deles mellom kilde- og målentitetstypene overføres — geometri endres aldri.

## Slik aktiverer du den

Klikk på **Match Properties**-knappen (malerulleikon) i Strek-panelet, eller skriv `KopierEgenskaper` i terminalen.

## Arbeidsflyt

**Aktiver først, velg deretter kilde:**

1. Skriv `KopierEgenskaper` eller klikk på verktøylinjeknappen uten noe forhåndsmarkert.
2. **Klikk kildeentiteten** — den hvis egenskaper du vil kopiere.
3. **Klikk hver målentitet** for å bruke kildeegenskapene. Du kan klikke flere entiteter én etter én.
4. For å bruke på en gruppe samtidig, **klikk to hjørner av en markeringsboks** rundt målene.
5. Trykk **Enter** eller **Escape** for å avslutte.

**Marker kilden først, aktiver deretter:**

1. Klikk én enkelt entitet for å markere den.
2. Aktiver `KopierEgenskaper`. Den markerte entiteten brukes automatisk som kilde.
3. Klikk målentiteter eller dra-marker, deretter **Enter** eller **Escape** for å avslutte.

## Hvilke egenskaper som kopieres

Hva som kopieres, avhenger av hva kilden og målet har til felles:

| Egenskap | Kopieres mellom |
|----------|-----------------|
| **Farge**, **Lag** | Alle to entiteter |
| **Linjetykkelse**, **Linetype**, **Linetype Scale** | To vilkårlige av: linjer, polylinjer, sirkler, buer, ellipser, splines, mål, henvisninger — de trenger ikke være av samme type |

Når kilden og målet er av samme slag (for eksempel begge mål), kopieres også de typespesifikke egenskapene — teksthøyde, pilstørrelse, hjelpelinjeinnstillinger og lignende, eller en skraverings mønster, skala og vinkel.

Geometri (koordinater, radius, lengde osv.) påvirkes aldri.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Avslutt kommandoen (når en kilde er valgt) |
| `Escape` | Avslutt bruk (hvis kilde er satt) eller avbryt |

## Oppførselsdetaljer

- Selve kildeentiteten endres aldri.
- Hvert klikk eller dra-markering bruker kildeegenskapene umiddelbart — det finnes ikke noe bekreftelsessteg.
- Områdemarkering følger standardreglene: dra **til høyre** for streng markering (helt omsluttet), dra **til venstre** for krysningsmarkering (enhver kryssing).
- Å klikke kildeentiteten som et mål ignoreres.
- For entiteter med tekst kopieres aldri selve teksten, skriften, fet og kursiv. **Text** og **Multileaders** får kildens teksthøyde (kjøringer med egen høyde skaleres tilsvarende); **Dimensions** kopierer den sammen med de andre egenskapene, men ikke en egendefinert tekstoverstyring.

## Relaterte kommandoer

- [LayerMatch](../layer-match/) — flytt markerte entiteter til samme lag som en kilde (kun lagegenskap)
- [LayerMakeCurrent](../layer-make-current/) — sett gjeldende tegnelag fra en klikket entitet
