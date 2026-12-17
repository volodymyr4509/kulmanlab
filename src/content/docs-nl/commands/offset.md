---
title: Offset Commando — Parallelle Kopieën op Vaste Afstand
description: Het Offset-commando maakt een parallelle kopie van een Lijn, Cirkel, Boog, Ellips, Polylijn of Spline op een getypte afstand. De afstand wordt eenmaal ingevoerd en hergebruikt voor meerdere offsets. Een klik aan een zijde bepaalt in welke richting de kopie verschijnt.
keywords: [CAD offset commando, parallelle kopie CAD, lijn offset CAD, cirkel offset CAD, polylijn offset CAD, concentrische offset, kulmanlab]
group: edit
order: 11
---

# Offset

Het `Offset`-commando maakt een parallelle kopie van een entiteit op een vaste loodrechte afstand, of verplaatst de entiteit daarheen. U typt de afstand eenmaal, klikt daarna op entiteiten en kiest een zijde — het commando blijft klaarstaan op dezelfde afstand, zodat u meerdere objecten in één sessie kunt offsetten.

Ondersteunde entiteitstypen: **Line, Circle, Arc, Ellipse, Polyline** (inclusief Rectangles) en **Spline**.

De afstandsprompt toont `[Kopie=aan]`. Typ `K` om dit uit te zetten, dan neemt elke offset de plaats in van het gekozen object in plaats van ernaast te worden toegevoegd; de volgende keer dat u Offset start, staat het weer aan. De laatst gebruikte afstand is ingevuld: druk op **Enter** om die te nemen, of typ gewoon een nieuwe.

De offset van een spline wordt getekend als een nieuwe vloeiende spline door punten op de ingestelde afstand van het origineel. Waar de curve te scherp buigt voor die afstand, worden lussen weggeknipt, zodat het resultaat uit meerdere delen kan bestaan.

## Offset gebruiken

1. Typ `Offset` in de terminal of klik op de **Offset**-werkbalkknop.
2. **Typ de offsetafstand** en druk op **Enter** of **Spatie**.
3. **Klik op een entiteit** om te offsetten — als de entiteit geen ondersteund type is, verschijnt een foutmelding en kunt u een andere entiteit aanklikken.
4. **Beweeg de cursor** naar de zijde waar de kopie moet verschijnen — een live preview volgt.
5. **Klik** om de offsetkopie te plaatsen.

Na elke plaatsing keert het commando terug naar stap 3 op **dezelfde afstand**, klaar voor de volgende offset. Druk op **Enter** of **Space** in wachtstand om het commando te voltooien, of op **Escape** om het te annuleren.

```
  Afstand: 10

  ─────────────────    ← oorspronkelijke lijn
  ─────────────────    ← offsetkopie (10 eenheden lager)
```

## Offsetgedrag per entiteit

| Entiteit | Hoe de offset wordt berekend |
|--------|---------------------------|
| **Line** | Parallelle lijn verschoven loodrecht op de oorspronkelijke richting |
| **Circle** | Concentrische cirkel; klik buiten → grotere radius, binnen → kleinere radius |
| **Arc** | Concentrische boog op een nieuwe radius; dezelfde hoekopening behouden |
| **Ellipse** | Beide halve assen vergroot of verkleind met dezelfde afstand |
| **Polyline** | Elk segment onafhankelijk offset; aangrenzende offsetsegmenten worden op hoeken verstek gesneden. Waar de polylijn smaller is dan de afstand, kan het resultaat in meerdere stukken uitvallen, of helemaal niet |
| **Spline** | Een curve die op de offsetafstand evenwijdig aan het origineel loopt |

Voor **Circle**, **Arc** en **Ellipse**: als de naar binnen gerichte offset een radius of halve as tot nul of daaronder zou verkleinen, wordt de offset niet toegepast.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.` | Cijfer toevoegen aan de afstandswaarde |
| `K` | Kopie aan- of uitzetten (afstandsprompt) |
| `Backspace` | Laatst getypte teken verwijderen |
| `Enter` / `Spatie` (tijdens het typen van een afstand) | De getypte afstand bevestigen en doorgaan naar entiteitselectie |
| `Enter` / `Spatie` (in wachtstand, wachtend op de volgende entiteit) | Het Offset-commando voltooien |
| `Escape` | Het commando annuleren |

## Opmerking over de werkwijze

De afstand blijft ingesteld zolang het commando loopt en wordt de volgende keer weer aangeboden. Dit maakt het efficiënt om veel entiteiten op dezelfde afstand te offsetten — typ de afstand eenmaal en klik en kies daarna een zijde voor elke entiteit achtereenvolgens.

## Offset versus Copy

| | Offset | Copy |
|---|--------|------|
| Verschuiving | Loodrecht op de geometrie van de entiteit | Willekeurige vector (basis → bestemming) |
| Ondersteunde entiteiten | Line, Circle, Arc, Ellipse, Polyline, Spline | Alle entiteitstypen |
| Afstandsinvoer | Getypt voordat de entiteit wordt geselecteerd | Getypt of geklikt na selectie |
| Ideaal voor | Parallelle lijnen, concentrische cirkels, in-/uitspringende paden | Kopieën plaatsen op willekeurige posities |
