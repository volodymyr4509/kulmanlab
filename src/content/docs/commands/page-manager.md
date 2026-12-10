---
title: PageManager Command — Edit Layout Paper Size and Scale
description: The PageManager command opens the page settings panel for a layout, where you can change paper format, orientation, and drawing units scale.
keywords: [page manager, layout settings, paper size, drawing scale, layout space, kulmanlab]
group: layouts
order: 3
---

# PageManager

The `PageManager` command opens the page settings dialog for a layout, letting you change the paper format, orientation, and the scale between drawing units and paper.

## Opening the Page Manager

- Type `PageManager` in the terminal, **or**
- Right-click a layout tab at the bottom and choose **Page Manager**.

## Settings

| Setting | Description |
|---------|-------------|
| **Layout** | Which layout the settings apply to |
| **Paper format** | Standard sheet size (A4, A3, A2, Letter, etc.) |
| **Orientation** | Portrait or Landscape |
| **Scale** | How drawing units map to paper: pick from the list, or type your own as so many mm or inches = so many units |

Changing the paper size or scale rescales all existing viewports in the layout proportionally so their positions remain correct.

## Notes

- PageManager only applies to paper layouts. It is not available in model space.
- Switching between Model and a layout ends the command that is running, as Escape does, because its points belong to the space it started in.
- To add a new layout, click the **+** button in the tab bar at the bottom.
- To rename or delete a layout, right-click its tab.
- To reorder layouts, drag a tab along the tab bar and let go where it should sit; Model stays first. The new order is saved, can be undone, and is written to DXF.
