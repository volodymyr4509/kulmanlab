---
title: "Arc — Chora Upinde wa Pointi Tatu kwa Njia ya Circumcircle"
description: "Amri ya Arc inachora upinde wa mduara kupitia pointi tatu, au kwa njia nyingine tisa kutoka mwanzo, kitovu, mwisho, pembe, urefu, mwelekeo au nusu kipenyo. Vipeo vya mwanzo na mwisho hukuruhusu kuburuta ncha za upinde baada ya kuweka. Mzunguko kamili wa DXF kama vipengele vya ARC."
keywords: [amri ya arc ya CAD, upinde wa pointi tatu CAD, upinde wa circumcircle, chora arc CAD, kipengele cha ARC DXF, uhariri wa kipeo cha arc, kulmanlab]
group: shapes
order: 5
---

# Arc

Kwa chaguo-msingi, amri ya `Tao` inachora upinde wa mduara kupitia pointi tatu unazobonyeza. Upinde huo unakokotolewa kama circumcircle ya kipekee inayopita pointi zote tatu — hakuna haja ya kubainisha kituo au radi moja kwa moja. Upinde unaendesha kutoka klik ya kwanza hadi klik ya tatu, ukipita kwenye ya pili.

## Kuchora upinde

1. Andika `Tao` kwenye terminal au bonyeza kitufe cha upau wa zana cha **Arc**.
2. **Bonyeza pointi ya kwanza** — mwisho mmoja wa upinde. Au andika `X,Y` na ubonyeze **Enter** kwa kuratibu halisi.
3. **Bonyeza pointi ya pili** — pointi ambayo upinde lazima upite (inadhibiti mkondo na mwelekeo). Uingizaji wa kuratibu unafanya kazi hapa pia.
4. **Bonyeza pointi ya tatu** — mwisho mwingine wa upinde. Upinde uwekwa na amri inaondoka. Uingizaji wa kuratibu unafanya kazi hapa pia.

```
           ● (klik ya 2 — pointi ya katikati kwenye mkondo)
          / \
         /   \
        ●     ●
     ya 1       ya 3
```

Hakikisho la mstari linaunganisha klik mbili za kwanza unaposimamisha ya tatu. Kutoka kwa klik ya pili kuendelea hakikisho la upinde hai linafuatilia kishale.

> **Nukta zilizo kwenye mstari mmoja**: nukta zote tatu zikiwa kwenye mstari mnyoofu tao haliwezi kukokotolewa, hakuna kitu kinachowekwa na amri inaisha. Endesha `arc` tena ukiweka nukta ya pili nje ya mstari huo.

## Njia nyingine za kuchora tao

Mshale kwenye kitufe cha **Arc** (au kushikilia kitufe chini) huorodhesha kila njia, kila moja na aikoni yake: Nukta 3; Mwanzo, kitovu, mwisho / pembe / urefu; Mwanzo, mwisho, pembe / mwelekeo / nusu kipenyo; na Kitovu, mwanzo, mwisho / pembe / urefu. Kuchagua moja huanzisha tao kwa njia hiyo, na kitufe kisha huionyesha. Amri huanza kwa njia ambayo tao la mwisho lilichorwa, hadi ukurasa upakiwe upya.

Nukta tatu ndiyo chaguo-msingi. Kwenye baadhi ya viashiria terminal huonyesha chaguo ndani ya mabano ya mraba, kama `[Kitovu=imezimwa]` — andika herufi ya chaguo ili kuliwasha (`[Kitovu=imewashwa]`) na uiandike tena kuzima. Zikichanganywa, huchora tao kwa njia sita zaidi:

| Njia | Washa | Hatua ya mwisho |
|---|---|---|
| Mwanzo, kitovu, mwisho | `K` | nukta ya mwisho |
| Mwanzo, kitovu, pembe | `K`, `P` | pembe |
| Mwanzo, kitovu, urefu | `K`, `U` | urefu wa chodi |
| Mwanzo, mwisho, pembe | `M` | pembe |
| Mwanzo, mwisho, mwelekeo | `M`, `M` | mwelekeo wa tanjiti |
| Mwanzo, mwisho, nusu kipenyo | `M`, `N` | kipenyo-nusu |

- Katika hatua ya mwisho ya kila njia isipokuwa Mwanzo, kitovu, mwisho, andika nambari na ubonyeze **Enter** au **Space**, au sogeza kielekezi na ubofye — kielekezi husomwa kama nambari hiyo (mwelekeo kwa pembe au mwelekeo wa tanjiti, umbali kwa urefu wa chodi au kipenyo-nusu).
- Pembe chanya hutembea kinyume cha saa kutoka mwanzo, hasi kwa mwelekeo wa saa. Pembe ya 0° au mizunguko kamili haifanyi tao na terminal inasema hivyo.
- Urefu wa chodi au kipenyo-nusu chanya huchukua njia fupi, hasi njia ndefu. Chodi ndefu kuliko kipenyo au kipenyo-nusu chini ya nusu ya chodi hukataliwa na terminal hutaja kikomo.
- Mwanzo, kitovu, mwisho hutumia mwelekeo wa nukta ya mwisho kutoka katikati tu: tao hutembea kinyume cha saa kutoka mwanzo hadi mwelekeo huo unapokutana na duara. Mwelekeo wa tanjiti ni mwelekeo, kwa digrii kutoka mhimili X, ambao tao huondoka nao mwanzoni.
- Ili kuchagua katikati kabla ya nukta ya kuanza, andika `K` kwenye kiashiria cha kwanza kabisa.
- Herufi za chaguo hufuata lugha ya kiolesura.

## Uingizaji wa kuratibu

