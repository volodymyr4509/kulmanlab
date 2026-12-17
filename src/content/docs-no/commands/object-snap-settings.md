---
title: "ObjectSnapSettings-kommando — Tegneinnstillinger i ett vindu"
description: "ObjectSnapSettings-kommandoen åpner vinduet Tegneinnstillinger — objektfest, vinkelsporing, objektfestsporing, rutenett, inntastet inndata, lasso og visning — hver forklart ved siden av listen med en liten tegning."
keywords: ["innstillinger for objektfesting CAD", "tangentfesting CAD", "vinkelrett festing CAD", "tegneinnstillinger", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Kommandoen `Festeinnstillinger` åpner vinduet **Tegneinnstillinger**, som samler kontrollinjens tegneinnstillinger. Hver innstilling forklares ved siden av listen, med en liten tegning som er tegnet slik lerretet tegner den. Åpne det med tannhjulknappen i kontrollinjen, eller skriv `Festeinnstillinger`. Å endre en innstilling her er det samme som å slå knappen i linjen av eller på. Endringen vises med en gang; **OK** beholder endringene, mens **Avbryt** eller å lukke vinduet setter tilbake det som var.

## Innstillingene

Vinduet har fire grupper. Under **Objektfest** står hvert fest innrykket under bryteren **OSNAP** og blekner mens den er av, men beholder haken sin, så det kommer tilbake som det var.

### Objektfest

| Innstilling | Hva den gjør |
|---|---|
| `OSNAP` | Slår all festing til tegningen av eller på samtidig: punkter, skjæringer, tangenter, vinkelrette, parallelle, forlengelser og nærmeste punkter. Hver beholder sin egen innstilling. Festing til rutenett, objektfestsporing og vinkelsporing påvirkes ikke. Slås også av og på med **F3**. På som standard. |
| `INT` | Markøren fester seg der to linjer, buer, sirkler eller andre former krysser hverandre. Mens markøren holdes på en vinkel, fester den seg også der den retningen krysser noe tegnet. På som standard. |
| `TANG` | Mens en linje tegnes fra et punkt, før markøren dit den akkurat ville berøre en sirkel, bue, ellipse eller spline, så fester den seg der. Virker i Linje, Polylinje og andre kommandoer, og når enden av en linje eller polylinje dras. Av som standard. |
| `PERP` | Mens en linje tegnes fra et punkt, før markøren nær en linje, bue, sirkel, ellipse, spline eller polylinje, så fester den seg der den nye linjen møter den i rett vinkel, markert med en grønn rett vinkel. Virker i Linje, Polylinje og andre kommandoer, når du drar enden av en linje eller polylinje, og gjennom layoutvisninger. Av som standard. |
| `PAR` | Mens en linje tegnes fra et punkt, la markøren hvile et øyeblikk på en rett linje for å merke den med et pluss. Når den nye linjen så går parallelt med den, holdes markøren på en stiplet stråle merket med vinkelen, og en skrevet lengde plasserer punktet så langt ute. Merkene varer til kommandoen er ferdig. Virker med vinkelsporing av. Av som standard. |
| `EXT` | En rett linje, eller et rett polylinjesegment, som ender i punktet kommandoen tegner fra eller i et festet punkt, fortsetter forbi den enden. Beveger du deg utover langs den, holdes markøren på den prikkede forlengelsen, merket med vinkelen, og fester seg der den møter noe tegnet, der to forlengelser møtes og der strålen fra en vinkellås krysser en. En lengde skrevet mens du er på den, plasserer punktet så langt forbi enden av linjen. Av som standard. |
| `NEAR` | Der ingen andre fester er i nærheten, lander markøren på nærmeste punkt av det som ligger under den: en linje, bue, sirkel, ellipse, spline eller polylinje, eller linjene i en blokk, et mål eller en ledelinje. Virker i alle kommandoer og når du drar i et gripepunkt. Av som standard. |

En lukket polylinje fester seg også i midten av området den omslutter, med buene medregnet, slik at en avrundet form får sitt sanne senter.

Disse festene konkurrerer på avstand: det nærmest markøren vinner. Et vinkelrett punkt under markøren vinner over en parallelllås, med mindre en lengde skrives inn langs strålen.

### Sporing

| Innstilling | Hva den gjør |
|---|---|
| `ANGL` | Når markøren kommer nær en av disse vinklene fra siste punkt, låses den i den retningen, vist som en stiplet stråle. Mens den er låst, skriv en lengde og trykk Enter for å sette punktet så langt ute. Når flere stråler er innenfor rekkevidde — et vinkeltrinn, en merket linje, en forlengelse — vinner den nærmest markøren. |
| `OTRACK` | **Objektfestsporing.** La markøren hvile et øyeblikk på et festepunkt for å nåle det, markert med et grønt pluss. Et nålet punkt sender ut vannrette og loddrette hjelpelinjer, og markøren fester seg til dem og der de krysser. Det sist nålede punktet kan også være startpunkt: når markøren låses på en vinkel fra det, skriv en lengde og trykk Enter for å sette punktet så langt fra det. |

### Rutenett

| Innstilling | Hva den gjør |
|---|---|
| `GRID` | Viser bakgrunnsrutenettet. Avstanden endres når du zoomer. Å slå det av stopper ikke festing til rutenettet. |
| `SNAP` | Markøren hopper til nærmeste rutenettpunkt, markert med et aksentfarget pluss, slik at punktene du velger havner på runde koordinater. Festing til et objekt nær markøren går fortsatt foran. Rutenettets steg følger zoomen. |

### Inndata og visning

| Innstilling | Hva den gjør |
|---|---|
| `REL` | Et innskrevet X,Y-punkt måles fra det sist valgte punktet, som om det begynte med @. Tilbake fjerner @ for et punkt i tegningens egne koordinater. Avslått skriver du selv @ for en forskyvning. |
| `LASSO` | Trykk og dra på tomt område for å tegne en fri løkke rundt det du vil ha, i stedet for et rektangel. Det løkken omfatter, blir valgt. |
| `LWT` | Tegner linjer med sin linjetykkelse, slik at tyngre linjer ser tykkere ut. Avslått tegnes hver linje tynt, noe som kan gjøre en tett tegning lettere å lese. |

**ANGL** har en egen rad for trinnet: velg 10°, 20°, 30°, 45° eller 90°, eller velg **Egendefinert** og skriv en vilkårlig vinkel fra 1° til 180°.

## I kontrollinjen

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` og `OTRACK` er knapper i linjen, tegnet som tegn i stedet for ord: grå når de er av, i aksentfargen når de er på. Hold musepekeren over en knapp for å se navnet, og for `ANGL` vinkelen som brukes. Merkelappene i dette vinduet navngir de samme knappene. I et oppsett med et markert visningsvindu kommer låsen og skalaen til visningsvinduet først på linjen. Objektfestene ligger i en liste bak knappen med en firkant og et lite gripepunkt i hjørnet, foran knappen for objektisolering og tannhjulet; den lyser mens objektfest er på. Hver rad i listen viser merket lerretet bruker for den, navnet og en hake. En skillelinje setter **Objektfest** for seg, og radene under blekner mens det er av. En rad som bare er uten hake, blekner ikke; bare rader der bryteren over dem er av, gjør det. Trykk **F3** når som helst, selv midt i en kommando eller mens du skriver, for å slå objektfest av og på.

Standard: objektfest, skjæring, rutenettvisning, objektfestsporing og linjetykkelser er på; vinkelsporing starter på 45°. Festing til rutenett, tangent, vinkelrett, parallell, forlengelse, nærmeste, relativ inndata og lasso er av. **Tilbakestill til standard** setter alle innstillinger tilbake til startstilstanden.

---

*Relatert: [Objektfestsporing](../../interface/vector-pins/), [Avstandssporing](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Koordinatinndata](../../interface/coordinate-entry/)*
