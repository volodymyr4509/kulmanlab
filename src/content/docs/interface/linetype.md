---
title: Linetype Toolbar Picker — Control Dash Patterns in KulmanLab CAD
description: The linetype picker in the KulmanLab CAD toolbar sets the dash pattern applied to all newly drawn entities. Supports all linetypes loaded from the current DXF file plus the built-in linetypes, From Layer (ByLayer) and Continuous.
keywords: [CAD linetype, dash pattern, dashed line, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

The **linetype** chip in the toolbar controls the dash pattern assigned to every new entity you draw. Click it to open the picker dropdown.

## Options

| Value | Meaning |
|-------|---------|
| **From Layer** | Entity inherits the linetype defined on its layer. Shown as `ByLayer` in DXF. |
| **Continuous** | Solid unbroken line — no dash pattern. |
| **Named linetypes** | Any dashed linetype in the drawing (e.g. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). The dropdown shows a live preview of each pattern and its definition string. |

## How it applies

The selected linetype is applied to every entity created after the change. It does not retroactively affect existing entities.

To change the linetype of existing entities, select them and edit the **Linetype** field in the properties panel, or use [MatchProperties](../../commands/match-properties/) to copy it from another entity.

## Linetype scale

Each entity also has a **Linetype Scale** property (default `1`). The dash pattern is multiplied by this factor. A value of `2` makes the dashes twice as long; `0.5` makes them half as long. Edit it in the properties panel after selecting an entity.

## Available linetypes

The dropdown lists the linetypes of the current drawing. A new drawing already has the standard set — `ACAD_ISO02W100` to `ACAD_ISO15W100`, and `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` and `PHANTOM` with their `2` and `X2` sizes. When you import a DXF, the linetypes in its `LTYPE` table come first, followed by any standard ones the file doesn't name.

If you need a linetype that is not in the list, import a DXF file that contains it — the linetype then appears in the picker for that drawing.

## DXF compatibility

Linetype names are stored as strings in entity records. `ByLayer` and `ByBlock` are the standard DXF sentinel values. Named linetypes and their dash, gap and dot patterns are kept on export. Shapes or text embedded in a complex linetype are not.
