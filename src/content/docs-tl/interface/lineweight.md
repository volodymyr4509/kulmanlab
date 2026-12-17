---
title: Lineweight Toolbar Picker — Kontrolin ang Stroke Width
description: Itinatakda ng lineweight picker sa toolbar ng KulmanLab CAD ang stroke width na ilalapat sa lahat ng bagong guhit na entity. Suportado ang standard na DXF lineweight values mula 0.00 mm hanggang 2.11 mm kasama ang ByLayer at Default na mode.
keywords: [CAD lineweight, stroke width, lapad ng linya, DXF lineweight, ByLayer lineweight, kulmanlab]
group: interface
order: 5
---

# Lineweight

Kinokontrol ng **lineweight** chip sa toolbar ang stroke width na naka-assign sa bawat bagong entity na iginuguhit mo. I-click ito para buksan ang picker dropdown.

## Mga Opsyon

| Value | Kahulugan |
|-------|---------|
| **From Layer** | Namamana ng entity ang lineweight na naka-define sa layer nito. Ang aktwal na width na ipinapakita ay depende sa setting ng layer. |
| **Default** | Gumagamit ng default na lapad ng application — manipis na linya (1 px). Hindi ginagamit ang lineweight ng layer. |
| **0.00 mm – 2.11 mm** | Isang explicit na fixed width. Dala ng entity ang value na ito anuman ang lineweight ng layer nito. |

Available ang standard na DXF lineweight values: 0.00, 0.05, 0.09, 0.13, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35, 0.40, 0.50, 0.53, 0.60, 0.70, 0.80, 0.90, 1.00, 1.06, 1.20, 1.40, 1.58, 2.00, at 2.11 mm.

## Paano Ito Nalalapat

Ang napiling lineweight ay nalalapat sa bawat entity na ginawa pagkatapos ng pagbabago. Hindi nito retroactive na naaapektuhan ang mga umiiral nang entity.

Para baguhin ang lineweight ng mga umiiral na entity, piliin ang mga ito at i-edit ang **Lineweight** field sa properties panel, o gamitin ang [MatchProperties](../../commands/match-properties/) para kopyahin ito mula sa ibang entity.

## Rendering

Nire-render ang mga lineweight sa scale na **3.78 px bawat mm** (96 dpi). Humigit-kumulang 1 px sa screen ang 0.25 mm na linya; mga 4 px ang 1.00 mm. Ang 0.00 mm ay iginuguhit bilang 0.5 px na hairline, at ang **Default** bilang 1 px. Kapag naka-off ang **Ipakita ang kapal ng linya** (`LWT`) sa control bar, manipis ang guhit ng bawat linya.

## DXF Compatibility

Iniimbak ang mga lineweight bilang buong numero sa sandaang bahagi ng milimetro (hal. 25 = 0.25 mm) sa DXF `LWPOLYLINE`, `LINE`, `CIRCLE` at iba pang record. Ang entity na **Mula sa layer** ay isinusulat nang walang lineweight code, na binabasa ng DXF bilang ByLayer, at ang **Default** ay isinusulat bilang `-3`. Naibabalik ang mga file nang walang nawawala sa alinmang DXF-compatible na application.
