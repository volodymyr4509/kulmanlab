---
title: Mirror Command — Reflect Entities Across a Two-Point Axis
description: The Mirror command reflects selected entities across a mirror line defined by two clicks. By default the originals are kept and mirrored copies are added. The axis can be at any angle and locks to the angle-tracking step.
keywords: [CAD mirror command, reflect entities CAD, mirror symmetry CAD, flip objects CAD, mirror axis CAD, kulmanlab]
group: edit
order: 4
---

# Mirror

The `mirror` command reflects selected entities across a two-point axis. By default it keeps the originals and adds mirrored copies; with **Copy** switched off it flips the selected objects in place.

## Two ways to start

**Pre-select, then mirror** — select entities first, then activate:

1. Select one or more entities on the canvas.
2. Type `mirror` in the terminal or click the **Mirror** toolbar button.
3. **Click the first point** of the mirror axis, or type `X,Y` and press **Enter** for an exact coordinate.
4. **Click the second point** — mirrored copies are placed and the command exits. Coordinate entry works here too.

**Activate, then select** — start the command with nothing selected:

1. Type `mirror` or click the toolbar button.
2. **Select objects** — click to toggle, or drag to select by area.
3. Press **Enter** or **Space** to confirm the selection.
4. **Click the first point**, then **click the second point** of the mirror axis (coordinate entry available at both steps).

```
  Original:          Mirror axis:        Result:
                     |
  [entity A]    →    |    →    [entity A] + [mirrored A]
                     |
```

A live preview of the mirrored copies follows the cursor while you position the second axis point.

## Copy option

Both axis prompts show `[Copy=true]`. Type `C` to switch it: with `false`, the originals are replaced by their mirror images instead of being kept. Mirror starts with Copy on every time. The letter follows the language of the interface.

## Mirror axis

The axis is an infinite line through the two clicked points. It can be at any angle:

- Move the cursor close to an **angle-tracking direction** (45° steps by default) and the axis locks to that angle — useful for clean horizontal, vertical, or diagonal reflections.
- Click away from the snap zone for a free-angle axis.

## Coordinate entry

At either axis-point step, type an exact position instead of clicking:

1. Type the X value.
2. Press `,` — the terminal shows `[X], [Y{cursor}]`.
3. Type the Y value.
4. Press **Enter** to confirm.

## Keyboard reference

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Confirm selection |
| `0`–`9`, `.`, `-` | Start X coordinate entry |
| `,` | Lock X and move to Y entry |
| `Backspace` | Delete last typed character |
| `Enter` | Confirm typed coordinate |
| `C` | Switch Copy on or off (axis prompts) |
| `Escape` | Cancel and reset |

## Selection during the command

| Method | Behaviour |
|--------|-----------|
| **Click** | Toggles the entity under the cursor |
| **Drag right** (strict) | Adds entities fully inside the box |
| **Drag left** (crossing) | Adds entities that intersect the box |
| **Enter** / **Space** | Confirms the selection |

## What gets mirrored

Every entity type is supported. Geometry is reflected across the axis mathematically:

| Entity | What changes |
|--------|-------------|
| Line | Both endpoints reflected |
| Circle | Center reflected; radius unchanged |
| Arc | Center reflected; start and end angles recalculated across the axis |
| Ellipse | Center reflected; major axis direction flipped across the axis |
| Polyline / Rectangle | Every vertex reflected |
| Text | Anchor point reflected; text string is **not** reversed |
| Spline | All control vertices / fit points reflected |
| Block reference | Reflected as a whole, so text drawn by the block reads reversed; attribute text stays readable |

## Mirror vs Copy

| | Mirror | Copy |
|---|--------|------|
| Originals | Kept, unless Copy is off | Always kept |
| New entity position | Reflected across an axis | Offset by a displacement vector |
| Best for | Symmetric designs, bilateral features | Repeating geometry in any direction |
