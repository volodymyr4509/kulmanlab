---
title: Arc Command — Draw Three-Point Arcs Using the Circumcircle Method
description: The Arc command draws a circular arc through three points, or in nine other ways from its start, center, end, angle, length, direction or radius. Start and end grips let you drag the arc endpoints to a new angle and radius after placement. Full DXF round-trip as ARC entities.
keywords: [CAD arc command, three point arc CAD, circumcircle arc, draw arc CAD, ARC DXF entity, arc grip editing, kulmanlab]
group: shapes
order: 5
---

# Arc

By default the `arc` command draws a circular arc through three points you click. That arc is computed as the unique circumcircle passing through all three points — no need to specify a center or radius directly. The arc runs from the first click to the third click, passing through the second.

## Drawing an arc

1. Type `arc` in the terminal or click the **Arc** toolbar button.
2. **Click the first point** — one end of the arc. Or type `X,Y` and press **Enter** for an exact coordinate.
3. **Click the second point** — a point the arc must pass through (controls curvature and direction). Coordinate entry works here too.
4. **Click the third point** — the other end of the arc. The arc is placed and the command exits. Coordinate entry works here too.

```
           ● (2nd click — midpoint on the curve)
          / \
         /   \
        ●     ●
     1st       3rd
```

A line preview connects the first two clicks while you position the third. From the second click onward a live arc preview tracks the cursor.

> **Collinear points**: if all three points lie on a straight line the arc cannot be computed, no entity is placed and the command ends. Run `arc` again with a second point off the line.

## Other ways to draw an arc

The arrow on the **Arc** button (or holding the button down) lists every way, with an icon for each: 3-Point; Start, Center, End / Angle / Length; Start, End, Angle / Direction / Radius; and Center, Start, End / Angle / Length. Picking one starts an arc that way, and the button then shows it. The command starts the way the last arc was drawn, until the page is reloaded.

Three points is the default. At some prompts the terminal shows options in square brackets, such as `[Center=false]` — type the option's letter to switch it on (`[Center=true]`) and again to switch it off. Combined, they draw the arc in six more ways:

| Method | Turn on | Last step |
|---|---|---|
| Start, Center, End | `C` | end point |
| Start, Center, Angle | `C`, `A` | angle |
| Start, Center, Length | `C`, `L` | chord length |
| Start, End, Angle | `E` | angle |
| Start, End, Direction | `E`, `D` | tangent direction |
| Start, End, Radius | `E`, `R` | radius |

- In the last step of every method except Start, Center, End, either type a number and press **Enter** or **Space**, or move the cursor and click — the cursor is read as that number (a direction for an angle or tangent direction, a distance for a chord length or radius).
- A positive angle runs counter-clockwise from the start, a negative one clockwise. An angle of 0° or whole turns makes no arc and the terminal says so.
- A positive chord length or radius takes the short way round, a negative one the long way. A chord longer than the diameter, or a radius under half the chord, is refused and the terminal states the limit.
- Start, Center, End uses only the direction of the end point from the center: the arc runs counter-clockwise from the start to wherever that direction meets the circle. The tangent direction is the heading, in degrees from the X axis, in which the arc leaves its start.
- To pick the center before the start point, type `C` at the very first prompt.
- The option letters follow the language of the interface; the letters shown here are the English ones.

## Coordinate entry

At any of the three steps you can type an exact position instead of clicking:

1. Type the X value.
2. Press `,` — the terminal shows `[X], [Y{cursor}]`.
3. Type the Y value.
4. Press **Enter** to place the point.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X coordinate entry, or type the number in a last step that takes one |
| `,` | Lock X and move to Y entry |
| `Backspace` | Delete last typed character |
| `Enter` / `Space` | Confirm typed coordinate or number |
| `C` `E` `A` `L` `D` `R` | Turn an option on or off: `C` Center, `E` End, `A` Angle, `L` Length, `D` Direction, `R` Radius |
| `Escape` | Discard all placed points and exit |

## Grip editing — adjusting endpoints and radius

A selected arc exposes three grips:

| Grip | Position | What it does |
|------|----------|--------------|
| **Center** | Geometric center of the circumcircle | Moves the whole arc; radius and angles unchanged |
| **Start** | Endpoint at the start angle | Drag to set a new start angle and radius |
| **End** | Endpoint at the end angle | Drag to set a new end angle and radius |

Dragging a start or end grip repositions it to the drag location and recalculates both the angle and the radius from that new position relative to the center. The center and the opposite end's angle stay the same, so the opposite endpoint moves in or out with the new radius.

## Selecting arcs

| Method | Behaviour |
|--------|-----------|
| **Click** | Selects if the click lands near the arc curve (not the chord) |
| **Drag right** (strict) | Sample points distributed along the arc must all lie inside the box |
| **Drag left** (crossing) | Any part of the arc that falls inside or crosses the box selects it |

## Supported edit commands

| Command | What happens to the arc |
|---------|------------------------|
| [Move](../move/) | Translates the center; radius and angles unchanged |
| [Copy](../copy/) | Creates an identical arc at a new position |
| [Rotate](../rotate/) | Rotates the center and shifts start/end angles by the rotation amount |
| [Mirror](../mirror/) | Reflects the center and inverts start/end angles across the mirror axis |
| [Scale](../scale/) | Scales the center position and multiplies the radius by the scale factor |
| [Offset](../offset/) | Creates a concentric arc at a larger or smaller radius, same angle span |
| [Trim](../trim/) | Cuts away part of the arc at intersections |
| [Extend](../extend/) | Grows an end along its circle to a boundary |
| [Fillet](../fillet/) | Joins the arc to another object with a tangent arc |
| [Delete](../delete/) | Removes the arc |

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
| Center X / Center Y | Center of the circumcircle |
| Radius | Radius of the circumcircle |
| Start Angle | Angle in degrees where the arc begins (measured from the positive X axis) |
| End Angle | Angle in degrees where the arc ends |

## Arc vs Circle — when to use which

| | Arc | Circle |
|---|-----|--------|
| Span | Partial — first to third click | Full 360° |
| Input method | Three points on the curve | Center + radius (click or type) |
| Typed input | X,Y for points; angle, chord length, radius or direction in some ways | Radius or diameter |
| Resize after placement | Drag start/end grips | Drag any cardinal grip |
| Best for | Fillets, rounded corners, arched paths | Full holes, round features |

## DXF — ARC entity

Arcs are saved as `ARC` entities in the DXF file, storing center coordinates, radius, start angle, and end angle. All properties — including color, layer, linetype, linetype scale, and lineweight — round-trip without loss. Any DXF-compatible application (LibreCAD, FreeCAD, etc.) reads these as standard arcs.
