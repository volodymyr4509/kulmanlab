---
title: Dimension Continue — Kumadena ng Dimension Mula sa Baseline
description: Pinapalawig ng Dimension Continue command ang kadena ng mga dimension mula sa second extension line ng huling nailagay na dimension. Awtomatiko nitong minamana ang angle, offset, arrow size, at text height ng base dimension. Gumagana ito sa parehong linear at aligned na base.
keywords: [CAD dimension continue, dimcontinue, kumadena ng dimension CAD, baseline dimension, ipagpatuloy ang dimension series, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

Ang `SukatTuloy` command (alias `dco`) ay nagdudugtong ng mga bagong dimension mula sa **ikalawang extension line** ng umiiral na dimension. Bawat bagong segment ay inilalagay sa parehong axis ng pagsukat at parehong offset ng dimension line gaya ng base. Awtomatikong kinokopya mula sa base ang mga arrowhead, laki, haba ng extension line, precision at unit format; hindi kinokopya ang font, bold, italic, frame at text gap.

## Ang hitsura ng mga kinadenang dimension

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (base    p3           p4
           ext2 → new start)
```

Ang bawat rectangle ay hiwalay na `DIMENSION` entity. Pareho ang dimension-line position at measurement direction nila.

## Pagsisimula ng Kadena

1. I-type ang `SukatTuloy` (o `dco`) sa terminal o i-click ang **Sukat tuloy** toolbar button.
2. **Pinipili na para sa iyo ang base** — ang huling linear o aligned na dimension sa drawing, nang walang kailangang i-click.
3. **Kung wala lang ni isa sa drawing** saka ka hihilinging mag-click ng base dimension — maglagay muna ng linear o aligned.
4. **I-click ang origin ng susunod na extension line** — may preview na nagpapakita ng bagong dimension habang gumagalaw ang cursor. O i-type ang `X,Y` at pindutin ang **Enter** para sa eksaktong coordinate.
5. Magpatuloy sa pag-click (o pag-type) para palawigin ang kadena. Ang bawat nailagay na dimension ay awtomatikong nagiging bagong base.
6. Pindutin ang **Enter**, **Space**, o **Escape** para tapusin ang kadena.

## Ano ang minamana mula sa base dimension

| Property | Minamana mula sa base |
|----------|---------------------|
| Measurement direction / angle | Oo — naka-lock para sa buong kadena |
| Dimension line offset (distansya mula sa mga sinusukat na puntos) | Oo |
| Arrow size | Oo |
| Taas ng teksto | Oo — ang taas ng estilo ng base, hindi ang binago rito pagkatapos |
| Extension line offset at extension | Oo |
| Text alignment | Oo |
| Mga arrowhead | Oo |
| Precision at unit format | Oo |
| Font, bold, italic | Hindi — karaniwang default na teksto |
| Frame at text gap | Hindi — walang frame, default na gap |
| Color, linetype, lineweight | Oo |
| Layer | Hindi — ginagamit ang kasalukuyang layer |

## Pag-lock sa Measurement Direction

Ang measurement direction ng kadena ay **naka-fix sa angle ng base dimension**:

- Linear base (H) → sinusukat ng lahat ng continuation ang horizontal distance (Δ X).
- Linear base (V) → sinusukat ng lahat ng continuation ang vertical distance (Δ Y).
- Aligned base sa anumang angle → sinusukat ng lahat ng continuation ang parehong angle.

Hindi mo puwedeng baguhin ang direction sa gitna ng kadena. Magsimula ng bagong [Dimension Linear](../dim-linear/) o [Dimension Aligned](../dim-aligned/) para mag-dimension sa ibang direksyon.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.`, `-` | Simulan ang X coordinate entry |
| `,` | I-lock ang X at lumipat sa Y entry |
| `Backspace` | Burahin ang huling na-type na character |
| `Enter` | Kumpirmahin ang na-type na coordinate, o tapusin ang kadena kung walang input na isinasagawa |
| `Space` / `Escape` | Tapusin ang kadena |

## Dimension Continue kumpara sa Pagsisimula ng Bago

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Starting point | Naka-fix sa ext2 ng huling base | I-click kahit saan |
| Angle | Naka-lock sa base | Libre |
| Offset | Minamana mula sa base | Itinatakda ng cursor o na-type |
| Estilo | Karamihan ay minana mula sa base | Kasalukuyang estilo |
| Pinakamainam para sa | Cumulative na sukat sa isang hanay | Unang dimension o pagbabago ng direksyon |

## Pag-edit ng mga Label Pagkatapos Ilagay — simple mode

**I-double-click** ang anumang dimension sa kadena para buksan ang text editor sa **simple** mode. Independyente ang bawat segment at puwedeng i-edit nang isa-isa.

| Feature | Kilos |
|---------|-----------|
| Bold / Italic / Font / Height | Naaaplay sa **buong** label nang sabay |
| Per-character formatting | Hindi suportado |
| `Enter` | Kinukumpirma ang value at isinasara ang editor |
| Multi-line | Hindi suportado |

Tingnan ang [Text Editor — simple mode](../../interface/text-editor/#simple-mode) para sa kumpletong reference.

## DXF — DIMENSION Entities

Ang bawat segment sa kadena ay nakatago bilang independyenteng `DIMENSION` entity sa DXF file. Hindi sila naka-link sa file — magkapareho ang properties nila dahil ginawa sila mula sa parehong base, pero puwedeng i-edit ang bawat isa nang hiwalay pagkatapos ilagay.


## Istilo ng sukat

Karaniwang kinokopya ng unang dimension sa chain ang kasalukuyang [DimensionStyle](../dimension-style/). Pagkatapos ay kinokopya ng bawat karugtong ang mga property na nakalista sa itaas mula sa base dimension nito sa halip na sa kasalukuyang estilo, kahit magbago ang kasalukuyang estilo habang gumagawa ka.
