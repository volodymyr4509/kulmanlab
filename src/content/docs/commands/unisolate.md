---
title: "Unisolate Command — Show Everything Isolate and Hide Put Away"
description: "The Unisolate command shows again every object that Isolate and Hide put out of sight."
keywords: ["unisolate CAD", "show hidden objects", "end isolation", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

The `Unisolate` command shows again **every object** that [Isolate](../isolate/) and [Hide](../hide/) put out of sight. It runs at once, with no selection or prompt, and the terminal says how many objects were shown again.

## Usage

Type `Unisolate`, or choose **End object isolation** from the list under the isolation sign on the bar. The entry is faded while nothing is hidden.

## Notes

- Closing the drawing does the same: hiding lasts the session only, so reopening a file shows everything anyway.
- It doesn't touch frozen layers. For those, see [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Related: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
