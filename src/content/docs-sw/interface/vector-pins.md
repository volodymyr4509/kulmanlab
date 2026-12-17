---
title: "Ufuatiliaji wa kunasa kwa vitu — Mistari ya Marejeo kwa Nukta Zilizobandikwa"
description: "Ufuatiliaji wa kunasa kwa vitu hukuruhusu kubandika nukta ya kunasa kwa kuelea juu yake nusu sekunde, kisha kufuatilia kishale kufuata mistari ya rejea ya mlalo na wima yenye vistari inayopita kwenye nukta iliyobandikwa — panga jiometri mpya na nukta zilizopo bila mistari ya ujenzi."
keywords: [vector pins, ufuatiliaji wa ulekezaji wa vitu, mistari ya marejeleo, ufuatiliaji wa upangaji, ufuatiliaji wa ulekezaji CAD, mistari ya ujenzi, kulmanlab]
group: interface
order: 2
---

# Ufuatiliaji wa kunasa kwa vitu

**Ufuatiliaji wa kunasa kwa vitu** ni msaada wa kuchora unaokuruhusu kupanga jiometri mpya na nukta zilizopo bila kuchora mistari ya ujenzi. Elea juu ya nukta ya kunasa kwa nusu sekunde ili *kuibandika* — pini kisha huonyesha mistari ya rejea ya mlalo na wima isiyoonekana, na kishale hunasa juu yake kila kinapoikaribia.

Kipengele hiki hudhibitiwa na kitufe cha **Ufuatiliaji wa kunasa kwa vitu** (`OTRACK`) kwenye upau wa udhibiti. **Kimewashwa kwa chaguo-msingi**, na mpangilio hubaki kati ya vikao. Pia kimeorodheshwa chini ya **Tracking** katika dirisha la [Drafting Settings](../../commands/object-snap-settings/).

## Kubandika pointi

1. Anzisha amri inayohitaji pointi — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/) na kadhalika.
2. Sogeza kishale juu ya pointi ya ulekezaji ya jiometri iliyopo — alama ya nukta ya mwisho, nukta ya kati au kitovu.
3. **Shikilia kishale bila kusogea kwa ms 500.** Alama ya **kujumlisha** ya kijani hutokea juu ya alama ya kunasa — nukta sasa imebandikwa.
4. Rudia kubandika pointi nyingi kadri unavyohitaji. Kila pini huendelea kuonyesha mistari yake ya marejeleo.

Kubandika hufanya kazi pia nje ya amri: kuelea juu ya **kishiko** cha kitu kilichochaguliwa hukibandika kwa njia hiyohiyo. Wakati wa amri, kubandika kunahitaji **Kunasa kwa vitu** kuwa kumewashwa, kwa kuwa ndiko kunakoweka kishale kwenye nukta za kunasa.

## Ufuatiliaji kando ya mistari ya marejeleo

Kila pointi iliyobandikwa huonyesha mistari miwili ya marejeleo isiyoonekana — mmoja wa **mlalo** na mmoja wa **wima** — kupitia kuratibu zake kamili. Unaposogeza kishale:

- Ndani ya **px 12** ya mstari wa wima wa pini, kishale hulekezwa juu yake: mstari wenye vistari wa rangi ya msisitizo huchorwa kupitia pini kwenye mwonekano mzima, na **alama ya X** huonyesha nafasi iliyolekezwa. Kuratibu yako ya X sasa ni *sawasawa* na X ya pini.
- Vivyo hivyo kwa mstari wa mlalo kuhusu kuratibu ya Y ya pini.
- Karibu na mstari mmoja wa kila mwelekeo — hata kutoka kwa **pini mbili tofauti** — kishale hulekezwa kwenye **makutano** yao, na mistari yote miwili yenye vistari huonyeshwa. Hii huweka pointi sawasawa kwenye (X ya pini A, Y ya pini B).

```
                    ┆ (vistari, mstari wa wima wa pini ■)
                    ┆
   ■ pini A ┄┄┄┄┄┄┄ ✕ ← kishale kimelekezwa kwenye makutano:
                    ┆    X kutoka pini B, Y kutoka pini A
                    ┆
                    ■ pini B
```

Kuratibu zilizolekezwa huchukuliwa moja kwa moja kutoka kwa pini, hivyo upangaji ni kamili — bila kuviringa wala mkengeuko wa nukta elea.

