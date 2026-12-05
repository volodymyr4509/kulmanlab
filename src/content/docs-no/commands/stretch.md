---
title: "Stretch-kommando — flytt en del av en form og la resten stå"
description: "Stretch-kommandoen flytter de punktene i de markerte objektene som ligger innenfor markeringsvinduet, og lar de andre stå, slik at en linje, polylinje, rektangel, bue, spline eller skravering endrer form."
keywords: ["CAD strekk-kommando", "strekk objekter CAD", "kryssende vindu strekk", "strekk polylinjehjørner", "gjør rektangel bredere CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Kommandoen `Strekk` flytter de punktene i de markerte objektene som ligger **innenfor vinduet du markerte dem med**, og lar resten stå. Bruk den til å forlenge en del, gjøre et rektangel bredere eller forskyve den ene enden av en tegning uten å tegne den på nytt.

## Strekke objekter

1. Skriv `Strekk` (eller bare `s`) i terminalen, eller velg **Stretch** i nedtrekksmenyen i panelet Edit.
2. **Marker med et vindu dratt mot venstre** (en krysningsmarkering) rundt punktene du vil flytte. Du kan legge til flere vinduer; trykk **Enter** eller **Space** for å bekrefte.
3. **Klikk basispunktet**, eller skriv `X,Y` og trykk **Enter**.
4. **Klikk målet**. Punktene innenfor vinduene flyttes med avstanden fra basispunktet til målet, og forhåndsvisningen viser resultatet før du klikker.

Et objekt som ligger helt innenfor et vindu, flyttes som en helhet, som med [Move](../move/). Det gjør også et objekt du markerer ved å klikke på det. For å endre en form må vinduet ta med noen av punktene og la andre ligge utenfor.

## Markere først

Hvis du markerer objekter med et vindu eller en lasso og deretter kjører `Strekk`, bruker den disse områdene og går rett til basispunktet. Hvis markeringen inneholder noe som intet vindu eller klikk gjør rede for — etter Select All, eller etter en redigering — tømmes markeringen, og du blir bedt om å velge på nytt.

## Hva som flyttes

| Objekt | Hva Stretch gjør |
|--------|-------------------|
| [Line](../line/) | Flytter hver ende som er innenfor |
| [Polyline](../polyline/) og [Rectangle](../rectangle/) | Flytter hjørnene innenfor; buesegmenter beholder sin bulge, så et segment mellom et flyttet og et ikke flyttet hjørne endrer form |
| [Arc](../arc/) og elliptiske buer | Med én ende innenfor flyttes den enden, og vinkelen buen svinger gjennom beholdes; med begge innenfor flyttes hele buen. En elliptisk bue beholder også retningen og forholdet mellom aksene |
| Splines | Flytter tilpasningspunktene innenfor, eller kontrollpunktene hvis splinen ikke har tilpasningspunkter |
| Heldekkende fyll | Flytter hjørnene innenfor |
| [Hatch](../hatch/) | Flytter grensehjørnene innenfor, eller følger formene som strekkes sammen med den — se nedenfor |
| [Circle](../circle/) og hel [Ellipse](../ellipse/) | Flyttes i sin helhet når sentrum er innenfor |
| [Text](../text/), [Point](../point/) og blokkreferanser | Flyttes i sin helhet når innsettingspunktet er innenfor |
| [Lineære](../dim-linear/) og [justerte](../dim-aligned/) mål | Flytter de målte punktene innenfor og viser den nye verdien. Mållinjen flyttes når en av endene er innenfor. Tekst som er utenfor vinduet, beholder sin plass i forhold til midten av linjen |
| [Radiusmål](../dim-radius/), [diametermål](../dim-diameter/) og [vinkelmål](../dim-angular/) | Flytter hvert av definisjonspunktene og teksten som er innenfor, og måler på nytt |
| [Leaders](../leader/) | Flytter pilspissene innenfor. Teksten og landingen flyttes sammen når en av dem er innenfor |

## Strekke en skravering sammen med formene

Marker en skravering sammen med objektene som danner grensen, så følger kantene med:

- En kant som ligger på et strukket objekt, følger det objektet. To slike kanter møtes der objektene deres nå krysser hverandre.
- En kant hvis objekt ble stående, bøyes ikke: hjørnet flytter seg langs det, så en side på en sirkel blir liggende på sirkelen.
- En kant som ikke ligger på noe strukket objekt, flyttes etter sine egne hjørner.

Mønsteret flyttes bare når hele grensen er innenfor vinduene.

Objekter på frosne eller låste lag kan ikke markeres, så de endres ikke.

## Retning og avstand

I målsteget låses retningen til vinkelsporingssteget som settes med **ANGL**, som i [Move](../move/). Mens den er låst, kan du skrive en avstand og trykke **Enter** for å strekke nøyaktig så langt.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Bekreft markeringen |
| `0`–`9`, `.`, `-` | Skriv en X-koordinat, eller en avstand når retningen er låst |
| `,` | Lås X og gå til Y-inntasting |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` | Bekreft den inntastede koordinaten eller avstanden |
| `Escape` | Avbryt |

Objektene forblir markert etter strekkingen. [Undo](../undo/) angrer hele strekkingen.

---

*Relatert: [Move](../move/) for å flytte hele objekter, [Scale](../scale/) for å endre størrelsen og [Extend](../extend/) for å forlenge en linje til en grense.*
