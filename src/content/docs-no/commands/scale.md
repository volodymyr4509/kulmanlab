---
title: Scale-kommando — Endre Størrelse Jevnt rundt et Basispunkt
description: Scale-kommandoen endrer størrelsen på markerte entiteter jevnt med en faktor rundt et fast basispunkt. Skriv faktoren eller sett den ved å flytte markøren, med levende forhåndsvisning. En faktor større enn 1 forstørrer; mindre enn 1 forminsker. Alle entitetstyper støttes.
keywords: [CAD scale-kommando, endre størrelse entiteter CAD, skaler objekter CAD, jevn skalering CAD, skaleringsfaktor CAD, forstørre forminske CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Kommandoen `Skaler` endrer størrelsen på markerte entiteter jevnt rundt et basispunkt. Alle avstander fra basispunktet multipliseres med skaleringsfaktoren — en faktor på `2` dobler alle dimensjoner, `0.5` halverer dem. Du kan skrive faktoren eller sette den med markøren.

## To måter å starte på

**Marker først, deretter skaler** — marker entiteter først, aktiver deretter:

1. Marker én eller flere entiteter på lerretet.
2. Skriv `Skaler` i terminalen eller klikk på **Scale**-knappen i verktøylinjen.
3. **Klikk basispunktet** — det faste punktet som ikke flytter seg under skalering. Eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat.
4. **Flytt markøren og klikk** for å sette faktoren, eller **skriv den** og trykk **Enter**.

**Aktiver, marker deretter** — start kommandoen uten noe markert:

1. Skriv `Skaler` eller klikk på verktøylinjeknappen.
2. **Marker objekter** — klikk for å slå av/på, eller dra for å markere etter område.
3. Trykk **Enter** eller **Space** for å bekrefte markeringen.
4. **Klikk basispunktet** (koordinatinntasting tilgjengelig), dra eller skriv deretter faktoren.

```
  Basis ●                Basis ●
        [entitet]   →          [større entitet]
  faktor = 2 → avstander fra ● dobles
```

## Skrive inn skaleringsfaktoren

Etter at basispunktet er plassert, viser terminalen `Skriv inn skalafaktor eller [Kopi=av]:` og venter på tastaturinntasting:

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.` | Legg til siffer i faktoren |
| `Backspace` | Slett sist skrevne tegn |
| `K` | Slå Kopi på eller av |
| `Enter` / `Space` | Bruk skaleringen med den inntastede faktoren |

Faktoren må være et positivt tall; et minustegn ignoreres. Vanlige verdier:

| Faktor | Effekt |
|--------|--------|
| `2` | Dobler alle dimensjoner |
| `0.5` | Halverer alle dimensjoner |
| `1.5` | Øker med 50 % |

Markeringen forhåndsvises i ny størrelse mens du flytter markøren eller skriver. Når du drar, er faktoren 1 når markøren er halve markeringens lengste side unna basispunktet og 2 ved det dobbelte av den avstanden, og ledeteksten viser den.

## Kopi-valget

Ved faktorforespørselen skriver du `K` for å bytte `[Kopi=av]` til `[Kopi=på]`: de skalerte objektene legges til som kopier, og originalene blir som de er. Hver Scale starter med Kopi av.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Bekreft markering |
| `0`–`9`, `.`, `-` | Start X-koordinatinntasting (basispunkt-fasen) |
| `0`–`9`, `.` | Skriv skaleringsfaktoren (faktorfasen) |
| `,` | Lås X og gå til Y-inntasting (basispunkt-fasen) |
| `K` | Slå Kopi på eller av (faktorfasen) |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` | Bekreft koordinat eller bruk skalering |
| `Escape` | Avbryt og tilbakestill |

## Markering under kommandoen

| Metode | Oppførsel |
|--------|-----------|
| **Klikk** | Slår entiteten under markøren av/på |
| **Dra til høyre** (streng) | Legger til entiteter helt inni boksen |
| **Dra til venstre** (krysning) | Legger til entiteter som krysser boksen |
| **Enter** / **Space** | Bekrefter markeringen |

## Hva som skaleres

Alle entitetstyper støttes. Hver entitet skalerer sin geometri relativt til basispunktet:

| Entitet | Hva som endres |
|--------|-------------|
| Line | Begge endepunkter skaleres bort fra basispunktet |
| Circle | Senteret skaleres fra basispunktet; radiusen multipliseres med faktoren |
| Arc | Senteret skaleres; radiusen multipliseres med faktoren; vinklene forblir uendret |
| Ellipse | Senteret skaleres; begge halvakselengder multipliseres med faktoren |
| Polyline / Rectangle | Hvert hjørne skaleres fra basispunktet |
| Text | Ankerpunktet skaleres; høyden multipliseres med faktoren |
| Spline | Alle kontrollpunkter / tilpasningspunkter skaleres |
