---
title: LayerUnfreezeAll — I-unfreeze ang Lahat ng Layer sa KulmanLab CAD
description: Nililinis ng LayerUnfreezeAll command ang frozen flag sa bawat layer sa drawing nang isang hakbang lang.
keywords: [layer unfreeze, i-unfreeze ang lahat ng layers CAD, kulmanlab layer management]
group: layer
order: 5
---

# LayerUnfreezeAll

Nililinis ng `TunawinLahatLayer` command ang frozen flag sa **bawat layer** sa drawing nang instant. Walang kailangang selection o confirmation — tumatakbo at natatapos ito nang isang hakbang lang.

## Paggamit

I-type ang `TunawinLahatLayer` sa terminal o i-click ang **Tunawin ang lahat ng layer** toolbar button (sun icon). Agad na nagiging visible ang lahat ng frozen layer.

## Kailan Gagamitin

Karaniwang ginagamit pagkatapos ng [LayerIsolate](../layer-isolate/) para ibalik ang lahat ng layer sa normal nilang visible state.

## Detalye ng Pag-uugali

- Naaaplay sa lahat ng layer anuman ang kasalukuyang state nila.
- Hindi naaapektuhan ang locked o plot flags — ang frozen flag lang ang nagbabago.
- Agad na natatapos ang command nang walang prompts.
