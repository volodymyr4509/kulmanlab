---
title: Print Manager — Export the Drawing as PNG, JPEG, WebP, or PDF
description: The PrintManager command opens the Print Manager — a dedicated export window with a live preview that exactly matches the exported file, a Quality/DPI setting, format selector, a Default/Monochrome/Blueprint print style, and optional area crop. Supports PNG, JPEG, WebP, and PDF.
keywords: [CAD export PNG, CAD export PDF, print CAD drawing, print manager, print quality DPI, monochrome export, blueprint print style, kulmanlab export]
group: file
order: 4
---

# Print Manager

The `PrintManager` command opens the **Print Manager** — a dedicated export window with a live preview canvas, format selector (PNG / JPEG / WebP / PDF), a print Style selector (Default / Monochrome / Blueprint), and optional area crop. Nothing is sent to a physical printer; the output is downloaded as a file. Objects hidden with [Isolate](../isolate/) or [Hide](../hide/) don't print, and the window's fit-all area leaves them out, so an isolated part fills the page.

## Opening the Print Manager

Click the **Print Manager** toolbar button, type `PrintManager` in the terminal, or press `Ctrl`+`P` (`Cmd`+`P` on macOS). The Print Manager opens immediately with a preview of the [export area](#selecting-a-custom-export-area).

The preview is rendered through the exact same code path, at the exact same pixel resolution, as the file you eventually export — changing Quality, Style, or the export area all re-render the preview immediately, so what you see is what downloads, not an approximation of it.

## Print Manager layout

The window has two panels:
- **Left sidebar** — all export controls.
- **Right panel** — live preview canvas that updates as you change settings. Scroll over it to zoom and drag to pan; this changes only the preview, not the export.

### Sidebar controls

| Control | Description |
|---------|-------------|
| **Change Area** | Crop to a custom rectangle on the canvas (see below) — actually crops the exported image, including on a layout with paper space, not just the on-screen preview |
| **Quality** dropdown | Sets the export resolution (see below) |
| **Style** dropdown | Default, Monochrome, or Blueprint — see *Print styles* below. Monochrome by default for clean print output |
| **Format** dropdown | PNG, JPEG, WebP, or PDF |
| **Export** button | Generate and download the file |
| **Cancel** button | Close the Print Manager |

## Print styles

The **Style** dropdown controls both the ink color entities are drawn with and the page background:

| Style | Ink | Page background |
|-------|-----|------------------|
| **Default** | Each entity's own color | White |
| **Monochrome** *(default)* | Solid black, regardless of entity/layer color | White |
| **Blueprint** | Solid white, regardless of entity/layer color | Deep Prussian-blue, with a faint reference grid |

Blueprint reproduces the look of a traditional cyanotype architectural print — white linework on a dark blue sheet. Its reference grid is sized relative to the page rather than to DPI, so it reads the same density at every Quality setting instead of getting denser as resolution increases.

## Quality and resolution

The **Quality** dropdown sets the DPI the export is rendered at:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(default)* | 150 |
| Presentation | 300 |
| Max | 600 |

On large paper the DPI is lowered just enough for the sheet to fit what one browser canvas can hold, so the plot never comes out blank: A1 at Max plots at 568 DPI and A0 at 401. The DPI shown next to the Quality dropdown is the one actually used, and line weights and the PDF page size are worked out from it.

Higher Quality produces a larger, sharper image at the same physical size — line weights scale up together with the resolution, so a line keeps the same *physical* thickness on paper at any Quality setting rather than looking thinner as DPI increases. Hairlines (lineweight `0`) and lines at the Default lineweight scale the same way. With **Show lineweights** turned off in the control bar, lines are instead drawn at a fixed thin pixel width that doesn't scale with Quality.

Changing Quality re-renders the preview immediately, so you see the actual sharpness (and file size trade-off) before exporting.

## Selecting a custom export area

By default the preview shows the bounding box of every entity in Model space — the same extent [Fit](../fit/) zooms to — or the full sheet on a layout. To export a specific region:

1. Click **Change Area** — the Print Manager hides and the canvas becomes interactive.
2. **Click the first corner**, or type `X,Y` and press **Enter** for an exact coordinate.
3. **Click the opposite corner** — the Print Manager reopens with the selected area in the preview.

Corners snap to grips and intersections like any other point pick, so you can crop to drawn geometry rather than by eye.

Press `Escape` during area selection to cancel and restore the previous area.

The preview canvas resizes dynamically to match the **exact aspect ratio** of the selected area, so the preview is pixel-accurate.

The chosen area is remembered separately for Model space and for each layout until you open another drawing or reload the page.

## Export formats

| Format | Best for | Notes |
|--------|----------|-------|
| **PNG** | Lossless, sharp lines | Style's page background baked in, no transparency |
| **JPEG** | Smaller file for sharing | 95% quality, slight compression |
| **WebP** | Smallest file for web | Same 95% quality, better compression than JPEG |
| **PDF** | Print-ready documents | Image embedded inside a PDF container at the selected Quality's DPI, sized so the page prints at true physical scale |

The exported file is named `kulman-<number>.<ext>` — the number is the export time in milliseconds, and JPEG files end in `.jpg` — and downloads straight away.

## Export resolution and background

- **Model space export**: the longer side of the selected area is 2000 pixels at the default Normal (150 DPI) Quality, and the other side follows its proportions. This scales with Quality — 960 at Draft, 4000 at Presentation, 8000 at Max.
- **Layout (paper space) export**: sized directly from the layout's paper dimensions at the selected DPI — e.g. an A4 sheet (210 × 297 mm) at Normal quality exports at roughly 1240 × 1754 px — so the Model space pixel size doesn't apply.
- Background follows the selected print **Style** — white for Default and Monochrome, deep Prussian-blue for Blueprint (see *Print styles* above).
- Layers marked as **non-plotting** are excluded from the export, except for model objects seen through a layout's viewport.

## Keyboard reference

| Key | Action |
|-----|--------|
| `Escape` (during area selection) | Cancel area selection, restore previous area |
| `Escape` (in Print Manager) | Close the Print Manager |
