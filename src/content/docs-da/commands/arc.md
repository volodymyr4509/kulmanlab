---
title: Arc-kommando — Tegn Trepunktsbuer med Omskrevet Cirkel-metoden
description: Arc-kommandoen tegner en cirkelbue gennem tre punkter, eller på ni andre måder ud fra start, centrum, slut, vinkel, længde, retning eller radius. Start- og slutgreb lader dig trække bueenderne til en ny vinkel og radius efter placering. Fuld DXF-rundtur som ARC-entiteter.
keywords: [CAD arc-kommando, trepunktsbue CAD, omskrevet cirkel bue, tegn bue CAD, ARC DXF-entitet, buegrep-redigering, kulmanlab]
group: shapes
order: 5
---

# Arc

Som standard tegner kommandoen `Bue` en cirkelbue gennem tre punkter, du klikker. Den bue beregnes som den unikke omskrevne cirkel, der går gennem alle tre punkter — ikke nødvendigt at angive et centrum eller en radius direkte. Buen går fra det første klik til det tredje klik, gennem det andet.

## Tegne en bue

1. Skriv `Bue` i terminalen eller klik på **Arc**-knappen i værktøjslinjen.
2. **Klik det første punkt** — den ene ende af buen. Eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
3. **Klik det andet punkt** — et punkt buen skal gå gennem (styrer krumning og retning). Koordinatindtastning fungerer også her.
4. **Klik det tredje punkt** — den anden ende af buen. Buen placeres, og kommandoen afsluttes. Koordinatindtastning fungerer også her.

```
           ● (2. klik — midtpunkt på kurven)
          / \
         /   \
        ●     ●
      1.        3.
```

En linjeforhåndsvisning forbinder de to første klik, mens du positionerer det tredje. Fra det andet klik og fremad følger en levende bueforhåndsvisning markøren.

> **Kollineære punkter**: hvis alle tre punkter ligger på en lige linje, kan buen ikke beregnes, ingen entitet placeres, og kommandoen afsluttes. Kør `arc` igen med et andet punkt væk fra linjen.

## Andre måder at tegne en bue på

Pilen på **Arc**-knappen (eller at holde knappen nede) viser alle måder med et ikon for hver: **3 punkter**; **Start, centrum, slut** / **vinkel** / **længde**; **Start, slut, vinkel** / **retning** / **radius**; og **Centrum, start, slut** / **vinkel** / **længde**. Vælger du en, starter en bue på den måde, og knappen viser den derefter. Kommandoen starter på den måde, den sidste bue blev tegnet på, indtil siden genindlæses.

Tre punkter er standard. Ved nogle prompter viser terminalen valg i firkantede klammer, f.eks. `[Center=fra]` — skriv valgets bogstav for at slå det til (`[Center=til]`) og igen for at slå det fra. Kombineret tegner de buen på seks måder til:

| Metode | Slå til | Sidste trin |
|---|---|---|
| Start, centrum, slut | `C` | slutpunkt |
| Start, centrum, vinkel | `C`, `V` | vinkel |
| Start, centrum, længde | `C`, `L` | kordelængde |
| Start, slut, vinkel | `S` | vinkel |
| Start, slut, retning | `S`, `R` | tangentretning |
| Start, slut, radius | `S`, `A` | radius |

- I sidste trin af hver metode undtagen Start, centrum, slut kan du enten skrive et tal og trykke **Enter** eller **Space**, eller flytte markøren og klikke — markøren læses som tallet (en retning for en vinkel eller tangentretning, en afstand for en kordelængde eller radius).
- En positiv vinkel går mod uret fra starten, en negativ med uret. En vinkel på 0° eller hele omdrejninger giver ingen bue, og terminalen siger det.
- En positiv kordelængde eller radius tager den korte vej rundt, en negativ den lange. En korde længere end diameteren eller en radius under halvdelen af kordens længde afvises, og terminalen oplyser grænsen.
- Start, centrum, slut bruger kun retningen af slutpunktet fra centrum: buen går mod uret fra starten til, hvor den retning rammer cirklen. Tangentretningen er kursen i grader fra X-aksen, som buen forlader sin start i.
- For at vælge centrum før startpunktet skriver du `C` ved allerførste prompt.
- Valgenes bogstaver følger grænsefladens sprog.

## Koordinatindtastning

Ved hvert af de tre trin kan du indtaste en eksakt position i stedet for at klikke:

