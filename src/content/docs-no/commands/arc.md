---
title: Arc-kommando — Tegn Trepunktsbuer med Omskrevet Sirkel-metoden
description: Arc-kommandoen tegner en sirkelbue gjennom tre punkter, eller på ni andre måter ut fra start, sentrum, slutt, vinkel, lengde, retning eller radius. Start- og sluttgrep lar deg dra bueendene til en ny vinkel og radius etter plassering. Full DXF-rundtur som ARC-entiteter.
keywords: [CAD arc-kommando, trepunktsbue CAD, omskrevet sirkel bue, tegn bue CAD, ARC DXF-entitet, buegrep-redigering, kulmanlab]
group: shapes
order: 5
---

# Arc

Som standard tegner kommandoen `Bue` en sirkelbue gjennom tre punkter du klikker. Den buen beregnes som den unike omskrevne sirkelen som går gjennom alle tre punktene — det er ikke nødvendig å angi et senter eller en radius direkte. Buen går fra det første klikket til det tredje, gjennom det andre.

## Tegne en bue

1. Skriv `Bue` i terminalen eller klikk på **Arc**-knappen i verktøylinjen.
2. **Klikk det første punktet** — den ene enden av buen. Eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat.
3. **Klikk det andre punktet** — et punkt buen må gå gjennom (styrer krumning og retning). Koordinatinntasting fungerer også her.
4. **Klikk det tredje punktet** — den andre enden av buen. Buen plasseres og kommandoen avsluttes. Koordinatinntasting fungerer også her.

```
           ● (2. klikk — midtpunkt på kurven)
          / \
         /   \
        ●     ●
      1.        3.
```

En linjeforhåndsvisning kobler de to første klikkene mens du posisjonerer det tredje. Fra det andre klikket og utover følger en levende bueforhåndsvisning markøren.

> **Kollineære punkter**: hvis alle tre punktene ligger på en rett linje kan ikke buen beregnes, ingen entitet plasseres, og kommandoen avsluttes. Kjør `arc` på nytt med et andrepunkt utenfor linjen.

## Andre måter å tegne en bue på

Pilen på **Arc**-knappen (eller å holde knappen nede) lister alle måtene, med et ikon for hver: 3 punkter; Start, sentrum, slutt / vinkel / lengde; Start, slutt, vinkel / retning / radius; og Sentrum, start, slutt / vinkel / lengde. Velger du en, starter en bue på den måten, og knappen viser den deretter. Kommandoen starter slik den siste buen ble tegnet, til siden lastes inn på nytt.

Tre punkter er standard. Ved noen forespørsler viser terminalen valg i hakeparenteser, som `[Sentrum=av]` — skriv valgets bokstav for å slå det på (`[Sentrum=på]`) og igjen for å slå det av. Kombinert tegner de buen på seks måter til:

| Metode | Slå på | Siste trinn |
|---|---|---|
| Start, sentrum, slutt | `S` | sluttpunkt |
| Start, sentrum, vinkel | `S`, `V` | vinkel |
| Start, sentrum, lengde | `S`, `L` | kordelengde |
| Start, slutt, vinkel | `L` | vinkel |
| Start, slutt, retning | `L`, `R` | tangentretning |
| Start, slutt, radius | `L`, `A` | radius |

- I siste trinn av hver metode unntatt Start, sentrum, slutt skriver du et tall og trykker **Enter** eller **Space**, eller flytter markøren og klikker — markøren leses som tallet (en retning for en vinkel eller tangentretning, en avstand for en kordelengde eller radius).
- En positiv vinkel går mot klokken fra starten, en negativ med klokken. En vinkel på 0° eller hele omdreininger gir ingen bue, og terminalen sier fra.
- En positiv kordelengde eller radius tar den korte veien, en negativ den lange. En korde lengre enn diameteren eller en radius under halvparten av korden avvises, og terminalen oppgir grensen.
- Start, sentrum, slutt bruker bare retningen til sluttpunktet fra sentrum: buen går mot klokken fra starten til der retningen treffer sirkelen. Tangentretningen er kursen, i grader fra X-aksen, som buen forlater starten med.
- For å velge sentrum før startpunktet skriver du `S` ved aller første forespørsel.
- Valgenes bokstaver følger grensesnittets språk.

## Koordinatinntasting

Ved hvert av de tre stegene kan du skrive inn en eksakt posisjon i stedet for å klikke:

