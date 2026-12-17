---
title: Afstandsvolging — Een exacte lengte typen vanaf een vastgezet punt
description: "Met objectsnap volgen aan kan het laatst vastgezette punt dienen als het ankerpunt waarvandaan hoekvolging meet, zodat je een exacte lengte kunt typen en een punt op een precieze afstand en hoek van een bestaand punt plaatst — inclusief het eerste punt van een vorm."
keywords: [afstandsinvoer CAD, exacte lengte typen CAD, objectsnap volgen, afstandsvolging vanaf pins, polaire volging CAD, directe afstandsinvoer, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Afstandsvolging** laat je een punt plaatsen door een exacte lengte te typen in plaats van te klikken. Ze heeft geen eigen knop: ze hoort bij [Objectsnap volgen](../vector-pins/), dat **standaard aan** staat, waarbij de instelling tussen sessies bewaard blijft.

Wat ze toevoegt is beperkt maar nuttig: het **laatst vastgezette punt** dient als ankerpunt waarvandaan hoekvolging meet. Zonder dat kan een opdracht alleen meten vanaf een punt dat ze zelf al verzameld heeft — wat betekent dat het *eerste* punt van een vorm helemaal niets heeft om vanaf te meten.

## De twee schakelaars werken samen

| Schakelaar | Rol |
|---|---|
| **Objectsnap volgen** (`OTRACK`) | Levert het referentiepunt. Zweef 500 ms boven een vangpunt om het vast te zetten — zie [Objectsnap volgen](../vector-pins/). |
| **ANGL** | Levert de hoek. Je kunt een lengte typen zodra de cursor op een hoek vergrendeld is, dus zet ANGL op een stap (10°, 20°, 30°, 45°, 90° of een eigen waarde) en niet op Off. |

Met ANGL op **Off** is er geen hoekstap om op te vergrendelen, en dus geen vergrendelde richting om vanaf de pin een lengte langs te meten.

## Een punt op een exacte afstand plaatsen

1. Zet **Objectsnap volgen** aan en zet **ANGL** op een hoekstap.
2. Start een opdracht die om een punt vraagt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), enzovoort.
3. **Zet een referentiepunt vast**: zweef boven een bestaand vangpunt tot er een groen plusteken op verschijnt.
4. Beweeg de cursor van de pin weg, ongeveer in de gewenste hoek. Komt hij dicht bij een van de ANGL-stappen, dan **vergrendelt** de richting — vanaf de pin verschijnt een volgindicator.
5. **Typ de lengte** en druk op **Enter** of **Space**. Het punt wordt precies op die afstand van de pin geplaatst, langs de vergrendelde hoek.

De prompt in de terminal vertelt wanneer je kunt typen. Vergrendeld luidt hij:

```
Selecteer beginpunt of voer lengte in:
```

en de getypte waarde verschijnt erachter.

## Waarom het eerste punt telt

Dit is het geval dat anders onmogelijk zou zijn. Stel dat een lijn precies 250 eenheden rechts van een bestaande hoek moet beginnen:

1. Start [Line](../../commands/line/).
2. Zet de bestaande hoek vast.
3. Beweeg naar rechts tot de richting op 0° vergrendelt.
4. Typ `250`, druk op **Enter**.

De lijn begint nu op 250 eenheden van de hoek, zonder hulpgeometrie en zonder rekenwerk. Zonder de pin heeft het Line-commando nog geen punten verzameld, dus is er niets om een getypte lengte *vanaf* te meten — je zou alleen bij benadering kunnen klikken, of een hulplijn tekenen en die later verwijderen.

Voor het **tweede en volgende** punt heeft de opdracht al een eigen anker (het vorige punt), en dat wordt eerst gebruikt. De pin komt alleen als alternatief in beeld wanneer je eigen anker niet vergrendeld is, dus iets vastzetten kaapt geen vergrendeling die je al hebt.

## Typen bevriest de vergrendeling

Zodra je cijfers begint te typen, verandert het anker niet meer. Welk punt ook vergrendeld was toen het eerste cijfer binnenkwam, blijft het anker tot je bevestigt of het veld leegmaakt — de muis bewegen tijdens het typen verplaatst de meting niet ongemerkt naar een andere pin of het eigen punt van de opdracht.

## Toetsenbordreferentie

| Toets | Actie |
|---|---|
| `0`–`9`, `.` | Aan de lengte toevoegen |
| `-` | Negatieve lengte — keert de richting langs de vergrendelde hoek om (alleen als eerste teken) |
| `Backspace` | Verwijder het laatste teken |
| `Enter` / `Space` | Plaats het punt op de getypte lengte |
| `Escape` | Annuleer de opdracht; de vergrendeling en de getypte waarde worden gewist |

Een lengte typen is optioneel. Met een vergrendelde richting kun je nog steeds klikken, en het punt wordt op de vergrendelde hoek geprojecteerd.

## Waar het werkt

Afstandsvolging is beschikbaar in de meeste opdrachten die je om punten vragen, waaronder:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) en [ViewportCopy](../../commands/viewport-copy/).

## Zie ook

- [Objectsnap volgen](../vector-pins/) — punten vastzetten en langs hun referentielijnen volgen
- [Grid & Snap](../grid-snap/) — de andere precisiehulpmiddelen in de besturingsbalk
- [Distance](../../commands/distance/) — een bestaande afstand meten in plaats van een nieuwe typen
