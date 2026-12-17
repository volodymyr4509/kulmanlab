---
title: Distance — Rechte-lijnafstand Meten Tussen Twee Punten
description: Het Distance-commando meet de Euclidische afstand tussen twee aangeklikte punten en toont het resultaat tot 4 decimalen.
keywords: [CAD afstand meten, distance commando, punt-tot-punt meting, rechte-lijnafstand, kulmanlab CAD meting]
group: measure
order: 2
---

# Distance

Het `Afstand`-commando meet de rechte-lijn- (Euclidische) afstand tussen twee aangeklikte punten en toont het resultaat in de terminal tot 4 decimalen. Naast [Measure](../measure/), dat de tekening leest zonder aangewezen punten, zijn er nog twee: [Angle](../angle/) meet de hoekopening bij een hoekpunt, en [Area](../area/) meet de omsloten oppervlakte en omtrek van een veelhoek.

## Anatomie van een afstandsmeting

```
  ● eerste punt
   \
    \  previewlijn (live)
     \
      ● tweede punt    →  terminal: "Distance: 12.3456"
```

- **Eerste punt** — oorsprong van de meting.
- **Tweede punt** — eindpunt; het plaatsen ervan toont het resultaat direct.
- **Resultaat** — weergegeven in de terminal, niet op het canvas geplaatst.

## Een afstand meten

1. Typ `Afstand` in de terminal of klik op de **Distance**-werkbalkknop.
2. **Klik op het eerste punt**, of typ `X,Y` en druk op **Enter** voor een exact coördinaat.
3. **Klik op het tweede punt** — de gemeten afstand verschijnt in de terminal. Coördinaatinvoer werkt hier ook.
4. **Klik ergens of druk op een toets** om het resultaat te sluiten en het commando te beëindigen.

Druk op elk moment op `Escape` om het commando te annuleren.

## Na het resultaat

Het resultaat blijft in de prompt staan tot uw volgende klik of toetsaanslag, die het commando beëindigt. Voer `Afstand` opnieuw uit om nog eens te meten (**Enter** of **Spatie** zonder invoer herhaalt het laatste commando).

## Distance versus Angle

| | Distance | Angle |
|---|---------|-------|
| Wat het meet | Rechte-lijnlengte | Binnenhoek bij een hoekpunt |
| Aantal klikken | 2 | 3 |
| Resultaatformaat | `12.3456` (eenheden) | `45.0000°` |
| Canvaspreview | Lijn van eerste punt naar cursor | Twee lijnen van hoekpunt naar cursor |
| Ideaal voor | Lengte van een opening of segment | Openingshoek tussen twee elementen |

## Coördinaatinvoer

In plaats van te klikken, kunt u een exacte positie voor beide punten typen:

1. Typ de X-waarde.
2. Druk op `,` — de terminal toont `[X], [Y{cursor}]`.
3. Typ de Y-waarde.
4. Druk op **Enter** om te bevestigen.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.`, `-` | X-coördinaatinvoer starten, of typ een lengte terwijl de cursor op een hoek is vergrendeld |
| `,` | X vergrendelen en doorgaan naar Y-invoer |
| `Backspace` | Laatst getypte teken verwijderen |
| `Enter` / `Space` | Getypt coördinaat of lengte bevestigen |
| `Escape` | Annuleren en afsluiten |

## Opmerkingen

- Resultaten worden **alleen in de terminal** getoond — er wordt niets aan de tekening toegevoegd.
- Het resultaat wordt uitgedrukt in dezelfde eenheden als de tekencoördinaten (geen eenheidsconversie).
- De precisie is altijd 4 decimalen.
