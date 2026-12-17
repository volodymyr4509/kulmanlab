---
title: Arc — Gumuhit ng Three-Point Arc gamit ang Circumcircle Method
description: Ginuguhit ng Arc command ang circular arc sa tatlong punto, o sa siyam pang paraan mula sa simula, gitna, dulo, anggulo, haba, direksyon o radius nito. Ang start at end grip ay nagpapahintulot sa iyo na i-drag ang mga endpoint ng arc papunta sa bagong angle at radius pagkatapos mailagay. Full DXF round-trip bilang ARC entities.
keywords: [CAD arc command, three point arc CAD, circumcircle arc, gumuhit ng arc CAD, ARC DXF entity, arc grip editing, kulmanlab]
group: shapes
order: 5
---

# Arc

Bilang default, ginuguhit ng `Arko` command ang circular arc sa pamamagitan ng tatlong punto na iyong ni-click. Kinakalkula ang arc na iyon bilang natatanging circumcircle na dumadaan sa lahat ng tatlong punto — hindi na kailangang direktang magtakda ng center o radius. Ang arc ay tumatakbo mula sa unang click papunta sa ikatlong click, dumadaan sa ikalawa.

## Pagguhit ng Arc

1. I-type ang `Arko` sa terminal o i-click ang **Arc** button sa toolbar.
2. **I-click ang unang punto** — isang dulo ng arc. O i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
3. **I-click ang pangalawang punto** — isang punto na dapat dumaanan ng arc (kumokontrol sa curvature at direksyon). Gumagana rin dito ang coordinate entry.
4. **I-click ang ikatlong punto** — ang kabilang dulo ng arc. Mailalagay ang arc at magsasara ang command. Gumagana rin dito ang coordinate entry.

```
           ● (2nd click — midpoint on the curve)
          / \
         /   \
        ●     ●
     1st       3rd
```

May line preview na kumokonekta sa unang dalawang click habang inaayos mo ang ikatlo. Mula sa ikalawang click pasulong, sinusubaybayan ng live arc preview ang cursor.

> **Mga punto sa iisang linya**: kung nasa iisang tuwid na linya ang tatlong punto, hindi makakalkula ang arc, walang entity na inilalagay at natatapos ang command. Patakbuhin muli ang `arc` na ang ikalawang punto ay wala sa linya.

## Iba pang paraan ng pagguhit ng arc

Inililista ng arrow sa **Arc** button (o ng pagpindot nang matagal sa button) ang bawat paraan, na may icon ang bawat isa: 3-Point; Start, Center, End / Angle / Length; Start, End, Angle / Direction / Radius; at Center, Start, End / Angle / Length. Ang pagpili ng isa ay nagsisimula ng arc sa paraang iyon, at ipinapakita na iyon ng button. Nagsisimula ang command sa paraan ng huling iginuhit na arc, hanggang i-reload ang page.

Ang tatlong punto ang default. Sa ilang prompt, nagpapakita ang terminal ng mga opsyon sa loob ng square bracket, tulad ng `[Sentro=sarado]` — i-type ang letra ng opsyon para i-on ito (`[Sentro=bukas]`) at i-type ulit para i-off. Kapag pinagsama, makaguguhit ng arc sa anim pang paraan:

| Paraan | I-on | Huling hakbang |
|---|---|---|
| Start, Center, End | `S` | end point |
| Start, Center, Angle | `S`, `A` | anggulo |
| Start, Center, Length | `S`, `H` | haba ng chord |
| Start, End, Angle | `D` | anggulo |
| Start, End, Direction | `D`, `D` | direksyon ng tangent |
| Start, End, Radius | `D`, `R` | radius |

- Sa huling hakbang ng bawat paraan maliban sa Start, Center, End, mag-type ng numero at pindutin ang **Enter** o **Space**, o igalaw ang cursor at mag-click — binabasa ang cursor bilang numerong iyon (direksyon para sa anggulo o direksyon ng tangent, distansya para sa haba ng chord o radius).
- Ang positibong anggulo ay pakaliwa mula sa simula, ang negatibo ay pakanan. Ang anggulong 0° o buong ikot ay hindi gumagawa ng arc at sinasabi iyon ng terminal.
- Ang positibong haba ng chord o radius ay kumukuha ng maikling daan, ang negatibo ay ang mahaba. Tinatanggihan ang chord na mas mahaba kaysa diameter o radius na wala pa sa kalahati ng chord, at sinasabi ng terminal ang limitasyon.
- Ang Start, Center, End ay gumagamit lang ng direksyon ng end point mula sa gitna: ang arc ay pakaliwa mula sa simula hanggang saan tumatama ang direksyong iyon sa bilog. Ang direksyon ng tangent ay ang direksyon, sa digri mula sa X axis, kung saan umaalis ang arc sa simula nito.
- Para piliin ang gitna bago ang start point, i-type ang `S` sa pinakaunang prompt.
- Sumusunod ang mga letra ng opsyon sa wika ng interface.

