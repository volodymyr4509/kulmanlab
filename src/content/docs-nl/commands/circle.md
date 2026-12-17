---
title: Circle Command — Middelpunt-, Diameter-, 2P- en 3P-cirkels
description: Het commando Circle tekent een cirkel vanuit middelpunt en radius of diameter, vanuit twee uiteinden van een diameter of door drie punten. Grips passen de grootte aan door te slepen, en de cirkel gaat als CIRCLE-entiteit door de DXF-roundtrip.
keywords: [CAD cirkel commando, cirkel tekenen CAD, cirkel radius invoer, cirkel grip aanpassen, CIRCLE DXF entiteit, dimradius cirkel, kulmanlab]
group: shapes
order: 4
---

# Circle

Het commando `Cirkel` tekent een cirkel op een van vier manieren; middelpunt en radius is de beginmanier. Nadat het middelpunt is geklikt, kunt u de radius instellen door een tweede punt op het canvas te klikken of door een exact getal te typen — beide opties zijn tegelijk beschikbaar.

## Een cirkel tekenen

1. Typ `Cirkel` in de terminal of klik op de werkbalkknop **Circle**.
2. **Klik op het middelpunt**, of typ `X,Y` en druk op **Enter** voor een exacte coördinaat.
3. Stel de radius in — kies een van beide:
   - **Klik op een willekeurig punt** op het canvas — de afstand vanaf het middelpunt wordt de radius, of
   - **Typ de radius** en druk op **Enter** voor een exacte waarde.

De cirkel wordt direct geplaatst en het commando sluit af.

```
  middelpunt ●
              \  preview van radiuslijn
               \
                ● ← klik hier, of typ een getal
```

Tijdens de radiusfase toont de live preview de cirkel op de huidige cursorafstand en tekent ook een radiuslijn van het middelpunt naar het huidige punt.

## Coördinaatinvoer voor het middelpunt

In plaats van klikken kunt u de positie van het middelpunt typen:

1. Typ de X-waarde.
2. Druk op `,` — de terminal toont `[X], [Y{cursor}]`.
3. Typ de Y-waarde.
4. Druk op **Enter** om het middelpunt te plaatsen en verder te gaan naar de radiusinvoer.

## Getypte radiusinvoer

