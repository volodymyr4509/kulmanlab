---
title: Mirror Command — Reflect Entities Across a Two-Point Axis
description: "Amri ya Mirror huakisi vipengele vilivyochaguliwa kwenye mstari wa kioo uliofafanuliwa na mibonyezo miwili. Kwa chaguo-msingi asili huhifadhiwa na nakala zilizoakisiwa huongezwa. Mhimili unaweza kuwa pembe yoyote na hufunga kwa hatua ya ufuatiliaji wa pembe."
keywords: [CAD mirror command, reflect entities CAD, mirror symmetry CAD, flip objects CAD, mirror axis CAD, kulmanlab]
group: edit
order: 4
---

# Mirror

Amri ya `Akisi` huakisi vipengele vilivyochaguliwa kwenye mhimili wa nukta mbili. Kwa chaguo-msingi huhifadhi asili na kuongeza nakala zilizoakisiwa; **Nakala** ikizimwa, hugeuza vitu vilivyochaguliwa mahali pake.

## Njia mbili za kuanza

**Chagua kwanza, kisha onyesha kioo** — chagua vipengele kwanza, kisha anzisha:

1. Chagua vipengele moja au zaidi kwenye turubai.
2. Andika `Akisi` kwenye terminal au bonyeza kitufe cha **Mirror** kwenye upau wa zana.
3. **Bonyeza nukta ya kwanza** ya mhimili wa kioo, au andika `X,Y` na ubonyeze **Enter** kwa kuratibu sahihi.
4. **Bonyeza nukta ya pili** — nakala zilizoakisiwa zimewekwa na amri inatoka. Uingizaji wa kuratibu unafanya kazi hapa pia.

**Anzisha, kisha chagua** — anza amri bila chochote kilichochaguliwa:

1. Andika `Akisi` au bonyeza kitufe cha upau wa zana.
2. **Chagua vitu** — bonyeza kubadilisha, au buruta kuchagua kwa eneo.
3. Bonyeza **Enter** au **Space** kuthibitisha uchaguzi.
4. **Bonyeza nukta ya kwanza**, kisha **bonyeza nukta ya pili** ya mhimili wa kioo (uingizaji wa kuratibu unapatikana katika hatua zote mbili).

```
  Asili:             Mhimili wa kioo:    Matokeo:
                     |
  [kipengele A]  →   |    →    [kipengele A] + [A iliyoakisiwa]
                     |
```

Hakiki ya moja kwa moja ya nakala zilizoakisiwa hufuata kishale unapoweka nafasi ya nukta ya pili ya mhimili.

## Chaguo la Nakala

Viashiria vyote viwili vya mhimili huonyesha `[Nakala=imewashwa]`. Andika `N` kukibadilisha: ikiwa `imezimwa`, asili hubadilishwa na picha zake za kioo badala ya kuhifadhiwa. Mirror huanza Nakala ikiwa imewashwa kila mara. Herufi hufuata lugha ya kiolesura.

## Mhimili wa kioo

Mhimili ni mstari usio na kikomo kupitia nukta mbili zilizobonyezwa. Unaweza kuwa katika pembe yoyote:

- Sogeza kishale karibu na **mwelekeo wa ufuatiliaji wa pembe** (hatua za 45° kwa chaguo-msingi) na mhimili hufunga kwa pembe hiyo — muhimu kwa uakisi safi wa usawa, wima, au msalaba.
- Bonyeza mbali na eneo la kufunga kwa mhimili wa pembe huru.

## Uingizaji wa kuratibu

Katika hatua yoyote ya nukta ya mhimili, andika nafasi sahihi badala ya kubonyeza:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuthibitisha.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Enter` / `Space` | Thibitisha uchaguzi |
| `0`–`9`, `.`, `-` | Anza uingizaji wa kuratibu ya X |
| `,` | Funga X na nenda kwa uingizaji wa Y |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Thibitisha kuratibu iliyoandikwa |
| `N` | Washa au zima Nakala (viashiria vya mhimili) |
| `Escape` | Ghairi na upya |

## Uchaguzi wakati wa amri

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Hubadilisha kipengele chini ya kishale |
| **Buruta kulia** (mkali) | Huongeza vipengele vilivyo ndani kikamilifu ya sanduku |
| **Buruta kushoto** (inayopita) | Huongeza vipengele vinavyokutana na sanduku |
| **Enter** / **Space** | Huthibitisha uchaguzi |

## Kinachoakisiwa

Kila aina ya kipengele inasaidiwa. Jiometri huakisiwa kwenye mhimili kihisabati:

| Kipengele | Kinachobadilika |
|-----------|-----------------|
| Line | Nukta zote mbili za mwisho huakisiwa |
| Circle | Kituo huakisiwa; radius haubadiliki |
| Arc | Kituo huakisiwa; pembe za mwanzo na mwisho huhesabiliwa upya kwenye mhimili |
| Ellipse | Kituo huakisiwa; mwelekeo wa mhimili mkuu hubadilishwa kwenye mhimili |
| Polyline / Rectangle | Kila ncha huakisiwa |
| Maandishi | Nukta ya nanga huakisiwa; mfuatano wa maandishi **haupinduliwi** |
| Spline | Ncha zote za kudhibiti / nukta za kufaa huakisiwa |
| Rejeo la bloku | Huakisiwa likiwa zima, hivyo maandishi yanayochorwa na bloku husomeka kinyume; maandishi ya sifa hubaki yanasomeka |

## Mirror dhidi ya Copy

| | Mirror | Copy |
|---|--------|------|
| Asili | Huhifadhiwa, isipokuwa Nakala imezimwa | Daima huhifadhiwa |
| Nafasi ya kipengele kipya | Huakisiwa kwenye mhimili | Inahamishwa kwa vekta ya msogeo |
| Bora kwa | Miundo ya ulinganifu, vipengele vya pande mbili | Kurudia jiometri katika mwelekeo wowote |
