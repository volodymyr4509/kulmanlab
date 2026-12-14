---
title: Match Properties — Copy Entity Properties in KulmanLab CAD
description: The MatchProperties command copies color, layer, and other shared properties from a source entity to one or more target entities. Matches properties the same way desktop CAD tools do.
keywords: [match properties CAD, copy entity properties, MATCHPROP, match layer color, transfer properties, kulmanlab match properties, paint properties, copy layer CAD]
group: style
order: 1
---

# Match Properties

The `MatchProperties` command copies **visual and layer properties** from a source entity to one or more target entities. Only properties that are shared between the source and target entity types are transferred — geometry is never changed.

## How to activate

Click the **Match Properties** toolbar button (paint roller icon) in the Stroke panel, or type `MatchProperties` in the terminal.

## Workflow

**Activate first, then pick source:**

1. Type `MatchProperties` or click the toolbar button with nothing pre-selected.
2. **Click the source entity** — the one whose properties you want to copy.
3. **Click each target entity** to apply the source properties. You can click multiple entities one by one.
4. To apply to a group at once, **click two corners of a selection box** around the targets.
5. Press **Enter** or **Escape** to finish.

**Pre-select the source, then activate:**

1. Click a single entity to select it.
2. Activate `MatchProperties`. The selected entity is used as the source automatically.
3. Click target entities or drag-select, then **Enter** or **Escape** to finish.

## What properties are copied

What is copied depends on what the source and target have in common:

| Property | Copied between |
|----------|----------------|
| **Color**, **Layer** | Any two entities |
| **Lineweight**, **Linetype**, **Linetype Scale** | Any two of: lines, polylines, circles, arcs, ellipses, splines, dimensions, leaders — they need not be the same type |

When the source and target are of the same kind (both dimensions, for example), their type-specific properties are copied too — text height, arrow size, extension line settings and the like, or a hatch's pattern, scale and angle.

Geometry (coordinates, radius, length, etc.) is never affected.

## Keyboard reference

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Finish the command (once a source is picked) |
| `Escape` | Finish applying (if source is set) or cancel |

## Behaviour details

- The source entity itself is never modified.
- Each click or drag-select applies the source properties immediately — there is no confirmation step.
- Area selection follows the standard rules: drag **right** for strict selection (fully enclosed), drag **left** for crossing selection (any intersection).
- Clicking the source entity as a target is ignored.
- For entities with text, the text itself, its font, bold and italic are never copied. **Text** and **Multileaders** take the source's text height (runs with their own height are scaled to match); **Dimensions** copy it with their other properties, but not a custom text override.

## Related commands

- [LayerMatch](../layer-match/) — move selected entities onto the same layer as a source (layer property only)
- [LayerMakeCurrent](../layer-make-current/) — set the current drawing layer from a clicked entity
