---
title: ViewportRectangle-kommando — Opprett en Viewport i et Layout
description: ViewportRectangle-kommandoen oppretter en viewport i et papirlayout ved å klikke to motsatte hjørner. Viewporten viser modellrom-entitetene i layoutets standardskala.
keywords: [viewport-rektangel, opprett viewport, layout-viewport, papirrom-viewport, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Kommandoen `VisningsvinduRektangel` oppretter en ny viewport i det aktive papirlayoutet ved å klikke to motsatte hjørner. Kun tilgjengelig i layout-rommet.

## Opprette en viewport

1. Bytt til et papirlayout ved hjelp av fanen nederst på skjermen.
2. Skriv `VisningsvinduRektangel` i terminalen eller klikk på knappen **Nytt visningsvindu** i visningsvindupanelet til venstre.
3. **Klikk det første hjørnet**, eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat.
4. **Klikk det motsatte hjørnet** — viewporten plasseres umiddelbart. Koordinatinntasting fungerer også her.

Det nye visningsvinduet viser modellområdet sentrert på origo (0,0) i oppsettets standardskala. Med visningsvinduet markert bruker du rullehjulet inne i det for å zoome, midtknappdraing for å panorere modellvisningen, eller kjører [Fit](../fit/) for å tilpasse hele modellen i det.

## Koordinatinntasting

Ved hvert hjørnesteg kan du skrive inn en eksakt koordinat:

1. Skriv X-verdien.
2. Trykk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere punktet.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatinntasting |
| `,` | Lås X og gå til Y-inntasting |
| `Enter` | Bekreft inntastet koordinat |
| `Escape` | Avbryt |

## Redigere en viewport

Etter å ha plassert et visningsvindu, klikk på rammen for å markere det:

- **Klikk på et kant- eller hjørnegrep**, flytt og klikk igjen for å endre størrelse.
- **Klikk på sentergrepet**, flytt og klikk igjen for å flytte det.
- Trykk **Delete** eller **Backspace** for å slette det.
- Bruk **skalavelgeren** i kontrollinjen for å sette en eksakt skala (f.eks. 1:50). For å skrive inn en skala som ikke er i listen, skriv den direkte inn i tekstfeltet nederst i nedtrekksmenyen — godtar forholdsformat (`1:200`, `5:1`) eller et rent desimaltall (`0.005`), trykk deretter **Enter**.
- Bruk knappen **Lås skala for visningsvindu** i kontrollinjen for å hindre utilsiktede endringer: et låst visningsvindu kan ikke endres i størrelse, flyttes, zoomes, panoreres eller slettes.

## Merknader

- ViewportRectangle er kun tilgjengelig når en papirlayout-fane er aktiv. Å kjøre den i modellrommet viser en feilmelding og avslutter.
- For å kopiere en eksisterende viewport, bruk [ViewportCopy](../viewport-copy/).
