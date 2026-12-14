---
title: Export Manager — Download Drawings as DXF or JSON in KulmanLab CAD
description: "Download the current drawing as DXF or JSON, ticking which entity types and styles go in. Both carry geometry, text, dimensions, leaders, hatches, solids and block references, plus layers and linetypes."
keywords: [export DXF, export CAD file, download DXF browser, save DXF online, export JSON CAD, KulmanLab export, CAD file download, DXF export, save drawing to file, DXF download]
group: file
order: 6
---

# Export Manager

The `exportmanager` command downloads the current drawing to your file system, as **DXF** for compatibility with other CAD tools or as **JSON** for full-fidelity saves within KulmanLab CAD. One checklist decides what goes into the file.

## How to export

1. Click the **Export** toolbar button (download icon) in the File panel, or type `exportmanager` in the terminal.
2. The **Export Manager** popup opens with a list of the drawing's entity types and a list of its styles, each row with a checkbox and a count.
3. Untick anything you want left out. Everything starts ticked.
4. Click **Export JSON** or **Export DXF**. The file downloads to your default downloads folder and the popup closes.

Press `Escape` to close the popup without exporting.

## Choosing what to export

The **Entity** list has a row for each type the drawing actually holds, out of:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

The **Style** list has three rows: text styles, leader styles and dimension styles. Unticking one leaves only its built-in styles, such as `Standard`, in the file.

- **One selection serves both formats.** What you untick is left out whether you click **Export JSON** or **Export DXF**.
- **The checkbox in a list's header** ticks or unticks the whole list.
- **The counts are a snapshot.** They are taken when the popup opens. Close and reopen to refresh them.
- **The Entity list covers model space.** It counts and filters model-space entities only. Whatever is drawn on a layout, or inside a block definition, goes into the file whatever is ticked.
- **Nothing is deleted.** Unticking shapes the exported file only — the drawing itself is untouched.

**Linear Dimensions** covers linear, aligned, and continued dimensions: they are one entity type created by three different commands. Radius, diameter, and angular dimensions each get their own row.

This is what makes a cut file straightforward. Untick Text, the dimension rows, Leaders, and Hatches, and **Export DXF** leaves only cut geometry in model space — see [preparing a DXF for laser cutting](/blog/prepare-dxf-for-laser-cutting/).

## Choosing a format

| Format | Extension | Best for | Limitations |
|--------|-----------|----------|-------------|
| **JSON** *(native)* | `.json` | Saving work to reopen in KulmanLab CAD | Not compatible with other CAD tools |
| **DXF** | `.dxf` | Sharing with FreeCAD, LibreCAD, etc. | How much survives depends on the receiving application |

**When to use JSON:** anytime you want to save a complete copy of your work. JSON is KulmanLab's native format and preserves every entity exactly — including dimensions, leaders, hatches, and all layer data.

**When to use DXF:** when you need to hand off the drawing to someone using another CAD application. The exported file uses AC1032 DXF format and can be opened in most DXF-compatible tools.

## What is exported per format

### JSON export

Every entity type is included:

- Lines, circles, arcs, ellipses, polylines, splines, points
- Text
- Dimensions (linear, aligned, continued, radius, diameter, angular)
- Leaders (multileaders)
- Hatches, including their pattern, scale, angle, and origin
- Layers and linetypes
- Layouts with their viewports, and text, leader and dimension styles
- Solids and block references, with the blocks they draw

### DXF export

Every entity type is included:

- Lines, circles, arcs, ellipses, polylines (exported as `LWPOLYLINE`), splines, points
- Text, written as `MTEXT` with its per-run formatting — font, height, bold, italic, underline, strikethrough
- Dimensions (linear, aligned, continued, radius, diameter, angular), as standard `DIMENSION` entities
- Leaders, as `MULTILEADER`
- Hatches, with their pattern, scale, angle, and origin
- Layers and linetypes
- Layouts, with their names, paper size and tab order, everything drawn on each, and their viewports with scale and lock — so a layout comes back intact when the file is opened again
- Solids as `SOLID`, and block references as `INSERT` with their attribute values, their blocks written as block definitions

The file is written as AC1032 DXF, so a drawing exported from KulmanLab opens with its annotation intact in other DXF-capable tools rather than arriving as bare geometry.

What each receiving application then does with it still varies — DXF support differs between tools, and an older one may ignore entities a newer one reads. If a drawing has to look identical everywhere, [Print Manager](../print-manager/) captures it as a PDF or image instead.

## DXF units

The **DXF units** list under the lists says which unit the file declares: millimeters (the default), centimeters, meters, inches, feet or unitless. The numbers are written exactly as drawn; only the declared unit changes, which is what a laser cutter or another CAD tool reads to size the part. The list starts from the **Units** row in [Options](../options/) each time Export Manager opens; a unit picked here is for that export only, and the next one starts from Options again.

## Exported file name

The downloaded file is named after the current drawing file (e.g. `myplan.json`), with the extension changed to match the chosen format. A drawing that has never been named exports as `drawing.dxf` or `drawing.json`.

## Difference between Export Manager and Print Manager

| Feature | Export Manager | Print Manager |
|---------|--------|-------|
| Output | Vector source file (.dxf / .json) | Raster image (.png / .jpeg / .webp / .pdf) |
| Editable in other tools | Yes (DXF) | No |
| Preserves layers & linetypes | Yes | No (rendered flat) |
| Captures dimensions & leaders | Yes | Yes |

Use **Export Manager** when you need an editable file. Use [Print Manager](../print-manager/) when you need a visual snapshot.

## Related commands

- [Import](../import/) — open a DXF or JSON file
- [Print Manager](../print-manager/) — export the canvas as a PNG, JPEG, WebP, or PDF image
- [File Manager](../file-manager/) — browse drawings saved in browser storage
