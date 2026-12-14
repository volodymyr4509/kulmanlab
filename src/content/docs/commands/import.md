---
title: Import — Open DXF or JSON Files in KulmanLab CAD
description: "Use the Import command to open DXF or KulmanLab JSON files in KulmanLab CAD. Supports lines, circles, arcs, ellipses, polylines, splines, points, text, dimensions, leaders, hatches, solids and block references."
keywords: [import DXF file, open DXF in browser, import CAD file online, open DXF file, DXF viewer browser, import JSON CAD, KulmanLab import, free CAD DXF viewer, load drawing, DXF to browser]
group: file
order: 1
---

# Import

The **Import** command loads an existing drawing from your local file system into KulmanLab CAD. Both the standard **DXF** format and KulmanLab's own **JSON** format are supported.

## How to import a file

1. Click the **Import** toolbar button (folder icon) in the File panel at the top of the screen.
2. Your browser's file picker opens. Navigate to your drawing file and select it.
3. The drawing loads onto the canvas and the viewport fits all entities automatically. For large files a bar sweeps under the toolbar until the drawing appears.

Alternatively, you can drag and drop a file directly onto the canvas.

## Supported file formats

| Format | Extension | When to use |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Drawings from FreeCAD, LibreCAD, or other CAD tools |
| **JSON** *(native)* | `.json` | Drawings previously saved from KulmanLab CAD — full fidelity |

## What gets imported from DXF

KulmanLab parses the following DXF entity types:

| Entity type | DXF code | Notes |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygon and polyface meshes are skipped |
| Spline | `SPLINE` | |
| Point | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Read as a multileader with no text of its own; the annotation next to it is read as text |
| Hatch | `HATCH` | Pattern name, scale, and angle are read; a name not in your pattern library falls back to ANSI31. See [Hatch](../hatch/) |
| Block Reference | `INSERT` | Drawn as the file saved it: attribute values shown, entities a dynamic block's state hides left out |
| Solid | `SOLID` | A flat fill with three or four corners, such as a scale bar's black segments |

Layer definitions, linetype tables, and text, leader and dimension styles are also imported from the DXF file when present.

Layouts come in too, each with its own paper size, viewports and entities, and their tabs open in the file's own order. Whatever is drawn on a layout — a title block, a border, notes — stays on that layout instead of landing in model space.

Entities that use unsupported DXF types are skipped — the rest of the drawing still loads, and the terminal lists each skipped type with a count.

## File naming and storage

The imported file keeps its original name. If that name is already used by another saved drawing, a Finder/Explorer-style suffix is appended automatically (`myplan (2)`, `myplan (3)`, …) so the existing entry is never overwritten. You can rename the file afterwards from the [File Manager](../file-manager/#renaming-a-file).

The drawing is automatically saved to browser storage (IndexedDB) after import, so it appears in the [File Manager](../file-manager/) panel and survives page reloads.

## What happens to the current drawing

Importing replaces the current canvas. There is no merge or append. The drawing you had open is already saved in browser storage and can be reopened from the [File Manager](../file-manager/).

## On startup

KulmanLab automatically reopens the most recently edited file when the page loads. If no saved files exist, a default sample drawing is loaded.

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|-------------|-----|
| Canvas is empty after import | The file holds only entity types that are not read | Those are skipped — the terminal lists each skipped type with a count, for example `Could not read 3DFACE: 12`. A file that is not a valid drawing at all reports `Could not read <file>: not a valid drawing file` |
| Import button does nothing | Browser blocked the file picker | Click the button once more; some browsers require a fresh user gesture |
| Dimensions look wrong | DXF from a tool that writes non-standard dimension geometry | Re-export from the source app using a current DXF version |

## Related commands

- [Export Manager](../export-manager/) — download the current drawing as DXF or JSON
- [File Manager](../file-manager/) — browse and restore drawings saved in the browser
- [New File](../new-file/) — start a blank drawing
