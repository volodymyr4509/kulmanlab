---
title: Polyline Command — Draw Multi-Segment Paths as a Single Entity
description: The Polyline command draws any number of connected straight or arc segments stored as one LWPOLYLINE entity. Toggle Arc mode with A for tangent-continuation arc segments. Vertex and segment-midpoint grips let you reshape any part of the path, straight or curved, after creation.
keywords: [CAD polyline command, draw polyline CAD, multi-segment path CAD, polyline arc segment, LWPOLYLINE bulge, LWPOLYLINE DXF, reshape polyline, vertex grip CAD, offset polyline, kulmanlab]
group: shapes
order: 2
---

# Polyline

The `polyline` command draws a connected path of any number of straight or arc segments, all stored as a single `LWPOLYLINE` entity. Because the entire path is one object, selecting it selects every segment at once — move, rotate, or scale the whole shape in a single operation. This is the key distinction from chained [Lines](../line/), where each segment is an independent entity.

Polylines can also be **closed**: the [Rectangle](../rectangle/) command uses the same `LWPOLYLINE` entity with a close flag set.

## Drawing a polyline

1. Type `polyline` in the terminal or click the **Polyline** toolbar button.
2. **Click the first point**, or type `X,Y` and press **Enter** for an exact coordinate.
3. **Click each subsequent point** — each click adds a segment. Coordinate entry works at every step.
4. Press **Enter** or **Space** to finish (requires at least 2 points placed).

```
  ●──────●
  1st    2nd
          \
           \  segment 3 (in progress — cursor here)
            ●  ← click to add, Enter/Space to finish
```

Pressing **Escape** at any time discards all placed points and exits the command.

## Close and Undo

- **Undo** (`U`), from the first segment on, takes back the last segment and continues from the vertex before it.
- **Close** (`C`), from the second segment on, runs one more segment back to the first vertex and finishes a closed polyline. In Arc mode the closing segment is an arc tangent to the last one.

The letters follow the language of the interface.

## Drawing an arc segment

Press **A** at any point after the first vertex to toggle Arc mode — the same inline-option pattern [Rotate](../rotate/)'s `Copy` option uses. The prompt shows the current state as `[Arc=true]` / `[Arc=false]`, and pressing **A** again flips it back, so you can freely mix straight and arc segments in one polyline.

```
  ●──────●
  1st    2nd  ← press A: [Arc=true]
          ╲
           ╲   arc segment (in progress)
            ●  ← click to add
```

While Arc mode is on, each new segment is a **tangent-continuation arc** — the default arc behavior, with no sub-options for center, radius, or direction. The arc starts tangent to whatever came right before it: tangent to the previous segment's own direction if that segment was a line, or tangent to the previous arc's end if it was itself an arc. The very first segment of a polyline (with no prior segment to be tangent to) defaults to heading due east.

Toggling back to `[Arc=false]` resumes straight segments from wherever the last vertex landed, and you can toggle again for another arc — there's no limit on how many times you switch within one polyline.

## Coordinate entry

Instead of clicking, type an exact position for any vertex:

1. Type the X value.
2. Press `,` — the terminal shows `[X], [Y{cursor}]`.
3. Type the Y value.
4. Press **Enter** to place the vertex.

## Angle locking and exact segment length

