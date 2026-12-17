---
title: Circle-kommando — Senter, Diameter, 2-punkts og 3-punkts Sirkler
description: Circle-kommandoen tegner en sirkel fra senter og radius eller diameter, fra to ender av en diameter eller gjennom tre punkter. Grep endrer størrelsen ved å dra, og den rundturer gjennom DXF som en CIRCLE-entitet.
keywords: [CAD circle-kommando, tegn sirkel CAD, sirkelradius-inntasting, endre størrelse sirkel-grep, CIRCLE DXF-entitet, dimradius sirkel, kulmanlab]
group: shapes
order: 4
---

# Circle

Kommandoen `Sirkel` tegner en sirkel på én av fire måter; senter og radius er utgangspunktet. Etter at senteret er klikket kan du sette radiusen enten ved å klikke et andre punkt på lerretet eller ved å skrive inn et eksakt tall — begge alternativene er aktive samtidig.

## Tegne en sirkel

1. Skriv `Sirkel` i terminalen eller klikk på **Circle**-knappen i verktøylinjen.
2. **Klikk senterpunktet**, eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat.
3. Sett radiusen — enten:
   - **Klikk et hvilket som helst punkt** på lerretet — avstanden fra senteret blir radiusen, eller
   - **Skriv inn radiusen** og trykk **Enter** for en eksakt verdi.

Sirkelen plasseres umiddelbart og kommandoen avsluttes.

```
  senter ●
          \  forhåndsvisning av radiuslinje
           \
            ● ← klikk her, eller skriv inn et tall
```

Mens du er i radiusfasen viser den levende forhåndsvisningen sirkelen ved gjeldende markøravstand og tegner også en radiuslinje fra senteret til gjeldende punkt.

## Koordinatinntasting for senteret

I stedet for å klikke kan du skrive inn senterposisjonen:

1. Skriv X-verdien.
2. Trykk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere senteret og gå videre til radiusinntasting.

## Inntastet radius

Etter at senteret er plassert, bygger inntasting umiddelbart opp en radiusverdi:

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.` | Legg til siffer i radiusverdien |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` | Plasser sirkelen med den inntastede radiusen |

Den akkumulerte verdien vises i terminalledeteksten (etter `Skriv inn radius eller [Diameter=av]:`). Forhåndsvisningen oppdateres for å vise den inntastede radiusen mens markøren styrer retningen til radiuslinjemarkøren.

## Andre måter å tegne en sirkel på

| Måte | Slik | Velg deretter |
|---|---|---|
| Sentrum, radius | standard | sentrum, så radius |
| Sentrum, diameter | trykk `D` ved radiusforespørselen | sentrum, så diameter |
| 2 punkter | skriv `2P` ved første forespørsel | de to endene av en diameter |
| 3 punkter | skriv `3P` ved første forespørsel | tre punkter på sirkelen |

Du kan også velge måten fra pilen på **Circle**-knappen, eller ved å holde knappen nede. Kommandoen starter slik den siste sirkelen ble tegnet, til siden lastes inn på nytt. Tre punkter på én linje gir ingen sirkel, så du kan velge det tredje på nytt. Valgenes bokstaver følger grensesnittets språk.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatinntasting (punktvalg), eller radius-siffer (radiusledeteksten; ikke `-`) |
| `,` | Lås X og gå til Y-inntasting (senterfase) |
| `2P`, `3P` | Bytt til 2- eller 3-punktsmåten (første forespørsel) |
| `D` | Oppgi en diameter i stedet for en radius (radiusforespørselen) |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` / `Space` | Bekreft inntastet koordinat eller radius |
| `Escape` | Avbryt og tilbakestill |

## Grep-redigering — endre størrelse på radiusen

En markert sirkel viser fem grep:

| Grep | Posisjon | Hva den gjør |
|------|----------|--------------|
| **Senter** | Senterpunkt | Flytter hele sirkelen; radiusen forblir uendret |
| **Venstre** | Venstreste punkt (senter − radius) | Dra for å sette en ny radius = avstand til senteret |
| **Høyre** | Høyreste punkt (senter + radius) | Dra for å sette en ny radius = avstand til senteret |
| **Topp** | Øverste punkt | Dra for å sette en ny radius = avstand til senteret |
| **Bunn** | Nederste punkt | Dra for å sette en ny radius = avstand til senteret |

Alle fire kardinalgrep oppfører seg likt — den nye radiusen tilsvarer avstanden fra senteret til dra-posisjonen. Senteret forblir fast.

## Markere sirkler

| Metode | Oppførsel |
|--------|-----------|
| **Klikk** | Markerer hvis klikket lander nær omkretsen |
| **Dra til høyre** (streng) | Hele avgrensningskvadratet (senter ± radius) må ligge inni boksen |
| **Dra til venstre** (krysning) | Enhver del av omkretsen som krysser eller berører boksens kant markerer sirkelen |

## Støttede redigeringskommandoer

| Kommando | Hva som skjer med sirkelen |
|---------|---------------------------|
| [Move](../move/) | Flytter senteret; radiusen forblir uendret |
| [Copy](../copy/) | Oppretter en identisk sirkel med et nytt senter |
| [Rotate](../rotate/) | Roterer senteret rundt basispunktet; radiusen forblir uendret |
| [Mirror](../mirror/) | Speilvender senteret over speilaksen; radiusen forblir uendret |
| [Scale](../scale/) | Skalerer senterposisjonen og multipliserer radiusen med skaleringsfaktoren |
| [Offset](../offset/) | Oppretter en konsentrisk sirkel med større eller mindre radius |
| [Trim](../trim/) | Skjærer bort en del av sirkelen mellom skjæringspunkter, slik at en bue blir igjen |
| [Fillet](../fillet/) | Forbinder sirkelen med et annet objekt med en tangerende bue |
| [Delete](../delete/) | Fjerner sirkelen |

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
| Center X / Center Y | Koordinater for senterpunktet |
| Radius | Sirkelradius i tegneenheter |

## Circle vs Arc — hva du bør bruke

| | Circle | Arc |
|---|--------|-----|
| Spenn | Full 360° | Delvis — definert av start- og sluttvinkel |
| Hvordan tegne | Senter + radius | Tre punkter på kurven, eller [andre måter](../arc/) |
| Inntastet verdi | Radius eller diameter | Vinkel, kordelengde, radius eller retning, avhengig av måten |
| Endre størrelse-grep | 4 kardinalpunkter | Start- og sluttpunkter (vinkel + radius) |
| Dimensjonering | Radius: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Best til | Fullstendige hull, boltsirkler, runde elementer | Avrundinger, delvise kurver, buede baner |

## DXF — CIRCLE-entitet

Sirkler lagres som `CIRCLE`-entiteter i DXF-filen. Senterkoordinater, radius, farge, lag, linetype, linetype-skala og lineweight overlever alle en rundtur uten tap. Enhver DXF-kompatibel applikasjon leser disse som standard sirkler.
