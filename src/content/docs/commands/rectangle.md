---
title: Rectangle Command — Draw Axis-Aligned Rectangles in KulmanLab CAD
description: The Rectangle command creates an axis-aligned rectangle from two opposite corners. The result is a closed LWPOLYLINE with four vertices — identical to any other polyline once placed, so every polyline edit command applies to it.
keywords: [CAD rectangle command, draw rectangle CAD, axis-aligned rectangle, closed polyline CAD, LWPOLYLINE DXF, rectangle grip editing, kulmanlab]
group: shapes
order: 3
---

# Rectangle

The `rectangle` command draws an axis-aligned rectangle defined by two opposite corner clicks. The result is stored as a **closed `LWPOLYLINE`** with four vertices — one at each corner. There is no dedicated rectangle entity type: after creation the shape behaves exactly like any other [Polyline](../polyline/) and every polyline edit applies to it.

## Drawing a rectangle

1. Type `rectangle` in the terminal or click the **Rectangle** toolbar button.
2. **Click the first corner**, or type `X,Y` and press **Enter** for an exact coordinate.
3. **Click the opposite corner** — the rectangle is placed instantly and the command exits. Coordinate entry works here too. Or press `D` instead to type an exact width and height — see [Dimension entry](#dimension-entry) below.

```
  ● (first click)────────────┐
  |                          |
  |   live preview follows   |
  |   cursor after step 2    |
  └──────────────────────────● (second click)
```

The two clicks can be any pair of diagonally opposite corners — top-left + bottom-right, or bottom-left + top-right, etc. The order does not matter.

## Coordinate entry

At either corner step you can type an exact position:

1. Type the X value.
2. Press `,` — the terminal shows `[X], [Y{cursor}]`.
3. Type the Y value.
4. Press **Enter** to place the corner.

## Dimension entry

Instead of clicking a second corner, press `D` right after the first corner to switch to typed width × height entry:

1. **Type the width** and press **Enter**.
2. **Type the height** and press **Enter** — the prompt now asks you to pick a direction for the rectangle.
3. **Move the cursor** around the first corner — the rectangle previews live in whichever of the four quadrants (up-left, up-right, down-left, down-right) the cursor is currently over.
4. **Click** to place it in that direction.

Press `D` at the direction-pick step to turn Dimension entry off and go back to picking the opposite corner; press `D` again to re-enter the width and height, pre-filled with what you just typed.

The width and height are remembered from the last rectangle you dimensioned: at either prompt the previous value appears pre-filled and ready to confirm with **Enter**, or you can just start typing to replace it with a new number.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X coordinate entry, or (in Dimension mode) the width/height field |
| `,` | Lock X and move to Y entry |
| `D` | After the first corner, turn Dimension entry on; press again to turn it off |
| `Enter` / `Space` | Confirm the typed coordinate, width, or height |
| `Escape` | Cancel |

The sides are always horizontal and vertical — there is no angle locking for the rectangle command.

## Grip editing — reshaping after creation

A selected rectangle shows grips at every vertex and at the midpoint of each side:

| Grip | Position | What it does |
|------|----------|--------------|
| **Corner** | Each of the 4 vertices | Drag to move that vertex; the two adjacent sides stretch to follow — the opposite corner stays fixed |
| **Side midpoint** | Centre of each of the 4 sides | Drag to translate both endpoints of that side together, keeping the side's length and angle |

Dragging a corner grip turns the rectangle into a non-rectangular quadrilateral. To resize a rectangle and keep it rectangular, drag a side midpoint straight out, or use [Stretch](../stretch/).

## Selecting rectangles

Because the rectangle is a polyline, selection works the same way:

| Method | Behaviour |
|--------|-----------|
| **Click** | Selects if the click lands on any of the four sides |
| **Drag right** (strict) | All four vertices must lie inside the selection box |
| **Drag left** (crossing) | Any side that crosses the box boundary selects the whole rectangle |

## Supported edit commands

All polyline edit commands apply. A rectangle is a closed polyline, so [Trim](../trim/) can cut it but [Extend](../extend/) has no end to stretch:

| Command | What happens to the rectangle |
|---------|-------------------------------|
| [Move](../move/) | Translates all four vertices by the same displacement |
| [Copy](../copy/) | Creates an identical rectangle at a new position |
| [Rotate](../rotate/) | Rotates all four vertices around the chosen base point |
| [Mirror](../mirror/) | Reflects all four vertices across the mirror axis |
| [Scale](../scale/) | Scales all four vertices uniformly from the base point |
| [Offset](../offset/) | Creates a parallel (inset or outset) rectangle at a fixed distance |
| [Trim](../trim/) | Removes a stretch between two intersections, leaving an open polyline |
| [Fillet](../fillet/) | Rounds a corner with a tangent arc |
| [Chamfer](../chamfer/) | Bevels a corner |
| [Explode](../explode/) | Breaks the rectangle into four separate lines |
| [Delete](../delete/) | Removes the rectangle from the drawing |

## Properties

When a rectangle is selected the properties panel shows the same fields as any polyline:

**General**

| Property | Default | Meaning |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI color index |
| Layer | `0` | Layer assignment |
| Linetype | ByLayer | Named linetype pattern |
| Linetype Scale | 1 | Scale factor on the linetype pattern |
| Lineweight | ByLayer | Stroke width on screen and in print |

**Geometry**

| Property | Meaning |
|----------|---------|
| Closed | `true` for a newly drawn rectangle |
| Vertices | Coordinates of all four corners |

## Rectangle vs Polyline vs Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| How to draw | 2 clicks (corners) | Click each vertex | Click each endpoint |
| Entity type | Closed `LWPOLYLINE` | Open or closed `LWPOLYLINE` | `LINE` per segment |
| Sides always orthogonal | Yes (at creation) | No | No |
| Trim / Extend | Trim only | Trim; Extend when open | Yes |
| Best for | Boxes, frames, rectangular areas | Arbitrary outlines and paths | Individual segments, construction lines |

## DXF — LWPOLYLINE entity

Rectangles are saved as closed `LWPOLYLINE` entities with four vertices. All properties — vertex coordinates, color, layer, linetype, linetype scale, and lineweight — round-trip without loss.

There is no dedicated `RECTANGLE` type in DXF. When a file is reopened, the shape appears as a closed four-vertex polyline rather than a rectangle. Any DXF viewer or editor that supports `LWPOLYLINE` (LibreCAD, FreeCAD, etc.) will display it correctly.