The same angle-locking logic as the [Line](../line/#angle-locking-and-exact-length-input) command applies between any two consecutive points. When locked to an axis:

| Key | Action |
|-----|--------|
| `0`–`9`, `.` | Append digit to the segment length |
| `-` | Negative length — reverses direction along the axis (first character only) |
| `Backspace` | Delete the last typed character |
| `Enter` | Place the next point at the typed distance |

The current accumulated length appears in the terminal prompt in real time. Clicking while locked projects onto the axis so the new vertex lands exactly on it.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X coordinate entry, or segment length when angle-locked |
| `,` | Lock X and move to Y entry |
| `A` | Toggle Arc mode for the next segment (after the first vertex, with no input in progress) |
| `U` | Undo the last segment (from the first segment on, with no input in progress) |
| `C` | Close the polyline and finish (from the second segment on, with no input in progress) |
| `Backspace` | Delete last typed character |
| `Enter` | Confirm typed coordinate or length, or finish the polyline if nothing is typed and ≥ 2 points exist |
| `Space` | Finish the polyline (same as Enter when no input is in progress) |
| `Escape` | Discard all points and exit |

## Grip editing — vertices and segment midpoints

A selected polyline shows two types of grips:

| Grip | Position | What it does |
|------|----------|--------------|
| **Vertex** | At each placed point | Drag to reposition that vertex; all connected segments stretch to follow |
| **Segment midpoint** | Centre of each segment | On a straight segment, drag to translate **both** endpoints together, keeping the segment length and angle intact; on an arc segment, drag to bend it |

The segment-midpoint grip lets you slide an individual straight segment sideways without changing its length. On a [Line](../line/), the midpoint grip instead activates the Move command for the whole entity.

On an **arc segment**, dragging either endpoint vertex reshapes the arc, holding its bulge (included angle) constant and refitting it through the new position. Dragging its midpoint grip bends the arc instead: both endpoint vertices stay put and the arc passes through the dragged point.

There is no single "move the whole polyline" grip. To move the entire path use the [Move](../move/) command.

## Selecting polylines

| Method | Behaviour |
|--------|-----------|
| **Click** | Selects the polyline if the click lands within hit-test distance of any segment |
| **Drag right** (strict) | The whole path, arcs included, must fall inside the box |
| **Drag left** (crossing) | Any segment that crosses the box boundary selects the whole polyline |

Because a polyline is one entity, a crossing selection that touches any segment selects all segments.

## Supported edit commands

Polylines support every general transformation, plus offset, trim, extend, fillet, and chamfer — arc segments are fully supported by all of these except Chamfer, which only ever picks a **straight** segment (an arc segment can't be chamfered — use [Fillet](../fillet/) instead, or trim it back first):

| Command | What happens to the polyline |
|---------|------------------------------|
| [Move](../move/) | Translates all vertices by the same displacement |
| [Copy](../copy/) | Creates an identical polyline at a new position |
| [Rotate](../rotate/) | Rotates all vertices around the chosen base point |
| [Mirror](../mirror/) | Reflects all vertices across the mirror axis |
| [Scale](../scale/) | Scales all vertices uniformly from the base point |
| [Offset](../offset/) | Creates a parallel polyline at a fixed perpendicular distance — arc segments offset to a new radius, same as a standalone [Arc](../arc/) |
| [Trim](../trim/) | Removes the portion of the polyline between two intersection points, straight or arc segments alike |
| [Extend](../extend/) | Stretches the polyline's first or last segment to the next boundary — an arc terminal segment grows along its own circle |
| [Fillet](../fillet/) | Rounds a corner between two **adjacent** segments, straight or arc, with a tangent arc folded into the polyline as a new bulge segment |
| [Chamfer](../chamfer/) | Bevels a corner between two **adjacent straight** segments only; an arc segment at that corner is skipped when picking |
| [Delete](../delete/) | Removes the polyline from the drawing |
| [Explode](../explode/) | Breaks the polyline apart into standalone Line and Arc entities, one per segment |

Filleting one of a polyline's segments against something other than its own neighboring segment doesn't stay a simple in-place edit — see [Fillet](../fillet/) for what results (merged into a single new polyline, joined by the fillet arc).

## Properties

When a polyline is selected the properties panel shows:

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
| Closed | Whether the last vertex connects back to the first |
| Vertices | Coordinate list of all vertices |

## Polyline vs Line — when to use which

| | Polyline | Line |
|---|---------|------|
| Entity count | One `LWPOLYLINE` for the whole path | One `LINE` per segment |
| Closed shape | Yes (close flag) | No |
| Arc segments | Yes, per-segment via the `Arc` toggle | No — a curved segment needs a separate [Arc](../arc/) entity |
| Trim / Extend | Yes | Yes — segment by segment |
| Segment-midpoint grip | Translates the whole segment | Activates Move for the entity |
| Best for | Outlines, contours, shapes you keep whole | Construction lines, geometry you'll trim |

## DXF — LWPOLYLINE entity

Polylines are saved as `LWPOLYLINE` entities in the DXF file. All properties — vertex coordinates, closed flag, color, layer, linetype, linetype scale, and lineweight — round-trip without loss. Rectangles drawn with the [Rectangle](../rectangle/) command also save as `LWPOLYLINE` (closed, four vertices) and are indistinguishable at the DXF level.

Each vertex also carries a **bulge** (DXF group code 42) — 0 for a straight segment to the next vertex, or the signed tangent-of-quarter-angle bulge value for a curved one (positive bulge sweeps counter-clockwise, negative clockwise). Bulges round-trip losslessly, so a polyline with arc segments imported from another CAD application's DXF renders, selects, grip-edits, trims, extends, and hatches exactly like one drawn here with the Arc option.

`LWPOLYLINE` entities from any DXF-compatible application (LibreCAD, FreeCAD, etc.) are read back as fully editable polylines in the editor.
