---
title: Import — Åpne DXF- eller JSON-filer fra datamaskinen eller Google Disk
description: "Bruk kommandoen Import for å åpne DXF- eller KulmanLab JSON-filer fra datamaskinen din eller Google Disk i KulmanLab CAD. Støtter linjer, sirkler, buer, ellipser, polylinjer, splines, punkter, tekst, mål, ledere, skravurer, solider og blokkreferanser."
keywords: [importer DXF-fil, importer fra Google Drive, åpne DXF i nettleser, importer CAD-fil online, åpne DXF-fil, DXF-visning nettleser, importer JSON CAD, KulmanLab import, gratis CAD DXF-visning, last inn tegning, DXF til nettleser]
group: file
order: 1
---

# Import

Kommandoen **Import** laster en eksisterende tegning inn i KulmanLab CAD, fra datamaskinen din eller fra Google Disk. Både standard **DXF**-formatet og KulmanLabs eget **JSON**-format støttes.

## Slik importerer du en fil

1. Klikk på **Import**-knappen (mappeikon) i File-panelet øverst på skjermen. En liten meny åpnes med to valg: **Fra denne datamaskinen** og **Fra Google Disk**.
2. Velg **Fra denne datamaskinen**, eller skriv `Importer` i terminalen. Nettleserens filvelger åpnes. Naviger til tegnefilen din og velg den.
3. Tegningen lastes inn på lerretet, og viewporten tilpasser alle entiteter automatisk. For store filer sveiper en stolpe under verktøylinjen til tegningen vises.

Alternativt kan du dra og slippe en fil direkte på lerretet.

## Importere fra Google Disk

Velg **Fra Google Disk** i Import-menyen, eller skriv `GoogleDiskImport` i terminalen.

1. Første gang åpner Google et påloggingsvindu som ber om tilgang. KulmanLab ber bare om filene det selv åpner eller lagrer, aldri resten av Disken din.
2. Googles egen filvelger viser DXF- og JSON-filene i **My Drive** og **Shared with me**. Velg en.
3. Filen lastes ned og importeres akkurat som en fil fra datamaskinen din — samme formater, samme navngiving, samme innlastingsstolpe. Originalen i Disk blir bare lest, aldri endret.

En DXF som Disk lagrer under en generisk filtype, vises ikke i listen; last den ned og importer den **fra denne datamaskinen** i stedet.

Mislykkes importen, sier terminalen hvorfor: *Kunne ikke åpne filen fra Google Disk — sjekk tilkoblingen og prøv igjen*, eller *Den filen finnes ikke lenger i Google Disk* når den er flyttet eller slettet. Der Google ikke kan nås, hopper Import-knappen over menyen og går rett til filvelgeren.

## Støttede filformater

| Format | Filtype | Når du bør bruke det |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Tegninger fra FreeCAD, LibreCAD eller andre CAD-verktøy |
| **JSON** *(native)* | `.json` | Tegninger tidligere lagret fra KulmanLab CAD — full nøyaktighet |

## Hva som importeres fra DXF

KulmanLab tolker følgende DXF-entitetstyper:

| Entitetstype | DXF-kode | Merknader |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygon- og polyface-masker hoppes over |
| Spline | `SPLINE` | |
| Punkt | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Leses som en multileder uten egen tekst; merknaden ved siden av leses som tekst |
| Hatch | `HATCH` | Mønsterets navn, skalering og vinkel leses; et navn som ikke finnes i mønsterbiblioteket ditt, faller tilbake til ANSI31. Se [Hatch](../hatch/) |
| Block Reference | `INSERT` | Tegnes slik filen lagret den: attributtverdier vises, entiteter som tilstanden til en dynamisk blokk skjuler, utelates |
| Solid | `SOLID` | En flat fylling med tre eller fire hjørner, som de svarte feltene i en målestokk |

Lagdefinisjoner, linetype-tabeller og tekst-, henvisnings- og målstiler importeres også fra DXF-filen når de finnes.

Layouter følger også med, hver med sin egen papirstørrelse, sine visningsvinduer og entiteter, og fanene åpnes i filens egen rekkefølge. Det som er tegnet på en layout — et tittelfelt, en ramme, notater — blir på den layouten i stedet for å havne i modellrommet.

Entiteter som bruker DXF-typer som ikke støttes, hoppes over — resten av tegningen lastes fortsatt inn, og terminalen lister hver hoppet over type med antall.

## Filnavngivning og lagring

Den importerte filen beholder sitt opprinnelige navn. Hvis navnet allerede er i bruk av en annen lagret tegning, legges det automatisk til et Finder/Explorer-stil suffiks (`myplan (2)`, `myplan (3)`, …) slik at den eksisterende oppføringen aldri overskrives. Du kan omdøpe filen i etterkant fra [File Manager](../file-manager/#omdøpe-en-fil).

Tegningen lagres automatisk til nettleserlagring (IndexedDB) etter import, slik at den vises i [File Manager](../file-manager/)-panelet og overlever sideinnlastinger. Hvis nettleseren ikke kan lagre den (lagringen er full eller blokkert), advarer terminalen én gang om at endringene dine går tapt når fanen lukkes, og ber deg eksportere tegningen for å beholde arbeidet ditt.

## Hva som skjer med gjeldende tegning

Import erstatter gjeldende lerret. Det finnes ingen sammenslåing eller tillegg. Tegningen du hadde åpen, er allerede lagret i nettleserlagringen og kan åpnes igjen fra [File Manager](../file-manager/).

## Ved oppstart

KulmanLab åpner automatisk den sist redigerte filen på nytt når siden lastes inn. Hvis ingen lagrede filer finnes, lastes en standard eksempeltegning inn.

## Feilsøking

| Problem | Sannsynlig årsak | Løsning |
|---------|-------------|-----|
| Lerretet er tomt etter import | Filen inneholder bare entitetstyper som ikke leses | De hoppes over — terminalen lister hver hoppet over type med antall, for eksempel `Could not read 3DFACE: 12`. En fil som slett ikke er en gyldig tegning, melder `Could not read <file>: not a valid drawing file` |
| Import-knappen gjør ingenting | Nettleseren blokkerte filvelgeren | Klikk knappen én gang til; noen nettlesere krever en ny brukerhandling |
| Mål ser feil ut | DXF fra et verktøy som skriver ikke-standard mål-geometri | Eksporter på nytt fra kildeapplikasjonen med en nyere DXF-versjon |

## Relaterte kommandoer

- [Export Manager](../export-manager/) — lagre gjeldende tegning som DXF eller JSON, på datamaskinen din eller i Google Disk
- [Share](../share/) — send en lenke som åpner en kopi av tegningen
- [File Manager](../file-manager/) — bla gjennom og gjenopprett tegninger lagret i nettleseren
- [New File](../new-file/) — start en tom tegning
