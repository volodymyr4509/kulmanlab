---
title: Match Properties — Kopyahin ang Entity Properties
description: Kinokopya ng MatchProperties command ang kulay, layer, at iba pang shared properties mula sa source entity patungo sa isa o higit pang target entities. Nagta-match ng properties sa parehong paraan tulad ng ginagawa ng desktop CAD tools.
keywords: [match properties CAD, kopyahin ang entity properties, MATCHPROP, i-match ang layer color, transfer properties, kulmanlab match properties, paint properties, kopyahin ang layer CAD]
group: style
order: 1
---

# Match Properties

Kinokopya ng `ItugmaKatangian` command ang **visual at layer properties** mula sa source entity patungo sa isa o higit pang target entities. Ang mga properties lang na shared sa pagitan ng source at target entity types ang ini-transfer — hindi kailanman binabago ang geometry.

## Paano i-activate

I-click ang **Match Properties** toolbar button (paint roller icon) sa Guhit panel, o i-type ang `ItugmaKatangian` sa terminal.

## Workflow

**I-activate muna, pagkatapos piliin ang source:**

1. I-type ang `ItugmaKatangian` o i-click ang toolbar button nang walang naka-pre-select.
2. **I-click ang source entity** — ang entity na ang properties nito ang gusto mong kopyahin.
3. **I-click ang bawat target entity** para i-apply ang source properties. Puwede kang mag-click ng maraming entity nang paisa-isa.
4. Para ilapat sa isang grupo nang sabay, **i-click ang dalawang sulok ng selection box** sa paligid ng mga target.
5. Pindutin ang **Enter** o **Escape** para tapusin.

**Pre-select muna ang source, pagkatapos i-activate:**

1. I-click ang isang entity para piliin ito.
2. I-activate ang `ItugmaKatangian`. Awtomatikong gagamitin ang napiling entity bilang source.
3. I-click ang mga target entity o mag-drag-select, pagkatapos ay pindutin ang **Enter** o **Escape** para tapusin.

## Anong mga properties ang kinokopya

Nakadepende ang kinokopya sa kung ano ang pagkakapareho ng source at target:

| Property | Kinokopya sa pagitan ng |
|----------|-------------------------|
| **Color**, **Layer** | Alinmang dalawang entity |
| **Lineweight**, **Linetype**, **Linetype Scale** | Alinmang dalawa sa: line, polyline, circle, arc, ellipse, spline, dimension, leader — hindi kailangang magkapareho ang uri |

Kapag magkauri ang source at target (parehong dimension, halimbawa), kinokopya rin ang mga property na partikular sa uri — taas ng teksto, laki ng arrow, setting ng extension line at iba pa, o ang pattern, scale at angle ng hatch.

Hindi kailanman naaapektuhan ang geometry (coordinates, radius, length, atbp.).

## Keyboard reference

| Key | Aksyon |
|-----|--------|
| `Enter` / `Space` | Tapusin ang command (kapag may source na) |
| `Escape` | Tapusin ang pag-apply (kung naka-set na ang source) o kanselahin |

## Detalye ng Behaviour

- Hindi kailanman binabago ang source entity mismo.
- Ang bawat click o drag-select ay agad na nag-a-apply ng source properties — walang confirmation step.
- Sumusunod ang area selection sa standard rules: mag-drag pa**kanan** para sa strict selection (fully enclosed), mag-drag pa**kaliwa** para sa crossing selection (anumang intersection).
- Hindi pinapansin ang pag-click sa source entity bilang target.
- Para sa mga entity na may text, hindi kailanman kinokopya ang mismong text, font, bold at italic. Ang **Text** at **Multileaders** ay kumukuha ng text height ng source (ang mga run na may sariling height ay i-sine-scale para tumugma); kinokopya ito ng **Dimensions** kasama ng iba pang properties, pero hindi ang custom na text override.

## Kaugnay na commands

- [LayerMatch](../layer-match/) — ilipat ang mga napiling entity sa parehong layer ng source (layer property lang)
- [LayerMakeCurrent](../layer-make-current/) — itakda ang kasalukuyang drawing layer mula sa isang na-click na entity