## Coordinate Entry

Sa alinman sa tatlong hakbang, puwede kang mag-type ng eksaktong posisyon sa halip na mag-click:

1. I-type ang value ng X.
2. Pindutin ang `,` — ipapakita ng terminal ang `[X], [Y{cursor}]`.
3. I-type ang value ng Y.
4. Pindutin ang **Enter** para ilagay ang punto.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.`, `-` | Simulan ang pagpasok ng X coordinate, o i-type ang numero sa huling hakbang na tumatanggap nito |
| `,` | I-lock ang X at lumipat sa Y entry |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` / `Space` | Kumpirmahin ang na-type na coordinate o numero |
| `S` `D` `A` `H` `R` | I-on o i-off ang opsyon: `S` Sentro, `D` Dulo (sa gitnang punto) o Direksyon (pagkatapos ng Dulo), `A` Anggulo, `H` Haba, `R` Radyus |
| `Escape` | Itapon ang lahat ng nailagay na punto at magsara |

## Grip Editing — Pag-aayos ng mga Endpoint at Radius

Ipinapakita ng napiling arc ang tatlong grip:

| Grip | Posisyon | Ano ang ginagawa nito |
|------|----------|--------------|
| **Center** | Geometric na center ng circumcircle | Inililipat ang buong arc; hindi nagbabago ang radius at angles |
| **Simula** | Dulo sa start angle | I-drag para magtakda ng bagong start angle at radius |
| **Dulo** | Dulo sa end angle | I-drag para magtakda ng bagong end angle at radius |

Ang pag-drag sa start o end grip ay inililipat ito sa lugar ng drag at muling kinakalkula ang anggulo at radius mula sa bagong posisyong iyon kaugnay ng center. Nananatili ang center at ang anggulo ng kabilang dulo, kaya gumagalaw papasok o palabas ang kabilang dulo kasabay ng bagong radius.

## Pagpili ng mga Arc

| Method | Kilos |
|--------|-----------|
| **Click** | Napipili kung tumama ang click malapit sa arc curve (hindi sa chord) |
| **Drag right** (strict) | Dapat nasa loob ng box ang lahat ng sample point na naka-distribute sa kahabaan ng arc |
| **I-drag pakaliwa** (crossing) | Pinipili ito ng alinmang bahagi ng arc na nasa loob ng kahon o tumatawid dito |

## Suportadong Edit Command

| Command | Ano ang mangyayari sa arc |
|---------|------------------------|
| [Move](../move/) | Inililipat ang center; hindi nagbabago ang radius at angles |
| [Copy](../copy/) | Gumagawa ng identikal na arc sa bagong posisyon |
| [Rotate](../rotate/) | Iniikot ang center at nililipat ang start/end angle ayon sa dami ng rotation |
| [Mirror](../mirror/) | Sinasalamin ang center at binabaliktad ang start/end angle sa kabilang panig ng mirror axis |
| [Scale](../scale/) | Sinu-scale ang posisyon ng center at pinarami ang radius sa scale factor |
| [Offset](../offset/) | Gumagawa ng concentric na arc sa mas malaki o mas maliit na radius, parehong angle span |
| [Trim](../trim/) | Pinuputol ang bahagi ng arc sa mga interseksyon |
| [Extend](../extend/) | Pinahahaba ang isang dulo kasunod ng bilog nito hanggang sa hangganan |
| [Fillet](../fillet/) | Idinudugtong ang arc sa ibang object gamit ang tangent na arc |
| [Delete](../delete/) | Tinatanggal ang arc |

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
| Center X / Center Y | Center ng circumcircle |
| Radius | Radius ng circumcircle |
| Start Angle | Angle sa degrees kung saan nagsisimula ang arc (sinusukat mula sa positive X axis) |
| End Angle | Angle sa degrees kung saan natatapos ang arc |

## Arc kumpara sa Circle — kailan gagamit ng alin

| | Arc | Circle |
|---|-----|--------|
| Saklaw | Partial — unang hanggang ikatlong click | Buong 360° |
| Paraan ng input | Tatlong punto sa curve | Center + radius (click o type) |
| Typed input | X,Y para sa mga punto; anggulo, haba ng chord, radius o direksyon sa ilang paraan | Radius o diameter |
| Pag-resize pagkatapos malagay | I-drag ang start/end grip | I-drag ang anumang cardinal grip |
| Pinakamainam para sa | Fillet, rounded na sulok, arched na path | Buong butas, round na feature |

## DXF — ARC Entity

Sine-save ang mga arc bilang `ARC` entity sa DXF file, na nag-iimbak ng coordinates ng center, radius, start angle at end angle. Lahat ng property — kasama ang kulay, layer, linetype, linetype scale at lineweight — ay naibabalik nang walang nawawala. Binabasa ito ng alinmang DXF-compatible na application (LibreCAD, FreeCAD, atbp.) bilang karaniwang arc.
