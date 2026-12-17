---
title: Export Manager — Tekeningen downloaden als DXF of JSON
description: "Download de huidige tekening als DXF of JSON en vink aan welke entiteitstypen en stijlen erin gaan. Beide bevatten geometrie, tekst, maten, leaders, arceringen, solids en blokverwijzingen, plus lagen en lijntypes."
keywords: [DXF exporteren, CAD-bestand exporteren, DXF downloaden in browser, DXF online opslaan, JSON CAD exporteren, KulmanLab export, CAD-bestand downloaden, DXF-export, tekening opslaan als bestand, DXF-download]
group: file
order: 6
---

# Export Manager

Het commando `Exportbeheer` downloadt de huidige tekening naar je bestandssysteem, als **DXF** voor compatibiliteit met andere CAD-gereedschappen of als **JSON** voor volledig getrouwe opslag binnen KulmanLab CAD. Eén checklist bepaalt wat er in het bestand komt.

## Zo exporteert u

1. Klik op de **Export**-werkbalkknop (downloadpictogram) in het bestandspaneel, of typ `Exportbeheer` in de terminal.
2. De pop-up **Export Manager** opent met een lijst van de entiteitstypen van de tekening en een lijst van haar stijlen, elke rij met een vinkje en een aantal.
3. Vink uit wat je wilt weglaten. Alles staat om te beginnen aan.
4. Klik **JSON exporteren** of **DXF exporteren**. Het bestand komt in je standaard downloadmap en de pop-up sluit.

Druk op `Escape` om de pop-up te sluiten zonder te exporteren.

## Kiezen wat er geëxporteerd wordt

De lijst **Object** heeft een rij voor elk type dat de tekening werkelijk bevat, uit:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

De lijst **Stijl** heeft drie rijen: tekststijlen, leaderstijlen en maatstijlen. Vink je er een uit, dan blijven alleen de ingebouwde stijlen ervan, zoals `Standard`, in het bestand.

- **Eén selectie geldt voor beide formaten.** Wat je uitvinkt, wordt weggelaten, of je nu **JSON exporteren** of **DXF exporteren** klikt.
- **Het vinkje in de kop van een lijst** vinkt de hele lijst aan of uit.
- **De aantallen zijn een momentopname.** Ze worden bij het openen genomen. Sluiten en heropenen ververst ze.
- **De lijst Entity betreft de modelruimte.** Ze telt en filtert alleen entiteiten in de modelruimte. Wat op een lay-out of in een blokdefinitie is getekend, gaat het bestand in, ongeacht wat is aangevinkt.
- **Er wordt niets verwijderd.** Uitvinken vormt alleen het geëxporteerde bestand; de tekening zelf blijft ongemoeid.

**Linear Dimensions** dekt lineaire, uitgelijnde en doorlopende maatvoering: één entiteitstype dat door drie verschillende commando's wordt gemaakt. Straal, diameter en hoek hebben elk hun eigen rij.

Dit maakt een snijbestand eenvoudig. Vink Text, de maatvoeringsrijen, Leaders en Hatches uit, en **DXF exporteren** laat in de modelruimte alleen snijgeometrie over — zie [een DXF voorbereiden voor lasersnijden](/nl/blog/prepare-dxf-for-laser-cutting/).

## Een formaat kiezen

| Formaat | Extensie | Beste voor | Beperkingen |
|---------|----------|-----------|-------------|
| **JSON** *(native)* | `.json` | Werk opslaan om later opnieuw te openen in KulmanLab CAD | Niet compatibel met andere CAD-tools |
| **DXF** | `.dxf` | Delen met FreeCAD, LibreCAD, enz. | Hoeveel behouden blijft, hangt af van het ontvangende programma |

**Wanneer JSON gebruiken:** wanneer u een volledige kopie van uw werk wilt opslaan. JSON is het native formaat van KulmanLab en behoudt elke entiteit exact — inclusief maatvoeringen, leiders, hatches en alle laaggegevens.

