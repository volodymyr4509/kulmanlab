---
title: Import — DXF- of JSON-bestanden Openen vanaf uw computer of uit Google Drive
description: "Gebruik de opdracht Import om DXF- of KulmanLab JSON-bestanden vanaf uw computer of uit Google Drive te openen in KulmanLab CAD. Ondersteunt lijnen, cirkels, bogen, ellipsen, polylijnen, splines, punten, tekst, maten, leaders, arceringen, solids en blokverwijzingen."
keywords: [DXF-bestand importeren, importeren uit Google Drive, DXF openen in browser, CAD-bestand online importeren, DXF-bestand openen, DXF-viewer browser, JSON CAD importeren, KulmanLab import, gratis CAD DXF-viewer, tekening laden, DXF naar browser]
group: file
order: 1
---

# Import

Het **Import**-commando laadt een bestaande tekening in KulmanLab CAD, vanaf uw computer of uit uw Google Drive. Zowel het standaard **DXF**-formaat als KulmanLab's eigen **JSON**-formaat worden ondersteund.

## Een bestand importeren

1. Klik op de werkbalkknop **Import** (mapicoon) in het Bestand-paneel bovenaan het scherm. Er opent een klein menu met twee items: **Vanaf deze computer** en **Uit Google Drive**.
2. Kies **Vanaf deze computer**, of typ `Importeren` in de terminal. De bestandskiezer van uw browser opent. Navigeer naar uw tekenbestand en selecteer het.
3. De tekening laadt op het canvas en de viewport past zich automatisch aan alle entiteiten aan. Bij grote bestanden loopt er een balk onder de werkbalk heen en weer totdat de tekening verschijnt.

U kunt ook een bestand rechtstreeks naar het canvas slepen en neerzetten.

## Importeren uit Google Drive

Kies **Uit Google Drive** in het Import-menu, of typ `GoogleDriveImport` in de terminal.

1. De eerste keer opent Google een aanmeldvenster dat om toegang vraagt. KulmanLab vraagt alleen om de bestanden die het zelf opent of opslaat, nooit om de rest van uw Drive.
2. De eigen bestandskiezer van Google toont de DXF- en JSON-bestanden in **My Drive** en **Shared with me**. Kies er een.
3. Het bestand wordt gedownload en geïmporteerd precies als een bestand van uw computer — dezelfde formaten, dezelfde naamgeving, dezelfde laadbalk. Het origineel in Drive wordt alleen gelezen, nooit gewijzigd.

Een DXF die Drive onder een algemeen bestandstype bewaart, wordt niet getoond; download het en importeer het **vanaf deze computer**.

Als het importeren mislukt, zegt de terminal waarom: *Het bestand kon niet uit Google Drive worden geopend — controleer je verbinding en probeer het opnieuw*, of *Dat bestand staat niet meer in Google Drive* wanneer het is verplaatst of verwijderd. Waar Google niet bereikbaar is, slaat de knop Import het menu over en gaat meteen naar de bestandskiezer.

## Ondersteunde bestandsformaten

| Formaat | Extensie | Wanneer te gebruiken |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Tekeningen uit FreeCAD, LibreCAD of andere CAD-tools |
| **JSON** *(native)* | `.json` | Tekeningen eerder opgeslagen vanuit KulmanLab CAD — volledige getrouwheid |

## Wat wordt geïmporteerd uit DXF

KulmanLab verwerkt de volgende DXF-entiteitstypen:

| Entiteitstype | DXF-code | Opmerkingen |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygoon- en polyface-meshes worden overgeslagen |
| Spline | `SPLINE` | |
| Punt | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Gelezen als multileader zonder eigen tekst; de annotatie ernaast wordt als tekst gelezen |
| Hatch | `HATCH` | Naam, schaal en hoek van het patroon worden gelezen; een naam die niet in uw patroonbibliotheek staat, valt terug op ANSI31. Zie [Hatch](../hatch/) |
| Block Reference | `INSERT` | Getekend zoals het bestand haar opsloeg: attribuutwaarden zichtbaar, entiteiten die de toestand van een dynamisch blok verbergt weggelaten |
| Solid | `SOLID` | Vlakke vulling met drie of vier hoeken, zoals de zwarte vakken van een schaalbalk |

Laagdefinities, lijntypetabellen en tekst-, verwijslijn- en maatstijlen worden ook geïmporteerd uit het DXF-bestand, indien aanwezig.

Ook layouts worden ingelezen, elk met een eigen papierformaat, eigen viewports en entiteiten, en hun tabbladen openen in de volgorde van het bestand. Wat op een layout is getekend — een titelblok, een kader, notities — blijft op die layout in plaats van in de modelruimte te belanden.

Entiteiten die niet-ondersteunde DXF-typen gebruiken, worden overgeslagen — de rest van de tekening laadt nog steeds, en de terminal toont elk overgeslagen type met een aantal.

## Bestandsnaamgeving en opslag

Het geïmporteerde bestand behoudt zijn oorspronkelijke naam. Als die naam al door een ander opgeslagen tekening wordt gebruikt, wordt automatisch een achtervoegsel in Finder/Verkenner-stijl toegevoegd (`myplan (2)`, `myplan (3)`, …), zodat de bestaande vermelding nooit wordt overschreven. U kunt het bestand achteraf hernoemen via [File Manager](../file-manager/#een-bestand-hernoemen).

De tekening wordt na het importeren automatisch opgeslagen in de browseropslag (IndexedDB), zodat deze verschijnt in het paneel [File Manager](../file-manager/) en paginaherladingen overleeft. Kan de browser de tekening niet opslaan (de opslag is vol of geblokkeerd), dan waarschuwt de terminal eenmalig dat uw wijzigingen verloren gaan zodra het tabblad sluit, en dat u de tekening moet exporteren om uw werk te bewaren.

## Wat er met de huidige tekening gebeurt

Importeren vervangt het huidige canvas. Er is geen samenvoegen of toevoegen. De tekening die u open had, is al in de browseropslag bewaard en kan opnieuw worden geopend vanuit de [File Manager](../file-manager/).

## Bij het opstarten

KulmanLab opent automatisch het meest recent bewerkte bestand opnieuw wanneer de pagina laadt. Als er geen opgeslagen bestanden bestaan, wordt een standaard voorbeeldtekening geladen.

## Probleemoplossing

| Probleem | Waarschijnlijke oorzaak | Oplossing |
|---------|-------------|-----|
| Canvas is leeg na import | Het bestand bevat alleen entiteitstypen die niet worden gelezen | Die worden overgeslagen — de terminal toont elk overgeslagen type met een aantal, bijvoorbeeld `Kon 3DFACE niet lezen: 12`. Een bestand dat helemaal geen geldige tekening is, meldt `Kon <file> niet lezen: geen geldig tekeningbestand` |
| Import-knop doet niets | Browser heeft de bestandskiezer geblokkeerd | Klik nogmaals op de knop; sommige browsers vereisen een nieuwe gebruikersactie |
| Maatvoering ziet er verkeerd uit | DXF van een tool die niet-standaard maatvoeringsgeometrie schrijft | Exporteer opnieuw vanuit de bronapplicatie met een actuele DXF-versie |

## Gerelateerde commando's

- [Export Manager](../export-manager/) — sla de huidige tekening op als DXF of JSON, op uw computer of in Google Drive
- [Share](../share/) — stuur een link die een kopie van de tekening opent
- [File Manager](../file-manager/) — blader door en herstel tekeningen die in de browser zijn opgeslagen
- [New File](../new-file/) — start een lege tekening
