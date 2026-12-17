---
title: Grid & Snap — Juster Tegninger til et Regelmessig Rutenett
description: Grid- og Snap-bryterne i KulmanLab CAD legger et referanserutenett over lerretet og låser markørbevegelsen til rutenettpunkter. Rutenettavstanden tilpasser seg automatisk til gjeldende zoomnivå slik at den alltid viser runde modellverdier.
keywords: [CAD-rutenett, snap til rutenett, rutenettavstand, tegnehjelpemidler, kulmanlab, rutenettprikker, ortogonal snap]
group: interface
order: 1
---

# Grid & Snap

To bryterknapper i kontrollinjen lar deg legge et referanserutenett over lerretet og låse markøren til skjæringspunktene mens du tegner.

| Knapp | Hva den gjør |
|--------|-------------|
| **Grid** (*Vis rutenett*) | Viser et linjerutenett på lerretet |
| **Snap** (*Fest til rutenett*) | Låser markøren til nærmeste rutenettpunkt når ingen geometrisk snap gjelder, og viser punktene som prikker |

De to bryterne er uavhengige: du kan vise rutenettet uten å bruke snap, eller bruke snap med Grid av. Så lenge Snap er på, vises prikkene uansett.

## Aktivere rutenett og snap

Klikk på knappen **Vis rutenett** eller **Fest til rutenett** i kontrollinjen (knappene er tegn; hold pekeren over for å se navnet). Aktiv tilstand markeres visuelt. Innstillingene lagres på tvers av økter. **Grid** er på og **Snap** av til å begynne med. Begge finnes også i gruppen **Rutenett** i vinduet [Tegneinnstillinger](../../commands/object-snap-settings/), og objektsnappene — inkludert **Objektfest**-bryteren, **F3** — er beskrevet der også.

Når **Snap** er aktivert, bytter rutenettet automatisk visning fra linjer til **prikker** — prikkene markerer de eksakte punktene markøren vil feste seg til.

## Adaptiv rutenettavstand

Rutenettavstanden justeres automatisk etter hvert som du zoomer, slik at rutenettlinjene alltid har en behagelig avstand på skjermen (~40 px). Steget er alltid et "pent" tall — et multiplum av 1, 2 eller 5 ved en hvilken som helst tierpotens:

| Eksempel zoom / modellskala | Rutenettsteg |
|---------------------------|-----------|
| Zoomet ut (stort område) | 100, 500, 1000 … |
| Middels zoom | 10, 20, 50 … |
| Zoomet inn (finere detalj) | 1, 2, 5 … |
| Svært nært | 0.1, 0.2, 0.5 … |

Dette betyr at hvert snap-punkt havner på en rund koordinat i modellrommet — ingen flyttall-avvik hoper seg opp.

## Snap-prioritet

**Snap til tegningen har alltid prioritet over rutenettet.** Markøren fester seg til et rutenettpunkt kun når den ikke er i nærheten av en geometrisk snap-kandidat (endepunkt, midtpunkt, senter, skjæringspunkt eller et objektsnap du har slått på, som tangent eller vinkelrett). Et rutenettsnap markeres med et aksentfarget plusstegn, mens snap til tegningen er grønne.

Dette betyr at du kan tegne med snap-til-rutenett aktivert og likevel feste deg presist til eksisterende geometri når markøren passerer nært nok til den. Rutenettet er en reserveløsning, ikke en overstyring.

## Layout-modus

- **Modellrom** — prikker eller linjer fyller hele det synlige lerretsområdet.
- **Layout (papir)-rom** — med Snap på dekker prikker papirrektangelet, med avstand og snap i papirenheter. Med bare Grid på har selve papiret ikke noe rutenett.
- **Visningsvinduer** — med Grid på og Snap av viser hvert visningsvindu rutenettlinjer i modellkoordinater i visningsvinduets skala.

## Typisk arbeidsflyt

1. Slå på **Grid** og **Snap** før du starter en tegning som krever regelmessig avstand.
2. Zoom til nivået der rutenettsteget samsvarer med ønsket inkrement (f.eks. zoom til prikkene er 10 enheter fra hverandre).
3. Tegn — markøren fester seg automatisk til rutenettpunkter. Eksisterende geometri festes fortsatt normalt når du er nær den.
4. Slå av **Snap** når du trenger fri markørbevegelse eller kun vil feste deg til geometri.
