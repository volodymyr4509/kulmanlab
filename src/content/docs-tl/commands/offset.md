---
title: Offset Command — Gumawa ng Parallel Copy sa Fixed na Distansya
description: Gumagawa ang Offset command ng parallel copy ng isang Line, Circle, Arc, Ellipse, Polyline o Spline sa naka-type na distansya. Isang beses lang i-type ang distansya at magagamit muli ito para sa maraming offset. Ang side-click ang nagtatakda kung saang direksyon lalabas ang copy.
keywords: [CAD offset command, parallel copy CAD, offset line CAD, offset circle CAD, offset polyline CAD, concentric offset, kulmanlab]
group: edit
order: 11
---

# Offset

Gumagawa ang `Iagwat` command ng parallel copy ng isang entity sa fixed na perpendicular distance, o inililipat doon ang entity. I-type mo ang distansya nang isang beses, pagkatapos ay mag-click ng mga entity at pumili ng side — nananatiling handa ang command sa parehong distansya kaya puwede kang mag-offset ng maraming object sa isang session.

Supported na entity types: **Line, Circle, Arc, Ellipse, Polyline** (kasama ang Rectangles) at **Spline**.

Ipinapakita ng distance prompt ang `[Kopya=bukas]`. I-type ang `K` para i-off ito, at bawat offset ay papalit sa bagay na pinili mo sa halip na idagdag sa tabi nito; naka-on itong muli sa susunod mong pagsisimula ng Offset. Naka-fill na ang huling distansyang ginamit mo: pindutin ang **Enter** para gamitin ito, o mag-type na lang ng bago.

Ang offset ng spline ay iginuguhit bilang bagong makinis na spline na dumadaan sa mga puntong nasa itinakdang distansya mula sa orihinal. Kung saan masyadong matalim ang liko ng kurba para sa distansyang iyon, pinuputol ang mga loop, kaya maaaring lumabas ang resulta sa ilang piraso.

## Paggamit ng Offset

1. I-type ang `Iagwat` sa terminal o i-click ang **Offset** button sa toolbar.
2. **I-type ang offset distance** at pindutin ang **Enter** o **Space**.
3. **I-click ang entity** na i-o-offset — kung hindi supported ang entity type, may lalabas na error message at puwede kang mag-click ng ibang entity.
4. **Igalaw ang cursor** papunta sa side kung saan dapat lumabas ang copy — sinusundan ito ng live preview.
5. **I-click** para ilagay ang offset copy.

Pagkatapos ng bawat paglagay, babalik ang command sa step 3 sa **parehong distansya**, handa na para sa susunod na offset. Pindutin ang **Enter** o **Space** habang naghihintay para tapusin ang command, o **Escape** para kanselahin ito.

```
  Distance: 10

  ─────────────────    ← original line
  ─────────────────    ← offset copy (10 units below)
```

## Per-Entity Offset Behavior

| Entity | Paano Kinakalkula ang Offset |
|--------|---------------------------|
| **Line** | Parallel na linya na na-shift perpendicular sa orihinal na direksyon |
| **Circle** | Concentric circle; mag-click sa labas → mas malaking radius, sa loob → mas maliit na radius |
| **Arc** | Concentric arc sa bagong radius; napapanatili ang parehong angular span |
| **Ellipse** | Pareho ang semi-axes na dinadagdagan o binabawasan ng parehong distansya |
| **Polyline** | Hiwalay na ino-offset ang bawat segment; mina-miter sa mga sulok ang magkatabing segment. Kung mas makitid ang polyline kaysa sa distansya, maaaring lumabas na ilang piraso ang resulta, o wala |
| **Spline** | Kurbang tumatakbo nang parallel sa orihinal sa distansya ng offset |

Para sa **Circle**, **Arc**, at **Ellipse**: kung ang inward offset ay magpapababa sa anumang radius o semi-axis hanggang zero o mas mababa pa, hindi ia-apply ang offset.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.` | Idagdag ang digit sa distance value |
| `K` | I-on o i-off ang Kopya (distance prompt) |
| `Backspace` | Tanggalin ang huling na-type na character |
| `Enter` / `Space` (habang nagta-type ng distansya) | Kumpirmahin ang na-type na distansya at magpatuloy sa entity selection |
| `Enter` / `Space` (habang naghihintay ng susunod na entity) | Tapusin ang Offset command |
| `Escape` | Kanselahin ang command |

## Tala sa Workflow

Nananatiling naka-set ang distansya habang tumatakbo ang command, at iniaalok muli sa susunod mong pagsisimula nito. Ginagawa nitong episyente ang pag-offset ng maraming entity sa parehong spacing — i-type ang distansya nang isang beses, pagkatapos ay mag-click at pumili ng side para sa bawat entity nang sunod-sunod.

## Offset kumpara sa Copy

| | Offset | Copy |
|---|--------|------|
| Displacement | Perpendicular sa geometry ng entity | Arbitrary vector (base → destination) |
| Supported na entities | Line, Circle, Arc, Ellipse, Polyline, Spline | Lahat ng entity types |
| Distance input | Na-type bago piliin ang entity | Na-type o na-click pagkatapos piliin |
| Pinakamainam para sa | Parallel lines, concentric circles, inset/outset paths | Paglalagay ng mga duplicate sa arbitrary na posisyon |
