---
title: Polyline-kommando — Tegn Flersegment-baner som Én Enkelt Entitet
description: Polyline-kommandoen tegner et hvilket som helst antal forbundne lige eller buesegmenter gemt som én LWPOLYLINE-entitet. Skift buetilstand med B for tangentielle buesegmenter. Hjørne- og segmentmidtpunktgreb lader dig omforme enhver del af banen, lige eller buet, efter oprettelse.
keywords: [CAD polyline-kommando, tegn polylinje CAD, flersegment-bane CAD, polylinje buesegment, LWPOLYLINE bulge, LWPOLYLINE DXF, omform polylinje, hjørnegreb CAD, offset polylinje, kulmanlab]
group: shapes
order: 2
---

# Polyline

Kommandoen `Polylinje` tegner en forbundet bane med et hvilket som helst antal lige eller buesegmenter, alle gemt som én enkelt `LWPOLYLINE`-entitet. Fordi hele banen er ét objekt, markerer det at vælge den alle segmenter på én gang — flyt, rotér eller skalér hele formen i én operation. Dette er den centrale forskel fra kædede [Lines](../line/), hvor hvert segment er en uafhængig entitet.

Polylinjer kan også være **lukkede**: [Rectangle](../rectangle/)-kommandoen bruger den samme `LWPOLYLINE`-entitet med et close-flag sat.

## Tegne en polylinje

1. Skriv `Polylinje` i terminalen eller klik på **Polyline**-knappen i værktøjslinjen.
2. **Klik det første punkt**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
3. **Klik hvert efterfølgende punkt** — hvert klik tilføjer et segment. Koordinatindtastning fungerer ved hvert trin.
4. Tryk **Enter** eller **Space** for at afslutte (kræver mindst 2 placerede punkter).

```
  ●──────●
  1.     2.
          \
           \  segment 3 (i gang — markøren her)
            ●  ← klik for at tilføje, Enter/Space for at afslutte
```

At trykke **Escape** når som helst kasserer alle placerede punkter og afslutter kommandoen.

## Luk og Fortryd

- **Fortryd** (`F`), fra første segment, tager det sidste segment tilbage og fortsætter fra hjørnet før det.
- **Luk** (`L`), fra andet segment, lægger endnu et segment tilbage til det første hjørne og afslutter en lukket polylinje. I buetilstand er lukkesegmentet en bue tangent til det forrige.

Bogstaverne følger grænsefladens sprog.

## Tegne et buesegment

Tryk **B** når som helst efter det første hjørne for at skifte buetilstand — samme inline-indstillingsmønster som [Rotate](../rotate/)s Kopi-valg bruger. Prompten viser den aktuelle tilstand som `[Bue=til]` / `[Bue=fra]`; at trykke **B** igen skifter den tilbage, så lige og buesegmenter frit kan blandes i én polylinje.

```
  ●──────●
  1.     2.   ← tryk B: [Bue=til]
          ╲
           ╲   buesegment (i gang)
            ●  ← klik for at tilføje
```

Når buetilstand er slået til, er hvert nyt segment en **tangentiel fortsættelsesbue** — standardadfærden for buer, uden undervalg for centrum, radius eller retning. Buen starter tangentielt til det, der kom lige før den: til det forrige segments retning, hvis det var en linje, eller til den forrige bues ende, hvis det selv var en bue. Det allerførste segment peger som standard mod øst, da det ikke har noget at være tangentielt til.

Skifter du tilbage til `[Bue=fra]`, fortsætter lige segmenter fra det sidste hjørne, og du kan skifte igen til endnu en bue — der er ingen grænse for, hvor mange gange du skifter i én polylinje.

## Koordinatindtastning

I stedet for at klikke kan du indtaste en eksakt position for et hvilket som helst hjørne:

1. Skriv X-værdien.
2. Tryk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere hjørnet.

## Vinkellås og eksakt segmentlængde