**Wanneer DXF gebruiken:** wanneer u de tekening moet overdragen aan iemand die een andere CAD-toepassing gebruikt. Het geëxporteerde bestand gebruikt het AC1032 DXF-formaat en kan worden geopend in de meeste DXF-compatibele tools.

## Wat er per formaat wordt geëxporteerd

### JSON-export

Elk entiteitstype is inbegrepen:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Maatvoeringen (linear, aligned, continued, radius, diameter, hoek)
- Leaders (multileaders)
- Hatches, inclusief hun patroon, schaal, hoek en oorsprong
- Layers en Linetypes
- Lay-outs met hun vensters, en tekst-, verwijslijn- en maatstijlen
- Solids en blokverwijzingen, met de blokken die ze tekenen

### DXF-export

Elk entiteitstype is inbegrepen:

- Lines, Circles, Arcs, Ellipses, Polylines (geëxporteerd als `LWPOLYLINE`), Splines, Points
- Text
- Maatvoeringen (linear, aligned, continued, radius, diameter, hoek)
- Leaders (multileaders)
- Hatches, inclusief hun patroon, schaal, hoek en oorsprong
- Layers en Linetypes
- Layouts, met hun naam, papierformaat en tabvolgorde, alles wat erop getekend is, en hun viewports met schaal en vergrendeling — zodat een layout ongeschonden terugkomt wanneer het bestand opnieuw wordt geopend
- Solids als `SOLID`, en blokverwijzingen als `INSERT` met hun attribuutwaarden; hun blokken worden als blokdefinities geschreven

Het bestand wordt als AC1032-DXF geschreven, zodat een uit KulmanLab geëxporteerde tekening in andere DXF-geschikte gereedschappen met haar annotatie intact opent in plaats van als kale geometrie aan te komen.

Wat elk ontvangend programma er vervolgens mee doet, verschilt nog steeds — DXF-ondersteuning loopt per gereedschap uiteen, en een ouder programma negeert misschien entiteiten die een nieuwer wel leest. Moet een tekening overal identiek ogen, dan legt [Print Manager](../print-manager/) haar in plaats daarvan vast als PDF of afbeelding.

## DXF-eenheden

De lijst **DXF-eenheden** onder de lijsten bepaalt welke eenheid het bestand opgeeft: Millimeter (standaard), Centimeter, Meter, Inch, Voet of Zonder eenheid. De getallen worden precies zo geschreven als getekend; alleen de opgegeven eenheid verandert, en die leest een lasersnijder of een ander CAD-gereedschap om het onderdeel op maat te brengen. De lijst begint elke keer dat Exportbeheer opent bij de rij **Eenheden** in [Opties](../options/); een hier gekozen eenheid geldt alleen voor die export, en de volgende begint weer bij Opties.

## Naam van het geëxporteerde bestand

Het gedownloade bestand krijgt de naam van het huidige tekeningbestand (bijv. `myplan.json`). De extensie verandert overeenkomstig het gekozen formaat. Een tekening die nooit een naam kreeg, wordt geëxporteerd als `drawing.dxf` of `drawing.json`.

## Verschil tussen Export Manager en Print Manager

| Functie | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Uitvoer | Vector bronbestand (.dxf / .json) | Rasterafbeelding (.png / .jpeg / .webp / .pdf) |
| Bewerkbaar in andere tools | Ja (DXF) | Nee |
| Behoudt layers & linetypes | Ja | Nee (plat gerenderd) |
| Legt maatvoeringen & leiders vast | Ja | Ja |

Gebruik **Export Manager** wanneer u een bewerkbaar bestand nodig heeft. Gebruik de [Print Manager](../print-manager/) wanneer u een visuele momentopname nodig heeft.

## Gerelateerde commando's

- [Import](../import/) — open een DXF- of JSON-bestand
- [Print Manager](../print-manager/) — exporteer het canvas als een PNG-, JPEG-, WebP- of PDF-afbeelding
- [File Manager](../file-manager/) — blader door tekeningen die zijn opgeslagen in de browseropslag
