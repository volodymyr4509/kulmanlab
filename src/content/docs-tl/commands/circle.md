---
title: Circle — Center, Diameter, 2-Point at 3-Point na Circle
description: Ginuguhit ng Circle command ang circle mula sa center at radius o diameter, mula sa dalawang dulo ng diameter, o sa tatlong punto. Nare-resize ito sa pag-drag ng grip at nagra-round-trip sa DXF bilang CIRCLE entity.
keywords: [CAD circle command, gumuhit ng circle CAD, circle radius input, i-resize ang circle grip, CIRCLE DXF entity, dimradius circle, kulmanlab]
group: shapes
order: 4
---

# Circle

Ginuguhit ng `Bilog` command ang circle sa isa sa apat na paraan; center at radius ang panimula. Pagkatapos i-click ang center, puwede mong itakda ang radius sa pamamagitan ng pag-click ng pangalawang punto sa canvas o pag-type ng eksaktong numero — parehong option ay live nang sabay.

## Pagguhit ng Circle

1. I-type ang `Bilog` sa terminal o i-click ang **Circle** button sa toolbar.
2. **I-click ang center point**, o i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
3. Itakda ang radius — alinman sa:
   - **I-click ang anumang punto** sa canvas — ang distansya mula sa center ang magiging radius, o
   - **I-type ang radius** at pindutin ang **Enter** para sa eksaktong value.

Agad na mailalagay ang circle at magsasara ang command.

```
  center ●
          \  radius line preview
           \
            ● ← click here, or type a number
```

Habang nasa radius phase, ipinapakita ng live preview ang circle sa kasalukuyang distansya ng cursor at nagguguhit din ng radius line mula sa center papunta sa kasalukuyang punto.

## Coordinate Entry ng Center

Sa halip na mag-click, puwede kang mag-type ng posisyon ng center:

1. I-type ang value ng X.
2. Pindutin ang `,` — ipapakita ng terminal ang `[X], [Y{cursor}]`.
3. I-type ang value ng Y.
4. Pindutin ang **Enter** para ilagay ang center at magpatuloy sa radius input.

## Typed Radius Input

Pagkatapos mailagay ang center, agad na gumagawa ng radius value ang pag-type:

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.` | Idagdag ang digit sa radius value |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` | Ilagay ang circle sa na-type na radius |

Ipinapakita ang naipong value sa terminal prompt (pagkatapos ng `Ilagay ang radyus o [Diyametro=sarado]:`). Nag-a-update ang preview para ipakita ang na-type na radius habang kinokontrol ng cursor ang direksyon ng marker ng linya ng radius.

## Iba pang paraan ng pagguhit ng circle

| Paraan | Paano | Pagkatapos ay piliin |
|---|---|---|
| Center, Radius | ang default | center, tapos radius |
| Center, Diameter | pindutin ang `D` sa radius prompt | center, tapos diameter |
| 2-Point | i-type ang `2P` sa unang prompt | ang dalawang dulo ng diameter |
| 3-Point | i-type ang `3P` sa unang prompt | tatlong punto sa circle |

Mapipili rin ang paraan mula sa arrow sa **Circle** button, o sa pagpindot nang matagal sa button. Nagsisimula ang command sa paraan ng huling iginuhit na circle, hanggang i-reload ang page. Walang circle na mabubuo mula sa tatlong puntong nasa iisang linya, kaya maaari mong piliing muli ang ikatlo. Sumusunod ang mga letra ng opsyon sa wika ng interface.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.`, `-` | Simulan ang pagpasok ng X coordinate (pagpili ng punto), o digit ng radius (radius prompt; walang `-`) |
| `,` | I-lock ang X at lumipat sa Y entry (center phase) |
| `2P`, `3P` | Lumipat sa 2-Point o 3-Point na paraan (unang prompt) |
| `D` | Magbigay ng diameter sa halip na radius (radius prompt) |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` / `Space` | Kumpirmahin ang na-type na coordinate o radius |
| `Escape` | Kanselahin at i-reset |

## Grip Editing — Pag-resize ng Radius

Ipinapakita ng napiling circle ang limang grip:

| Grip | Posisyon | Ano ang ginagawa nito |
|------|----------|--------------|
| **Center** | Center point | Inililipat ang buong circle; hindi nagbabago ang radius |
| **Left** | Pinakakaliwang punto (center − radius) | I-drag para itakda ang bagong radius = distansya papunta sa center |
| **Right** | Pinakakanang punto (center + radius) | I-drag para itakda ang bagong radius = distansya papunta sa center |
| **Top** | Pinakamataas na punto | I-drag para itakda ang bagong radius = distansya papunta sa center |
| **Bottom** | Pinakamababang punto | I-drag para itakda ang bagong radius = distansya papunta sa center |

Magkatulad ang kilos ng lahat ng apat na cardinal grip — ang bagong radius ay katumbas ng distansya mula sa center papunta sa posisyon ng drag. Nananatiling nakapirmi ang center.

## Pagpili ng mga Circle

| Method | Kilos |
|--------|-----------|
| **Click** | Napipili kung tumama ang click malapit sa circumference |
| **Drag right** (strict) | Dapat nasa loob ng box ang buong bounding square (center ± radius) |
| **Drag left** (crossing) | Anumang bahagi ng circumference na tumatawid o humipo sa boundary ng box ang pumipili sa circle |

## Suportadong Edit Command

| Command | Ano ang mangyayari sa circle |
|---------|---------------------------|
| [Move](../move/) | Inililipat ang center; hindi nagbabago ang radius |
| [Copy](../copy/) | Gumagawa ng identikal na circle sa bagong center |
| [Rotate](../rotate/) | Iniikot ang center sa paligid ng base point; hindi nagbabago ang radius |
| [Mirror](../mirror/) | Sinasalamin ang center sa kabilang panig ng mirror axis; hindi nagbabago ang radius |
| [Scale](../scale/) | Sinu-scale ang posisyon ng center at pinarami ang radius sa scale factor |
| [Offset](../offset/) | Gumagawa ng concentric na circle sa mas malaki o mas maliit na radius |
| [Trim](../trim/) | Pinuputol ang bahagi ng bilog sa pagitan ng mga interseksyon, na nag-iiwan ng arc |
| [Fillet](../fillet/) | Idinudugtong ang bilog sa ibang object gamit ang tangent na arc |
| [Delete](../delete/) | Tinatanggal ang circle |

## Properties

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
| Center X / Center Y | Coordinates ng center point |
| Radius | Radius ng circle sa drawing units |

## Circle kumpara sa Arc — kailan gagamit ng alin

| | Circle | Arc |
|---|--------|-----|
| Saklaw | Buong 360° | Partial — naitatakda ng start at end angle |
| Paraan ng pagguhit | Center + radius | Tatlong punto sa curve, o [iba pang paraan](../arc/) |
| Typed input | Radius o diameter | Anggulo, haba ng chord, radius o direksyon, depende sa paraan |
| Resize grip | 4 cardinal na punto | Start at end point (angle + radius) |
| Pagsusukat | Radius: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Pinakamainam para sa | Buong butas, bolt circle, round na feature | Fillet, partial na curve, arched na path |

## DXF — CIRCLE Entity

Sine-save ang mga bilog bilang `CIRCLE` entity sa DXF file. Ang coordinates ng center, radius, kulay, layer, linetype, linetype scale at lineweight ay naibabalik lahat nang walang nawawala. Binabasa ito ng alinmang DXF-compatible na application bilang karaniwang bilog.
