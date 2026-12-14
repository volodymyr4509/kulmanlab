---
title: Offset Command — Create Parallel Copies at a Fixed Distance
description: The Offset command creates a parallel copy of a Line, Circle, Arc, Ellipse, Polyline or Spline at a typed distance. Distance is entered once and reused for multiple offsets. A side-click determines which direction the copy appears.
keywords: [CAD offset command, parallel copy CAD, offset line CAD, offset circle CAD, offset polyline CAD, concentric offset, kulmanlab]
group: edit
order: 11
---

# Offset

The `offset` command creates a parallel copy of an entity at a fixed perpendicular distance, or moves the entity there. You type the distance once, then click entities and pick a side — the command stays ready at the same distance so you can offset multiple objects in one session.

Supported entity types: **Line, Circle, Arc, Ellipse, Polyline** (including Rectangles) and **Spline**.

The distance prompt shows `[Copy=true]`. Type `C` to switch it off, and each offset takes the place of the object you pick instead of being added beside it; it is on again the next time you start Offset. The last distance you used is filled in: press **Enter** to take it, or just type a new one.

A spline's offset is drawn as a new smooth spline through points at the set distance from the original. Where the curve bends too tightly for that distance, loops are cut away, so the result can come out in several pieces.

## Using offset

1. Type `offset` in the terminal or click the **Offset** toolbar button.
2. **Type the offset distance** and press **Enter** or **Space**.
3. **Click an entity** to offset — if the entity is not a supported type, an error message appears and you can click a different entity.
4. **Move the cursor** to the side where the copy should appear — a live preview follows.
5. **Click** to place the offset copy.

After each placement the command returns to step 3 at the **same distance**, ready for the next offset. Press **Enter** or **Space** while waiting to pick the next entity to finish the command, or **Escape** to cancel it.

```
  Distance: 10

  ─────────────────    ← original line
  ─────────────────    ← offset copy (10 units below)
```

## Per-entity offset behaviour

| Entity | How the offset is computed |
|--------|---------------------------|
| **Line** | Parallel line shifted perpendicular to the original direction |
| **Circle** | Concentric circle; click outside → larger radius, inside → smaller radius |
| **Arc** | Concentric arc at a new radius; same angular span preserved |
| **Ellipse** | Both semi-axes increased or decreased by the same distance |
| **Polyline** | Each segment offset independently; adjacent offset segments are mitered at corners. Where the polyline is narrower than the distance, the result can come out in several pieces, or not at all |
| **Spline** | A curve running parallel to the original at the offset distance |

For **Circle**, **Arc**, and **Ellipse**: if the inward offset would reduce any radius or semi-axis to zero or below, the offset is not applied.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.` | Append digit to the distance value |
| `C` | Switch Copy on or off (distance prompt) |
| `Backspace` | Delete last typed character |
| `Enter` / `Space` (while typing a distance) | Confirm the typed distance and advance to entity selection |
| `Enter` / `Space` (while idle, waiting to pick the next entity) | Finish the Offset command |
| `Escape` | Cancel the command |

## Workflow note

The distance stays set while the command runs, and is offered again the next time you start it. This makes it efficient to offset many entities at the same spacing — type the distance once, then click and pick side for each entity in turn.

## Offset vs Copy

| | Offset | Copy |
|---|--------|------|
| Displacement | Perpendicular to the entity's geometry | Arbitrary vector (base → destination) |
| Supported entities | Line, Circle, Arc, Ellipse, Polyline, Spline | All entity types |
| Distance input | Typed before selecting the entity | Typed or clicked after selecting |
| Best for | Parallel lines, concentric circles, inset/outset paths | Placing duplicates at arbitrary positions |
