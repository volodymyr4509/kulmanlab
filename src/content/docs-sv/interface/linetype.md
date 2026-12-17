---
title: Väljare för linjetyp i verktygsfältet — Kontrollera streckmönster
description: Linjetypsväljaren i KulmanLab CAD-verktygsfältet ställer in streckmönstret som tillämpas på alla nyritade entiteter. Stöder alla linjetyper laddade från den aktuella DXF-filen samt de inbyggda linjetyperna Från lager (ByLayer) och Continuous.
keywords: [CAD-linjetyp, streckmönster, streckad linje, DXF-linjetyp, ByLayer-linjetyp, kulmanlab]
group: interface
order: 4
---

# Linetype

Bricken **linetype** i verktygsfältet styr streckmönstret som tilldelas varje ny entitet du ritar. Klicka på den för att öppna väljarens rullgardinsmeny.

## Alternativ

| Värde | Betydelse |
|-------|---------|
| **From Layer** | Entiteten ärver linjetypen som definierats på dess lager. Visas som `ByLayer` i DXF. |
| **Continuous** | Solid obruten linje — inget streckmönster. |
| **Namngivna linjetyper** | Vilken streckad linjetyp som helst i ritningen (t.ex. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Rullgardinsmenyn visar en live-förhandsgranskning av varje mönster och dess definitionssträng. |

## Hur den tillämpas

Den valda linjetypen tillämpas på varje entitet som skapas efter ändringen. Den påverkar inte retroaktivt befintliga entiteter.

För att ändra linjetypen för befintliga entiteter, markera dem och redigera fältet **Linetype** i egenskapspanelen, eller använd [MatchProperties](../../commands/match-properties/) för att kopiera den från en annan entitet.

## Linjetypsskala

Varje entitet har också en egenskap **Linetype Scale** (standard `1`). Streckmönstret multipliceras med denna faktor. Ett värde på `2` gör strecken dubbelt så långa; `0.5` gör dem hälften så långa. Redigera det i egenskapspanelen efter att ha markerat en entitet.

## Tillgängliga linjetyper

Rullgardinsmenyn listar linjetyperna i den aktuella ritningen. En ny ritning har redan standarduppsättningen — `ACAD_ISO02W100` till `ACAD_ISO15W100`, samt `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` och `PHANTOM` med storlekarna `2` och `X2`. När du importerar en DXF kommer linjetyperna i dess `LTYPE`-tabell först, följda av de standardtyper som filen inte namnger.

Om du behöver en linjetyp som inte finns i listan, importera en DXF-fil som innehåller den — linjetypen visas då i väljaren för den ritningen.

## DXF-kompatibilitet

Linjetypsnamn lagras som strängar i entitetsposter. `ByLayer` och `ByBlock` är standardvärdena i DXF. Namngivna linjetyper och deras mönster av streck, mellanrum och punkter behålls vid export. Former eller text inbäddade i en komplex linjetyp gör det inte.
