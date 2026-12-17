---
title: Linetype-vælger — Styr Stregmønstre i KulmanLab CAD
description: Linetype-vælgeren i KulmanLab CAD-værktøjslinjen sætter stregmønsteret der anvendes på alle nytegnede entiteter. Understøtter alle linetyper indlæst fra den aktuelle DXF-fil plus de indbyggede linetyper From Layer (ByLayer) og Continuous.
keywords: [CAD linetype, stregmønster, stiplet linje, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

**Linetype**-chippen i værktøjslinjen styrer stregmønsteret der tildeles hver ny entitet du tegner. Klik på den for at åbne rullemenuen.

## Muligheder

| Værdi | Betydning |
|-------|---------|
| **From Layer** | Entiteten arver linetypen defineret på dens lag. Vises som `ByLayer` i DXF. |
| **Continuous** | Massiv, ubrudt linje — intet stregmønster. |
| **Navngivne linetyper** | Enhver stiplet linetype i tegningen (f.eks. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM` osv.). Rullemenuen viser en direkte forhåndsvisning af hvert mønster og dets definitionsstreng. |

## Hvordan det anvendes

Den valgte linetype anvendes på alle entiteter, der oprettes efter ændringen. Den påvirker ikke eksisterende entiteter bagudrettet.

For at ændre linetypen på eksisterende entiteter, markér dem og redigér **Linetype**-feltet i egenskabspanelet, eller brug [MatchProperties](../../commands/match-properties/) til at kopiere den fra en anden entitet.

## Linetype-skala

Hver entitet har også en **Linetype Scale**-egenskab (standard `1`). Stregmønsteret multipliceres med denne faktor. En værdi på `2` gør stregerne dobbelt så lange; `0.5` gør dem halvt så lange. Redigér den i egenskabspanelet efter at have markeret en entitet.

## Tilgængelige linetyper

Rullemenuen viser linetyperne i den aktuelle tegning. En ny tegning har allerede standardsættet — `ACAD_ISO02W100` til `ACAD_ISO15W100` samt `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` og `PHANTOM` med deres `2`- og `X2`-størrelser. Når du importerer en DXF, kommer linetyperne i dens `LTYPE`-tabel først, efterfulgt af de standardtyper, filen ikke nævner.

Hvis du har brug for en linetype, der ikke er på listen, så importér en DXF-fil, der indeholder den — linetypen vises derefter i vælgeren for den tegning.

## DXF-kompatibilitet

Linetype-navne gemmes som strenge i entitetsposter. `ByLayer` og `ByBlock` er standard DXF-sentinelværdier. Navngivne linetyper og deres streg-, mellemrums- og prikmønstre bevares ved eksport. Former eller tekst indlejret i en kompleks linetype gør ikke.
