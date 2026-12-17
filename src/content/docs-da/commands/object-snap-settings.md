---
title: "ObjectSnapSettings-kommando — Tegneindstillinger i ét vindue"
description: "ObjectSnapSettings-kommandoen åbner vinduet Tegneindstillinger — objektsnap, vinkelsporing, objektsnapsporing, gitter, indtastet input, lasso og visning — hver forklaret ved siden af listen med en lille tegning."
keywords: ["indstillinger for objektsnap CAD", "tangentsnap CAD", "vinkelret snap CAD", "tegneindstillinger", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Kommandoen `Fastgørelsesindstillinger` åbner vinduet **Tegneindstillinger**, der samler kontrollinjens tegneindstillinger. Hver indstilling forklares ved siden af listen, med en lille tegning tegnet, som lærredet tegner den. Åbn det med tandhjulsknappen i kontrollinjen, eller skriv `Fastgørelsesindstillinger`. At ændre en indstilling her er det samme som at skifte dens knap i linjen, og den vises med det samme; **OK** beholder ændringerne, mens **Annuller** eller lukning af vinduet sætter det tilbage, som det var.

## Indstillingerne

Vinduet har fire grupper. Under **Objektsnap** står hvert snap indrykket under kontakten **OSNAP** og bliver svagt, mens kontakten er slået fra; det beholder sit flueben, så det kommer tilbage som før.

### Objektsnap

| Indstilling | Hvad den gør |
|---|---|
| `OSNAP` | Slår al snap til tegningen til eller fra på én gang: punkter, skæringer, tangenter, vinkelrette, parallelle, forlængelser og nærmeste punkter. Hver beholder sin egen indstilling. Snap til gitter, objektsnapsporing og vinkelsporing påvirkes ikke. Skiftes også med **F3**. Slået til som standard. |
| `INT` | Markøren snapper til der, hvor to linjer, buer, cirkler eller andre former krydser hinanden. Mens markøren holdes på en vinkel, snapper den også til der, hvor den retning krydser noget tegnet. Slået til som standard. |
| `TANG` | Mens en linje tegnes fra et punkt, så før markøren hen hvor den lige ville røre en cirkel, bue, ellipse eller spline, og den fastgøres der. Virker i Linje, Polylinje og andre kommandoer og når enden af en linje eller polylinje trækkes. Slået fra som standard. |
| `PERP` | Mens en linje tegnes fra et punkt, så før markøren hen nær en linje, bue, cirkel, ellipse, spline eller polylinje, og den snapper til der, hvor den nye linje møder den i en ret vinkel, markeret med en grøn ret vinkel. Virker i Linje, Polylinje og andre kommandoer, ved træk i enden af en linje eller polylinje og gennem layoutviewporte. Slået fra som standard. |
| `PAR` | Mens en linje tegnes fra et punkt, så hvil markøren et øjeblik på en lige linje for at markere den med et plus. Når den nye linje så løber parallelt med den, holdes markøren på en stiplet stråle med dens vinkel skrevet på, og en indtastet længde placerer punktet så langt ude. Markeringer varer, til kommandoen slutter. Virker også med vinkelsporing slået fra. Slået fra som standard. |
| `EXT` | En lige linje, eller et ret polylinjestykke, der ender i punktet, kommandoen tegner fra, eller i et nålet punkt, fortsætter forbi enden. Bevæger du dig ud langs den, holdes markøren på den prikkede forlængelse med dens vinkel skrevet på, og den snapper til, hvor den møder noget tegnet, hvor to forlængelser mødes, og hvor en vinkellås' stråle krydser en. En indtastet længde, mens du er på den, placerer punktet så langt forbi linjens ende. Slået fra som standard. |
| `NEAR` | Hvor intet andet fastgørelsespunkt er i nærheden, lander markøren på det nærmeste punkt af det, der ligger under den: en linje, bue, cirkel, ellipse, spline eller polylinje eller linjerne i en blok, et mål eller en henvisningslinje. Virker i alle kommandoer og når et greb trækkes. Slået fra som standard. |

En lukket polylinje snapper også til midten af det område, den omslutter, med dens buer regnet med, så en afrundet form får sit rigtige centrum.

Disse snap konkurrerer på afstand: det nærmeste markøren vinder. Et vinkelret punkt under markøren vinder over en parallellås, medmindre en længde skrives langs strålen.

### Sporing

| Indstilling | Hvad den gør |
|---|---|
| `ANGL` | Når markøren kommer tæt på en af disse vinkler fra sidste punkt, låser den i den retning, vist som en stiplet stråle. Mens den er låst, skriv en længde og tryk Enter for at sætte punktet så langt ude. Når flere stråler er inden for rækkevidde — et vinkeltrin, en markeret linje, en forlængelse — vinder den nærmeste markøren. |
| `OTRACK` | **Objektsnapsporing.** Hvil markøren et øjeblik på et fastgørelsespunkt for at nåle det; det markeres med et grønt plus. Et nålet punkt sender vandrette og lodrette hjælpelinjer ud, og markøren fastgøres til dem og til hvor de krydser. Det sidst nålede punkt kan også bruges som startpunkt: når markøren låser på en vinkel fra det, skriv en længde og tryk Enter for at sætte punktet så langt fra det. |

### Gitter

| Indstilling | Hvad den gør |
|---|---|
| `GRID` | Viser baggrundsgitteret. Afstanden ændres når du zoomer. At slå det fra stopper ikke fastgørelse til gitteret. |
| `SNAP` | Markøren springer til nærmeste gitterpunkt, markeret med et accentfarvet plus, så de punkter du vælger lander på runde koordinater. Fastgørelse til et objekt nær markøren vinder stadig. Gitterafstanden følger zoomen. |

### Indtastning og visning

| Indstilling | Hvad den gør |
|---|---|
| `REL` | Et indtastet X,Y-punkt måles fra det sidst valgte punkt, som om det startede med @. Tilbage fjerner @ for et punkt i tegningens egne koordinater. Slået fra skriver du selv @ for en forskydning. |
| `LASSO` | Tryk og træk på et tomt område for at tegne en fri løkke om det du vil have, i stedet for et rektangel. Det løkken omfatter, bliver markeret. |
| `LWT` | Tegner linjer i deres linjetykkelse, så tungere linjer ser tykkere ud. Slået fra tegnes hver linje tyndt, hvilket kan gøre en tæt tegning lettere at læse. |

**ANGL** har en egen række til trinnet: vælg 10°, 20°, 30°, 45° eller 90°, eller vælg **Tilpasset** og skriv en vilkårlig vinkel fra 1° til 180°.

## I kontrollinjen

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` og `OTRACK` er knapper i linjen, tegnet som tegn frem for ord: grå, når de er slået fra, og i accentfarven, når de er slået til. Hold musen over en for at se dens navn og for `ANGL` den vinkel, der bruges. Mærkaterne i dette vindue navngiver de samme knapper. I et layout med et markeret visningsvindue står visningsvinduets lås og skala først i linjen. Objektsnap ligger i en liste bag knappen med en firkant og et lille greb i hjørnet, før knappen til objektisolering og tandhjulet; den lyser, mens objektsnap er slået til. Hver række i listen viser det mærke, lærredet bruger for den, dens navn og et flueben. En skillelinje adskiller **Objektsnap**, og rækkerne under den bliver svage, mens det er slået fra. En række, der blot er fravalgt, bliver ikke svag; kun rækker, hvis kontakt ovenfor er slået fra, gør. Tryk **F3** når som helst, også midt i en kommando eller under indtastning, for at slå objektsnap til og fra.

Standarder: objektsnap, skæring, gittervisning, objektsnapsporing og linjetykkelser er slået til; vinkelsporing starter på 45°. Snap til gitter, tangent, vinkelret, parallel, forlængelse, nærmeste, relativt input og lasso er slået fra. **Nulstil til standard** sætter alle indstillinger tilbage til startstilstanden.

---

*Relateret: [Objektsnapsporing](../../interface/vector-pins/), [Afstandssporing](../../interface/distance-tracking/), [Gitter & Snap](../../interface/grid-snap/), [Koordinatindtastning](../../interface/coordinate-entry/)*
