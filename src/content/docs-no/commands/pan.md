---
title: Pan-kommando — Klikk-og-Dra Viewport-navigasjon i KulmanLab CAD
description: Pan-kommandoen går inn i en vedvarende dra-for-å-panorere-modus. Klikk og dra hvor som helst på lerretet for å forskyve visningen uten å endre zoomnivået. Midtklikk-dra fungerer når som helst uten å aktivere Pan.
keywords: [CAD pan viewport, pan-kommando, dra for å navigere, lerretrulling CAD, viewport-navigasjon, kulmanlab]
group: navigate
order: 1
---

# Pan

Kommandoen `Panorer` går inn i en vedvarende dra-for-å-panorere-modus — klikk og dra hvor som helst på lerretet for å forskyve visningen. Zoomnivået endres ikke. Pan-modus forblir aktiv til du trykker `Escape`, slik at du kan dra flere ganger i én aktivering.

## Panorere visningen

1. Skriv `Panorer` i terminalen eller klikk på **Pan**-knappen i verktøylinjen.
2. **Klikk og dra** hvor som helst på lerretet for å forskyve visningen.
3. Slipp og dra igjen så mange ganger som nødvendig.
4. Trykk `Escape` for å avslutte pan-modus.

## Midtklikk-dra — panorer uten å aktivere kommandoen

Den raskeste måten å panorere på: **hold nede midtre museknapp og dra** når som helst, selv mens en annen kommando er aktiv. Ingen kommandoaktivering nødvendig. Å slippe midtknappen returnerer til uansett hvilken tilstand du var i.

I et oppsett vil en midtknappdraing som starter inne i et markert, ulåst visningsvindu, panorere modellen i det vinduet i stedet for arket.

## Kanten av tegneområdet

Visningen kan ikke gå lenger enn 10 000 000 000 (10¹⁰) tegneenheter fra origo i noen retning. Hvis du panorerer eller zoomer mot den kanten, stopper visningen, og en rød linje vises langs siden som ble presset. Den toner ut to sekunder etter siste dytt.

En panorering slutter der du slipper museknappen, selv over terminalen eller utenfor nettleservinduet.

## Pan vs zoom-kontroller

| Handling | Effekt | Krever Pan-modus? |
|--------|--------|-------------------|
| Venstreklikk-dra (Pan-modus) | Forskyver viewporten | Ja |
| Midtklikk-dra | Forskyver viewporten | Nei — fungerer alltid |
| Rullehjul | Zoomer mot markøren | Nei — fungerer alltid |
| Dobbeltklikk midtknapp | Tilpass alle entiteter | Nei — fungerer alltid |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Trinnvis zoom 1,5× | Nei |
| [Fit](../fit/) | Tilpasser alle entiteter i visningen | Nei |

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Escape` | Avslutt pan-modus |

## Tips

- Bruk rullehjulet til å zoome mot et målområde, og panorer deretter for å finjustere posisjonen.
- **Dobbeltklikk på midtre museknapp** utløser [Fit](../fit/) umiddelbart — den raskeste måten å tilbakestille en tapt visning på.
- Hvis du er midt i en kommando (f.eks. plasserer et linjeendepunkt), bruk midtklikk-dra for å panorere uten å avbryte kommandoen.
