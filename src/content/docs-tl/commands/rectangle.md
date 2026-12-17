---
title: Rectangle Command — Gumuhit ng Axis-Aligned na mga Rectangle
description: Gumagawa ang Rectangle command ng axis-aligned na rectangle mula sa dalawang magkasalungat na sulok. Ang resulta ay closed LWPOLYLINE na may apat na vertex — identikal sa anumang ibang polyline kapag nailagay na, kaya applicable dito ang bawat polyline edit command.
keywords: [CAD rectangle command, gumuhit ng rectangle CAD, axis-aligned na rectangle, closed polyline CAD, LWPOLYLINE DXF, rectangle grip editing, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Ginuguhit ng `Parihaba` command ang axis-aligned na rectangle na naitatakda ng dalawang click sa magkasalungat na sulok. Nakatago ang resulta bilang **closed `LWPOLYLINE`** na may apat na vertex — isa sa bawat sulok. Walang dedikadong rectangle entity type: pagkatapos magawa, kumikilos ang hugis nang eksaktong tulad ng ibang [Polyline](../polyline/) at applicable dito ang bawat polyline edit.

## Pagguhit ng Rectangle

1. I-type ang `Parihaba` sa terminal o i-click ang **Rectangle** button sa toolbar.
2. **I-click ang unang sulok**, o i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
3. **I-click ang kasalungat na sulok** — mailalagay agad ang rectangle at magsasara ang command. Gumagana rin dito ang coordinate entry. O pindutin ang `S` sa halip para mag-type ng eksaktong width at height — tingnan ang [Dimension Entry](#dimension-entry) sa ibaba.

```
  ● (first click)────────────┐
  |                          |
  |   live preview follows   |
  |   cursor after step 2    |
  └──────────────────────────● (second click)
```

Puwedeng maging anumang pares ng diagonally magkasalungat na sulok ang dalawang click — top-left + bottom-right, o bottom-left + top-right, atbp. Hindi mahalaga ang order.

## Coordinate Entry

Sa alinman sa dalawang sulok, puwede kang mag-type ng eksaktong posisyon:

1. I-type ang value ng X.
2. Pindutin ang `,` — ipapakita ng terminal ang `[X], [Y{cursor}]`.
3. I-type ang value ng Y.
4. Pindutin ang **Enter** para ilagay ang sulok.

## Dimension Entry

Sa halip na i-click ang ikalawang sulok, pindutin ang `S` kaagad pagkatapos ng unang sulok para lumipat sa pag-type ng width × height:

1. **I-type ang width** at pindutin ang **Enter**.
2. **I-type ang height** at pindutin ang **Enter** — hihilingin na ngayon ng prompt na pumili ka ng direksyon para sa rectangle.
3. **Igalaw ang cursor** sa paligid ng unang sulok — na-p-preview nang live ang rectangle sa quadrant (upper-left, upper-right, lower-left, lower-right) kung saan naroon ang cursor.
4. **I-click** para ilagay ito sa direksyong iyon.

Pindutin ang `S` sa hakbang ng pagpili ng direksyon para i-off ang Dimension entry at bumalik sa pagpili ng kasalungat na sulok; pindutin ulit ang `S` para muling ilagay ang width at height, na nakalagay na ang kaka-type mo.

Naaalala ang width at height mula sa huling rectangle na binigyan mo ng dimension: sa parehong prompt, makikitang paunang puno na ang naunang value at handang kumpirmahin gamit ang **Enter**, o puwede ka nang mag-type para palitan ito ng bagong numero.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.`, `-` | Simulan ang X coordinate entry, o (sa Dimension Entry mode) ang width/height field |
| `,` | I-lock ang X at lumipat sa Y entry |
| `S` | Pagkatapos ng unang sulok, i-on ang Dimension entry; pindutin muli para i-off |
| `Enter` / `Space` | Kumpirmahin ang na-type na coordinate, width o height |
| `Escape` | Kanselahin |

Palaging horizontal at vertical ang mga gilid — walang angle locking para sa rectangle command.

## Grip Editing — Pagbabago ng Hugis Pagkatapos Magawa

Ipinapakita ng napiling rectangle ang mga grip sa bawat vertex at sa midpoint ng bawat gilid:

| Grip | Posisyon | Ano ang ginagawa nito |
|------|----------|--------------|
| **Corner** | Bawat isa sa 4 na vertex | I-drag para ilipat ang vertex na iyon; sumusunod ang dalawang katabing gilid — nananatiling nakapirmi ang kasalungat na sulok |
| **Side midpoint** | Gitna ng bawat isa sa 4 na gilid | I-drag para isabay na ilipat ang dalawang endpoint ng gilid na iyon, habang napapanatili ang haba at angle ng gilid |

Ang pag-drag sa corner grip ay ginagawang hindi parihabang quadrilateral ang parihaba. Para baguhin ang laki at manatiling parihaba, i-drag nang diretso palabas ang midpoint ng gilid, o gamitin ang [Stretch](../stretch/).

## Pagpili ng mga Rectangle

Dahil polyline ang rectangle, pareho ang paraan ng pagpili:

| Method | Kilos |
|--------|-----------|
| **Click** | Napipili kung tumama ang click sa alinman sa apat na gilid |
| **Drag right** (strict) | Dapat nasa loob ng selection box ang lahat ng apat na vertex |
| **Drag left** (crossing) | Anumang gilid na tumatawid sa boundary ng box ang pumipili sa buong rectangle |

## Suportadong Edit Command

Applicable dito ang lahat ng polyline edit command. Saradong polyline ang rectangle, kaya kaya itong putulin ng [Trim](../trim/) pero walang dulong mapahahaba ang [Extend](../extend/):

| Command | Ano ang mangyayari sa rectangle |
|---------|-------------------------------|
| [Move](../move/) | Inililipat ang lahat ng apat na vertex sa parehong displacement |
| [Copy](../copy/) | Gumagawa ng identikal na rectangle sa bagong posisyon |
| [Rotate](../rotate/) | Iniikot ang lahat ng apat na vertex sa paligid ng piniling base point |
| [Mirror](../mirror/) | Sinasalamin ang lahat ng apat na vertex sa kabilang panig ng mirror axis |
| [Scale](../scale/) | Pantay na sinu-scale ang lahat ng apat na vertex mula sa base point |
| [Offset](../offset/) | Gumagawa ng parallel na rectangle (inset o outset) sa fixed na distansya |
| [Trim](../trim/) | Inaalis ang bahagi sa pagitan ng dalawang intersection, na nag-iiwan ng bukas na polyline |
| [Fillet](../fillet/) | Binibilog ang sulok gamit ang tangent na arc |
| [Chamfer](../chamfer/) | Binebevel ang sulok |
| [Explode](../explode/) | Hinahati ang parihaba sa apat na magkakahiwalay na linya |
| [Delete](../delete/) | Tinatanggal ang rectangle sa drawing |

## Properties

Kapag napili ang rectangle, ipinapakita ng properties panel ang parehong mga field ng anumang polyline:

**General**

| Property | Default | Kahulugan |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI color index |
| Layer | `0` | Layer assignment |
| Linetype | ByLayer | Named linetype pattern |
| Linetype Scale | 1 | Scale factor ng linetype pattern |
| Lineweight | ByLayer | Kapal ng stroke sa screen at sa print |

**Geometry**

| Property | Kahulugan |
|----------|---------|
| Closed | `true` para sa bagong guhit na parihaba |
| Vertices | Coordinates ng lahat ng apat na sulok |

## Rectangle kumpara sa Polyline kumpara sa Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Paraan ng pagguhit | 2 click (mga sulok) | I-click ang bawat vertex | I-click ang bawat endpoint |
| Entity type | Closed `LWPOLYLINE` | Open o closed `LWPOLYLINE` | `LINE` bawat segment |
| Palaging orthogonal ang mga gilid | Oo (sa paggawa) | Hindi | Hindi |
| Trim / Extend | Trim lang | Trim; Extend kapag bukas | Oo |
| Pinakamainam para sa | Mga kahon, frame, rectangular na lugar | Arbitrary na outline at path | Indibidwal na segment, construction line |

## DXF — LWPOLYLINE Entity

Sine-save ang mga parihaba bilang saradong `LWPOLYLINE` entity na may apat na vertex. Lahat ng property — coordinates ng vertex, kulay, layer, linetype, linetype scale at lineweight — ay naibabalik nang walang nawawala.

Walang dedikadong `RECTANGLE` type sa DXF. Kapag binuksan muli ang file, lalabas ang hugis bilang closed four-vertex polyline sa halip na rectangle. Anumang DXF viewer o editor na sumusuporta sa `LWPOLYLINE` (LibreCAD, FreeCAD, atbp.) ang tama ang pagpapakita nito.