Den samme vinkellåselogik som [Line](../line/#vinkellås-og-eksakt-længdeindtastning)-kommandoen gælder mellem to på hinanden følgende punkter. Når låst til en akse:

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.` | Tilføj ciffer til segmentlængden |
| `-` | Negativ længde — omvender retningen langs aksen (kun første tegn) |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Placér det næste punkt ved den indtastede afstand |

Den aktuelle akkumulerede længde vises i terminalprompten i realtid. At klikke mens låst projicerer på aksen, så det nye hjørne lander nøjagtigt på den.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning, eller segmentlængde mens vinkellåst |
| `,` | Lås X og gå til Y-indtastning |
| `B` | Skift buetilstand for næste segment (efter det første hjørne, uden igangværende indtastning) |
| `F` | Fortryd sidste segment (fra første segment, uden igangværende indtastning) |
| `L` | Luk polylinjen og afslut (fra andet segment, uden igangværende indtastning) |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Bekræft indtastet koordinat eller længde, eller afslut polylinjen hvis intet er skrevet og ≥ 2 punkter findes |
| `Space` | Afslut polylinjen (samme som Enter når ingen indtastning er i gang) |
| `Escape` | Kassér alle punkter og gå ud |

## Grebredigering — hjørner og segmentmidtpunkter

En markeret polylinje viser to typer greb:

| Greb | Position | Hvad den gør |
|------|----------|--------------|
| **Hjørne** | Ved hvert placeret punkt | Træk for at genplacere det hjørne; alle forbundne segmenter strækker sig for at følge |
| **Segmentmidtpunkt** | Centrum af hvert segment | På et lige segment: træk for at forskyde **begge** endepunkter sammen med bevaret længde og vinkel; på et buesegment: træk for at bøje det |

Segmentmidtpunkt-grebet lader dig glide et enkelt lige segment sidelæns uden at ændre dets længde. På en [Line](../line/) aktiverer midtpunktgrebet i stedet Move-kommandoen for hele entiteten.

På et **buesegment** omformer træk i et endehjørne buen, idet dens bulge (centervinkel) holdes konstant og tilpasses gennem den nye position. Træk i dets midtpunktgreb bøjer i stedet buen: begge endehjørner bliver, hvor de er, og buen går gennem det trukne punkt.

Der findes ikke noget enkelt "flyt hele polylinjen"-greb. For at flytte hele banen, brug [Move](../move/)-kommandoen.

## Markere polylinjer

| Metode | Adfærd |
|--------|-----------|
| **Klik** | Markerer polylinjen, hvis klikket lander inden for treffafstand af et hvilket som helst segment |
| **Træk mod højre** (streng) | Hele banen, buer iberegnet, skal falde inde i boksen |
| **Træk mod venstre** (krydsning) | Ethvert segment der krydser boksens kant markerer hele polylinjen |

Fordi en polylinje er én entitet, markerer en krydsningsmarkering, der rører et hvilket som helst segment, alle segmenter.

## Understøttede redigeringskommandoer

Polylinjer understøtter enhver generel transformation, plus offset, trim, extend, fillet og chamfer — buesegmenter understøttes fuldt af dem alle undtagen Chamfer, som kun vælger et **lige** segment (et buesegment kan ikke fases — brug [Fillet](../fillet/) i stedet, eller trim det tilbage først):

| Kommando | Hvad der sker med polylinjen |
|---------|------------------------------|
| [Move](../move/) | Flytter alle hjørner med samme forskydning |
| [Copy](../copy/) | Opretter en identisk polylinje på en ny position |
| [Rotate](../rotate/) | Roterer alle hjørner omkring det valgte basispunkt |
| [Mirror](../mirror/) | Spejler alle hjørner over spejlaksen |
| [Scale](../scale/) | Skalerer alle hjørner ensartet fra basispunktet |
| [Offset](../offset/) | Opretter en parallel polylinje i en fast vinkelret afstand — buesegmenter forskydes til en ny radius, ligesom en selvstændig [Arc](../arc/) |
| [Trim](../trim/) | Fjerner delen mellem to skæringspunkter, for lige og buesegmenter ens |
| [Extend](../extend/) | Forlænger det første eller sidste segment til næste grænse — et endesegment, der er en bue, vokser langs sin egen cirkel |
| [Fillet](../fillet/) | Afrunder et hjørne mellem to **tilstødende** segmenter, lige eller buer, med en tangentbue der indsættes i polylinjen som et nyt bulge-segment |
| [Chamfer](../chamfer/) | Faser kun et hjørne mellem to **tilstødende lige** segmenter; et buesegment ved hjørnet springes over ved valget |
| [Explode](../explode/) | Opdeler polylinjen i selvstændige linje- og bueelementer, ét pr. segment |
| [Delete](../delete/) | Fjerner polylinjen fra tegningen |

At fillette et polylinjesegment mod noget andet end sit eget nabosegment forbliver ikke en simpel redigering på stedet — se [Fillet](../fillet/) for resultatet (sammenlægning til én ny polylinje, bundet sammen af fillet-buen).

## Egenskaber

Når en polylinje er markeret, viser egenskabspanelet:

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
| Closed | Om det sidste hjørne forbindes tilbage til det første |
| Vertices | Koordinatliste for alle hjørner |

## Polyline vs Line — hvad du bør bruge

| | Polyline | Line |
|---|---------|------|
| Antal entiteter | Én `LWPOLYLINE` for hele banen | Én `LINE` pr. segment |
| Lukket form | Ja (close-flag) | Nej |
| Buesegmenter | Ja, pr. segment via `Bue`-valget | Nej — et buet segment kræver en separat [Arc](../arc/)-entitet |
| Trim / Extend | Ja | Ja — segment for segment |
| Segmentmidtpunkt-greb | Forskyder hele segmentet | Aktiverer Move for entiteten |
| Bedst til | Omrids, konturer, former du beholder hele | Hjælpelinjer, geometri du skal trimme |

## DXF — LWPOLYLINE-entitet

Polylinjer gemmes som `LWPOLYLINE`-entiteter i DXF-filen. Alle egenskaber — hjørnekoordinater, close-flag, farve, lag, linetype, linetype-skala og linjetykkelse — overlever en rundtur uden tab. Rektangler tegnet med [Rectangle](../rectangle/)-kommandoen gemmes også som `LWPOLYLINE` (lukket, fire hjørner) og kan ikke skelnes på DXF-niveau.

Hvert hjørne bærer også en **bulge** (DXF-gruppekode 42) — 0 for et lige segment til næste hjørne, eller den fortegnsbestemte tangens af en fjerdedel af vinklen for et buet (positiv går mod uret, negativ med uret). Bulge-værdier overlever en rundtur uden tab, så en polylinje med buesegmenter importeret fra et andet CAD-program vises, markeres, grebredigeres, trimmes, forlænges og skraveres præcis som en tegnet her med Bue-valget.

`LWPOLYLINE`-entiteter fra enhver DXF-kompatibel applikation (LibreCAD, FreeCAD osv.) læses tilbage som fuldt redigerbare polylinjer i editoren.
