---
title: KulmanLab CAD — Command Reference
description: KulmanLab CAD command reference — complete guide to every drawing, edit, annotation, layer, measure, and file command in KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD commands, free browser CAD, DXF editor online, drawing commands, kulmanlab commands]
group: overview
order: 1
---

# KulmanLab CAD — Command Reference

Welcome to the **KulmanLab CAD** command reference. [KulmanLab CAD](https://kulmanlab.com) is a free browser-based CAD tool for drawing, editing, and exporting DXF files — no installation required. Use the sidebar to browse all available commands grouped by panel.

## Shapes

| Command | What it does |
|---------|-------------|
| [Line](./commands/line/) | Draw a straight line between two points |
| [Polyline](./commands/polyline/) | Draw a multi-segment open path |
| [Rectangle](./commands/rectangle/) | Draw an axis-aligned rectangle |
| [Polygon](./commands/polygon/) | Draw a regular polygon from its center or an edge |
| [Circle](./commands/circle/) | Draw a circle from its center and radius or diameter, or through two or three points |
| [Arc](./commands/arc/) | Draw an arc through three points, or from its start, center, end, angle, length, direction or radius |
| [Ellipse](./commands/ellipse/) | Draw an ellipse by center and two axes |
| [Hatch](./commands/hatch/) | Fill the region enclosing a picked point with a pattern |
| [Spline CV](./commands/spline-cv/) | Draw a spline by placing control vertices |
| [Spline Fit](./commands/spline-fit/) | Draw a spline that passes through clicked points |
| [Point](./commands/point/) | Place points at clicked or typed positions |
| [Point Divide](./commands/point-divide/) | Place points that divide an object into equal lengths |
| [Point Interval](./commands/point-interval/) | Place points a set length apart along an object |

## Edit

| Command | What it does |
|---------|-------------|
| [Move](./commands/move/) | Move selected entities to a new position |
| [Copy](./commands/copy/) | Copy selected entities to a new position |
| [Rotate](./commands/rotate/) | Rotate selected entities around a base point |
| [Mirror](./commands/mirror/) | Mirror selected entities across a line |
| [Scale](./commands/scale/) | Scale selected entities around a base point |
| [Align](./commands/align/) | Translate, rotate, and optionally scale entities using point pairs |
| [Stretch](./commands/stretch/) | Move the points inside the selection window and keep the rest in place |
| [Delete](./commands/delete/) | Remove selected entities from the drawing |
| [Trim](./commands/trim/) | Cut a line, arc, circle, ellipse, polyline or spline at its intersections |
| [Extend](./commands/extend/) | Extend a line, arc, ellipse or open polyline to the nearest boundary |
| [Offset](./commands/offset/) | Create a parallel copy of an entity at a given distance |
| [Fillet](./commands/fillet/) | Round a corner between two lines, arcs, circles, or polyline segments with a tangent arc |
| [Chamfer](./commands/chamfer/) | Cut a straight diagonal corner between two lines or polylines |
| [Explode](./commands/explode/) | Break a polyline into lines and arcs, or a block into what it draws |
| [Clipboard Copy](./commands/clipboard-copy/) | Copy the selection to the system clipboard |
| [Clipboard Paste](./commands/clipboard-paste/) | Paste entities from the system clipboard |
| [Undo](./commands/undo/) | Undo the last action |
| [Redo](./commands/redo/) | Redo the last undone action |
| [Array Grid](./commands/array-grid/) | Repeat entities in a rectangular grid of rows and columns |
| [Array Polar](./commands/array-polar/) | Repeat entities round a center point |

## Annotate

| Command | What it does |
|---------|-------------|
| [Text](./commands/text/) | Place a text label on the canvas |
| [Leader](./commands/leader/) | Draw a multileader annotation with arrowhead and text |
| [LeaderAdd](./commands/leader-add/) | Add an extra arm to an existing multileader |
| [LeaderRemove](./commands/leader-remove/) | Remove an arm from an existing multileader |
| [Dimension Linear](./commands/dim-linear/) | Add a horizontal or vertical dimension |
| [Dimension Aligned](./commands/dim-aligned/) | Add a dimension aligned to two points |
| [Dimension Continue](./commands/dim-continue/) | Chain a new dimension from the last one |
| [Dimension Radius](./commands/dim-radius/) | Add a radius dimension to a circle or arc |
| [Dimension Diameter](./commands/dim-diameter/) | Add a diameter dimension to a circle or arc |
| [Dimension Angular](./commands/dim-angular/) | Add an angular dimension to two lines, an arc, or a circle |

## Layer

| Command | What it does |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Add layers and edit freeze, lock, plot, color, lineweight, and linetype for each |
| [LayerMakeCurrent](./commands/layer-make-current/) | Set the current layer to match a clicked entity's layer |
| [LayerMatch](./commands/layer-match/) | Reassign selected entities to match the layer of a source entity |
| [LayerIsolate](./commands/layer-isolate/) | Freeze all layers except those of the selected entities |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Unfreeze all layers in one step |
| [Isolate](./commands/isolate/) | Hide everything except the objects you pick |
| [Hide](./commands/hide/) | Hide the objects you pick |
| [Unisolate](./commands/unisolate/) | Show everything Isolate and Hide put away |

## Layouts

| Command | What it does |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Create a viewport in a paper layout by picking two corners |
| [ViewportCopy](./commands/viewport-copy/) | Duplicate a viewport to a new position |
| [PageManager](./commands/page-manager/) | Edit paper size and scale for a layout |

## Blocks

| Command | What it does |
|---------|-------------|
| [Block Create](./commands/block-create/) | Make a block from objects |
| [Block Insert](./commands/block-insert/) | Place a block picked from previews of the drawing's blocks |

## Navigate

| Command | What it does |
|---------|-------------|
| [Pan](./commands/pan/) | Click and drag to move the viewport |
| [Zoom In](./commands/zoom-in/) | Zoom the viewport in |
| [Zoom Out](./commands/zoom-out/) | Zoom the viewport out |
| [Fit](./commands/fit/) | Fit all entities into the viewport |
| [Object Snap Settings](./commands/object-snap-settings/) | Drafting settings: object snaps, tracking, grid and input in one window |
| [Options](./commands/options/) | Theme, accent colour, hover glow, language and DXF unit |
| [Help](./commands/help/) | Contact address and the technical details a bug report needs |

## Measure

| Command | What it does |
|---------|-------------|
| [Measure](./commands/measure/) | Read distances, lengths, angles and areas around the cursor |
| [Distance](./commands/distance/) | Measure the distance between two points |
| [Angle](./commands/angle/) | Measure the angle between three points |
| [Area](./commands/area/) | Measure the area and perimeter of a polygon |

## Styles

| Command | What it does |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Copy color, layer, and other properties from one entity to others |
| [Font Manager](./commands/font-manager/) | Browse, select, and upload custom TTF fonts |
| [FontAdd](./commands/font-add/) | Upload a custom TTF font directly from the terminal |
| [Hatch Manager](./commands/hatch-manager/) | Browse the hatch pattern library and upload .pat files |
| [HatchAdd](./commands/hatch-add/) | Upload a .pat pattern file from the terminal |
| [TextStyle](./commands/text-style/) | Create and manage named text styles for new Text |
| [LeaderStyle](./commands/leader-style/) | Create and manage named multileader styles |
| [DimensionStyle](./commands/dimension-style/) | Create and manage named styles for new dimensions |

## File

| Command | What it does |
|---------|-------------|
| [Import](./commands/import/) | Open a DXF or JSON drawing file, from your computer or Google Drive |
| [New File](./commands/new-file/) | Start a fresh blank drawing |
| [File Manager](./commands/file-manager/) | Browse, rename, or delete drawings saved in your browser |
| [Print Manager](./commands/print-manager/) | Export a drawing area as an image or PDF |
| [Share](./commands/share/) | Make a link that opens a copy of the drawing, via Google Drive |
| [Export Manager](./commands/export-manager/) | Save the drawing as DXF or JSON, to your computer or Google Drive |
| [WipeStorage](./commands/wipestorage/) | Clear all drawings from browser storage |

## Recovery

If the app crashes on every startup (for example, after working with extremely large coordinates), you can clear all locally stored data by appending `?resetKulmanLocalStorage` to the URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

This deletes everything from the browser's local database and opens the sample drawing the app starts with. The `?resetKulmanLocalStorage` parameter removes itself from the URL automatically. Use this as a last resort when [WipeStorage](./commands/wipestorage/) is unreachable because the app won't load at all.

## How commands work

Every command follows the same pattern:

1. **Activate** — click the toolbar button or type the command name in the terminal at the bottom of the screen.
2. **Follow the prompt** — the terminal shows what input is expected next.
3. **Finish or cancel** — most commands finish automatically after the last input. Press **Escape** at any time to cancel.

Typed commands also accept the standard short aliases, such as `L` for Line, `C` for Circle, `TR` for Trim and `X` for Explode.

## Selecting objects

Several edit commands (Move, Copy, Rotate, Mirror, Scale, Delete) share the same selection behaviour:

- **Click** an entity to select or deselect it.
- **Box to the right** (click an empty spot, move left to right and click again) for strict selection — only entities fully inside the box are selected.
- **Box to the left** (right to left) for crossing selection — any entity that intersects the box is selected.
- Press **Enter** or **Space** to confirm the selection and proceed to the next step.

With no command running, you can also select by **lasso**: press on an empty spot and drag around what you want. Drawn clockwise it takes only what lies wholly inside; drawn anticlockwise it also takes what it touches. It is off by default: turn it on with the **Lasso** toggle in the control bar.
