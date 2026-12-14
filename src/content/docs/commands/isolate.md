---
title: "Isolate Command — Show Only the Objects You Pick"
description: "The Isolate command hides everything in the space you are drawing in except the objects you pick, for the session only — nothing is deleted, changed or saved."
keywords: ["isolate objects CAD", "hide everything else", "focus on objects", "kulmanlab"]
group: layer
order: 6
---

# Isolate

The `Isolate` command hides everything in the space you are drawing in **except the objects you pick**, so you can work on one part of a busy drawing. Nothing is deleted or changed. Use [Unisolate](../unisolate/) to bring everything back.

## Usage

1. Type `Isolate`, or choose **Isolate objects** from the list under the isolation sign on the bar (a square, a circle and a triangle).
2. Click the objects to keep shown, or click two corners of a box. Click a picked object again to take it off the list.
3. Press **Enter** or **Space**. Everything else disappears.

If objects are already selected when you start, the command runs at once on them. With nothing picked, Enter reports that no objects are selected.

## What hidden means

Hidden objects are not drawn, picked, selected, snapped to, printed, or used as hatch boundaries. [Fit](../fit/) and the print window's fit-all area leave them out too, so an isolated part fills the view and the page.

## Session only

Hiding is never saved. Opening another drawing, or reopening this one, shows everything, and [export](../export-manager/) includes every object. While anything is hidden, the isolation sign on the bar is lit in the accent colour.

## Notes

- It works on the space you are drawing in: Model, or the current layout.
- To hide objects you pick instead, see [Hide](../hide/). To work with layers rather than objects, see [LayerIsolate](../layer-isolate/).

---

*Related: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
