---
title: Distance — Mål Ret Linjeafstand mellem To Punkter
description: Distance-kommandoen måler den euklidiske afstand mellem to klikkede punkter og viser resultatet med 4 decimaler.
keywords: [CAD mål afstand, distance-kommando, punkt-til-punkt-måling, ret linjeafstand, kulmanlab CAD-måling]
group: measure
order: 2
---

# Distance

Kommandoen `Afstand` måler den rette (euklidiske) afstand mellem to klikkede punkter og udskriver resultatet i terminalen med 4 decimaler. Ud over [Measure](../measure/), som aflæser tegningen uden valgte punkter, findes der to mere: [Angle](../angle/) måler vinkelåbningen ved et toppunkt, og [Area](../area/) måler det omsluttede areal og omkredsen af en polygon.

## Anatomien af en afstandsmåling

```
  ● første punkt
   \
    \  forhåndsvisningslinje (live)
     \
      ● andet punkt    →  terminal: "Distance: 12.3456"
```

- **Første punkt** — oprindelsen af målingen.
- **Andet punkt** — endepunktet; at placere det udskriver resultatet straks.
- **Resultat** — vises i terminalen, ikke placeret på lærredet.

## Måle en afstand

1. Skriv `Afstand` i terminalen eller klik på **Distance**-knappen i værktøjslinjen.
2. **Klik det første punkt**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
3. **Klik det andet punkt** — den målte afstand vises i terminalen. Koordinatindtastning fungerer også her.
4. **Klik hvor som helst, eller tryk på en vilkårlig tast**, for at lukke resultatet og afslutte kommandoen.

Tryk `Escape` når som helst for at annullere kommandoen.

## Efter resultatet

Resultatet bliver stående i prompten, indtil du næste gang klikker eller trykker på en tast, hvilket afslutter kommandoen. For at måle igen skal du køre `Afstand` igen (**Enter** eller **Space** uden indtastning gentager sidste kommando).

## Distance vs Angle

| | Distance | Angle |
|---|---------|-------|
| Hvad den måler | Ret linjelængde | Indvendig vinkel ved et toppunkt |
| Antal klik | 2 | 3 |
| Resultatformat | `12.3456` (enheder) | `45.0000°` |
| Forhåndsvisning på lærred | Linje fra første punkt til markøren | To linjer fra toppunktet til markøren |
| Bedst til | Længden af et mellemrum eller segment | Åbningsvinkel mellem to elementer |

## Koordinatindtastning

I stedet for at klikke kan du indtaste en eksakt position for et af punkterne:

1. Skriv X-værdien.
2. Tryk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-værdien.
4. Tryk **Enter** for at bekræfte.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning, eller indtast en længde, mens markøren er vinkellåst |
| `,` | Lås X og gå til Y-indtastning |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` / `Space` | Bekræft indtastet koordinat eller længde |
| `Escape` | Annullér og afslut |

## Bemærkninger

- Resultater vises **kun i terminalen** — der tilføjes intet til tegningen.
- Resultatet udtrykkes i de samme enheder som tegningens koordinater (ingen enhedskonvertering).
- Præcisionen er altid 4 decimaler.
