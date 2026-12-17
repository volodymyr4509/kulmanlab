---
title: Dimension Continue — Kæd Mål fra en Eksisterende Baseline
description: Dimension Continue-kommandoen forlænger en kæde af mål fra den anden hjælpelinje til det senest placerede mål. Den arver automatisk basismålets vinkel, forskydning, pilstørrelse og teksthøjde. Fungerer med både lineære og justerede baser.
keywords: [CAD dimension continue, dimcontinue, kæd mål CAD, baseline-mål, fortsæt målserie, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

Kommandoen `MålFortsæt` (alias `dco`) kæder nye mål fra **den anden hjælpelinje** til et eksisterende mål. Hvert nye segment placeres langs samme måleakse og med samme mållinjeforskydning som basen. Pilespidser, størrelser, hjælpelinjelængder, præcision og enhedsformat kopieres automatisk fra basen; skrifttype, fed, kursiv, ramme og tekstafstand gør ikke.

## Sådan ser kædede mål ud

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (base    p3           p4
           hjælp2 → ny start)
```

Hvert rektangel er en separat `DIMENSION`-entitet. De deler samme mållinjeposition og måleretning.

## Starte en kæde

1. Skriv `MålFortsæt` (eller `dco`) i terminalen eller klik på **Dimension Continue**-knappen i værktøjslinjen.
2. **Basen vælges for dig** — det sidste lineære eller parallelle mål i tegningen, uden at du behøver klikke.
3. **Kun hvis tegningen ikke har noget**, bliver du bedt om at klikke et basismål — placer først et lineært eller parallelt mål.
4. **Klik oprindelsen af den næste hjælpelinje** — en forhåndsvisning viser det nye mål, mens du flytter markøren. Eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
5. Fortsæt med at klikke (eller skrive) for at forlænge kæden. Hvert placeret mål bliver automatisk den nye base.
6. Tryk **Enter**, **Space** eller **Escape** for at afslutte kæden.

## Hvad der arves fra basismålet

| Egenskab | Arvet fra basen |
|----------|---------------------|
| Måleretning / vinkel | Ja — låst for hele kæden |
| Mållinjeforskydning (afstand fra målte punkter) | Ja |
| Pilstørrelse | Ja |
| Teksthøjde | Ja — basens stilhøjde, ikke en der er ændret på det bagefter |
| Hjælpelinjeforskydning og -forlængelse | Ja |
| Tekstjustering | Ja |
| Pilespidser | Ja |
| Præcision og enhedsformat | Ja |
| Skrifttype, fed, kursiv | Nej — almindelig standardtekst |
| Ramme og tekstafstand | Nej — ingen ramme, standardafstand |
| Farve, linjetype, linjetykkelse | Ja |
| Lag | Nej — bruger det aktuelle lag |

## Låsning af måleretning

Kædens måleretning er **fast til basismålets vinkel**:

- Lineær base (H) → alle fortsættelser måler horisontal afstand (Δ X).
- Lineær base (V) → alle fortsættelser måler vertikal afstand (Δ Y).
- Justeret base i en hvilken som helst vinkel → alle fortsættelser måler langs samme vinkel.

Du kan ikke ændre retningen midt i kæden. Start et nyt [Dimension Linear](../dim-linear/) eller [Dimension Aligned](../dim-aligned/) for at dimensionere i en anden retning.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning |
| `,` | Lås X og gå til Y-indtastning |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Bekræft indtastet koordinat, eller afslut kæden hvis ingen indtastning er i gang |
| `Space` / `Escape` | Afslut kæden |

## Dimension Continue vs at starte forfra

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Startpunkt | Fast ved sidste bases hjælp2 | Klik hvor som helst |
| Vinkel | Låst til basen | Fri |
| Forskydning | Arvet fra basen | Sat af markør eller indtastet |
| Stil | Mest arvet fra basen | Aktuel stil |
| Bedst til | Kumulative målinger langs en række | Første mål eller ændring af retning |

## Redigere etiketter efter placering — simpel tilstand

**Dobbeltklik** et hvilket som helst mål i kæden for at åbne teksteditoren i **simpel** tilstand. Hvert segment er uafhængigt og kan redigeres individuelt.

| Funktion | Adfærd |
|---------|-----------|
| Fed / Kursiv / Skrifttype / Højde | Gælder **hele** etiketten på én gang |
| Per-tegn formatering | Understøttes ikke |
| `Enter` | Bekræfter værdien og lukker editoren |
| Flerlinje | Understøttes ikke |

Se [Tekstredigering — simpel tilstand](../../interface/text-editor/#simpel-tilstand) for den fulde reference.

## DXF — DIMENSION-entiteter

Hvert segment i kæden gemmes som en uafhængig `DIMENSION`-entitet i DXF-filen. De er ikke koblet sammen i filen — de deler egenskaber, fordi de blev oprettet fra samme base, men hver kan redigeres individuelt efter placering.


## Målstil

Det første mål i en kæde kopierer normalt den aktuelle [målstil](../dimension-style/). Hver fortsættelse kopierer derefter de egenskaber, der er nævnt ovenfor, fra sit grundmål og ikke fra den aktuelle stil, selv om den aktuelle stil ændres undervejs.
