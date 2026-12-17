---
title: Import — Åbn DXF- eller JSON-filer i KulmanLab CAD
description: "Brug kommandoen Import til at åbne DXF- eller KulmanLab JSON-filer i KulmanLab CAD. Understøtter linjer, cirkler, buer, ellipser, polylinjer, splines, punkter, tekst, mål, ledere, skraveringer, solider og blokreferencer."
keywords: [importér DXF-fil, åbn DXF i browser, importér CAD-fil online, åbn DXF-fil, DXF-visning browser, importér JSON CAD, KulmanLab import, gratis CAD DXF-visning, indlæs tegning, DXF til browser]
group: file
order: 1
---

# Import

Kommandoen **Import** indlæser en eksisterende tegning fra dit lokale filsystem i KulmanLab CAD. Både standard **DXF**-formatet og KulmanLabs eget **JSON**-format understøttes.

## Sådan importerer du en fil

1. Klik på **Import**-knappen (mappeikon) i File-panelet øverst på skærmen.
2. Din browsers filvælger åbnes. Navigér til din tegnefil og vælg den.
3. Tegningen indlæses på lærredet, og viewporten tilpasser automatisk alle entiteter. Ved store filer løber en bjælke under værktøjslinjen, indtil tegningen vises.

Alternativt kan du trække og slippe en fil direkte på lærredet.

## Understøttede filformater

| Format | Filtype | Hvornår du bør bruge det |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Tegninger fra FreeCAD, LibreCAD eller andre CAD-værktøjer |
| **JSON** *(native)* | `.json` | Tegninger tidligere gemt fra KulmanLab CAD — fuld nøjagtighed |

## Hvad der importeres fra DXF

KulmanLab fortolker følgende DXF-entitetstyper:

| Entitetstype | DXF-kode | Bemærkninger |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygon- og polyface-net springes over |
| Spline | `SPLINE` | |
| Punkt | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Læses som en multileder uden egen tekst; anmærkningen ved siden af læses som tekst |
| Hatch | `HATCH` | Mønsterets navn, skalering og vinkel læses; et navn, der ikke er i dit mønsterbibliotek, falder tilbage til ANSI31. Se [Hatch](../hatch/) |
| Block Reference | `INSERT` | Tegnes, som filen gemte den: attributværdier vises, entiteter som en dynamisk bloks tilstand skjuler, udelades |
| Solid | `SOLID` | En flad udfyldning med tre eller fire hjørner, som de sorte felter i en målestoksbjælke |

Lagdefinitioner, linetype-tabeller og tekst-, ledelinje- og målstile importeres også fra DXF-filen, når de findes.

Layouts kommer også med, hver med sin egen papirstørrelse, sine viewports og entiteter, og fanerne åbnes i filens egen rækkefølge. Det, der er tegnet på et layout — et tegningshoved, en ramme, noter — bliver på det layout i stedet for at havne i modelrummet.

Entiteter der bruger DXF-typer der ikke understøttes, springes over — resten af tegningen indlæses stadig, og terminalen viser hver sprunget type med et antal.

## Filnavngivning og lagring

Den importerede fil beholder sit oprindelige navn. Hvis navnet allerede bruges af en anden gemt tegning, tilføjes automatisk et suffiks i Finder/Explorer-stil (`myplan (2)`, `myplan (3)`, …), så den eksisterende post aldrig overskrives. Du kan omdøbe filen bagefter fra [File Manager](../file-manager/#omdøbning-af-en-fil).

Tegningen gemmes automatisk i browserlagring (IndexedDB) efter import, så den vises i [File Manager](../file-manager/)-panelet og overlever sideindlæsninger.

## Hvad der sker med den aktuelle tegning

Import erstatter det aktuelle lærred. Der er ingen sammenlægning eller tilføjelse. Den tegning, du havde åben, er allerede gemt i browserens lager og kan åbnes igen fra [File Manager](../file-manager/).

## Ved opstart

KulmanLab genåbner automatisk den senest redigerede fil, når siden indlæses. Hvis ingen gemte filer findes, indlæses en standard eksempeltegning.

## Fejlfinding

| Problem | Sandsynlig årsag | Løsning |
|---------|-------------|-----|
| Lærredet er tomt efter import | Filen indeholder kun entitetstyper, der ikke læses | De springes over — terminalen viser hver sprunget type med et antal, for eksempel `Kunne ikke læse 3DFACE: 12`. En fil, der slet ikke er en gyldig tegning, giver `Kunne ikke læse <file>: ikke en gyldig tegningsfil` |
| Import-knappen gør ingenting | Browseren blokerede filvælgeren | Klik knappen én gang til; nogle browsere kræver en ny brugerhandling |
| Mål ser forkerte ud | DXF fra et værktøj der skriver ikke-standard mål-geometri | Genexportér fra kildeapplikationen med en nyere DXF-version |

## Relaterede kommandoer

- [Export Manager](../export-manager/) — download den aktuelle tegning som DXF eller JSON
- [File Manager](../file-manager/) — gennemse og gendan tegninger gemt i browseren
- [New File](../new-file/) — start en tom tegning
