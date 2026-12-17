---
title: Dimension Radius — Weka Maelezo ya Radi za Mviringo na Duara
description: "Amri ya Dimension Radius huweka kipimo cha radiali chenye awali ya R kwenye mviringo au duara. Bonyeza kipengele, kisha sogeza mshale ili kupanga mstari wa kipimo kutoka katikati hadi mzingo. Inasindikwa kikamilifu na DXF kama vipengele vya DIMENSION vya aina ya radi."
keywords: [CAD radius dimension, dimradius, annotate circle radius, arc radius dimension, R prefix dimension, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Amri ya `KipimoNusukipenyo` (jina fupi `dra`) huweka kipimo cha nusukipenyo kwenye tao au duara. Kichwa cha mshale hukaa kwenye mzingo katika mwelekeo wa kishale kutoka kitovu, na mstari wa kiashiria wa nusukipenyo hukiunganisha na lebo, ndani au nje ya duara. Lebo husomeka `R<thamani>`. Kupima kipenyo chote badala yake, tumia [Dimension Diameter](../dim-diameter/).

## Muundo wa kipimo cha radi

```
  ● (center)
   \
    \  R5.00
     \
      ●────── text (cursor side)
   (arc point)
```

- **Mstari wa kipimo** — mstari wa kiashiria unaofuata mwelekeo wa nusukipenyo, kutoka kichwa cha mshale kwenye tao hadi kishale, wenye kipande kifupi cha mlalo kinachobeba lebo.
- **Lebo** — `R` ikifuatiwa na thamani ya radi.

## Kuweka kipimo cha radi

1. Andika `KipimoNusukipenyo` (au `dra`) kwenye terminal au bonyeza kitufe cha **Kipimo nusukipenyo** kwenye upau wa zana.
2. **Bonyeza mviringo au duara** ili uichague.
3. **Sogeza mshale** ili kupanga mstari wa kipimo — pointi ya mviringo inafuata mwelekeo wa mshale kutoka katikati.
4. **Bonyeza** kuweka kipimo.

Ni vipengele vya **Arc** na **Circle** pekee ndivyo vinavyoweza kuchaguliwa. Kubonyeza aina nyingine yoyote ya kipengele hakufanyi chochote.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Escape` | Ghairi |

## Dimension Radius dhidi ya Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Hupima | Radi (kutoka katikati hadi ukingo) | Kipenyo (kutoka ukingo hadi ukingo kupitia katikati) |
| Mstari wa kipimo | Mstari wa kiashiria wa nusukipenyo kutoka kwenye tao hadi lebo | Kuvuka duara kupitia kitovu, au mstari wa kiashiria kutoka kwenye tao lebo ikiwa nje |
| Awali ya lebo | `R` | `⌀` |
| Vichwa vya mishale | Kimoja (kwenye nukta ya tao) | Viwili lebo ikiwa ndani, kimoja ikiwa nje |
| Bora kwa | Kuweka maelezo ya upande mmoja wa kipengele kilichopinda | Kuweka maelezo ya vipimo vya duara kamili |

## Kuhariri lebo — hali rahisi

**Bonyeza mara mbili** kipimo cha nusukipenyo kilichowekwa ili kufungua kihariri maandishi katika hali **rahisi**. Kihariri hujazwa mapema na thamani inayoonyeshwa sasa (k.m. `R5.00`) ili uweze kuweka kishale na kuihariri moja kwa moja.

| Kipengele | Tabia |
|----------|-------|
| Bold / Italic / Font / Height | Inatumika kwa **lebo nzima** mara moja |
| Uumbizaji kwa kila herufi | Haisaidiwi |
| `Enter` | Inathibitisha thamani na kufunga kihariri |
| Mistari mingi | Haisaidiwi |

Angalia [Text Editor — hali rahisi](../../interface/text-editor/#hali-rahisi) kwa marejeo kamili.

## DXF — kipengele cha DIMENSION cha aina ya radi

Vipimo vya radi vimehifadhiwa kama vipengele vya `DIMENSION` na jiometri ya aina ya radi, vikihifadhi kuratibu za katikati, nafasi ya pointi ya mviringo, na thamani ya radi iliyopimwa. Sifa zote zinasindikwa bila kupoteza.


## Muundo wa vipimo na usahihi

Sifa ya **Unit Format** katika dirisha la sifa huchagua jinsi kipimo kinavyoandikwa: Scientific, Decimal (chaguo-msingi), Engineering, Architectural, Fractional, au System, inayofuata mtindo wa nambari wa mfumo wako. **Precision** huorodhesha chaguo zake jinsi muundo uliochaguliwa unavyoziandika — kwa mfano visehemu vya inchi katika Architectural na Fractional. Muundo wa vipimo wa DXF yenyewe husomwa, na vipimo vipya huchukua mipangilio yote miwili kutoka [DimensionStyle](../dimension-style/) ya sasa. Visehemu huandikwa kwenye mstari mmoja, si vilivyopangwa juu ya vingine.

## Mtindo wa kipimo

Vipimo vipya hunakili [mtindo wa kipimo](../dimension-style/) wa sasa, pamoja na mishale, mistari ya nyongeza, maandishi, usahihi, upangaji, nafasi na fremu. Thamani hunakiliwa wakati wa kuunda; mabadiliko ya baadaye ya mtindo hayabadili vipimo vilivyopo.
