---
title: Import — Öppna DXF- eller JSON-filer i KulmanLab CAD
description: "Använd kommandot Import för att öppna DXF- eller KulmanLab JSON-filer i KulmanLab CAD. Stöder linjer, cirklar, bågar, ellipser, polylinjer, splines, punkter, text, mått, ledare, skrafferingar, solider och blockreferenser."
keywords: [importera DXF-fil, öppna DXF i webbläsaren, importera CAD-fil online, öppna DXF-fil, DXF-visare webbläsare, importera JSON CAD, KulmanLab import, gratis CAD DXF-visare, ladda ritning, DXF till webbläsaren]
group: file
order: 1
---

# Import

**Import**-kommandot laddar en befintlig ritning från ditt lokala filsystem till KulmanLab CAD. Både standardformatet **DXF** och KulmanLabs eget **JSON**-format stöds.

## Så här importerar du en fil

1. Klicka på verktygsfältsknappen **Import** (mappikon) i File-panelen högst upp på skärmen.
2. Webbläsarens filväljare öppnas. Navigera till din ritningsfil och välj den.
3. Ritningen laddas in på ritytan och vyporten anpassas automatiskt efter alla entiteter. För stora filer sveper en stapel under verktygsfältet tills ritningen visas.

Alternativt kan du dra och släppa en fil direkt på ritytan.

## Filformat som stöds

| Format | Filändelse | När det ska användas |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Ritningar från FreeCAD, LibreCAD eller andra CAD-verktyg |
| **JSON** *(nativt)* | `.json` | Ritningar som tidigare sparats från KulmanLab CAD — full trohet |

## Vad som importeras från DXF

KulmanLab tolkar följande DXF-entitetstyper:

| Entitetstyp | DXF-kod | Anteckningar |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygon- och polyface-nät hoppas över |
| Spline | `SPLINE` | |
| Punkt | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Läses som en multiledare utan egen text; anteckningen bredvid läses som text |
| Hatch | `HATCH` | Mönstrets namn, skala och vinkel läses; ett namn som inte finns i ditt mönsterbibliotek faller tillbaka till ANSI31. Se [Hatch](../hatch/) |
| Block Reference | `INSERT` | Ritas som filen sparade den: attributvärden visas, entiteter som ett dynamiskt blocks tillstånd döljer utelämnas |
| Solid | `SOLID` | En platt fyllning med tre eller fyra hörn, som de svarta fälten i en skalstock |

Lagerdefinitioner linjetypstabeller samt text-, ledarlinje- och måttstilar importeras också från DXF-filen när de finns.

Layouter följer också med, var och en med sin egen pappersstorlek, sina visningsfönster och entiteter, och flikarna öppnas i filens egen ordning. Det som är ritat på en layout — en titelruta, en ram, anteckningar — stannar på den layouten i stället för att hamna i modellrymden.

Entiteter som använder DXF-typer som inte stöds hoppas över — resten av ritningen laddas ändå in, och terminalen listar varje överhoppad typ med antal.

## Filnamn och lagring

Den importerade filen behåller sitt ursprungliga namn. Om det namnet redan används av en annan sparad ritning läggs ett Finder/Explorer-liknande suffix till automatiskt (`myplan (2)`, `myplan (3)`, …) så att den befintliga posten aldrig skrivs över. Du kan byta namn på filen efteråt från [File Manager](../file-manager/#byta-namn-på-en-fil).

Ritningen sparas automatiskt i webbläsarens lagring (IndexedDB) efter importen, så den visas i panelen [File Manager](../file-manager/) och överlever sidladdningar.

## Vad som händer med den aktuella ritningen

Import ersätter den aktuella ritytan. Det finns ingen sammanslagning eller tillägg. Ritningen du hade öppen är redan sparad i webbläsarens lagring och kan öppnas igen från [File Manager](../file-manager/).

## Vid uppstart

KulmanLab öppnar automatiskt den senast redigerade filen när sidan laddas. Om inga sparade filer finns laddas en standardritning som exempel.

## Felsökning

| Problem | Trolig orsak | Åtgärd |
|---------|-------------|-----|
| Ritytan är tom efter import | Filen innehåller bara entitetstyper som inte läses | De hoppas över — terminalen listar varje överhoppad typ med antal, till exempel `Could not read 3DFACE: 12`. En fil som inte alls är en giltig ritning rapporterar `Could not read <file>: not a valid drawing file` |
| Import-knappen gör ingenting | Webbläsaren blockerade filväljaren | Klicka på knappen en gång till — vissa webbläsare kräver en ny användargest |
| Dimensioner ser fel ut | DXF från ett verktyg som skriver icke-standardiserad dimensionsgeometri | Exportera på nytt från källprogrammet med en aktuell DXF-version |

## Relaterade kommandon

- [Export Manager](../export-manager/) — ladda ner den aktuella ritningen som DXF eller JSON
- [File Manager](../file-manager/) — bläddra bland och återställ ritningar sparade i webbläsaren
- [New File](../new-file/) — starta en tom ritning
