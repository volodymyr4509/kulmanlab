---
title: Export Manager — Save Drawings as DXF or JSON to Your Computer or Google Drive
description: "Save the current drawing as DXF or JSON, to your computer or your own Google Drive, ticking which entity types and styles go in. Both carry geometry, text, dimensions, leaders, hatches, solids and block references, plus layers and linetypes."
keywords: [export DXF, save DXF to Google Drive, export to Google Drive, export CAD file, download DXF browser, save DXF online, export JSON CAD, KulmanLab export, CAD file download, DXF export, save drawing to file, DXF download]
group: file
order: 6
---

# Export Manager

The `exportmanager` command saves the current drawing as **DXF** for compatibility with other CAD tools or as **JSON** for full-fidelity saves within KulmanLab CAD. It goes to your computer as a download, or to a KulmanLab folder in your own [Google Drive](#saving-to-google-drive). One checklist decides what goes into the file.

## How to export

1. Click the **Export** toolbar button (download icon) in the File panel, or type `exportmanager` in the terminal.
2. The **Export Manager** window opens. On the left are the **Format** and **Save to** cards; on the right, under **Choose what to include**, is a list of the drawing's entity types and a list of its styles, each row with a checkbox and a count. A line above them reads, for example, *12 of 12 objects*.
3. Pick **DXF** or **JSON** under **Format**, and check the **Units** list beside it.
4. Under **Save to**, pick **This computer** or **Google Drive**.
5. Untick anything you want left out. Everything starts ticked.
6. Click **Export**. The window closes once the file has been downloaded or saved to Drive.

Press `Escape`, click **Cancel** or the ✕, or click outside the window to close it without exporting. The window keeps one size whichever format or destination you pick. **Format** and **Save to** are remembered for next time; a first-time visitor starts on JSON and Google Drive.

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

The **Format** switch at the top of the left column picks the file type for the single **Export** button.

| Format | Extension | Best for | Limitations |
|--------|-----------|----------|-------------|
| **JSON** *(native)* | `.json` | Saving work to reopen in KulmanLab CAD | Not compatible with other CAD tools |
| **DXF** | `.dxf` | Sharing with FreeCAD, LibreCAD, etc. | How much survives depends on the receiving application |

**When to use JSON:** anytime you want to save a complete copy of your work. JSON is KulmanLab's native format and preserves every entity exactly — including dimensions, leaders, hatches, and all layer data.

**When to use DXF:** when you need to hand off the drawing to someone using another CAD application. The exported file uses AC1032 DXF format and can be opened in most DXF-compatible tools.

## Saving to Google Drive

Under **Save to**, choose **Google Drive** to put the file in your own Drive instead of downloading it. A note under the choice says where it goes.

- **A KulmanLab folder.** The file lands in a folder named KulmanLab in your Drive. KulmanLab asks Google only for access to files it saves itself (the `drive.file` permission), so it can reach nothing else in your Drive.
- **Saving again updates the file.** Exporting the same drawing in the same format again overwrites its Drive file instead of adding a copy. A DXF and a JSON of one drawing are two separate files.
- **Signing in.** The first time, Google opens a sign-in window asking for that access. After that KulmanLab reuses the access while it lasts, so you are asked less often. You can remove its access at any time in your Google account's permissions.
- **When it is done.** The terminal reports *Saved to Google Drive* with the file name.

If saving fails, a message appears beside **Export** and the window stays open so you can try again:

| Message | What to do |
|---|---|
| Google Drive access was not allowed | You closed or declined Google's window. Export again and allow access. |
| The Google sign-in window was blocked | Allow pop-ups for the site, then try again. |
| Could not save to Google Drive | Check your connection and try again. |

Choose **This computer** instead and the browser downloads the file, usually into its Downloads folder, and each export makes a new file.

:::note Not available everywhere
Google can't be reached from some countries. There the **Save to** card is hidden and the Export Manager only downloads.
:::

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

## Units

The **Units** list under **Format** says which unit a DXF declares: millimeters (the default), centimeters, meters, inches, feet or unitless. The numbers are written exactly as drawn; only the declared unit changes, which is what a laser cutter or another CAD tool reads to size the part. It is shown for JSON too, but only a DXF is written in a unit.

The list starts from the **Units** row in [Options](../options/) each time Export Manager opens; a unit picked here is for that export only, and the next one starts from Options again.

## Exported file name

The file is named after the current drawing file (e.g. `myplan.json`), with the extension changed to match the chosen format, whether it is downloaded or saved to Drive. A drawing that has never been named exports as `drawing.dxf` or `drawing.json`.

## Difference between Export Manager and Print Manager

| Feature | Export Manager | Print Manager |
|---------|--------|-------|
| Output | Vector source file (.dxf / .json) | Raster image (.png / .jpeg / .webp / .pdf) |
| Editable in other tools | Yes (DXF) | No |
| Preserves layers & linetypes | Yes | No (rendered flat) |
| Captures dimensions & leaders | Yes | Yes |

Use **Export Manager** when you need an editable file. Use [Print Manager](../print-manager/) when you need a visual snapshot.

## Related commands

- [Import](../import/) — open a DXF or JSON file, from your computer or Google Drive
- [Share](../share/) — make a link that opens a copy of the drawing
- [Print Manager](../print-manager/) — export the canvas as a PNG, JPEG, WebP, or PDF image
- [File Manager](../file-manager/) — browse drawings saved in browser storage
