---
title: Distance Tracking — Type an Exact Length From a Pinned Point
description: With object snap tracking on, the most recently pinned point can act as the anchor that angle tracking measures from, so you can type an exact length and place a point at a precise distance and angle from an existing point — including the first point of a shape.
keywords: [distance tracking CAD, type exact distance CAD, object snap tracking, distance tracking from pins, polar tracking CAD, exact length input, direct distance entry, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Distance Tracking** lets you place a point by typing an exact length instead of clicking. It has no button of its own: it is part of [Object Snap Tracking](../vector-pins/), which is **on by default** with the setting persisting across sessions.

What it adds is narrow but useful: the **most recently pinned point** acts as an anchor that angle tracking measures from. Without it, a command can only measure from a point it has already collected itself — which means the *first* point of a shape has nothing to measure from at all.

## The two toggles work together

| Toggle | Role |
|--------|------|
| **Object snap tracking** (`OTRACK`) | Supplies the reference point. Hover a snap point for 500 ms to pin it — see [Object Snap Tracking](../vector-pins/). |
| **ANGL** | Supplies the angle. You can type a length once the cursor is angle-locked, so set ANGL to a step (10°, 20°, 30°, 45°, 90°, or a custom one) rather than Off. |

With ANGL set to **Off** there is no angle step to lock onto, and so no locked direction to measure a length along from the pin.

## Placing a point at an exact distance

1. Turn on **Object snap tracking** and set **ANGL** to an angle step.
2. Start a command that asks for a point — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), and so on.
3. **Pin a reference point**: hover an existing snap point until a green plus appears on it.
4. Move the cursor away from the pin at roughly the angle you want. When it comes close to one of the ANGL steps, the direction **locks** — a tracking indicator appears from the pin.
5. **Type the length** and press **Enter** or **Space**. The point is placed exactly that far from the pin, along the locked angle.

The terminal prompt tells you when you can type. While locked it reads:

```
Pick start point or enter length:
```

and the value you type appears after it.

## Why the first point matters

This is the case that would be impossible otherwise. Consider starting a line exactly 250 units to the right of an existing corner:

1. Start [Line](../../commands/line/).
2. Pin the existing corner.
3. Move right until the direction locks at 0°.
4. Type `250`, press **Enter**.

The line now starts at a point 250 units from the corner, with no construction geometry and no arithmetic. Without the pin, the Line command has collected no points yet, so there is nothing for a typed length to be measured *from* — you could only click approximately, or draw a construction line and delete it afterwards.

For the **second and later** points the command already has its own anchor (the previous point), and that is used first. The pin is consulted as an alternative only when your own anchor is not locked, so pinning something does not hijack a lock you already have.

## Typing freezes the lock

Once you start typing digits, the anchor stops changing. Whichever point was locked when the first digit landed stays the anchor until you commit or clear the field — moving the mouse mid-entry will not silently swap the measurement to a different pin or to the command's own point.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.` | Append to the length |
| `-` | Negative length — reverses direction along the locked angle (first character only) |
| `Backspace` | Delete the last character |
| `Enter` / `Space` | Place the point at the typed length |
| `Escape` | Cancel the command; the lock and typed value are cleared |

Typing a length is optional. With the direction locked you can still click, and the point is projected onto the locked angle.

## Where it works

Distance tracking is available in most commands that ask you to pick points, among them:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) and [ViewportCopy](../../commands/viewport-copy/).

## See also

- [Object Snap Tracking](../vector-pins/) — pinning points and tracking along their reference lines
- [Grid & Snap](../grid-snap/) — the other precision aids in the control bar
- [Distance](../../commands/distance/) — measuring an existing distance rather than typing a new one
