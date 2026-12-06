---
title: "Zoom Out Command — Reduce the Viewport Zoom by 1.5× Per Step"
description: "The Zoom Out command divides the current zoom level by 1.5× and exits immediately. Centered on the viewport midpoint. Use the scroll wheel to zoom out toward the cursor for finer control."
keywords: [CAD zoom out, reduce viewport zoom, zoom out command, overview CAD, 1.5x zoom step, kulmanlab]
group: navigate
order: 3
---

# Zoom Out

The `zoomout` command divides the current zoom level by **1.5×** (equivalent to multiplying by ~0.667) and exits immediately, centered on the viewport midpoint. It is the inverse of [Zoom In](../zoom-in/).

## Zooming out

Click the **Zoom Out** toolbar button or type `zoomout` in the terminal. The zoom is applied instantly and the command exits — no click on the canvas required.

## How the 1.5× step works

| Current zoom | After one Zoom Out |
|-------------|-------------------|
| 1.50× | 1.00× |
| 2.25× | 1.50× |
| 10.00× | 6.67× |
| Already as far out as it goes | No change |

The zoom level is always shown in the **bottom-right corner** of the canvas. There is no fixed lower number: zooming out stops where the view just fills the drawing space, so it depends on the size of the window. At that limit the zoom value turns red until the zoom moves off it.

## Toolbar zoom-out vs scroll wheel

| | Zoom Out button | Scroll wheel |
|---|----------------|-------------|
| Zoom center | Viewport midpoint | Cursor position |
| Step size | 1.5× per click | ~1.03× per tick for a typical mouse |
| Activation required | No | No — works always |
| Best for | Stepping back to see more context | Smooth, cursor-anchored zoom-out |

## Keyboard reference

There are no keyboard shortcuts for this command. Use the scroll wheel instead — it works at any time without activating any command.

## Related view commands

| Command | What it does |
|---------|-------------|
| [Zoom In](../zoom-in/) | Multiplies zoom by 1.5× per step |
| [Fit](../fit/) | Resets zoom to show all entities |
| [Pan](../pan/) | Shifts the viewport without zooming |
