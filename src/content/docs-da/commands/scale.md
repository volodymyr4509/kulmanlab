---
title: Scale-kommando — Ændr Størrelse Ensartet omkring et Basispunkt
description: Scale-kommandoen ændrer størrelsen på markerede entiteter ensartet omkring et fast basispunkt. Skriv faktoren, eller sæt den ved at flytte markøren, med levende forhåndsvisning. En faktor større end 1 forstørrer; mindre end 1 formindsker. Alle entitetstyper understøttes.
keywords: [CAD scale-kommando, ændr størrelse entiteter CAD, skalér objekter CAD, ensartet skalering CAD, skaleringsfaktor CAD, forstør formindsk CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Kommandoen `Skaler` ændrer størrelsen på markerede entiteter ensartet omkring et basispunkt. Alle afstande fra basispunktet multipliceres med skaleringsfaktoren — en faktor på `2` fordobler alle dimensioner, `0.5` halverer dem. Du kan skrive faktoren eller sætte den med markøren.

## To måder at starte på

**Markér først, skalér derefter** — markér entiteter først, aktivér derefter:

1. Markér én eller flere entiteter på lærredet.
2. Skriv `Skaler` i terminalen eller klik på **Scale**-knappen i værktøjslinjen.
3. **Klik basispunktet** — det faste punkt der ikke bevæger sig under skalering. Eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
4. **Flyt markøren og klik** for at sætte faktoren, eller **skriv den** og tryk **Enter**.

**Aktivér, markér derefter** — start kommandoen uden noget markeret:

1. Skriv `Skaler` eller klik på værktøjslinjeknappen.
2. **Markér objekter** — klik for at slå til/fra, eller træk for at markere efter område.
3. Tryk **Enter** eller **Space** for at bekræfte markeringen.
4. **Klik basispunktet** (koordinatindtastning tilgængelig), træk derefter eller skriv faktoren.

```
  Basis ●                Basis ●
        [entitet]   →          [større entitet]
  faktor = 2 → afstande fra ● fordobles
```

## Indtaste skaleringsfaktoren

Efter at basispunktet er placeret, viser terminalen `Indtast skalafaktor eller [Kopi=fra]:` og venter på tastaturinput:

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.` | Tilføj ciffer til faktoren |
| `Backspace` | Slet sidst skrevne tegn |
| `K` | Slå Kopi til eller fra |
| `Enter` / `Space` | Anvend skaleringen ved den indtastede faktor |

Faktoren skal være et positivt tal; et minustegn ignoreres. Almindelige værdier:

| Faktor | Effekt |
|--------|--------|
| `2` | Fordobler alle dimensioner |
| `0.5` | Halverer alle dimensioner |
| `1.5` | Øger med 50% |

Markeringen forhåndsvises i sin nye størrelse, mens du flytter markøren eller skriver. Mens du trækker, er faktoren 1, når markøren er halvdelen af markeringens længste side fra basispunktet, og 2 ved den dobbelte afstand, og prompten viser den.

## Kopi-valget

Ved faktorprompten skriver du `K` for at skifte `[Kopi=fra]` til `[Kopi=til]`: de skalerede objekter tilføjes som kopier, og originalerne forbliver, som de er. Hver Scale starter med Kopi slået fra.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Bekræft markering |
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning (basispunkt-fasen) |
| `0`–`9`, `.` | Skriv skaleringsfaktoren (faktorfasen) |
| `,` | Lås X og gå til Y-indtastning (basispunkt-fasen) |
| `K` | Slå Kopi til eller fra (faktorfasen) |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Bekræft koordinat eller anvend skalering |
| `Escape` | Annullér og nulstil |

## Markering under kommandoen

| Metode | Adfærd |
|--------|-----------|
| **Klik** | Slår entiteten under markøren til/fra |
| **Træk mod højre** (streng) | Tilføjer entiteter helt inde i boksen |
| **Træk mod venstre** (krydsning) | Tilføjer entiteter der krydser boksen |
| **Enter** / **Space** | Bekræfter markeringen |

## Hvad der skaleres

Alle entitetstyper understøttes. Hver entitet skalerer sin geometri i forhold til basispunktet:

| Entitet | Hvad der ændres |
|--------|-------------|
| Line | Begge endepunkter skaleres væk fra basispunktet |
| Circle | Centrum skaleres fra basispunktet; radius multipliceres med faktoren |
| Arc | Centrum skaleres; radius multipliceres med faktoren; vinkler forbliver uændrede |
| Ellipse | Centrum skaleres; begge halvakselængder multipliceres med faktoren |
| Polyline / Rectangle | Hvert hjørne skaleres fra basispunktet |
| Text | Ankerpunktet skaleres; højden multipliceres med faktoren |
| Spline | Alle kontrolpunkter / fit-punkter skaleres |
