---
title: Leader — Draw Multileader Annotations with Arrowhead and Text
description: "The Leader command draws a multileader annotation with an arrowhead, dogleg, and rich-text label. New leaders use the current LeaderStyle and round-trip through DXF."
keywords: [CAD leader command, multileader annotation, leader CAD, arrow label annotation, dogleg leader, text direction CAD, kulmanlab]
group: markup
order: 1
---

# Leader

The `leader` command draws a multileader annotation in four steps: an arrowhead that touches a feature, a leader line that bends at a dogleg, a text anchor, and a typed label. The label is typed in the text editor.

## Anatomy of a multileader

```
  ◄── arrowhead tip  (step 2 — touches the feature)
      \
       \  leader line
        \
         ●──── dogleg (step 3) ──── text anchor (step 4)
                                    Label text  (step 5)
```

- **Arrowhead tip** — the pointed end placed at the feature being annotated.
- **Dogleg** — the elbow where the leader line bends toward the text.
- **Text anchor** — where the label is positioned. Text aligns left or right automatically.

## Drawing a leader

1. Type `leader` in the terminal or click the **Leader** toolbar button.
2. **Click the arrowhead tip**, or type `X,Y` and press **Enter** for an exact coordinate.
3. **Click the dogleg** — the bend in the leader. Angle locking applies (the step set with **ANGL**, 45° by default); type a length and press **Enter** for precise placement. Or type `X,Y` to enter an absolute coordinate.
4. **Click the text position** — where the label anchors. Same options apply: click, angle-lock + length, or `X,Y`.
5. **Type the label** in the text editor, which opens at the text position. Press **Escape** to commit it and close the editor.

## Coordinate entry (all point phases)

At any point-picking step (tip, dogleg, text position) you can type an exact coordinate instead of clicking:

1. Type the X value (digits, `.`, or `-`).
2. Press `,` — the terminal shows `[X], [Y{cursor}]` confirming X is locked.
3. Type the Y value.
4. Press **Enter** to place the point.

## Angle locking (steps 3 and 4)

After each placed point, the command snaps to the angle-tracking step (45° by default) when the cursor is far enough away. While locked:
- The preview snaps to the axis.
- Type a length and press **Enter** to place the next point at that exact distance.

Angle locking and coordinate entry are mutually exclusive — once you type a digit without a prior `,`, the command interprets it as a distance (angle lock must be active). To enter an absolute coordinate instead, start with the X number followed by a comma.

## Text label editing

The label is typed in the same [text editor](../../interface/text-editor/) that [Text](../text/) uses, in **rich** mode: **Enter** inserts a line break and **Escape** commits the label and closes the editor.

## Automatic text direction

The text alignment adjusts to the cursor position relative to the dogleg:

| Cursor position | Text direction |
|-----------------|---------------|
| To the **right** of the dogleg | Left-to-right from the text anchor |
| To the **left** of the dogleg | Right-to-left (anchored on the right side) |

No manual adjustment needed — move the cursor to the side where you want the label and it aligns correctly.

## Keyboard reference

**Point phases (tip, dogleg, text position)**

| Key | Action |
|-----|--------|
| `0`–`9`, `.`, `-` | Start typing X coordinate (then `,` to lock X and enter Y) |
| `,` | Confirm X and move to Y entry |
| `0`–`9`, `.`, `-` | Build up distance when angle-locked |
| `Backspace` | Delete last typed character |
| `Enter` | Confirm typed coordinate or distance |

While the text editor is open, its own keys apply — see [Text Editor](../../interface/text-editor/).

| Key | Action |
|-----|--------|
| `Escape` | Cancel the command (point phases), or commit the label (text editor) |

## Editing an existing leader

**Double-click** a placed multileader to reopen the text editor in **rich** mode. In rich mode you can apply bold, italic, underline, and strikethrough, along with per-character font or height overrides, and insert line breaks with `Enter`. Press **Escape** to commit and close.

See [Text Editor — rich mode](../../interface/text-editor/#rich-mode) for the full reference.

## Adding and removing arms

- To add an extra arrowhead arm to an existing leader: [LeaderAdd](../leader-add/)
- To remove an arm from a leader that has two or more: [LeaderRemove](../leader-remove/)
- To choose arrowhead, landing, attachment, and text defaults for new leaders: [LeaderStyle](../leader-style/)

## DXF compatibility

KulmanLab reads and writes `MULTILEADER` entities and named `MLEADERSTYLE` records. Arrowheads, arms, landing geometry, text content and formatting, attachment, rotation, and frame are preserved where supported by DXF. A leader is not linked to a named style: exported leaders reference `Standard`.
