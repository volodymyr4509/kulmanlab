---
title: "Scale — I-resize nang Uniform ang mga Entity Paikot sa Base Point"
description: "Ini-resize ng Scale command ang napiling entity nang uniform gamit ang na-type na factor paikot sa isang nakapirming base point. I-type ang factor o itakda ito sa paggalaw ng cursor, na may live preview. Ang factor na higit sa 1 ay nagpapalaki; mas mababa sa 1 ay nagpapaliit. Sinusuportahan ang bawat entity type."
keywords: [CAD scale command, i-resize ang entity CAD, i-scale ang objects CAD, uniform scale CAD, scale factor CAD, palakihin paliitin CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Ini-resize ng `Iskala` command ang napiling entity nang uniform paikot sa isang base point. Ang lahat ng distansya mula sa base point ay pinaparami ng scale factor — dinodoble ng factor na `2` ang lahat ng dimensyon, at hinahati sa kalahati ng `0.5`. Puwede mong i-type ang factor o itakda ito gamit ang cursor.

## Dalawang paraan para magsimula

**Pre-select, tapos scale** — piliin muna ang mga entity, pagkatapos i-activate:

1. Piliin ang isa o higit pang entity sa canvas.
2. I-type ang `Iskala` sa terminal o i-click ang **Scale** button sa toolbar.
3. **I-click ang base point** — ang nakapirming punto na hindi gumagalaw habang nag-s-scale. O i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
4. **Igalaw ang cursor at mag-click** para itakda ang factor, o **i-type ito** at pindutin ang **Enter**.

**Activate, tapos select** — simulan ang command nang walang naka-select:

1. I-type ang `Iskala` o i-click ang toolbar button.
2. **Piliin ang mga object** — mag-click para i-toggle, o mag-drag para pumili ayon sa area.
3. Pindutin ang **Enter** o **Space** para kumpirmahin ang seleksyon.
4. **I-click ang base point** (available ang coordinate entry), tapos i-drag o i-type ang factor.

```
  Base ●                Base ●
        [entity]   →          [larger entity]
  factor = 2 → distances from ● are doubled
```

## Pag-type ng scale factor

Kapag nailagay na ang base point, ipinapakita ng terminal ang `Ilagay ang scale factor o [Kopya=sarado]:` at naghihintay ng keyboard input:

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.` | Idagdag ang digit sa factor |
| `Backspace` | Burahin ang huling na-type na character |
| `K` | I-on o i-off ang Kopya |
| `Enter` / `Space` | Ilapat ang scale gamit ang na-type na factor |

Dapat positibong numero ang factor; binabalewala ang minus sign. Karaniwang value:

| Factor | Epekto |
|--------|--------|
| `2` | Dinodoble ang lahat ng dimensyon |
| `0.5` | Hinahati sa kalahati ang lahat ng dimensyon |
| `1.5` | Nagdaragdag ng 50% |

Pino-preview ang seleksyon sa bago nitong laki habang iginagalaw mo ang cursor o nagta-type. Habang nagda-drag, 1 ang factor kapag ang layo ng cursor sa base point ay kalahati ng mas mahabang panig ng seleksyon, at 2 sa doble ng layong iyon, at ipinapakita ito ng prompt.

## Opsyong Kopya

Sa factor prompt, i-type ang `K` para ilipat ang `[Kopya=sarado]` sa `[Kopya=bukas]`: idinaragdag ang mga na-scale na bagay bilang kopya at nananatili ang mga orihinal. Naka-off ang Kopya sa simula ng bawat Scale.

## Keyboard reference

| Key | Aksyon |
|-----|--------|
| `Enter` / `Space` | Kumpirmahin ang seleksyon |
| `0`–`9`, `.`, `-` | Simulan ang X coordinate entry (base-point phase) |
| `0`–`9`, `.` | I-type ang scale factor (factor phase) |
| `,` | I-lock ang X at lumipat sa Y entry (base-point phase) |
| `K` | I-on o i-off ang Kopya (factor phase) |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` | Kumpirmahin ang coordinate o ilapat ang scale |
| `Escape` | Kanselahin at i-reset |

## Seleksyon habang tumatakbo ang command

| Paraan | Gawi |
|--------|-----------|
| **Click** | Nag-t-toggle ng entity sa ilalim ng cursor |
| **Drag right** (strict) | Idinaragdag ang mga entity na buo ang laman sa loob ng box |
| **Drag left** (crossing) | Idinaragdag ang mga entity na tumatawid sa box |
| **Enter** / **Space** | Kinukumpirma ang seleksyon |

## Ano ang na-scale

Sinusuportahan ang lahat ng entity type. Ini-scale ng bawat entity ang sarili nitong geometry nang relatibo sa base point:

| Entity | Ano ang nagbabago |
|--------|-------------|
| Line | Na-scale ang parehong endpoint palayo sa base point |
| Circle | Na-scale ang center mula sa base point; pinaparami ang radius ng factor |
| Arc | Na-scale ang center; pinaparami ang radius ng factor; hindi nagbabago ang angles |
| Ellipse | Na-scale ang center; pinaparami ng factor ang parehong semi-axis length |
| Polyline / Rectangle | Na-scale ang bawat vertex mula sa base point |
| Text | Na-scale ang anchor point; pinaparami ng factor ang height |
| Spline | Na-scale ang lahat ng control vertex / fit point |