Nadat het middelpunt is geplaatst, bouwt het typen direct een radiuswaarde op:

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.` | Cijfer toevoegen aan de radiuswaarde |
| `Backspace` | Verwijder het laatst getypte teken |
| `Enter` | Plaats de cirkel op de getypte radius |

De opgebouwde waarde wordt getoond in de terminalprompt (na `Voer straal in of [Diameter=uit]:`). De preview toont de getypte radius, terwijl de cursor de richting van de radiuslijnmarkering bepaalt.

## Andere manieren om een cirkel te tekenen

| Manier | Hoe | Daarna kiezen |
|---|---|---|
| Middelpunt, straal | de standaard | middelpunt, dan radius |
| Middelpunt, diameter | druk op `D` bij de radiusprompt | middelpunt, dan diameter |
| 2 punten | typ `2P` bij de eerste prompt | de twee uiteinden van een diameter |
| 3 punten | typ `3P` bij de eerste prompt | drie punten op de cirkel |

U kunt de manier ook kiezen via de pijl op de knop **Circle**, of door de knop ingedrukt te houden. Het commando start op de manier waarop de laatste cirkel is getekend, totdat de pagina opnieuw wordt geladen. Drie punten op één lijn leveren geen cirkel op, dus u kunt het derde punt opnieuw kiezen. De optieletters volgen de taal van de interface.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-coördinaatinvoer (punten aanwijzen), of radiuscijfer (radiusprompt; geen `-`) |
| `,` | Vergrendel X en ga naar Y-invoer (middelpuntfase) |
| `2P`, `3P` | Overschakelen naar tekenen met 2 punten of 3 punten (eerste prompt) |
| `D` | Een diameter opgeven in plaats van een radius (radiusprompt) |
| `Backspace` | Verwijder laatst getypte teken |
| `Enter` / `Space` | Bevestig getypte coördinaat of radius |
| `Escape` | Annuleer en reset |

## Grip bewerken — radius aanpassen

Een geselecteerde cirkel toont vijf grips:

| Grip | Positie | Wat het doet |
|------|----------|--------------|
| **Center** | Middelpunt | Verplaatst de hele cirkel; radius blijft ongewijzigd |
| **Left** | Meest linkse punt (middelpunt − radius) | Sleep om een nieuwe radius in te stellen = afstand tot middelpunt |
| **Right** | Meest rechtse punt (middelpunt + radius) | Sleep om een nieuwe radius in te stellen = afstand tot middelpunt |
| **Top** | Bovenste punt | Sleep om een nieuwe radius in te stellen = afstand tot middelpunt |
| **Bottom** | Onderste punt | Sleep om een nieuwe radius in te stellen = afstand tot middelpunt |

Alle vier kardinale grips gedragen zich identiek — de nieuwe radius is gelijk aan de afstand van het middelpunt tot de sleeppositie. Het middelpunt blijft vast.

## Cirkels selecteren

| Methode | Gedrag |
|--------|-----------|
| **Klik** | Selecteert als de klik dicht bij de omtrek landt |
| **Sleep naar rechts** (strikt) | Het volledige begrenzende vierkant (middelpunt ± radius) moet binnen het vak liggen |
| **Sleep naar links** (kruisend) | Elk deel van de omtrek dat de rand van het vak snijdt of raakt, selecteert de cirkel |

## Ondersteunde bewerkingscommando's

| Commando | Wat er met de cirkel gebeurt |
|---------|---------------------------|
| [Move](../move/) | Verplaatst het middelpunt; radius ongewijzigd |
| [Copy](../copy/) | Maakt een identieke cirkel op een nieuw middelpunt |
| [Rotate](../rotate/) | Draait het middelpunt rond het basispunt; radius ongewijzigd |
| [Mirror](../mirror/) | Spiegelt het middelpunt ten opzichte van de spiegelas; radius ongewijzigd |
| [Scale](../scale/) | Schaalt de positie van het middelpunt en vermenigvuldigt de radius met de schaalfactor |
| [Offset](../offset/) | Maakt een concentrische cirkel met een grotere of kleinere radius |
| [Trim](../trim/) | Snijdt een deel van de cirkel weg tussen snijpunten, zodat een boog overblijft |
| [Fillet](../fillet/) | Verbindt de cirkel met een ander object door een rakende boog |
| [Delete](../delete/) | Verwijdert de cirkel |

## Eigenschappen

**Algemeen**

| Eigenschap | Standaard | Betekenis |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI-kleurindex |
| Layer | `0` | Laagtoewijzing |
| Linetype | ByLayer | Naam van het lijntypepatroon |
| Linetype Scale | 1 | Schaalfactor op het lijntypepatroon |
| Lineweight | ByLayer | Lijndikte op het scherm en in de afdruk |

**Geometrie**

| Eigenschap | Betekenis |
|----------|---------|
| Center X / Center Y | Coördinaten van het middelpunt |
| Radius | Cirkelradius in tekeneenheden |

## Circle versus Arc — wanneer wat gebruiken

| | Circle | Arc |
|---|--------|-----|
| Spanne | Volledige 360° | Gedeeltelijk — bepaald door start- en eindhoek |
| Hoe te tekenen | Middelpunt + radius | Drie punten op de curve, of [andere manieren](../arc/) |
| Getypte invoer | Radius of diameter | Hoek, koordelengte, richting of radius, afhankelijk van de manier |
| Grip om formaat aan te passen | 4 kardinale punten | Start- en eindpunt (hoek + radius) |
| Maatvoering | Radius: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Beste voor | Volledige gaten, boutcirkels, ronde elementen | Afrondingen, gedeeltelijke curves, gebogen paden |

## DXF — CIRCLE-entiteit

Cirkels worden opgeslagen als `CIRCLE`-entiteiten in het DXF-bestand. Middelpuntcoördinaten, radius, kleur, laag, lijntype, lijntypeschaal en lijndikte worden allemaal zonder verlies overgezet. Elke DXF-compatibele toepassing leest deze als standaardcirkels.