1. Skriv X-verdien.
2. Trykk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere punktet.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatinntasting, eller skriv tallet i et siste trinn som tar et |
| `,` | Lås X og gå til Y-inntasting |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` / `Space` | Bekreft skrevet koordinat eller tall |
| `S` `L` `V` `R` `A` | Slå et valg på eller av: `S` Sentrum, `L` Slutt eller Lengde (etter trinnet), `V` Vinkel, `R` Retning, `A` Radius |
| `Escape` | Forkast alle plasserte punkter og avslutt |

## Grep-redigering — justere endepunkter og radius

En markert bue viser tre grep:

| Grep | Posisjon | Hva den gjør |
|------|----------|--------------|
| **Senter** | Geometrisk senter av den omskrevne sirkelen | Flytter hele buen; radius og vinkler forblir uendret |
| **Start** | Endepunktet ved startvinkelen | Dra for å sette ny startvinkel og radius |
| **Slutt** | Endepunktet ved sluttvinkelen | Dra for å sette ny sluttvinkel og radius |

Å dra et start- eller sluttgrep flytter det til dra-posisjonen og beregner både vinkelen og radiusen på nytt fra den nye posisjonen relativt til senteret. Senteret og vinkelen til den motsatte enden forblir de samme, så det motsatte endepunktet flyttes inn eller ut med den nye radiusen.

## Markere buer

| Metode | Oppførsel |
|--------|-----------|
| **Klikk** | Markerer hvis klikket lander nær buekurven (ikke korden) |
| **Dra til høyre** (streng) | Prøvepunkter fordelt langs buen må alle ligge inni boksen |
| **Dra til venstre** (krysning) | Enhver del av buen som havner inni eller krysser boksen, markerer den |

## Støttede redigeringskommandoer

| Kommando | Hva som skjer med buen |
|---------|------------------------|
| [Move](../move/) | Flytter senteret; radius og vinkler forblir uendret |
| [Copy](../copy/) | Oppretter en identisk bue på en ny posisjon |
| [Rotate](../rotate/) | Roterer senteret og forskyver start-/sluttvinkler med rotasjonsmengden |
| [Mirror](../mirror/) | Speilvender senteret og inverterer start-/sluttvinkler over speilaksen |
| [Scale](../scale/) | Skalerer senterposisjonen og multipliserer radiusen med skaleringsfaktoren |
| [Offset](../offset/) | Oppretter en konsentrisk bue med større eller mindre radius, samme vinkelspenn |
| [Trim](../trim/) | Skjærer bort en del av buen ved skjæringspunkter |
| [Extend](../extend/) | Forlenger en ende langs sirkelen sin til en grense |
| [Fillet](../fillet/) | Forbinder buen med et annet objekt med en tangerende bue |
| [Delete](../delete/) | Fjerner buen |

## Egenskaper

**Generelt**

| Egenskap | Standard | Betydning |
|----------|---------|---------|
| Farge | 256 (ByLayer) | ACI-fargeindeks |
| Lag | `0` | Lagtilhørighet |
| Linetype | ByLayer | Navngitt strekmønster |
| Linetype Scale | 1 | Skaleringsfaktor for strekmønsteret |
| Lineweight | ByLayer | Strekbredde på skjermen og i utskrift |

**Geometri**

| Egenskap | Betydning |
|----------|---------|
| Center X / Center Y | Senter av den omskrevne sirkelen |
| Radius | Radius av den omskrevne sirkelen |
| Start Angle | Vinkel i grader der buen begynner (målt fra den positive X-aksen) |
| End Angle | Vinkel i grader der buen slutter |

## Arc vs Circle — hva du bør bruke

| | Arc | Circle |
|---|-----|--------|
| Spenn | Delvis — fra første til tredje klikk | Full 360° |
| Inndatametode | Tre punkter på kurven | Senter + radius (klikk eller skriv) |
| Inntastet verdi | X,Y for punkter; vinkel, kordelengde, radius eller retning på noen måter | Radius eller diameter |
| Endre størrelse etter plassering | Dra start-/sluttgrep | Dra et hvilket som helst kardinalgrep |
| Best til | Avrundinger, avrundede hjørner, buede baner | Fullstendige hull, runde elementer |

## DXF — ARC-entitet

Buer lagres som `ARC`-entiteter i DXF-filen, og lagrer senterkoordinater, radius, startvinkel og sluttvinkel. Alle egenskaper — inkludert farge, lag, linetype, linetype-skala og lineweight — overlever en rundtur uten tap. Enhver DXF-kompatibel applikasjon (LibreCAD, FreeCAD osv.) leser disse som standardbuer.
