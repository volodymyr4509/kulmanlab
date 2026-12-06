---
title: "Zoom In-kommandot — Förstora vyporten med 1,5× per steg"
description: "Zoom In-kommandot multiplicerar den aktuella zoomnivån med 1,5× och avslutas omedelbart. Centreras på vyportens mittpunkt. Zoomar in upp till 10 000×. Använd scrollhjulet för att zooma mot markören istället."
keywords: [CAD zooma in, förstora vyport, zoom-kommando CAD, "1,5x zoomsteg", kulmanlab]
group: navigate
order: 2
---

# Zoom In

`ZoomaIn`-kommandot multiplicerar den aktuella zoomnivån med **1,5×** och avslutas omedelbart, centrerat på vyportens mittpunkt. Det zoomar mot skärmens centrum istället för markören, i ett mycket större steg än ett klick på scrollhjulet.

## Zooma in

Klicka på **Zoom In**-knappen i verktygsfältet eller skriv `ZoomaIn` i terminalen. Zoomen appliceras omedelbart och kommandot avslutas — inget klick på ritytan krävs.

## Så fungerar 1,5×-steget

| Aktuell zoom | Efter en Zoom In |
|-------------|------------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6 667× | 10 000× (maxgräns) |

Zoomnivån visas alltid i ritytans **nedre högra hörn** bredvid `zoom`-etiketten. Den övre gränsen är **10 000×**; ytterligare steg gör ingenting, och zoomvärdet blir rött där tills zoomen rör sig bort från gränsen.

## Zoom in i verktygsfältet jämfört med scrollhjulet

| | Zoom In-knapp | Scrollhjul |
|---|--------------|-------------|
| Zoomcentrum | Vyportens mittpunkt | Markörens position |
| Stegstorlek | 1,5× per klick | ~1,03× per klick med en vanlig mus |
| Aktivering krävs | Nej | Nej — fungerar alltid |
| Bäst för | Grov navigering | Precis, markörriktad zoom |

## Snabbreferens tangentbord

Det finns inga tangentbordsgenvägar för det här kommandot. Använd scrollhjulet istället — det fungerar när som helst utan att aktivera något kommando.

## Relaterade vykommandon

| Kommando | Vad det gör |
|---------|-------------|
| [Zoom Out](../zoom-out/) | Dividerar zoomen med 1,5× per steg |
| [Fit](../fit/) | Återställer zoomen så alla entiteter visas |
| [Pan](../pan/) | Förskjuter vyporten utan att zooma |
