---
title: "Hide Command — Hide the Objects You Pick"
description: "The Hide command hides the objects you pick and leaves everything else as it is, for the session only — nothing is deleted, changed or saved."
keywords: ["hide objects CAD", "hide entities", "kulmanlab"]
group: layer
order: 7
---

# Hide

The `Hide` command hides the **objects you pick**, leaving everything else as it is. Nothing is deleted or changed. Use [Unisolate](../unisolate/) to show them again.

## Usage

1. Type `Hide`, or choose **Hide objects** from the list under the isolation sign on the bar.
2. Click the objects to hide, or click two corners of a box. Click a picked object again to take it off the list.
3. Press **Enter** or **Space**. The picked objects disappear, and the terminal says how many were hidden.

If objects are already selected when you start, the command runs at once on them.

## What hidden means

Hidden objects are not drawn, picked, selected, snapped to, printed, or used as hatch boundaries. [Fit](../fit/) and the print window's fit-all area leave them out too.

## Session only

Hiding is never saved. Opening another drawing, or reopening this one, shows everything, and [export](../export-manager/) includes every object. While anything is hidden, the isolation sign on the bar is lit in the accent colour.

---

*Related: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
