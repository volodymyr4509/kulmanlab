---
title: "Dimension Diameter — Markahan ang Buong Diameter ng Circle at Arc"
description: "Naglalagay ang Dimension Diameter command ng diameter dimension (may prefix na diameter symbol) sa kabuuan ng isang arc o circle sa pamamagitan ng center. Igalaw ang cursor para i-rotate ang dimension line sa anumang angle. Kumpletong DXF round-trip bilang DIMENSION diameter entities."
keywords: [CAD diameter dimension, dimdiameter, markahan ang diameter ng circle, arc diameter dimension, diameter symbol CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Ang `SukatDiyametro` command (alias `ddi`) ay naglalagay ng diameter dimension sa arc o bilog. Kapag nasa loob ng bilog ang cursor, tinatawid ng dimension line ang buong diameter — dumadaan sa center sa pagitan ng dalawang magkatapat na punto ng arc. Kapag nasa labas ang cursor, nagiging leader ito mula sa malapit na punto ng arc papunta sa label. Ang label ay `⌀<value>`. Para radius lang mula center hanggang isang gilid ang lagyan ng anotasyon, gamitin ang [Dimension Radius](../dim-radius/).

## Anatomiya ng Diameter Dimension

```
  ●──────────── ⌀10.00 ─────────────●
  (far arc point)              (near arc point / text side)
```

- **Dimension line** — kapag nasa loob ang label, tinatawid ang buong diameter na may arrowhead sa parehong punto ng arc; kapag nasa labas ang label, isang leader na may iisang arrowhead sa malapit na punto ng arc.
- **Near arc point** — ang circumference point sa panig ng cursor (kung saan nakalagay ang text label).
- **Far arc point** — ang diametrically opposite na punto.
- **Label** — `⌀` na sinusundan ng diameter value.

## Paglalagay ng Diameter Dimension

1. I-type ang `SukatDiyametro` (o `ddi`) sa terminal o i-click ang **Sukat diyametro** toolbar button.
2. **I-click ang isang arc o circle** para piliin ito.
3. **Igalaw ang cursor** para i-rotate ang dimension line sa gustong angle.
4. **I-click** para ilagay ang dimension.

Tanging **Arc** at **Circle** entities lang ang puwedeng piliin.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `Escape` | Kanselahin |

## Dimension Diameter kumpara sa Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Sinusukat | Buong diameter (2 × radius) | Radius (center papunta sa edge) |
| Dimension line | Gilid → gilid sa gitna ng center, o leader mula sa arc kapag nasa labas ang label | Radial na leader mula sa arc papunta sa label |
| Label prefix | `⌀` | `R` |
| Mga arrowhead | Dalawa kapag nasa loob ang label, isa kapag nasa labas | Isa (sa punto ng arc) |
| Pinakamainam para sa | Buong circular hole o shaft dimensions | Pagmamarka ng isang panig ng curved feature |

## Pag-edit ng Label — simple mode

**I-double-click** ang nailagay na diameter dimension para buksan ang text editor sa **simple** mode. Paunang nakalagay sa editor ang kasalukuyang ipinapakitang value (hal. `⌀10.00`) para mailagay mo ang cursor at direktang i-edit ito.

| Feature | Kilos |
|---------|-----------|
| Bold / Italic / Font / Height | Naaaplay sa **buong** label nang sabay |
| Per-character formatting | Hindi suportado |
| `Enter` | Kinukumpirma ang value at isinasara ang editor |
| Multi-line | Hindi suportado |

Tingnan ang [Text Editor — simple mode](../../interface/text-editor/#simple-mode) para sa kumpletong reference.

## DXF — DIMENSION Diameter Entity

Nase-save ang mga diameter dimension bilang `DIMENSION` entities na may diameter-type geometry, na nag-iimbak ng dalawang arc-point positions at ang sinukat na diameter value (2 × radius). Lahat ng properties ay nagra-round-trip nang walang nawawala.


## Format ng unit at katumpakan

Pinipili ng property na **Unit Format** sa property window kung paano isinusulat ang sukat: Scientific, Decimal (default), Engineering, Architectural, Fractional, o System, na sumusunod sa istilo ng numero ng iyong system. Inililista ng **Precision** ang mga pagpipilian nito ayon sa pagsulat ng napiling format — halimbawa, mga praksyon ng pulgada sa Architectural at Fractional. Binabasa ang sariling unit format ng DXF, at kinukuha ng mga bagong dimension ang dalawang setting mula sa kasalukuyang [DimensionStyle](../dimension-style/). Isinusulat ang mga praksyon sa isang linya, hindi nakapatong.

## Istilo ng sukat

Kinokopya ng bagong sukat ang kasalukuyang [istilo ng sukat](../dimension-style/), kasama ang arrow, extension line, text, precision, alignment, gap, at frame. Sa paggawa kinokopya ang values kaya hindi binabago ng susunod na style edits ang dati nang sukat.
