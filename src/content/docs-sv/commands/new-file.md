---
title: New File — Starta en tom ritning i KulmanLab CAD
description: New File-kommandot rensar ritytan och öppnar en ny tom ritning. Ett enkelt filnamn genereras automatiskt och sparas i webbläsarens lagring.
keywords: [ny CAD-fil, ny ritning, tom rityta CAD, skapa ny ritning online, starta ny DXF, KulmanLab ny fil, återställ rityta, rensa ritning]
group: file
order: 2
---

# New File

**New File**-kommandot rensar ritytan och startar en ny tom ritning. Ett unikt filnamn genereras automatiskt.

## Så här skapar du en ny fil

Klicka på verktygsfältsknappen **New File** (ikon med ny sida) i File-panelen. Ritytan rensas omedelbart — inga uppmaningar eller bekräftelsedialoger.

## Vad den nya filen innehåller

En nyskapad fil börjar med:

- **Inga entiteter** på ritytan.
- **Ett standardlager** med namnet `0`, vit färg och linjetypen `Continuous`.
- **En layoutflik**, `layout1`, ett A4-ark med ett visningsfönster.
- Ett **genererat filnamn**, `kulman.dxf` — eller `kulman (2).dxf`, `kulman (3).dxf`, … om det namnet redan är taget.

Aktuellt lager, färg, linjetyp, linjetjocklek och stilar återgår till standard, oavsett vad den förra ritningen använde.

Filen sparas automatiskt i webbläsarens lagring, visas i [File Manager](../file-manager/), och kan [byta namn](../file-manager/#byta-namn-på-en-fil) när som helst.

## Den förra ritningen behålls

Att klicka på **New File** rensar ritytan utan att fråga, men ingenting går förlorat: ritningen du hade öppen är redan sparad i webbläsarens lagring och kan öppnas igen från [File Manager](../file-manager/). För att behålla en kopia utanför webbläsaren, [exportera](../export-manager/) den.

## När du ska använda New File jämfört med Import

| Situation | Rekommenderad åtgärd |
|-----------|-------------------|
| Starta en ritning från grunden | **New File** |
| Öppna en befintlig DXF- eller JSON-fil | [Import](../import/) |
| Kopiera en ritning för att arbeta på en variant | [Exportera](../export-manager/) den aktuella filen, importera sedan kopian med [Import](../import/) |

## Relaterade kommandon

- [Import](../import/) — öppna en befintlig DXF- eller JSON-ritning
- [Export Manager](../export-manager/) — ladda ner ritningen innan du börjar om
- [File Manager](../file-manager/) — återställ en tidigare ritning från webbläsarens lagring
