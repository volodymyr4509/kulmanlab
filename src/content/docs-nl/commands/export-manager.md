---
title: Export Manager — Tekeningen opslaan als DXF of JSON op je computer of in Google Drive
description: "Sla de huidige tekening op als DXF of JSON, op je computer of in je eigen Google Drive, en vink aan welke entiteitstypen en stijlen erin gaan. Beide bevatten geometrie, tekst, maten, leaders, arceringen, solids en blokverwijzingen, plus lagen en lijntypes."
keywords: [DXF exporteren, DXF opslaan in Google Drive, exporteren naar Google Drive, CAD-bestand exporteren, DXF downloaden in browser, DXF online opslaan, JSON CAD exporteren, KulmanLab export, CAD-bestand downloaden, DXF-export, tekening opslaan als bestand, DXF-download]
group: file
order: 6
---

# Export Manager

Het commando `Exportbeheer` slaat de huidige tekening op als **DXF** voor compatibiliteit met andere CAD-gereedschappen of als **JSON** voor volledig getrouwe opslag binnen KulmanLab CAD. Het gaat als download naar je computer, of naar een KulmanLab-map in je eigen [Google Drive](#opslaan-in-google-drive). Eén checklist bepaalt wat er in het bestand komt.

## Zo exporteert u

1. Klik op de **Export**-werkbalkknop (downloadpictogram) in het bestandspaneel, of typ `Exportbeheer` in de terminal.
2. Het venster **Exportbeheer** opent. Links staan de kaarten **Indeling** en **Opslaan in**; rechts, onder **Kies wat je meeneemt**, staat een lijst van de entiteitstypen van de tekening en een lijst van haar stijlen, elke rij met een vinkje en een aantal. Een regel erboven meldt bijvoorbeeld *12 van 12 objecten*.
3. Kies **DXF** of **JSON** onder **Indeling** en controleer de lijst **Eenheden** ernaast.
4. Kies onder **Opslaan in** **Deze computer** of **Google Drive**.
5. Vink uit wat je wilt weglaten. Alles staat om te beginnen aan.
6. Klik op **Exporteren**. Het venster sluit zodra het bestand is gedownload of in Drive is opgeslagen.

Druk op `Escape`, klik op **Annuleren** of het ✕, of klik buiten het venster om het te sluiten zonder te exporteren. Het venster houdt dezelfde grootte, welke indeling of bestemming je ook kiest. **Indeling** en **Opslaan in** worden onthouden voor de volgende keer; een nieuwe bezoeker begint met JSON en Google Drive.

## Kiezen wat er geëxporteerd wordt

De lijst **Object** heeft een rij voor elk type dat de tekening werkelijk bevat, uit:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

De lijst **Stijl** heeft drie rijen: tekststijlen, leaderstijlen en maatstijlen. Vink je er een uit, dan blijven alleen de ingebouwde stijlen ervan, zoals `Standard`, in het bestand.

- **Eén selectie geldt voor beide formaten.** Wat je uitvinkt, wordt weggelaten, of de indeling nu **JSON** of **DXF** is.
- **Het vinkje in de kop van een lijst** vinkt de hele lijst aan of uit.
- **De aantallen zijn een momentopname.** Ze worden bij het openen genomen. Sluiten en heropenen ververst ze.
- **De lijst Entity betreft de modelruimte.** Ze telt en filtert alleen entiteiten in de modelruimte. Wat op een lay-out of in een blokdefinitie is getekend, gaat het bestand in, ongeacht wat is aangevinkt.
- **Er wordt niets verwijderd.** Uitvinken vormt alleen het geëxporteerde bestand; de tekening zelf blijft ongemoeid.

**Linear Dimensions** dekt lineaire, uitgelijnde en doorlopende maatvoering: één entiteitstype dat door drie verschillende commando's wordt gemaakt. Straal, diameter en hoek hebben elk hun eigen rij.

Dit maakt een snijbestand eenvoudig. Vink Text, de maatvoeringsrijen, Leaders en Hatches uit, en exporteren als **DXF** laat in de modelruimte alleen snijgeometrie over — zie [een DXF voorbereiden voor lasersnijden](/nl/blog/prepare-dxf-for-laser-cutting/).

## Een formaat kiezen

De schakelaar **Indeling** bovenaan de linkerkolom kiest het bestandstype voor de ene knop **Exporteren**.


| Formaat | Extensie | Beste voor | Beperkingen |
|---------|----------|-----------|-------------|
| **JSON** *(native)* | `.json` | Werk opslaan om later opnieuw te openen in KulmanLab CAD | Niet compatibel met andere CAD-tools |
| **DXF** | `.dxf` | Delen met FreeCAD, LibreCAD, enz. | Hoeveel behouden blijft, hangt af van het ontvangende programma |

**Wanneer JSON gebruiken:** wanneer u een volledige kopie van uw werk wilt opslaan. JSON is het native formaat van KulmanLab en behoudt elke entiteit exact — inclusief maatvoeringen, leiders, hatches en alle laaggegevens.

**Wanneer DXF gebruiken:** wanneer u de tekening moet overdragen aan iemand die een andere CAD-toepassing gebruikt. Het geëxporteerde bestand gebruikt het AC1032 DXF-formaat en kan worden geopend in de meeste DXF-compatibele tools.

## Opslaan in Google Drive

Kies onder **Opslaan in** **Google Drive** om het bestand in je eigen Drive te zetten in plaats van te downloaden. Een opmerking onder de keuze zegt waar het naartoe gaat.

- **Een KulmanLab-map.** Het bestand komt in een map met de naam KulmanLab in je Drive. KulmanLab vraagt Google alleen om toegang tot bestanden die het zelf opslaat (de toestemming `drive.file`), dus het kan niets anders in je Drive bereiken.
- **Opnieuw opslaan werkt het bestand bij.** Dezelfde tekening nogmaals in dezelfde indeling exporteren overschrijft het Drive-bestand in plaats van een kopie toe te voegen. Een DXF en een JSON van één tekening zijn twee aparte bestanden.
- **Aanmelden.** De eerste keer opent Google een aanmeldvenster dat om die toegang vraagt. Daarna gebruikt KulmanLab de toegang opnieuw zolang die geldig is, zodat je minder vaak wordt gevraagd. Je kunt de toegang op elk moment intrekken in de machtigingen van je Google-account.
- **Als het klaar is.** De terminal meldt *Opgeslagen in Google Drive* met de bestandsnaam.

Als opslaan mislukt, verschijnt er een melding naast **Exporteren** en blijft het venster open zodat je het opnieuw kunt proberen:

| Melding | Wat te doen |
|---|---|
| Toegang tot Google Drive is niet toegestaan | Je hebt het venster van Google gesloten of geweigerd. Exporteer opnieuw en sta toegang toe. |
| Het aanmeldvenster van Google is geblokkeerd | Sta pop-ups toe voor deze site en probeer het opnieuw. |
| Opslaan in Google Drive is mislukt | Controleer je verbinding en probeer het opnieuw. |

Kies in plaats daarvan **Deze computer** en de browser downloadt het bestand, meestal naar de map Downloads, en elke export maakt een nieuw bestand.

:::note Niet overal beschikbaar
Google is vanuit sommige landen niet bereikbaar. Daar is de kaart **Opslaan in** verborgen en downloadt Exportbeheer alleen.
:::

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

## Eenheden

De lijst **Eenheden** onder **Indeling** bepaalt welke eenheid een DXF opgeeft: millimeter (standaard), centimeter, meter, inch, voet of zonder eenheid. De getallen worden precies zo geschreven als getekend; alleen de opgegeven eenheid verandert, en die leest een lasersnijder of een ander CAD-gereedschap om het onderdeel op maat te brengen. Ze wordt ook voor JSON getoond, maar alleen een DXF wordt in een eenheid geschreven.

De lijst begint elke keer dat Exportbeheer opent bij de rij **Eenheden** in [Opties](../options/); een hier gekozen eenheid geldt alleen voor die export, en de volgende begint weer bij Opties.

## Naam van het geëxporteerde bestand

Het bestand krijgt de naam van het huidige tekeningbestand (bijv. `myplan.json`). De extensie verandert overeenkomstig het gekozen formaat, of het nu wordt gedownload of in Drive opgeslagen. Een tekening die nooit een naam kreeg, wordt geëxporteerd als `drawing.dxf` of `drawing.json`.

## Verschil tussen Export Manager en Print Manager

| Functie | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Uitvoer | Vector bronbestand (.dxf / .json) | Rasterafbeelding (.png / .jpeg / .webp / .pdf) |
| Bewerkbaar in andere tools | Ja (DXF) | Nee |
| Behoudt layers & linetypes | Ja | Nee (plat gerenderd) |
| Legt maatvoeringen & leiders vast | Ja | Ja |

Gebruik **Export Manager** wanneer u een bewerkbaar bestand nodig heeft. Gebruik de [Print Manager](../print-manager/) wanneer u een visuele momentopname nodig heeft.

## Gerelateerde commando's

- [Import](../import/) — open een DXF- of JSON-bestand, vanaf je computer of uit Google Drive
- [Share](../share/) — maak een link die een kopie van de tekening opent
- [Print Manager](../print-manager/) — exporteer het canvas als een PNG-, JPEG-, WebP- of PDF-afbeelding
- [File Manager](../file-manager/) — blader door tekeningen die zijn opgeslagen in de browseropslag
