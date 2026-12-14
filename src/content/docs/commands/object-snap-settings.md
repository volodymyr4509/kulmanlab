---
title: "ObjectSnapSettings Command — Drafting Settings in One Window"
description: "The ObjectSnapSettings command opens the Drafting Settings window — object snaps, angle tracking, object snap tracking, grid, typed input, lasso and display — each explained beside the list with a small drawing."
keywords: ["object snap settings CAD", "tangent snap CAD", "perpendicular snap CAD", "drafting settings", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

The `objectsnapsettings` command opens the **Drafting Settings** window, which holds the control bar's drafting settings. Each setting is explained beside the list, with a small drawing drawn the way the canvas draws it. Open it with the gear button in the control bar, or type `objectsnapsettings`. A setting changed here is the same as switching its button in the bar, and shows at once; **OK** keeps the changes, while **Cancel** or closing the window puts back what there was.

## The settings

The window has four groups. Under **Object snaps**, every snap sits indented below the **OSNAP** switch and fades while that switch is off, keeping its tick so it comes back as it was.

### Object snaps

| Setting | What it does |
|---|---|
| `OSNAP` | Turns every snap to the drawing on or off at once: points, intersections, tangents, perpendiculars, parallels, extensions and nearest points. Each keeps its own setting. Snap to grid, object snap tracking and angle tracking aren't affected. Also toggled with **F3**. On by default. |
| `INT` | The cursor snaps to where two lines, arcs, circles or other shapes cross. While the cursor is held on an angle, it also snaps to where that direction crosses something drawn. On by default. |
| `TANG` | While a line is drawn from a point, bring the cursor near where it would just touch a circle, arc, ellipse or spline and it snaps there. Works in Line, Polyline and other commands, and when dragging the end of a line or polyline. Off by default. |
| `PERP` | While a line is drawn from a point, bring the cursor near a line, arc, circle, ellipse, spline or polyline and it snaps to where the new line meets it at a right angle, marked with a green right angle. Works in Line, Polyline and other commands, when dragging the end of a line or polyline, and through layout viewports. Off by default. |
| `PAR` | While a line is drawn from a point, rest the cursor on a straight line for a moment to mark it with a plus. When the new line then runs parallel to it, the cursor is held along a dashed ray labelled with its angle, and a typed length places the point that far along. Marks last until the command ends. Works with angle tracking off. Off by default. |
| `EXT` | A straight line, or a straight polyline segment, ending at the point the command draws from or at a pinned point carries on past that end. Moving out along it holds the cursor on the dotted continuation, labelled with its angle, and snaps to where it meets what is drawn, where two continuations meet, and where an angle lock's ray crosses one. A length typed while on it places the point that far past the line's end. Off by default. |
| `NEAR` | Where no other snap is near, the cursor lands on the closest point of whatever is under it: a line, arc, circle, ellipse, spline or polyline, or the lines of a block, dimension or leader. Works in every command and when dragging a grip. Off by default. |

A closed polyline also snaps at the middle of the area it encloses, its arcs weighed in so a rounded shape gets its true centre.

These snaps compete by distance: the one nearest the cursor wins. A perpendicular point under the cursor wins over a parallel lock, unless a length is being typed along the ray.

### Tracking

| Setting | What it does |
|---|---|
| `ANGL` | When the cursor comes close to one of these angles from the last point, it locks onto that direction, shown as a dashed ray. While it is locked, type a length and press Enter to place the point that far along. When several rays are in reach — an angle step, a marked line, a continuation — the nearest to the cursor wins. |
| `OTRACK` | **Object snap tracking.** Rest the cursor on a snap point for a moment to pin it, marked with a green plus. A pinned point sends out horizontal and vertical guide lines, and the cursor snaps onto them and to where they cross. The last pinned point can also act as a start point: when the cursor locks onto an angle from it, type a length and press Enter to place the point that far from it. |

### Grid

| Setting | What it does |
|---|---|
| `GRID` | Shows the background grid. Its spacing changes as you zoom. Turning it off doesn't stop snapping to the grid. |
| `SNAP` | The cursor jumps to the nearest grid point, marked with an accent plus, so the points you pick land on round coordinates. A snap to an object near the cursor still wins. The grid step follows the zoom. |

### Input and display

| Setting | What it does |
|---|---|
| `REL` | A typed X,Y point is measured from the last point picked, as if it started with @. Backspace removes the @ for a point in the drawing's own coordinates. With it off, type @ yourself for an offset. |
| `LASSO` | Press and drag on empty space to draw a free-form loop around what you want, instead of a rectangle. What the loop takes in is selected. |
| `LWT` | Draws lines at their lineweight, so heavier lines look thicker. With it off every line is drawn thin, which can make a dense drawing easier to read. |

**ANGL** has its own row for the step: pick 10°, 20°, 30°, 45° or 90°, or choose **Custom** and type any angle from 1° to 180°.

## In the control bar

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` and `OTRACK` are buttons on the bar, drawn as signs rather than words: grey while off, the accent colour while on. Hover one to see its name, and for `ANGL` the angle in use. The tags in this window name the same buttons. In a layout with a viewport selected, the viewport's lock and scale come first on the bar. The object snaps live in a list behind the button with a square and a small grip at its corner, before the object isolation button and the gear; it is lit while object snap is on. Each row of the list shows the mark the canvas uses for it, its name and a tick. A divider sets **Object snap** apart, and the rows beneath it fade while it is off. A row that is only unticked doesn't fade; only rows whose switch above them is off do. Press **F3** at any time, even mid-command or while typing, to switch object snap on and off.

Defaults: object snap, intersection, grid display, object snap tracking and lineweights are on; angle tracking starts at 45°. Snap to grid, tangent, perpendicular, parallel, extension, nearest, relative input and the lasso are off. **Reset to defaults** puts every setting back to how it starts.

---

*Related: [Object Snap Tracking](../../interface/vector-pins/), [Distance Tracking](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Coordinate Entry](../../interface/coordinate-entry/)*
