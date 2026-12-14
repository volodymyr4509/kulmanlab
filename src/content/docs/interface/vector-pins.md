---
title: Object Snap Tracking — Snap Along Reference Lines Through Pinned Points
description: Object snap tracking lets you pin a snap point by hovering it for half a second, then track the cursor along dashed horizontal and vertical reference lines through the pinned point — align new geometry with existing points without construction lines.
keywords: [vector pins, object snap tracking, reference lines, alignment tracking, snap tracking CAD, construction lines, kulmanlab]
group: interface
order: 2
---

# Object Snap Tracking

**Object snap tracking** is a drawing aid that lets you align new geometry with existing points without drawing construction lines. Hover a snap point for half a second to *pin* it — the pin then projects invisible horizontal and vertical reference lines, and the cursor snaps onto them whenever it comes close.

The feature is controlled by the **Object snap tracking** (`OTRACK`) button in the control bar. It is **on by default**, and the setting persists across sessions. It is also listed under **Tracking** in the [Drafting Settings](../../commands/object-snap-settings/) window.

## Pinning a point

1. Start a command that asks for a point — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/), and so on.
2. Move the cursor over a snap point of existing geometry — an endpoint, midpoint, or center marker.
3. **Hold the cursor still for 500 ms.** A green **plus** appears on the marker — the point is now pinned.
4. Repeat to pin as many points as you need. Each pin keeps projecting its reference lines.

Pinning also works outside a command: hovering a **grip** of a selected entity pins it the same way. During a command, pinning needs **Object snap** to be on, since that is what puts the cursor on snap points.

## Tracking along reference lines

Every pinned point projects two invisible reference lines — one **horizontal** and one **vertical** — through its exact coordinates. As you move the cursor:

- Within **12 px** of a pin's vertical line, the cursor snaps onto it: a dashed accent line is drawn through the pin across the whole view, and an **X marker** shows the snapped position. Your X coordinate is now *exactly* the pin's X.
- The same applies to the horizontal line for the pin's Y coordinate.
- Near one line of each orientation — even from **two different pins** — the cursor snaps to their **intersection**, and both dashed lines are shown. This places a point exactly at (X of pin A, Y of pin B).

```
                    ┆ (dashed, vertical line of pin ■)
                    ┆
   ■ pin A ┄┄┄┄┄┄┄┄ ✕ ← cursor snapped to the intersection:
                    ┆    X from pin B, Y from pin A
                    ┆
                    ■ pin B
```

Snapped coordinates are taken directly from the pin, so alignment is exact — no rounding or floating-point drift.

## Snap priority

Geometry snaps — endpoint, midpoint, center, intersection, tangent and perpendicular — **take precedence** over pin reference lines. If the cursor is closer to a point snap than to a reference line, the point snap wins. Pin tracking fills the gaps between geometry, it never blocks snapping to the geometry itself.

## Combining with angle lock

Object snap tracking works together with angle tracking (the **ANGL** toggle in the control bar). When a command has locked the cursor to an angle-tracking ray:

- The cursor stays constrained to the locked direction.
- Pin snapping switches to targeting the **intersections of the locked ray with the pin reference lines** (only ahead of the ray origin).

This answers questions like *"where does the 45° direction from my last point cross the height of that circle's center?"* — lock the angle, and the cursor clicks into the crossing point. Ray snapping works in commands with angle locking, such as Line, Polyline, Arc, Circle, Move, Copy, Area, Leader, and ViewportCopy.

## Pin lifecycle

Pins are meant for the operation at hand, not as permanent markers. All pins are cleared when:

| Event | Why |
|-------|-----|
| A **new command** fires | Each operation starts with a clean set of references |
| The running command **finishes** | Its references are no longer needed |
| **Escape** is pressed | Standard cancel-everything behaviour |
| **Object snap tracking** is switched off | Turning the feature off removes its state |
| Switching between **model and paper space** | Pin coordinates are specific to one space |

Within a single command you can pin, draw, pin again, and keep going — pins survive every click of a multi-point command such as Polyline.

## Typical workflow

Draw a line that starts directly below a circle's center:

1. Type `line` (or click the Line button).
2. Hover the circle's **center marker** for half a second — it becomes a green plus.
3. Move the cursor down: near the circle's vertical, the cursor locks onto the dashed reference line.
4. Click — the line starts exactly at the circle's X coordinate.
5. Continue the line as usual; the pin stays available for the next points.

## Notes

- The 500 ms hover works on the snap points of geometry, such as endpoints, midpoints and centers — including ones drawn mid-command. It does not pin intersection, tangent, perpendicular, nearest or grid snaps.
- Hovering a point that is already pinned does nothing; there is no unpin-by-hover. Clear pins with **Escape** or by switching **Object snap tracking** off.
- The snap distance for reference lines is the same 12 screen pixels used by regular point snapping, so the feel is consistent at any zoom level.
- Pinned points are marked with green pluses. While the cursor rests on one, the snap square shows around the plus.
- With the **Extension** snap on, a straight line that ends at a pinned point carries on past it as a dotted continuation the cursor can follow.