## Kipaumbele cha ulekezaji

Kunasa kwa jiometri — ncha, katikati, kitovu, makutano, tanjenti na pembe mraba — **hutangulia** mistari ya rejea ya pini. Kishale kikiwa karibu zaidi na kunasa kwa nukta kuliko mstari wa rejea, kunasa kwa nukta hushinda. Ufuatiliaji wa pini hujaza nafasi kati ya jiometri, kamwe hauzuii kunasa kwenye jiometri yenyewe.

## Kuchanganya na kufunga pembe

Ufuatiliaji wa kunasa kwa vitu hufanya kazi pamoja na ufuatiliaji wa pembe (swichi ya **ANGL** kwenye upau wa udhibiti). Amri inapokuwa imefunga kishale kwenye mwale wa ufuatiliaji wa pembe:

- Kishale hubaki kikiwa kimefungwa kwenye mwelekeo uliofungwa.
- Ulekezaji wa pini hubadilika kulenga **makutano ya mnururisho uliofungwa na mistari ya marejeleo ya pini** (mbele ya asili ya mnururisho pekee).

Hii hujibu maswali kama *"mwelekeo wa 45° kutoka nukta yangu ya mwisho unakatana wapi na kimo cha kitovu cha duara lile?"* — funga pembe, na kishale hunasa kwenye makutano. Kunasa kwenye mwale hufanya kazi katika amri zenye kufunga pembe, kama Line, Polyline, Arc, Circle, Move, Copy, Area, Leader na ViewportCopy.

## Mzunguko wa maisha wa pini

Pini zimekusudiwa kwa operesheni inayoendelea, si kama alama za kudumu. Pini zote hufutwa wakati:

| Tukio | Sababu |
|-------|--------|
| **Amri mpya** inapoanzishwa | Kila operesheni huanza na seti safi ya marejeleo |
| Amri inayoendelea **inamalizika** | Marejeo yake hayahitajiki tena |
| **Escape** inapobonyezwa | Tabia ya kawaida ya kughairi-yote |
| **Ufuatiliaji wa kunasa kwa vitu** unazimwa | Kuzima kipengele huondoa hali yake |
| Kubadilisha kati ya **nafasi ya modeli na karatasi** | Kuratibu za pini ni mahususi kwa nafasi moja |

Ndani ya amri moja unaweza kubandika, kuchora, kubandika tena na kuendelea — pini hudumu kupitia kila kubonyeza kwa amri ya pointi nyingi kama Polyline.

## Mtiririko wa kazi wa kawaida

Kuchora mstari unaoanzia moja kwa moja chini ya kitovu cha duara:

1. Andika `line` (au bonyeza kitufe cha Line).
2. Elea juu ya **alama ya kitovu** ya duara kwa nusu sekunde — inakuwa kujumlisha kwa kijani.
3. Sogeza kishale chini: karibu na mstari wa wima wa duara, kishale hujifunga kwenye mstari wa marejeleo wenye vistari.
4. Bonyeza — mstari huanza sawasawa kwenye kuratibu ya X ya duara.
5. Endelea na mstari kama kawaida; pini hubaki ikipatikana kwa pointi zinazofuata.

## Maelezo

- Kuelea kwa ms 500 hufanya kazi kwenye nukta za kunasa za jiometri, kama ncha, katikati na vitovu — zikiwemo zilizochorwa katikati ya amri. Haibandiki kunasa kwa makutano, tanjenti, pembe mraba, nukta ya karibu wala gridi.
- Kuelea juu ya nukta iliyokwisha bandikwa hakufanyi chochote; hakuna kubandua kwa kuelea. Futa pini kwa **Escape** au kwa kuzima **Ufuatiliaji wa kunasa kwa vitu**.
- Umbali wa ulekezaji wa mistari ya marejeleo ni pikseli 12 za skrini sawa na zinazotumika na ulekezaji wa kawaida wa pointi, hivyo hisia ni thabiti katika kiwango chochote cha kukuza.
- Nukta zilizobandikwa huwekwa alama za kujumlisha za kijani. Kishale kikitulia juu ya moja, mraba wa kunasa huonekana kuizunguka alama hiyo.
- **Mwendelezo** ukiwa umewashwa, mstari ulionyooka unaoishia kwenye nukta iliyobandikwa huendelea kupita nukta hiyo kama mwendelezo wa vitone ambao kishale kinaweza kuufuata.
