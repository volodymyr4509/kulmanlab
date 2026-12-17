---
title: "Rotate Command — Rotate Entities Around a Base Point"
description: "Amri ya Rotate huzungusha vipande vilivyochaguliwa karibu na nukta ya msingi iliyochaguliwa. Pembe inaweza kuandikwa kwa usahihi au kuwekwa kwa kubonyeza — mwelekeo wa kishale kutoka kwa nukta ya msingi hadi bonyeza huamua pembe. Kigeuza cha Nakala (bonyeza N) huzungusha nakala badala ya asili. Pembe chanya ni kinyume cha saa katika kuratibu za DXF."
keywords: [CAD rotate command, rotate entities CAD, rotate objects angle, counter-clockwise rotation CAD, typed angle rotate, kulmanlab]
group: edit
order: 3
---

# Rotate

Amri ya `Zungusha` huzungusha vipande vilivyochaguliwa karibu na nukta ya msingi. Unabainisha pembe ya kuzungusha ama kwa kuandika nambari katika digrii au kwa kubonyeza — pembe huhesabiwa kutoka kwa mwelekeo kati ya nukta ya msingi na nafasi ya bonyeza.

## Njia mbili za kuanza

**Chagua kwanza, kisha zungusha** — chagua vipande kwanza, kisha washa:

1. Chagua kipande kimoja au zaidi kwenye kanvasi.
2. Andika `Zungusha` kwenye terminal au bonyeza kitufe cha **Rotate** kwenye upau wa zana.
3. **Bonyeza nukta ya msingi** — katikati ya kuzungusha. Au andika `X,Y` na ubonyeze **Enter** kwa kuratibu sahihi.
4. **Andika pembe na ubonyeze Enter**, au **bonyeza** kuweka pembe kutoka kwa mwelekeo wa kishale.

**Washa kwanza, kisha chagua** — anza amri bila chochote kilichochaguliwa:

1. Andika `Zungusha` au bonyeza kitufe cha upau wa zana.
2. **Chagua vitu** — bonyeza kubadilisha, au buruta kuchagua kwa eneo.
3. Bonyeza **Enter** au **Space** kuthibitisha uchaguzi.
4. **Bonyeza nukta ya msingi** (uingizaji wa kuratibu unapatikana), kisha weka pembe.

```
  Kabla:             Baada (kuzungushwa 90° karibu na ●):
                        ╔══╗
  ●  [kipande]    →   ● ║    ║
                        ╚══╝
```

Hakiki ya kivuli ya vipande vilivyozungushwa inafuata pembe ya kishale baada ya nukta ya msingi kuwekwa.

## Kuweka pembe

**Pembe iliyoandikwa** — andika nambari (katika digrii) wakati wowote baada ya nukta ya msingi kuwekwa. Hakiki inakuwa kwenye pembe iliyoandikwa ukiendelea kubadilisha kabla ya kubonyeza Enter.

**Pembe ya kubonyeza** — ikiwa hakuna thamani iliyoandikwa, kubonyeza huweka pembe sawa na `atan2(kishaleY − msingiY, kishaleX − msingiX)` — mwelekeo kutoka nukta ya msingi hadi ulipobonyeza, kwa digrii. Kishale kilicho karibu na mwelekeo wa ufuatiliaji wa pembe hunasa kwenye pembe hiyo.

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.` | Ongeza tarakimu kwa thamani ya pembe |
| `-` | Pembe hasi (herufi ya kwanza tu) |
| `N` | Badilisha hali ya Nakala |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Tekeleza kuzungushwa kwa pembe iliyoandikwa |

## Kuzungusha nakala

Bonyeza **N** kwenye kiashiria cha pembe, kabla au baada ya kuandika pembe, kubadilisha hali ya **Nakala**, mtindo uleule wa chaguo la ndani ya mstari ambao chaguo la `Arc` la [Polyline](../polyline/) linatumia. Kiashiria huonyesha hali ya sasa kama `[Nakala=imewashwa]` / `[Nakala=imezimwa]`, na kubonyeza **N** tena huigeuza.

Nakala ikiwa imewashwa, kutekeleza mzunguko huacha uteuzi wa awali bila kubadilika mahali pake na badala yake huongeza nakala mpya, zilizozungushwa za kila kipande kilichochaguliwa. Nakala ikiwa imezimwa (chaguo-msingi), uteuzi huzunguka mahali pake kama kawaida.

## Mwelekeo wa pembe

Pembe hufuata **mwenendo wa DXF**:

- Thamani **chanya** huzungusha **kinyume cha saa** katika kuratibu za kuchora (Y-juu).
- Skrini huonyesha mwelekeo ule ule: pembe chanya huzunguka kinyume cha saa.

Thamani za kawaida: `90` = zamu ya robo, `180` = zamu ya nusu, `-90` = zamu ya robo iliyo kinyume.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Enter` / `Space` | Thibitisha uchaguzi |
| `0`–`9`, `.`, `-` | Anza uingizaji wa kuratibu ya X (awamu ya nukta ya msingi), au thamani ya pembe (awamu ya pembe) |
| `,` | Funga X na nenda kwa uingizaji wa Y (awamu ya nukta ya msingi) |
| `N` | Badilisha hali ya Nakala (awamu ya pembe) |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Thibitisha kuratibu au tekeleza kuzungushwa |
| `Escape` | Futa na rejesha |

## Uchaguzi wakati wa amri

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Hubadilisha kipande chini ya kishale |
| **Buruta kulia** (mkali) | Huongeza vipande vilivyo ndani kabisa ya sanduku |
| **Buruta kushoto** (inayopita) | Huongeza vipande vinavyoingilia sanduku |
| **Enter** / **Space** | Huthibitisha uchaguzi |

## Vipande vinavyosaidiwa

Rotate inafanya kazi kwenye kila aina ya kipande. Jiometri ya kila kipande huzungushwa karibu na nukta ya msingi — kwa mfano, Duara husogeza kitovu chake wakati radi inabaki sawa; Arc husogeza kitovu chake na kubadilisha pembe zake za mwanzo na mwisho kwa kiasi cha kuzungushwa; kipande cha Text husogeza nukta yake ya nanga na kuongeza pembe kwa sifa yake ya Digrii ya Kuzungusha.
