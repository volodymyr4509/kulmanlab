---
title: "Stretch Command — Move Part of a Shape and Keep the Rest in Place"
description: "The Stretch command moves the points of the selected objects that lie inside the selection window and leaves the others where they are, so a line, polyline, rectangle, arc, spline or hatch changes shape."
keywords: ["CAD stretch command", "stretch objects CAD", "crossing window stretch", "stretch polyline vertices", "widen rectangle CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

The `stretch` command moves the points of the selected objects that lie **inside the window you selected them with**, and leaves the rest where they are. Use it to lengthen a part, widen a rectangle or shift one end of a drawing without redrawing it.

## Stretching objects

1. Type `stretch` (or just `s`) in the terminal, or choose **Stretch** from the dropdown in the Edit panel.
2. **Select with a window dragged leftwards** (a crossing selection) around the points you want to move. You can add more windows; press **Enter** or **Space** to confirm.
3. **Click the base point**, or type `X,Y` and press **Enter**.
4. **Click the destination**. The points inside the windows move by the distance from the base point to the destination, and the preview shows the result before you click.

An object that lies wholly inside a window moves as a whole (except the dimensions and leaders noted below), as with [Move](../move/). So does an object you select by clicking it. To change a shape, the window must take some of its points and leave others outside.

## Selecting first

If you select objects with a window or lasso and then run `stretch`, it uses those areas and goes straight to the base point. If the selection holds something no window or click accounts for — after Select All, or after an edit — the selection is cleared and you are asked to pick again.

## What moves

| Object | What Stretch does |
|--------|-------------------|
| [Line](../line/) | Moves each end that is inside |
| [Polyline](../polyline/) and [Rectangle](../rectangle/) | Moves the vertices inside; arc segments keep their bulge, so one between a moved and an unmoved vertex changes shape |
| [Arc](../arc/) | With one end inside, moves that end and keeps the angle the arc turns through; with both inside, moves the whole arc |
| Splines | Moves the fit points inside, or the control points if the spline has no fit points |
| Solid fills | Moves the corners inside |
| [Hatch](../hatch/) | Moves the boundary corners inside; the pattern moves only when the whole boundary does |
| [Circle](../circle/) and [Ellipse](../ellipse/) | Move whole when the center is inside |
| [Text](../text/), [Point](../point/) and block references | Move whole when their insertion point is inside |
| Angular dimensions | Move whole when the corner of the measured angle is inside |
| Linear, aligned, radius and diameter dimensions, and leaders | Move only if you click them into the selection; a window does not move them |

Objects on frozen or locked layers can't be selected, so they are not changed.

## Direction and distance

At the destination step the direction locks to the angle-tracking step set with **ANGL**, as in [Move](../move/). While it is locked, type a distance and press **Enter** to stretch exactly that far.

## Keyboard reference

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Confirm the selection |
| `0`–`9`, `.`, `-` | Type an X coordinate, or a distance when the direction is locked |
| `,` | Lock X and move to Y entry |
| `Backspace` | Delete the last typed character |
| `Enter` | Confirm the typed coordinate or distance |
| `Escape` | Cancel |

The objects stay selected after the stretch. [Undo](../undo/) takes the whole stretch back.

---

*Related: [Move](../move/) to move whole objects, [Scale](../scale/) to resize them, and [Extend](../extend/) to lengthen a line up to a boundary.*
