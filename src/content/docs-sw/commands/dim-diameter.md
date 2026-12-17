---
title: "Dimension Diameter — Vipimo vya Kipenyo cha Duara na Mviringo"
description: "Amri ya Dimension Diameter huweka kipimo cha kipenyo (chenye awali ya alama ya kipenyo) kwenye mviringo au duara kupitia katikati. Sogeza mshale ili kuzungusha mstari wa kipimo kwenye pembe yoyote. Inasindikwa kikamilifu na DXF kama vipengele vya DIMENSION vya aina ya kipenyo."
keywords: [CAD diameter dimension, dimdiameter, annotate circle diameter, arc diameter dimension, diameter symbol CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Amri ya `KipimoKipenyo` (jina fupi `ddi`) huweka kipimo cha kipenyo kwenye tao au duara. Kishale kikiwa ndani ya duara mstari wa kipimo hupita kipenyo chote — kupitia kitovu kati ya nukta mbili za tao zinazotazamana. Kishale kikiwa nje, unakuwa mstari wa kiashiria kutoka nukta ya karibu ya tao hadi lebo. Lebo husomeka `⌀<thamani>`. Kuweka maelezo ya nusukipenyo tu kutoka kitovu hadi ukingo mmoja, tumia [Dimension Radius](../dim-radius/).

## Muundo wa kipimo cha kipenyo

```
  ●──────────── ⌀10.00 ─────────────●
  (far arc point)              (near arc point / text side)
```

- **Mstari wa kipimo** — lebo ikiwa ndani, hupita kipenyo chote ukiwa na vichwa vya mishale kwenye nukta zote mbili za tao; lebo ikiwa nje, ni mstari wa kiashiria wenye kichwa kimoja cha mshale kwenye nukta ya karibu ya tao.
- **Pointi ya karibu ya mviringo** — pointi ya mzingo upande wa mshale (ambapo lebo ya maandishi inakaa).
- **Pointi ya mbali ya mviringo** — pointi inayopingana kipenyo.
- **Lebo** — `⌀` ikifuatiwa na thamani ya kipenyo.

## Kuweka kipimo cha kipenyo

1. Andika `KipimoKipenyo` (au `ddi`) kwenye terminal au bonyeza kitufe cha **Kipimo kipenyo** kwenye upau wa zana.
2. **Bonyeza mviringo au duara** ili uichague.
3. **Sogeza mshale** ili kuzungusha mstari wa kipimo kwenye pembe inayotakiwa.
4. **Bonyeza** kuweka kipimo.

Ni vipengele vya **Arc** na **Circle** pekee ndivyo vinavyoweza kuchaguliwa.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Escape` | Ghairi |

## Dimension Diameter dhidi ya Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Hupima | Kipenyo kamili (2 × radi) | Radi (kutoka katikati hadi ukingo) |
| Mstari wa kipimo | Ukingo → ukingo kupitia kitovu, au mstari wa kiashiria kutoka kwenye tao lebo ikiwa nje | Mstari wa kiashiria wa nusukipenyo kutoka kwenye tao hadi lebo |
| Awali ya lebo | `⌀` | `R` |
| Vichwa vya mishale | Viwili lebo ikiwa ndani, kimoja ikiwa nje | Kimoja (kwenye nukta ya tao) |
| Bora kwa | Vipimo vya tundu kamili la duara au shimbo | Kuweka maelezo ya upande mmoja wa kipengele kilichopinda |

## Kuhariri lebo — hali rahisi

**Bonyeza mara mbili** kipimo cha kipenyo kilichowekwa ili kufungua kihariri maandishi katika hali **rahisi**. Kihariri hujazwa mapema na thamani inayoonyeshwa sasa (k.m. `⌀10.00`) ili uweze kuweka kishale na kuihariri moja kwa moja.

| Kipengele | Tabia |
|----------|-------|
| Bold / Italic / Font / Height | Inatumika kwa **lebo nzima** mara moja |
| Uumbizaji kwa kila herufi | Haisaidiwi |
| `Enter` | Inathibitisha thamani na kufunga kihariri |
| Mistari mingi | Haisaidiwi |

Angalia [Text Editor — hali rahisi](../../interface/text-editor/#hali-rahisi) kwa marejeo kamili.

## DXF — kipengele cha DIMENSION cha aina ya kipenyo

Vipimo vya kipenyo vimehifadhiwa kama vipengele vya `DIMENSION` na jiometri ya aina ya kipenyo, vikihifadhi nafasi za pointi zote za mviringo na thamani ya kipenyo iliyopimwa (2 × radi). Sifa zote zinasindikwa bila kupoteza.


## Muundo wa vipimo na usahihi

Sifa ya **Unit Format** katika dirisha la sifa huchagua jinsi kipimo kinavyoandikwa: Scientific, Decimal (chaguo-msingi), Engineering, Architectural, Fractional, au System, inayofuata mtindo wa nambari wa mfumo wako. **Precision** huorodhesha chaguo zake jinsi muundo uliochaguliwa unavyoziandika — kwa mfano visehemu vya inchi katika Architectural na Fractional. Muundo wa vipimo wa DXF yenyewe husomwa, na vipimo vipya huchukua mipangilio yote miwili kutoka [DimensionStyle](../dimension-style/) ya sasa. Visehemu huandikwa kwenye mstari mmoja, si vilivyopangwa juu ya vingine.

## Mtindo wa kipimo

Vipimo vipya hunakili [mtindo wa kipimo](../dimension-style/) wa sasa, pamoja na mishale, mistari ya nyongeza, maandishi, usahihi, upangaji, nafasi na fremu. Thamani hunakiliwa wakati wa kuunda; mabadiliko ya baadaye ya mtindo hayabadili vipimo vilivyopo.
