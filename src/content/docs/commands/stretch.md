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

An object that lies wholly inside a window moves as a whole, as with [Move](../move/). So does an object you select by clicking it. To change a shape, the window must take some of its points and leave others outside.

## Selecting first

If you select objects with a window or lasso and then run `stretch`, it uses those areas and goes straight to the base point. If the selection holds something no window or click accounts for — after Select All, or after an edit — the selection is cleared and you are asked to pick again.

## What moves

| Object | What Stretch does |
|--------|-------------------|
| [Line](../line/) | Moves each end that is inside |
| [Polyline](../polyline/) and [Rectangle](../rectangle/) | Moves the vertices inside; arc segments keep their bulge, so one between a moved and an unmoved vertex changes shape |
| [Arc](../arc/) and elliptical arcs | With one end inside, moves that end and keeps the angle the arc turns through; with both inside, moves the whole arc. An elliptical arc also keeps the direction and ratio of its axes |
| Splines | Moves the fit points inside, or the control points if the spline has no fit points |
| Solid fills | Moves the corners inside |
| [Hatch](../hatch/) | Moves the boundary corners inside, or follows the shapes stretched with it — see below |
| [Circle](../circle/) and full [Ellipse](../ellipse/) | Move whole when the center is inside |
| [Text](../text/), [Point](../point/) and block references | Move whole when their insertion point is inside |
| [Linear](../dim-linear/) and [aligned](../dim-aligned/) dimensions | Move the measured points inside and show the new value. The dimension line moves when one of its ends is inside. Text left outside the window keeps its place relative to the middle of the line |
| [Radius](../dim-radius/), [diameter](../dim-diameter/) and [angular](../dim-angular/) dimensions | Move each of their defining points and the text that are inside, and measure again |
| [Leaders](../leader/) | Move the arrow tips inside. The text and its landing move together when either is inside |

## Stretching a hatch with its shapes

Select a hatch together with the objects that form its boundary, and its edges follow them:

- An edge lying on a stretched object follows that object. Two such edges meet where their objects now cross.
- An edge whose object stayed put is not bent: the corner moves along it, so a side on a circle stays on the circle.
- An edge lying on no stretched object moves by its own corners.

The pattern moves only when the whole boundary is inside the windows.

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
