---
title: "Stretch Command — Igalaw ang Bahagi ng Hugis at Panatilihin ang Iba sa Puwesto"
description: "Ginagalaw ng Stretch command ang mga punto ng napiling object na nasa loob ng selection window at iniiwan ang iba sa kinalalagyan, kaya nagbabago ng hugis ang line, polyline, rectangle, arc, spline o hatch."
keywords: ["CAD stretch command", "i-stretch ang objects CAD", "crossing window stretch", "i-stretch ang polyline vertices", "palaparin ang rectangle CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Ginagalaw ng `Iunat` command ang mga punto ng napiling object na nasa **loob ng window na ginamit mo sa pagpili**, at iniiwan ang iba sa kinalalagyan. Gamitin ito para pahabain ang isang bahagi, palaparin ang rectangle o iusog ang isang dulo ng drawing nang hindi ito iginuguhit muli.

## Pag-stretch ng mga object

1. I-type ang `Iunat` (o `s` lang) sa terminal, o piliin ang **Stretch** mula sa dropdown sa Edit panel.
2. **Pumili gamit ang window na dina-drag pakaliwa** (crossing selection) sa paligid ng mga puntong gusto mong igalaw. Maaari kang magdagdag ng mga window; pindutin ang **Enter** o **Space** para kumpirmahin.
3. **I-click ang base point**, o i-type ang `X,Y` at pindutin ang **Enter**.
4. **I-click ang destination**. Gagalaw ang mga puntong nasa loob ng mga window ayon sa distansya mula base point hanggang destination, at ipinapakita ng preview ang resulta bago ka mag-click.

Ang object na buong nasa loob ng window ay gumagalaw nang buo, gaya sa [Move](../move/). Ganoon din ang object na pinili mo sa pag-click. Para mabago ang hugis, dapat kunin ng window ang ilan sa mga punto nito at iwan ang iba sa labas.

## Pagpili muna

Kung pipili ka ng mga object gamit ang window o lasso at saka patatakbuhin ang `Iunat`, gagamitin nito ang mga area na iyon at didiretso sa base point. Kung may laman ang seleksyon na hindi galing sa window o click — pagkatapos ng Select All, o pagkatapos ng edit — iki-clear ang seleksyon at hihilingin kang pumili muli.

## Ano ang gumagalaw

| Object | Ginagawa ng Stretch |
|--------|-------------------|
| [Line](../line/) | Ginagalaw ang bawat dulong nasa loob |
| [Polyline](../polyline/) at [Rectangle](../rectangle/) | Ginagalaw ang mga vertex na nasa loob; pinananatili ng mga arc segment ang bulge nila, kaya nagbabago ng hugis ang nasa pagitan ng ginalaw at hindi ginalaw na vertex |
| [Arc](../arc/) at mga elliptical arc | Kapag isang dulo ang nasa loob, ginagalaw ang dulong iyon at pinananatili ang anggulong iniikutan ng arc; kapag pareho, ginagalaw ang buong arc. Pinananatili rin ng elliptical arc ang direksyon at ratio ng mga axis nito |
| Mga spline | Ginagalaw ang mga fit point na nasa loob, o ang mga control point kung walang fit point ang spline |
| Mga solid fill | Ginagalaw ang mga sulok na nasa loob |
| [Hatch](../hatch/) | Ginagalaw ang mga sulok ng boundary na nasa loob, o sumusunod sa mga hugis na na-stretch kasama nito — tingnan sa ibaba |
| [Circle](../circle/) at buong [Ellipse](../ellipse/) | Gumagalaw nang buo kapag nasa loob ang gitna |
| [Text](../text/), [Point](../point/) at mga block reference | Gumagalaw nang buo kapag nasa loob ang insertion point |
| [Linear](../dim-linear/) at [aligned](../dim-aligned/) na dimension | Ginagalaw ang mga sinukat na puntong nasa loob at ipinapakita ang bagong value. Gumagalaw ang dimension line kapag nasa loob ang isa sa mga dulo nito. Ang text na naiwan sa labas ng window ay nananatili sa puwesto nito kaugnay ng gitna ng linya |
| [Radius](../dim-radius/), [diameter](../dim-diameter/) at [angular](../dim-angular/) na dimension | Ginagalaw ang bawat defining point at text na nasa loob, at sumusukat muli |
| [Leaders](../leader/) | Ginagalaw ang mga dulo ng arrow na nasa loob. Sabay na gumagalaw ang text at landing nito kapag nasa loob ang alinman |

## Pag-stretch ng hatch kasama ang mga hugis nito

Pumili ng hatch kasama ang mga object na bumubuo sa boundary nito, at susunod sa mga iyon ang mga gilid nito:

- Ang gilid na nakapatong sa na-stretch na object ay sumusunod sa object na iyon. Nagtatagpo ang dalawang ganitong gilid kung saan nagku-krus na ngayon ang mga object nila.
- Ang gilid na hindi gumalaw ang object ay hindi binabaluktot: gumagalaw ang sulok sa kahabaan nito, kaya ang gilid na nasa circle ay nananatili sa circle.
- Ang gilid na hindi nakapatong sa anumang na-stretch na object ay gumagalaw ayon sa sarili nitong mga sulok.

Gumagalaw lang ang pattern kapag nasa loob ng mga window ang buong boundary.

Hindi mapipili ang mga object sa naka-freeze o naka-lock na layer, kaya hindi sila nababago.

## Direksyon at distansya

Sa destination na hakbang, nagla-lock ang direksyon sa hakbang ng angle tracking na itinakda sa **ANGL**, gaya sa [Move](../move/). Habang naka-lock, mag-type ng distansya at pindutin ang **Enter** para mag-stretch nang eksakto sa ganoong layo.

## Keyboard reference

| Key | Aksyon |
|-----|--------|
| `Enter` / `Space` | Kumpirmahin ang seleksyon |
| `0`–`9`, `.`, `-` | Mag-type ng X coordinate, o distansya kapag naka-lock ang direksyon |
| `,` | I-lock ang X at lumipat sa Y entry |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` | Kumpirmahin ang na-type na coordinate o distansya |
| `Escape` | Kanselahin |

Nananatiling naka-select ang mga object pagkatapos ng stretch. Binabawi ng [Undo](../undo/) ang buong stretch.

---

*Kaugnay: [Move](../move/) para igalaw ang buong object, [Scale](../scale/) para baguhin ang laki, at [Extend](../extend/) para pahabain ang linya hanggang sa isang boundary.*
