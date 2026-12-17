---
title: Linetype-velger — Styr Strekmønstre i KulmanLab CAD
description: Linetype-velgeren i KulmanLab CAD-verktøylinjen setter strekmønsteret som brukes på alle nytegnede entiteter. Støtter alle linetyper lastet fra gjeldende DXF-fil pluss de innebygde linetypene, From Layer (ByLayer) og Continuous.
keywords: [CAD linetype, strekmønster, stiplet linje, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

**Linetype**-chippen i verktøylinjen styrer strekmønsteret som tildeles hver ny entitet du tegner. Klikk på den for å åpne nedtrekksmenyen.

## Alternativer

| Verdi | Betydning |
|-------|---------|
| **From Layer** | Entiteten arver linetypen definert på laget. Vises som `ByLayer` i DXF. |
| **Continuous** | Heltrukken linje uten brudd — ingen strekmønster. |
| **Navngitte linetyper** | Enhver stiplet linetype i tegningen (f.eks. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM` osv.). Nedtrekksmenyen viser en direkte forhåndsvisning av hvert mønster og dets definisjonsstreng. |

## Hvordan det brukes

Den valgte linetypen brukes på alle entiteter som opprettes etter endringen. Den påvirker ikke eksisterende entiteter i ettertid.

For å endre linetypen til eksisterende entiteter, marker dem og rediger **Linetype**-feltet i egenskapspanelet, eller bruk [MatchProperties](../../commands/match-properties/) for å kopiere den fra en annen entitet.

## Linetype-skala

Hver entitet har også en **Linetype Scale**-egenskap (standard `1`). Strekmønsteret multipliseres med denne faktoren. En verdi på `2` gjør strekene dobbelt så lange; `0.5` gjør dem halvparten så lange. Rediger den i egenskapspanelet etter at du har markert en entitet.

## Tilgjengelige linetyper

Nedtrekksmenyen viser linetypene i den gjeldende tegningen. En ny tegning har allerede standardsettet — `ACAD_ISO02W100` til `ACAD_ISO15W100`, og `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` og `PHANTOM` med størrelsene `2` og `X2`. Når du importerer en DXF, kommer linetypene i `LTYPE`-tabellen først, etterfulgt av eventuelle standardtyper filen ikke nevner.

Trenger du en linetype som ikke står i listen, importer en DXF-fil som inneholder den — linetypen vises da i velgeren for den tegningen.

## DXF-kompatibilitet

Linetype-navn lagres som strenger i entitetsposter. `ByLayer` og `ByBlock` er standard DXF-sentinelverdier. Navngitte linetyper og strek-, mellomrom- og prikkmønstrene deres bevares ved eksport. Former eller tekst innebygd i en kompleks linetype gjør ikke det.
