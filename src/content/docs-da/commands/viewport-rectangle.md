---
title: ViewportRectangle-kommando — Opret en Viewport i et Layout
description: ViewportRectangle-kommandoen opretter en viewport i et papirlayout ved at klikke to modsatte hjørner. Viewporten viser modelrum-entiteterne i layoutets standardskala.
keywords: [viewport-rektangel, opret viewport, layout-viewport, papirrum-viewport, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Kommandoen `VisningsvindueRektangel` opretter en ny viewport i det aktive papirlayout ved at klikke to modsatte hjørner. Kun tilgængelig i layout-rummet.

## Oprette en viewport

1. Skift til et papirlayout ved hjælp af fanen nederst på skærmen.
2. Skriv `VisningsvindueRektangel` i terminalen eller klik på **Nyt visningsvindue**-knappen i visningsvinduespanelet til venstre.
3. **Klik det første hjørne**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
4. **Klik det modsatte hjørne** — viewporten placeres med det samme. Koordinatindtastning fungerer også her.

Det nye visningsvindue viser modelrummet centreret på dets origo (0,0) i layoutets standardskala. Med visningsvinduet markeret kan du zoome med rullehjulet inden i det, panorere modelvisningen med midterklik-træk eller køre [Fit](../fit/) for at tilpasse hele modellen i det.

## Koordinatindtastning

Ved hvert hjørnetrin kan du indtaste en eksakt koordinat:

1. Skriv X-værdien.
2. Tryk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere punktet.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning |
| `,` | Lås X og gå til Y-indtastning |
| `Enter` | Bekræft indtastet koordinat |
| `Escape` | Annullér |

## Redigere en viewport

Efter at have placeret et visningsvindue klikker du på dets kant for at markere det:

- **Klik på et kant- eller hjørnegreb**, flyt, og klik igen for at ændre størrelse.
- **Klik på centergrebet**, flyt, og klik igen for at flytte det.
- Tryk **Delete** eller **Backspace** for at slette det.
- Brug **skalavælgeren** i kontrollinjen til at sætte en eksakt skala (f.eks. 1:50). For at indtaste en skala, der ikke er på listen, skriv den direkte i inputfeltet nederst i rullemenuen — accepterer forholdsformat (`1:200`, `5:1`) eller et almindeligt decimaltal (`0.005`), tryk derefter **Enter**.
- Brug knappen **Lås visningsvinduets skala** i kontrollinjen for at forhindre utilsigtede ændringer: et låst visningsvindue kan ikke ændres i størrelse, flyttes, zoomes, panoreres eller slettes.

## Bemærkninger

- ViewportRectangle er kun tilgængelig, når en papirlayout-fane er aktiv. At køre den i modelrummet viser en fejlmeddelelse og afslutter.
- For at kopiere en eksisterende viewport, brug [ViewportCopy](../viewport-copy/).
