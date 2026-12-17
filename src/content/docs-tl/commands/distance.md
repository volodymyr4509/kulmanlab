---
title: "Distance — Straight-Line Distance sa Pagitan ng Dalawang Punto"
description: "Sinusukat ng Distance command ang Euclidean distance sa pagitan ng dalawang na-click na punto at ipinapakita ang resulta hanggang 4 decimal places."
keywords: [CAD pagsukat ng distansya, distance command, point-to-point na pagsukat, straight line distance, kulmanlab CAD pagsukat]
group: measure
order: 2
---

# Distance

Sinusukat ng `Distansya` command ang tuwid na (Euclidean) distansya sa pagitan ng dalawang na-click na punto at ini-print ang resulta sa terminal hanggang 4 na decimal place. Bukod sa [Measure](../measure/), na bumabasa sa drawing nang walang pinipiling punto, may dalawa pa: sinusukat ng [Angle](../angle/) ang buka ng anggulo sa isang vertex, at sinusukat ng [Area](../area/) ang saklaw na lawak at perimeter ng isang polygon.

## Anatomiya ng Distance Measurement

```
  ● first point
   \
    \  preview line (live)
     \
      ● second point    →  terminal: "Distance: 12.3456"
```

- **Unang punto** — pinagmulan ng sukatan.
- **Ikalawang punto** — endpoint; agad na napi-print ang resulta pagkalagay dito.
- **Resulta** — ipinapakita sa terminal, hindi inilalagay sa canvas.

## Pagsukat ng Distansya

1. I-type ang `Distansya` sa terminal o i-click ang **Distance** button sa toolbar.
2. **I-click ang unang punto**, o i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
3. **I-click ang ikalawang punto** — lalabas sa terminal ang nasukat na distansya. Gumagana rin dito ang coordinate entry.
4. **Mag-click kahit saan o pumindot ng anumang key** para isara ang resulta at tapusin ang command.

Pindutin ang `Escape` anumang oras para kanselahin ang command.

## Pagkatapos ng resulta

Nananatili ang resulta sa prompt hanggang sa susunod mong click o pagpindot ng key, na tumatapos sa command. Para sumukat muli, patakbuhin ulit ang `Distansya` (inuulit ng **Enter** o **Space** nang walang tina-type ang huling command).

## Distance kumpara sa Angle

| | Distance | Angle |
|---|---------|-------|
| Ano ang sinusukat | Straight-line na haba | Interior angle sa isang vertex |
| Bilang ng click | 2 | 3 |
| Format ng resulta | `12.3456` (units) | `45.0000°` |
| Canvas preview | Linya mula sa unang punto papunta sa cursor | Dalawang linya mula sa vertex papunta sa cursor |
| Pinakamainam para sa | Haba ng gap o segment | Opening angle sa pagitan ng dalawang feature |

## Coordinate Entry

Sa halip na mag-click, i-type ang eksaktong posisyon para sa alinman sa dalawang punto:

1. I-type ang value ng X.
2. Pindutin ang `,` — ipapakita ng terminal ang `[X], [Y{cursor}]`.
3. I-type ang value ng Y.
4. Pindutin ang **Enter** para kumpirmahin.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.`, `-` | Simulan ang pagpasok ng X coordinate, o mag-type ng haba habang naka-angle-lock ang cursor |
| `,` | I-lock ang X at lumipat sa Y entry |
| `Backspace` | Tanggalin ang huling na-type na character |
| `Enter` / `Space` | Kumpirmahin ang na-type na coordinate o haba |
| `Escape` | Kanselahin at lumabas |

## Mga Tala

- Ipinapakita ang mga resulta sa **terminal lamang** — walang idinadagdag sa drawing.
- Ang resulta ay nasa parehong units gaya ng drawing coordinates (walang unit conversion).
- Palaging 4 decimal places ang precision.
