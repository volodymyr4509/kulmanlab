---
title: Raster & Snap — Tekeningen uitlijnen op een regelmatig raster
description: De Raster- en Snap-schakelaars in KulmanLab CAD tonen een referentieraster op het canvas en vergrendelen de cursorbeweging op rasterpunten. De rasterafstand past zich automatisch aan het huidige zoomniveau aan, zodat altijd ronde modelwaarden worden getoond.
keywords: [CAD raster, snappen naar raster, rasterafstand, tekenhulpmiddelen, kulmanlab, rasterpunten, orthogonaal snappen]
group: interface
order: 1
---

# Raster & Snap

Twee schakelknoppen in de bedieningsbalk laten u een referentieraster tonen en de cursor vergrendelen op de snijpunten ervan tijdens het tekenen.

| Knop | Functie |
|--------|-------------|
| **Raster** (*Raster tonen*) | Toont een lijnraster op het canvas |
| **Snap** (*Op raster snappen*) | Vergrendelt de cursor op het dichtstbijzijnde rasterpunt wanneer er geen geometrie-snap van toepassing is, en toont die punten als stippen |

De twee schakelaars zijn onafhankelijk: u kunt het raster tonen zonder te snappen, of snappen met Raster uit. Zolang Snap aan staat, worden de stippen hoe dan ook getoond.

## Raster en snap inschakelen

Klik op de knop **Raster tonen** of **Op raster snappen** in de besturingsbalk (de knoppen zijn tekens; houd de muis erboven om de naam te zien). De actieve status wordt gemarkeerd. Instellingen worden bewaard tussen sessies. **Raster** staat in het begin aan en **Snap** uit. Beide staan ook in de groep **Raster** van het venster [Tekeninstellingen](../../commands/object-snap-settings/), waar ook de objectsnaps worden behandeld — inclusief de schakelaar **Objectsnap**, **F3**.

Wanneer **Snap** is ingeschakeld, schakelt het raster automatisch over van lijnen naar **punten** — de punten markeren de exacte posities waarop de cursor zal snappen.

## Adaptieve rasterafstand

De rasterafstand past zich automatisch aan wanneer u zoomt, zodat rasterlijnen altijd een comfortabele afstand op het scherm hebben (~40 px). De stap is altijd een "mooi" getal — een veelvoud van 1, 2 of 5 bij elke macht van tien:

| Voorbeeld zoom / modelschaal | Rasterstap |
|---------------------------|-----------|
| Uitgezoomd (groot gebied) | 100, 500, 1000 … |
| Gemiddelde zoom | 10, 20, 50 … |
| Ingezoomd (fijn detail) | 1, 2, 5 … |
| Zeer dichtbij | 0,1, 0,2, 0,5 … |

Dit betekent dat elk snappunt terechtkomt op een ronde coördinaat in de modelruimte — er accumuleren geen floating-point afwijkingen.

## Snapprioriteit

**Snaps naar de tekening hebben altijd voorrang op het raster.** De cursor snapt alleen naar een rasterpunt wanneer deze niet in de buurt is van een geometrie-snapkandidaat (eindpunt, middelpunt, centrum, snijpunt of een objectsnap die je hebt aangezet, zoals raaklijn of loodrecht). Een rastersnap wordt gemarkeerd met een plusteken in accentkleur, snaps naar de tekening zijn groen.

Dit betekent dat u kunt tekenen met snappen-naar-raster ingeschakeld en toch precies kunt snappen naar bestaande geometrie wanneer de cursor er dichtbij genoeg langs komt. Het raster is een terugvaloptie, geen overschrijving.

## Layoutmodus

- **Modelruimte** — punten of lijnen vullen het volledige zichtbare canvasgebied.
- **Layout(papier)ruimte** — met Snap aan bedekken stippen de papierrechthoek, met afstand en snap in papiereenheden. Met alleen Raster aan heeft het papier zelf geen raster.
- **Vensters** — met Raster aan en Snap uit toont elk venster rasterlijnen in modelcoördinaten op de schaal van het venster.

## Typische workflow

1. Schakel **Raster** en **Snap** in voordat u begint met een tekening die regelmatige afstand vereist.
2. Zoom naar het niveau waarop de rasterstap overeenkomt met uw gewenste increment (bijv. zoom totdat de punten 10 eenheden uit elkaar liggen).
3. Teken — de cursor snapt automatisch naar rasterpunten. Bestaande geometrie snapt nog steeds normaal wanneer u er dichtbij bent.
4. Schakel **Snap** uit wanneer u vrije cursorbeweging nodig heeft of alleen naar geometrie wilt snappen.
