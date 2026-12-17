---
title: Distance — Pima Umbali wa Mstari Mnyoofu Kati ya Pointi Mbili
description: "Amri ya Distance hupima umbali wa Euclidean kati ya pointi mbili zilizobonyezwa na kuonyesha matokeo hadi tarakimu 4 za desimali."
keywords: [CAD measure distance, distance command, point-to-point measurement, straight line distance, kulmanlab CAD measurement]
group: measure
order: 2
---

# Distance

Amri ya `Umbali` hupima umbali wa mstari mnyoofu (Euclidean) kati ya nukta mbili zilizobonyezwa na kuchapisha matokeo kwenye terminal hadi tarakimu 4 za desimali. Pamoja na [Measure](../measure/), inayosoma mchoro bila nukta za kuchagua, kuna nyingine mbili: [Angle](../angle/) hupima upana wa pembe kwenye kilele, na [Area](../area/) hupima eneo lililofungwa na mzunguko wa poligoni.

## Muundo wa kipimo cha umbali

```
  ● pointi ya kwanza
   \
    \  mstari wa hakikisho (moja kwa moja)
     \
      ● pointi ya pili    →  terminal: "Distance: 12.3456"
```

- **Pointi ya kwanza** — asili ya kipimo.
- **Pointi ya pili** — mwisho; kuiweka huchapisha matokeo mara moja.
- **Matokeo** — yanaonyeshwa kwenye terminal, hayawekwi kwenye turubai.

## Kupima umbali

1. Andika `Umbali` kwenye terminal au bonyeza kitufe cha **Distance** kwenye upau wa zana.
2. **Bonyeza pointi ya kwanza**, au andika `X,Y` na ubonyeze **Enter** kwa uratibu sahihi.
3. **Bonyeza pointi ya pili** — umbali uliopimwa unaonekana kwenye terminal. Uingizaji wa uratibu unafanya kazi hapa pia.
4. **Bonyeza mahali popote au bonyeza kitufe chochote** ili kuondoa matokeo na kumaliza amri.

Bonyeza `Escape` wakati wowote ili kughairi amri.

## Baada ya matokeo

Matokeo yanabaki kwenye kiashiria hadi ubonyeze tena au ubonyeze kitufe, jambo linalomaliza amri. Ili kupima tena, endesha `Umbali` tena (**Enter** au **Space** bila kuandika chochote hurudia amri ya mwisho).

## Distance dhidi ya Angle

| | Distance | Angle |
|---|---------|-------|
| Kinachopimwa | Urefu wa mstari mnyoofu | Pembe ya ndani kwenye kilele |
| Idadi ya mibonyezo | 2 | 3 |
| Muundo wa matokeo | `12.3456` (vitengo) | `45.0000°` |
| Hakikisho la turubai | Mstari kutoka pointi ya kwanza hadi kishale | Mistari miwili kutoka kilele hadi kishale |
| Bora kwa | Urefu wa pengo au kipande | Pembe ya ufunguzi kati ya vipengele viwili |

## Uingizaji wa uratibu

Badala ya kubonyeza, andika nafasi sahihi kwa pointi yoyote:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuthibitisha.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|-----|--------|
| `0`–`9`, `.`, `-` | Anza kuingiza kuratibu X, au andika urefu kishale kikiwa kimefungwa kwenye pembe |
| `,` | Linda X na endelea na uingizaji wa Y |
| `Backspace` | Futa herufi ya mwisho iliyochapishwa |
| `Enter` / `Space` | Thibitisha kuratibu au urefu ulioandikwa |
| `Escape` | Ghairi na uondoke |

## Maelezo

- Matokeo yanaonyeshwa kwenye **terminal pekee** — hakuna kinachoongezwa kwenye mchoro.
- Matokeo yanatolewa kwa vitengo sawa na uratibu wa mchoro (hakuna ubadilishaji wa vitengo).
- Usahihi daima ni tarakimu 4 za desimali.
