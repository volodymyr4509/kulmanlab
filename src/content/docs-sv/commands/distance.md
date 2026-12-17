---
title: "Distance-kommandot — Mät raka avstånd mellan två punkter"
description: "Distance-kommandot mäter det euklidiska avståndet mellan två klickade punkter och visar resultatet med 4 decimalers precision."
keywords: [CAD mät avstånd, distance-kommando, punkt-till-punkt-mätning, rakt avstånd, kulmanlab CAD-mätning]
group: measure
order: 2
---

# Distance

`Avstånd`-kommandot mäter det raka (euklidiska) avståndet mellan två klickade punkter och skriver ut resultatet i terminalen med 4 decimalers precision. Förutom [Measure](../measure/), som läser av ritningen utan klickade punkter, finns två till: [Angle](../angle/) mäter vinkelöppningen vid en vertex, och [Area](../area/) mäter arean och omkretsen av en polygon.

## Anatomi av en avståndsmätning

```
  ● first point
   \
    \  preview line (live)
     \
      ● second point    →  terminal: "Distance: 12.3456"
```

- **Första punkten** — mätningens ursprung.
- **Andra punkten** — slutpunkt; att placera den skriver ut resultatet omedelbart.
- **Resultat** — visas i terminalen, placeras inte på ritytan.

## Mäta ett avstånd

1. Skriv `Avstånd` i terminalen eller klicka på **Distance**-knappen i verktygsfältet.
2. **Klicka på första punkten**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på andra punkten** — det uppmätta avståndet visas i terminalen. Koordinatinmatning fungerar även här.
4. **Klicka var som helst eller tryck på valfri tangent** för att avfärda resultatet och avsluta kommandot.

Tryck på `Escape` när som helst för att avbryta kommandot.

## Efter resultatet

Resultatet står kvar i uppmaningen tills du klickar eller trycker på en tangent, vilket avslutar kommandot. Kör `Avstånd` igen för att mäta på nytt (**Enter** eller **Space** utan inmatning upprepar senaste kommandot).

## Distance jämfört med Angle

| | Distance | Angle |
|---|---------|-------|
| Vad det mäter | Rak längd | Innervinkel vid en vertex |
| Antal klick | 2 | 3 |
| Resultatformat | `12.3456` (enheter) | `45.0000°` |
| Förhandsvisning på ritytan | Linje från första punkten till markören | Två linjer från vertex till markören |
| Bäst för | Längden på en lucka eller ett segment | Öppningsvinkel mellan två features |

## Koordinatinmatning

Istället för att klicka kan du skriva en exakt position för endera punkten:

1. Skriv X-värdet.
2. Tryck `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att bekräfta.

## Snabbreferens tangentbord

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Startar X-koordinatinmatning, eller skriv en längd medan markören är vinkellåst |
| `,` | Låser X och går vidare till Y-inmatning |
| `Backspace` | Tar bort senast skrivna tecken |
| `Enter` / `Space` | Bekräftar den inskrivna koordinaten eller längden |
| `Escape` | Avbryter och avslutar |

## Anmärkningar

- Resultat visas **endast i terminalen** — inget läggs till i ritningen.
- Resultatet uttrycks i samma enheter som ritningens koordinater (ingen enhetskonvertering).
- Precisionen är alltid 4 decimaler.
