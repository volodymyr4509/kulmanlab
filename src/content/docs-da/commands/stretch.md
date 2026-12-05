---
title: "Stretch-kommando — Flyt en Del af en Form og Behold Resten på Plads"
description: "Stretch-kommandoen flytter de punkter på de markerede objekter, der ligger inden for markeringsvinduet, og lader de øvrige blive, hvor de er, så en linje, polylinje, et rektangel, en bue, spline eller skravering ændrer form."
keywords: ["CAD stretch-kommando", "stræk objekter CAD", "krydsende vindue stræk", "stræk polylinjens hjørnepunkter", "gør rektangel bredere CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Kommandoen `Stræk` flytter de punkter på de markerede objekter, der ligger **inden for det vindue, du markerede dem med**, og lader resten blive, hvor det er. Brug den til at forlænge en del, gøre et rektangel bredere eller forskyde den ene ende af en tegning uden at tegne den om.

## Strækning af objekter

1. Skriv `Stræk` (eller blot `s`) i terminalen, eller vælg **Stretch** i rullemenuen i panelet Edit.
2. **Markér med et vindue trukket mod venstre** (krydsningsmarkering) omkring de punkter, du vil flytte. Du kan tilføje flere vinduer; tryk **Enter** eller **Space** for at bekræfte.
3. **Klik basispunktet**, eller skriv `X,Y` og tryk **Enter**.
4. **Klik målet**. Punkterne inden for vinduerne forskydes med afstanden fra basispunktet til målet, og forhåndsvisningen viser resultatet, før du klikker.

Et objekt, der ligger helt inden for et vindue, flyttes som en helhed, ligesom med [Move](../move/). Det samme gælder et objekt, du markerer ved at klikke på det. For at ændre en form skal vinduet tage nogle af dens punkter med og lade andre ligge udenfor.

## Markér først

Hvis du markerer objekter med et vindue eller en lasso og derefter kører `Stræk`, bruger kommandoen disse områder og går direkte til basispunktet. Hvis markeringen indeholder noget, som intet vindue eller klik forklarer — efter Markér alt eller efter en redigering — ryddes markeringen, og du bliver bedt om at vælge igen.

## Hvad der flyttes

| Objekt | Hvad Stretch gør |
|--------|------------------|
| [Line](../line/) | Flytter hver ende, der ligger indenfor |
| [Polyline](../polyline/) og [Rectangle](../rectangle/) | Flytter hjørnepunkterne indenfor; buesegmenter beholder deres krumning (bulge), så et segment mellem et flyttet og et ikke flyttet hjørnepunkt ændrer form |
| [Arc](../arc/) og elliptiske buer | Med den ene ende indenfor flyttes denne ende, og den vinkel, buen gennemløber, bevares; med begge indenfor flyttes hele buen. En elliptisk bue beholder også retningen og forholdet mellem sine akser |
| Splines | Flytter tilpasningspunkterne indenfor, eller kontrolpunkterne, hvis splinen ikke har tilpasningspunkter |
| Massive udfyldninger | Flytter hjørnerne indenfor |
| [Hatch](../hatch/) | Flytter grænsens hjørner indenfor, eller følger de former, der strækkes sammen med den — se nedenfor |
| [Circle](../circle/) og hel [Ellipse](../ellipse/) | Flyttes som en helhed, når centrum ligger indenfor |
| [Text](../text/), [Point](../point/) og blokreferencer | Flyttes som en helhed, når deres indsætningspunkt ligger indenfor |
| [Lineære](../dim-linear/) og [justerede](../dim-aligned/) mål | Flytter de målte punkter indenfor og viser den nye værdi. Mållinjen flyttes, når en af dens ender ligger indenfor. Tekst, der efterlades uden for vinduet, beholder sin plads i forhold til linjens midte |
| [Radius-](../dim-radius/), [diameter-](../dim-diameter/) og [vinkelmål](../dim-angular/) | Flytter hvert af deres definitionspunkter og teksten, der ligger indenfor, og måler igen |
| [Henvisninger](../leader/) | Flytter pilespidserne indenfor. Teksten og dens afsats flyttes sammen, når en af dem ligger indenfor |

## Strækning af en skravering sammen med dens former

Markér en skravering sammen med de objekter, der danner dens grænse, så følger dens kanter dem:

- En kant, der ligger på et strakt objekt, følger dette objekt. To sådanne kanter mødes, hvor deres objekter nu krydser hinanden.
- En kant, hvis objekt blev liggende, bøjes ikke: hjørnet flyttes langs den, så en side på en cirkel forbliver på cirklen.
- En kant, der ikke ligger på noget strakt objekt, flyttes med sine egne hjørner.

Mønsteret flyttes kun, når hele grænsen ligger inden for vinduerne.

Objekter på frosne eller låste lag kan ikke markeres og ændres derfor ikke.

## Retning og afstand

Ved måltrinnet låses retningen til vinkelsporingstrinnet indstillet med **ANGL**, ligesom i [Move](../move/). Mens den er låst, kan du skrive en afstand og trykke **Enter** for at strække nøjagtigt så langt.

## Tastaturreference

| Tast | Handling |
|------|----------|
| `Enter` / `Space` | Bekræft markeringen |
| `0`–`9`, `.`, `-` | Skriv en X-koordinat, eller en afstand når retningen er låst |
| `,` | Lås X og gå til Y-indtastning |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Bekræft den indtastede koordinat eller afstand |
| `Escape` | Annullér |

Objekterne forbliver markeret efter strækningen. [Undo](../undo/) fortryder hele strækningen.

---

*Relateret: [Move](../move/) til at flytte hele objekter, [Scale](../scale/) til at ændre deres størrelse og [Extend](../extend/) til at forlænge en linje op til en grænse.*
