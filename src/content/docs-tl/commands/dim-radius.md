---
title: Dimension Radius Command — Markahan ang Radius ng Arc at Circle
description: Naglalagay ang Dimension Radius command ng radial dimension na may R-prefix sa isang arc o circle. I-click ang entity, pagkatapos igalaw ang cursor para i-orient ang dimension line mula sa center papunta sa circumference. Kumpletong DXF round-trip bilang DIMENSION radius entities.
keywords: [CAD radius dimension, dimradius, markahan ang radius ng circle, arc radius dimension, R prefix dimension, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Ang `SukatRadyus` command (alias `dra`) ay naglalagay ng radius dimension sa arc o bilog. Nasa circumference ang arrowhead sa direksyon ng cursor mula sa center, at idinudugtong ito ng radial na leader sa label, sa loob o labas ng bilog. Ang label ay `R<value>`. Para sukatin ang buong diameter, gamitin ang [Dimension Diameter](../dim-diameter/).

## Anatomiya ng Radius Dimension

```
  ● (center)
   \
    \  R5.00
     \
      ●────── text (cursor side)
   (arc point)
```

- **Dimension line** — leader sa direksyong radial, mula sa arrowhead sa arc hanggang sa cursor, na may maikling pahalang na stub na may dala ng label.
- **Label** — `R` na sinusundan ng radius value.

## Paglalagay ng Radius Dimension

1. I-type ang `SukatRadyus` (o `dra`) sa terminal o i-click ang **Sukat radyus** toolbar button.
2. **I-click ang isang arc o circle** para piliin ito.
3. **Igalaw ang cursor** para i-orient ang dimension line — sinusundan ng arc-point ang direksyon ng cursor mula sa center.
4. **I-click** para ilagay ang dimension.

Tanging **Arc** at **Circle** entities lang ang puwedeng piliin. Walang mangyayari kapag ni-click ang ibang entity type.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `Escape` | Kanselahin |

## Dimension Radius kumpara sa Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Sinusukat | Radius (center papunta sa edge) | Diameter (edge papunta sa edge sa pamamagitan ng center) |
| Dimension line | Radial na leader mula sa arc papunta sa label | Patawid sa bilog sa gitna ng center, o leader mula sa arc kapag nasa labas ang label |
| Label prefix | `R` | `⌀` |
| Mga arrowhead | Isa (sa punto ng arc) | Dalawa kapag nasa loob ang label, isa kapag nasa labas |
| Pinakamainam para sa | Pagmamarka ng isang panig ng curved feature | Pagmamarka ng buong circular dimensions |

## Pag-edit ng Label — simple mode

**I-double-click** ang nailagay na radius dimension para buksan ang text editor sa **simple** mode. Paunang nakalagay sa editor ang kasalukuyang ipinapakitang value (hal. `R5.00`) para mailagay mo ang cursor at direktang i-edit ito.

| Feature | Kilos |
|---------|-----------|
| Bold / Italic / Font / Height | Naaaplay sa **buong** label nang sabay |
| Per-character formatting | Hindi suportado |
| `Enter` | Kinukumpirma ang value at isinasara ang editor |
| Multi-line | Hindi suportado |

Tingnan ang [Text Editor — simple mode](../../interface/text-editor/#simple-mode) para sa kumpletong reference.

## DXF — DIMENSION Radius Entity

Nase-save ang mga radius dimension bilang `DIMENSION` entities na may radius-type geometry, na nag-iimbak ng center coordinates, arc-point position, at ang sinukat na radius value. Lahat ng properties ay nagra-round-trip nang walang nawawala.


## Format ng unit at katumpakan

Pinipili ng property na **Unit Format** sa property window kung paano isinusulat ang sukat: Scientific, Decimal (default), Engineering, Architectural, Fractional, o System, na sumusunod sa istilo ng numero ng iyong system. Inililista ng **Precision** ang mga pagpipilian nito ayon sa pagsulat ng napiling format — halimbawa, mga praksyon ng pulgada sa Architectural at Fractional. Binabasa ang sariling unit format ng DXF, at kinukuha ng mga bagong dimension ang dalawang setting mula sa kasalukuyang [DimensionStyle](../dimension-style/). Isinusulat ang mga praksyon sa isang linya, hindi nakapatong.

## Istilo ng sukat

Kinokopya ng bagong sukat ang kasalukuyang [istilo ng sukat](../dimension-style/), kasama ang arrow, extension line, text, precision, alignment, gap, at frame. Sa paggawa kinokopya ang values kaya hindi binabago ng susunod na style edits ang dati nang sukat.
