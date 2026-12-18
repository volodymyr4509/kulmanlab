---
title: Import — Open DXF or JSON Files from Your Computer or Google Drive
description: "Use the Import command to open DXF or KulmanLab JSON files from your computer or Google Drive in KulmanLab CAD. Supports lines, circles, arcs, ellipses, polylines, splines, points, text, dimensions, leaders, hatches, solids and block references."
keywords: [import DXF file, import from Google Drive, open DXF in browser, import CAD file online, open DXF file, DXF viewer browser, import JSON CAD, KulmanLab import, free CAD DXF viewer, load drawing, DXF to browser]
group: file
order: 1
---

# Import

The **Import** command loads an existing drawing into KulmanLab CAD, from your computer or from your Google Drive. Both the standard **DXF** format and KulmanLab's own **JSON** format are supported.

## How to import a file

1. Click the **Import** toolbar button (folder icon) in the File panel at the top of the screen. A small menu opens with two items: **From this computer** and **From Google Drive**.
2. Pick **From this computer**, or type `import` in the terminal. Your browser's file picker opens. Navigate to your drawing file and select it.
3. The drawing loads onto the canvas and the viewport fits all entities automatically. For large files a bar sweeps under the toolbar until the drawing appears.

Alternatively, you can drag and drop a file directly onto the canvas.

## Importing from Google Drive

Pick **From Google Drive** in the Import menu, or type `importgoogledrive` in the terminal.

1. The first time, Google opens a sign-in window asking for access. KulmanLab asks only for the files it opens or saves itself, never the rest of your Drive.
2. Google's own file picker shows the DXF and JSON files in **My Drive** and **Shared with me**. Pick one.
3. The file is downloaded and imported exactly like a file from your computer — same formats, same naming, same loading bar. The original in Drive is only read, never changed.

A DXF that Drive stores under a generic file type isn't listed; download it and import it **from this computer** instead.

If the import fails, the terminal says why: *Could not open the file from Google Drive — check your connection and try again*, or *That file is no longer available in Google Drive* when it was moved or deleted. Where Google can't be reached, the Import button skips the menu and goes straight to the file picker.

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

The drawing is automatically saved to browser storage (IndexedDB) after import, so it appears in the [File Manager](../file-manager/) panel and survives page reloads. If the browser can't store it (its storage is full or blocked), the terminal warns once that your changes will be lost when the tab closes, and to export the drawing to keep your work.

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

- [Export Manager](../export-manager/) — save the current drawing as DXF or JSON, to your computer or Google Drive
- [Share](../share/) — send a link that opens a copy of the drawing
- [File Manager](../file-manager/) — browse and restore drawings saved in the browser
- [New File](../new-file/) — start a blank drawing
