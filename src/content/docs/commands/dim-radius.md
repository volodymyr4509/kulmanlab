---
title: Dimension Radius Command — Annotate Arc and Circle Radii
description: The Dimension Radius command places an R-prefixed radial dimension on an arc or circle. Click the entity, then move the cursor to orient the dimension line from center to circumference. Full DXF round-trip as DIMENSION radius entities.
keywords: [CAD radius dimension, dimradius, annotate circle radius, arc radius dimension, R prefix dimension, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

The `DimensionRadius` command (alias `dra`) places a radius dimension on an arc or circle. The arrowhead sits on the circumference in the cursor's direction from the center, and a radial leader joins it to the label, inside or outside the circle. The label reads `R<value>`. To dimension a full diameter instead, use [Dimension Diameter](../dim-diameter/).

## Anatomy of a radius dimension

```
  ● (center)
   \
    \  R5.00
     \
      ●────── text (cursor side)
   (arc point)
```

- **Dimension line** — a leader along the radial direction, from the arrowhead on the arc to the cursor, with a short horizontal stub carrying the label.
- **Label** — `R` followed by the radius value.

## Placing a radius dimension

1. Type `DimensionRadius` (or `dra`) in the terminal or click the **Dimension Radius** toolbar button.
2. **Click an arc or circle** to select it.
3. **Move the cursor** to orient the dimension line — the arc-point tracks the cursor direction from the center.
4. **Click** to place the dimension.

Only **Arc** and **Circle** entities can be selected. Clicking any other entity type does nothing.

## Keyboard reference

| Key | Action |
|-----|--------|
| `Escape` | Cancel |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Measures | Radius (center to edge) | Diameter (edge to edge through center) |
| Dimension line | Radial leader from the arc to the label | Across the circle through the center, or a leader from the arc when the label is outside |
| Label prefix | `R` | `⌀` |
| Arrowheads | One (at arc point) | Two with the label inside, one with it outside |
| Best for | Annotating one side of a curved feature | Annotating full circular dimensions |

## Editing the label — simple mode

**Double-click** a placed radius dimension to open the text editor in **simple** mode. The editor is pre-seeded with the current rendered value (e.g. `R5.00`) so you can position the cursor and edit it directly.

| Feature | Behaviour |
|---------|-----------|
| Bold / Italic / Font / Height | Apply to the **entire** label at once |
| Per-character formatting | Not supported |
| `Enter` | Commits the value and closes the editor |
| Multi-line | Not supported |

See [Text Editor — simple mode](../../interface/text-editor/#simple-mode) for the full reference.

## DXF — DIMENSION radius entity

Radius dimensions are saved as `DIMENSION` entities with radius-type geometry, storing the center coordinates, the arc-point position, and the measured radius value. All properties round-trip without loss.

## Unit format and precision

The **Unit Format** property in the property window chooses how the measurement is written: Scientific, Decimal (the default), Engineering, Architectural, Fractional, or System, which follows your system's number style. **Precision** lists its choices the way the chosen format writes them — fractions of an inch for Architectural and Fractional, for example. A DXF's own unit format is read in, and new dimensions take both settings from the current [DimensionStyle](../dimension-style/). Fractions are written on one line, not stacked.

## Dimension style

New radius dimensions copy the current [DimensionStyle](../dimension-style/), including the second arrowhead, center-mark type and size, text, precision, gap, alignment, and frame. The values are copied at creation time rather than live-linked.