Katika hatua yoyote ya tatu unaweza kuandika nafasi halisi badala ya kubonyeza:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka pointi.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza kuingiza kuratibu X, au andika nambari katika hatua ya mwisho inayoipokea |
| `,` | Funga X na uhamie uingizaji wa Y |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` / `Space` | Thibitisha kuratibu au nambari iliyoandikwa |
| `K` `M` `P` `U` `N` | Washa au zima chaguo: `K` Kitovu, `M` Mwisho au Mwelekeo (kulingana na kiashiria), `P` Pembe, `U` Urefu, `N` Nusukipenyo |
| `Escape` | Tupa pointi zote zilizowekwa na uondoke |

## Uhariri wa kipeo — kurekebisha ncha na radi

Upinde uliochaguliwa unaonyesha vipeo vitatu:

| Kipeo | Nafasi | Kinachofanya |
|-------|--------|--------------|
| **Center** | Kituo cha kijiometri cha circumcircle | Husongesha upinde wote; radi na pembe hazibadiliki |
| **Mwanzo** | Mwisho ulio kwenye pembe ya mwanzo | Buruta kuweka pembe mpya ya mwanzo na nusukipenyo |
| **Mwisho** | Mwisho ulio kwenye pembe ya mwisho | Buruta kuweka pembe mpya ya mwisho na nusukipenyo |

Kuburuta kishiko cha mwanzo au cha mwisho hukihamishia pale unapoburuta na kukokotoa upya pembe na nusukipenyo kutoka nafasi hiyo mpya kuhusiana na kitovu. Kitovu na pembe ya mwisho wa upande wa pili hubaki zilezile, hivyo mwisho wa upande wa pili husogea ndani au nje pamoja na nusukipenyo kipya.

## Kuchagua upinde

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Huchagua ikiwa klik inashuka karibu na mkondo wa upinde (si kamba) |
| **Buruta kulia** (mkali) | Pointi za sampuli zilizosambazwa kando ya upinde lazima zote ziwe ndani ya sanduku |
| **Buruta kushoto** (inayopita) | Sehemu yoyote ya tao iliyo ndani ya sanduku au inayolikata hulichagua |

## Amri za uhariri zinazosaidiwa

| Amri | Kinachotokea kwa upinde |
|------|------------------------|
| [Move](../move/) | Hutafsiri kituo; radi na pembe hazibadiliki |
| [Copy](../copy/) | Huunda upinde unaofanana katika nafasi mpya |
| [Rotate](../rotate/) | Huzungusha kituo na kubadilisha pembe za mwanzo/mwisho kwa kiasi cha mzunguko |
| [Mirror](../mirror/) | Huakisi kituo na kubadilisha pembe za mwanzo/mwisho upande wa pili wa mhimili wa kioo |
| [Scale](../scale/) | Hupima ukubwa wa nafasi ya kituo na kuzidisha radi kwa kiwango cha ukubwa |
| [Offset](../offset/) | Huunda upinde mseto kwa radi kubwa au ndogo, upeo wa pembe sawa |
| [Trim](../trim/) | Hukata sehemu ya tao kwenye makutano |
| [Extend](../extend/) | Hurefusha mwisho kufuata duara lake hadi mpaka |
| [Fillet](../fillet/) | Huunganisha tao na kitu kingine kwa tao tanjenti |
| [Delete](../delete/) | Huondoa upinde |

## Mali

**Jumla**

| Mali | Chaguomsingi | Maana |
|------|-------------|-------|
| Color | 256 (ByLayer) | Faharasa ya rangi ya ACI |
| Layer | `0` | Ugawaji wa safu |
| Linetype | ByLayer | Muundo wa aina ya mstari uliopewa jina |
| Linetype Scale | 1 | Kiwango cha ukubwa kwenye muundo wa aina ya mstari |
| Lineweight | ByLayer | Upana wa mstari kwenye skrini na kwenye uchapishaji |

**Jiometri**

| Mali | Maana |
|------|-------|
| Center X / Center Y | Kituo cha circumcircle |
| Radius | Radi ya circumcircle |
| Start Angle | Pembe kwa digrii ambapo upinde unaanza (inayopimwa kutoka mhimili chanya wa X) |
| End Angle | Pembe kwa digrii ambapo upinde unaisha |

## Arc dhidi ya Circle — lini kutumia lipi

| | Arc | Circle |
|---|-----|--------|
| Upeo | Sehemu — kutoka klik ya kwanza hadi ya tatu | 360° kamili |
| Njia ya uingizaji | Pointi tatu kwenye mkondo | Kituo + radi (bonyeza au andika) |
| Uingizaji wa maandishi | X,Y kwa pointi; pembe, urefu wa chodi, nusu kipenyo au mwelekeo katika baadhi ya njia | Nusu kipenyo au kipenyo |
| Badilisha ukubwa baada ya kuweka | Buruta vipeo vya mwanzo/mwisho | Buruta kipeo chochote cha kardinali |
| Bora zaidi kwa | Vipande vya pembe, kona za mviringo, njia zenye upinde | Mashimo kamili, vipengele vya mviringo |

## DXF — kipengele cha ARC

Matao huhifadhiwa kama vipengele vya `ARC` katika faili ya DXF, yakihifadhi kuratibu za kitovu, nusukipenyo, pembe ya mwanzo na pembe ya mwisho. Sifa zote — zikiwemo rangi, tabaka, aina ya mstari, kipimo cha aina ya mstari na unene wa mstari — hurudi bila kupotea. Programu yoyote inayoendana na DXF (LibreCAD, FreeCAD, n.k.) huyasoma kama matao ya kawaida.
