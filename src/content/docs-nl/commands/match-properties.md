---
title: Match Properties — Eigenschappen Kopiëren in KulmanLab CAD
description: Het MatchProperties-commando kopieert kleur, laag en andere gedeelde eigenschappen van een bronentiteit naar een of meer doelentiteiten. Matcht eigenschappen op dezelfde manier als desktop-CAD-tools.
keywords: [eigenschappen matchen CAD, entiteitseigenschappen kopiëren, MATCHPROP, laag kleur matchen, eigenschappen overdragen, kulmanlab match properties, eigenschappen verven, laag kopiëren CAD]
group: style
order: 1
---

# Match Properties

Het `EigenschappenKopiëren`-commando kopieert **visuele en laageigenschappen** van een bronentiteit naar een of meer doelentiteiten. Alleen eigenschappen die worden gedeeld tussen het bron- en doeltype worden overgedragen — geometrie wordt nooit gewijzigd.

## Activeren

Klik op de **Match Properties**-werkbalkknop (verfrollericoon) in het Lijn-paneel, of typ `EigenschappenKopiëren` in de terminal.

## Werkwijze

**Eerst activeren, dan bron kiezen:**

1. Typ `EigenschappenKopiëren` of klik op de werkbalkknop zonder iets voorgeselecteerd.
2. **Klik op de bronentiteit** — die waarvan u de eigenschappen wilt kopiëren.
3. **Klik op elke doelentiteit** om de broneigenschappen toe te passen. U kunt meerdere entiteiten één voor één aanklikken.
4. Om op een groep tegelijk toe te passen, **klikt u op twee hoeken van een selectievak** rond de doelen.
5. Druk op **Enter** of **Escape** om te voltooien.

**Eerst bron voorselecteren, dan activeren:**

1. Klik op één entiteit om deze te selecteren.
2. Activeer `EigenschappenKopiëren`. De geselecteerde entiteit wordt automatisch als bron gebruikt.
3. Klik op doelentiteiten of sleep-selecteer, druk daarna op **Enter** of **Escape** om te voltooien.

## Welke eigenschappen worden gekopieerd

Wat er wordt gekopieerd, hangt af van wat bron en doel gemeen hebben:

| Eigenschap | Gekopieerd tussen |
|----------|----------------|
| **Kleur**, **Laag** | Elke twee entiteiten |
| **Lijndikte**, **Lijntype**, **Lijntypeschaal** | Elke twee van: lijnen, polylijnen, cirkels, bogen, ellipsen, splines, maatvoeringen, leaders — ze hoeven niet van hetzelfde type te zijn |

Wanneer bron en doel van dezelfde soort zijn (bijvoorbeeld beide maatvoeringen), worden ook hun typespecifieke eigenschappen gekopieerd — teksthoogte, pijlgrootte, instellingen voor hulplijnen en dergelijke, of het patroon, de schaal en de hoek van een arcering.

Geometrie (coördinaten, radius, lengte, enz.) wordt nooit beïnvloed.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `Enter` / `Spatie` | Het commando voltooien (zodra een bron is gekozen) |
| `Escape` | Toepassen voltooien (als bron is ingesteld) of annuleren |

## Gedragsdetails

- De bronentiteit zelf wordt nooit gewijzigd.
- Elke klik of sleep-selectie past de broneigenschappen direct toe — er is geen bevestigingsstap.
- Gebiedsselectie volgt de standaardregels: sleep **rechts** voor strikte selectie (volledig omsloten), sleep **links** voor kruisende selectie (elke overlap).
- Klikken op de bronentiteit als doel wordt genegeerd.
- Bij entiteiten met tekst worden de tekst zelf, het lettertype, vet en cursief nooit gekopieerd. **Text** en **Multileaders** nemen de teksthoogte van de bron over (stukken met een eigen hoogte worden mee geschaald); **Dimensions** kopiëren die samen met hun andere eigenschappen, maar niet een aangepaste tekstvervanging.

## Gerelateerde commando's

- [LayerMatch](../layer-match/) — verplaats geselecteerde entiteiten naar dezelfde laag als een bron (alleen laageigenschap)
- [LayerMakeCurrent](../layer-make-current/) — stel de huidige tekenlaag in vanaf een aangeklikte entiteit
