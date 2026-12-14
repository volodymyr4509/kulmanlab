---
title: Circle Command — Center, Diameter, 2-Point and 3-Point Circles
description: The Circle command draws a circle from its center and radius or diameter, from two ends of a diameter, or through three points. Grips resize it by dragging, and it round-trips through DXF as a CIRCLE entity.
keywords: [CAD circle command, draw circle CAD, circle radius input, resize circle grip, CIRCLE DXF entity, dimradius circle, kulmanlab]
group: shapes
order: 4
---

# Circle

The `circle` command draws a circle in one of four ways; center and radius is the starting one. After the center is clicked you can set the radius either by clicking a second point on the canvas or by typing an exact number — both options are live at the same time.

## Drawing a circle

1. Type `circle` in the terminal or click the **Circle** toolbar button.
2. **Click the center point**, or type `X,Y` and press **Enter** for an exact coordinate.
3. Set the radius — either:
   - **Click any point** on the canvas — the distance from the center becomes the radius, or
   - **Type the radius** and press **Enter** for an exact value.

The circle is placed immediately and the command exits.

```
  center ●
          \  radius line preview
           \
            ● ← click here, or type a number
```

While in the radius phase, the live preview shows the circle at the current cursor distance and also draws a radius line from center to the current point.

## Center coordinate entry

Instead of clicking, you can type the center position:

1. Type the X value.
2. Press `,` — the terminal shows `[X], [Y{cursor}]`.
3. Type the Y value.
4. Press **Enter** to place the center and advance to radius input.

## Typed radius input

After the center is placed, typing immediately builds up a radius value:

| Key | Action |
|-----|--------|
| `0`–`9`, `.` | Append digit to the radius value |
| `Backspace` | Delete the last typed character |
| `Enter` | Place the circle at the typed radius |

The accumulated value is shown in the terminal prompt (after `Enter radius or [Diameter=false]:`). The preview updates to show the typed radius while the cursor controls the direction of the radius line marker.

## Other ways to draw a circle

| Way | How | Then pick |
|---|---|---|
| Center, Radius | the default | center, then radius |
| Center, Diameter | press `D` at the radius prompt | center, then diameter |
| 2-Point | type `2P` at the first prompt | the two ends of a diameter |
| 3-Point | type `3P` at the first prompt | three points on the circle |

You can also pick the way from the arrow on the **Circle** button, or by holding the button down. The command starts the way the last circle was drawn, until the page is reloaded. Three points on one line make no circle, so you can pick the third again. The option letters follow the language of the interface.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X coordinate entry (point picks), or radius digit (radius prompt; no `-`) |
| `,` | Lock X and move to Y entry (center phase) |
| `2P`, `3P` | Switch to the 2-Point or 3-Point way of drawing (first prompt) |
| `D` | Give a diameter instead of a radius (radius prompt) |
| `Backspace` | Delete last typed character |
| `Enter` / `Space` | Confirm typed coordinate or radius |
| `Escape` | Cancel and reset |

## Grip editing — resizing the radius

A selected circle exposes five grips:

| Grip | Position | What it does |
|------|----------|--------------|
| **Center** | Center point | Moves the whole circle; radius stays unchanged |
| **Left** | Leftmost point (center − radius) | Drag to set a new radius = distance to center |
| **Right** | Rightmost point (center + radius) | Drag to set a new radius = distance to center |
| **Top** | Topmost point | Drag to set a new radius = distance to center |
| **Bottom** | Bottommost point | Drag to set a new radius = distance to center |

All four cardinal grips behave identically — the new radius equals the distance from the center to the drag position. The center stays fixed.

## Selecting circles

| Method | Behaviour |
|--------|-----------|
| **Click** | Selects if the click lands near the circumference |
| **Drag right** (strict) | The entire bounding square (center ± radius) must lie inside the box |
| **Drag left** (crossing) | Any part of the circumference that crosses or touches the box boundary selects the circle |

## Supported edit commands

| Command | What happens to the circle |
|---------|---------------------------|
| [Move](../move/) | Translates the center; radius unchanged |
| [Copy](../copy/) | Creates an identical circle at a new center |
| [Rotate](../rotate/) | Rotates the center around the base point; radius unchanged |
| [Mirror](../mirror/) | Reflects the center across the mirror axis; radius unchanged |
| [Scale](../scale/) | Scales the center position and multiplies the radius by the scale factor |
| [Offset](../offset/) | Creates a concentric circle at a larger or smaller radius |
| [Trim](../trim/) | Cuts away part of the circle between intersections, leaving an arc |
| [Fillet](../fillet/) | Joins the circle to another object with a tangent arc |
| [Delete](../delete/) | Removes the circle |

## Properties

**General**

| Property | Default | Meaning |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI color index |
| Layer | `0` | Layer assignment |
| Linetype | ByLayer | Named linetype pattern |
| Linetype Scale | 1 | Scale factor on the linetype pattern |
| Lineweight | ByLayer | Stroke width on screen and in print |

**Geometry**

| Property | Meaning |
|----------|---------|
| Center X / Center Y | Coordinates of the center point |
| Radius | Circle radius in drawing units |

## Circle vs Arc — when to use which

| | Circle | Arc |
|---|--------|-----|
| Span | Full 360° | Partial — defined by start and end angle |
| How to draw | Center + radius | Three points on the curve, or [other ways](../arc/) |
| Typed input | Radius or diameter | Angle, chord length, radius or direction, depending on the way |
| Resize grip | 4 cardinal points | Start and end points (angle + radius) |
| Dimensioning | Radius: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Best for | Full holes, bolt circles, round features | Fillets, partial curves, arched paths |

## DXF — CIRCLE entity

Circles are saved as `CIRCLE` entities in the DXF file. Center coordinates, radius, color, layer, linetype, linetype scale, and lineweight all round-trip without loss. Any DXF-compatible application reads these as standard circles.
