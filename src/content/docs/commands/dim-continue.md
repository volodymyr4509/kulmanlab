---
title: Dimension Continue — Chain Dimensions from an Existing Baseline
description: The Dimension Continue command extends a chain of dimensions from the second extension line of the last placed dimension. It inherits the base dimension's angle, offset, arrow size, and text height automatically. Works with both linear and aligned bases.
keywords: [CAD dimension continue, dimcontinue, chain dimensions CAD, baseline dimension, continue dimension series, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

The `DimensionContinue` command (alias `dco`) chains new dimensions from the **second extension line** of an existing dimension. Each new segment is placed along the same measurement axis and at the same dimension-line offset as the base. Arrowheads, sizes, extension line lengths, precision, and unit format are copied from the base automatically; font, bold, italic, frame, and text gap are not.

## How chained dimensions look

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (base    p3           p4
           ext2 → new start)
```

Each rectangle is a separate `DIMENSION` entity. They share the same dimension-line position and measurement direction.

## Starting a chain

1. Type `DimensionContinue` (or `dco`) in the terminal or click the **Dimension Continue** toolbar button.
2. **The base is picked for you** — the last linear or aligned dimension in the drawing, with no click needed.
3. **Only if the drawing has none** are you asked to click a base dimension — place a linear or aligned one first.
4. **Click the next extension line origin** — a preview shows the new dimension as you move the cursor. Or type `X,Y` and press **Enter** for an exact coordinate.
5. Keep clicking (or typing) to extend the chain. Each placed dimension becomes the new base automatically.
6. Press **Enter**, **Space**, or **Escape** to finish the chain.

## What is inherited from the base dimension

| Property | Inherited from base |
|----------|---------------------|
| Measurement direction / angle | Yes — locked for the entire chain |
| Dimension line offset (distance from measured points) | Yes |
| Arrow size | Yes |
| Text height | Yes — the base's style height, not one changed on it afterwards |
| Extension line offset and extension | Yes |
| Text alignment | Yes |
| Arrowheads | Yes |
| Precision and unit format | Yes |
| Font, bold, italic | No — plain default text |
| Frame and text gap | No — no frame, default gap |
| Color, linetype, lineweight | Yes |
| Layer | No — uses the current layer |

## Measurement direction locking

The chain's measurement direction is **fixed to the base dimension's angle**:

- Linear base (H) → all continuations measure horizontal distance (Δ X).
- Linear base (V) → all continuations measure vertical distance (Δ Y).
- Aligned base at any angle → all continuations measure along that same angle.

You cannot change the direction mid-chain. Start a new [Dimension Linear](../dim-linear/) or [Dimension Aligned](../dim-aligned/) to dimension in a different direction.

## Keyboard reference

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X coordinate entry |
| `,` | Lock X and move to Y entry |
| `Backspace` | Delete last typed character |
| `Enter` | Confirm typed coordinate, or finish the chain if no input is in progress |
| `Space` / `Escape` | Finish the chain |

## Dimension Continue vs starting fresh

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Starting point | Fixed at last base's ext2 | Click anywhere |
| Angle | Locked to base | Free |
| Offset | Inherited from base | Set by cursor or typed |
| Style | Mostly inherited from base | Current style |
| Best for | Cumulative measurements along a row | First dimension or changing direction |

## Editing labels after placement — simple mode

**Double-click** any dimension in the chain to open the text editor in **simple** mode. Each segment is independent and can be edited individually.

| Feature | Behaviour |
|---------|-----------|
| Bold / Italic / Font / Height | Apply to the **entire** label at once |
| Per-character formatting | Not supported |
| `Enter` | Commits the value and closes the editor |
| Multi-line | Not supported |

See [Text Editor — simple mode](../../interface/text-editor/#simple-mode) for the full reference.

## DXF — DIMENSION entities

Each segment in the chain is stored as an independent `DIMENSION` entity in the DXF file. They are not linked in the file — they share properties because they were created from the same base, but each can be edited individually after placement.

## Dimension style

The first dimension in a chain normally copies the current [DimensionStyle](../dimension-style/). Each continuation then copies the properties listed above from its base dimension rather than from the current style, even if the current style changes while you work.