1. Skriv X-værdien.
2. Tryk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere punktet.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning, eller indtast tallet i et sidste trin, der tager et |
| `,` | Lås X og gå til Y-indtastning |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` / `Space` | Bekræft indtastet koordinat eller tal |
| `C` `S` `V` `L` `R` `A` | Slå et valg til eller fra: `C` Center, `S` Slut, `V` Vinkel, `L` Længde, `R` Retning, `A` Radius |
| `Escape` | Kassér alle placerede punkter og afslut |

## Grebredigering — justere endepunkter og radius

En markeret bue viser tre greb:

| Greb | Position | Hvad den gør |
|------|----------|--------------|
| **Center** | Geometrisk centrum af den omskrevne cirkel | Flytter hele buen; radius og vinkler forbliver uændrede |
| **Start** | Endepunktet ved startvinklen | Træk for at angive en ny startvinkel og radius |
| **Slut** | Endepunktet ved slutvinklen | Træk for at angive en ny slutvinkel og radius |

At trække et start- eller slutgreb genplacerer det til trækpositionen og genberegner både vinklen og radius fra den nye position i forhold til centrum. Centrum og den modsatte endes vinkel forbliver uændrede, så det modsatte endepunkt flytter ind eller ud med den nye radius.

## Markere buer

| Metode | Adfærd |
|--------|-----------|
| **Klik** | Markerer, hvis klikket lander tæt på buekurven (ikke korden) |
| **Træk mod højre** (streng) | Prøvepunkter fordelt langs buen skal alle ligge inde i boksen |
| **Træk mod venstre** (krydsning) | Enhver del af buen, der ligger inde i boksen eller krydser den, markerer den |

## Understøttede redigeringskommandoer

| Kommando | Hvad der sker med buen |
|---------|------------------------|
| [Move](../move/) | Flytter centrum; radius og vinkler forbliver uændrede |
| [Copy](../copy/) | Opretter en identisk bue på en ny position |
| [Rotate](../rotate/) | Roterer centrum og forskyder start-/slutvinkler med rotationsmængden |
| [Mirror](../mirror/) | Spejler centrum og inverterer start-/slutvinkler over spejlaksen |
| [Scale](../scale/) | Skalerer centerpositionen og multiplicerer radius med skaleringsfaktoren |
| [Offset](../offset/) | Opretter en koncentrisk bue med større eller mindre radius, samme vinkelspænd |
| [Trim](../trim/) | Skærer en del af buen væk ved skæringspunkter |
| [Extend](../extend/) | Forlænger en ende langs dens cirkel til en grænse |
| [Fillet](../fillet/) | Forbinder buen med et andet objekt med en tangentbue |
| [Delete](../delete/) | Fjerner buen |

## Egenskaber

**Generelt**

| Egenskab | Standard | Betydning |
|----------|---------|---------|
| Farve | 256 (ByLayer) | ACI-farveindeks |
| Lag | `0` | Lagtilhørsforhold |
| Linetype | ByLayer | Navngivet stregmønster |
| Linetype Scale | 1 | Skaleringsfaktor for stregmønsteret |
| Lineweight | ByLayer | Stregbredde på skærm og i udskrift |

**Geometri**

| Egenskab | Betydning |
|----------|---------|
| Center X / Center Y | Centrum af den omskrevne cirkel |
| Radius | Radius af den omskrevne cirkel |
| Start Angle | Vinkel i grader hvor buen begynder (målt fra den positive X-akse) |
| End Angle | Vinkel i grader hvor buen slutter |

## Arc vs Circle — hvad du bør bruge

| | Arc | Circle |
|---|-----|--------|
| Spænd | Delvist — fra første til tredje klik | Fuld 360° |
| Inputmetode | Tre punkter på kurven | Centrum + radius (klik eller skriv) |
| Indtastet input | X,Y for punkter; vinkel, kordelængde, radius eller retning på nogle måder | Radius eller diameter |
| Størrelsesændring efter placering | Træk start-/slutgreb | Træk et hvilket som helst kardinalgreb |
| Bedst til | Afrundinger, afrundede hjørner, buede baner | Fulde huller, runde elementer |

## DXF — ARC-entitet

Buer gemmes som `ARC`-entiteter i DXF-filen, og gemmer centerkoordinater, radius, startvinkel og slutvinkel. Alle egenskaber — inklusive farve, lag, linetype, linetype-skala og linjetykkelse — overlever en rundtur uden tab. Enhver DXF-kompatibel applikation (LibreCAD, FreeCAD osv.) læser disse som standardbuer.
