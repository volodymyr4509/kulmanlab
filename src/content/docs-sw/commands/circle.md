---
title: "Amri ya Circle — Kitovu, Kipenyo, Nukta 2 na 3"
description: "Amri ya Circle inachora duara kutoka kitovu na nusu kipenyo au kipenyo, kutoka ncha mbili za kipenyo, au kupitia pointi tatu. Vipeo hubadilisha ukubwa kwa kuburuta, na huhifadhiwa katika DXF kama CIRCLE."
keywords: [amri ya circle ya CAD, chora duara CAD, uingizaji wa radi ya duara, kubadilisha ukubwa wa duara kwa kipeo, kipengele cha CIRCLE DXF, dimradius duara, kulmanlab]
group: shapes
order: 4
---

# Circle

Amri ya `Duara` inachora duara kwa mojawapo ya njia nne; kitovu na nusu kipenyo ndiyo ya kuanzia. Baada ya kubonyeza kituo unaweza kuweka radi kwa kubonyeza pointi ya pili kwenye turubai au kwa kuandika nambari kamili — chaguo zote mbili zinapatikana kwa wakati mmoja.

## Kuchora duara

1. Andika `Duara` kwenye terminal au bonyeza kitufe cha upau wa zana cha **Circle**.
2. **Bonyeza kituo** — mahali ambapo duara litazunguka. Au andika `X,Y` na ubonyeze **Enter** kwa kuratibu halisi.
3. **Bonyeza pointi ya radi** au **andika thamani ya radi** na ubonyeze **Enter**. Duara linawekwa mara moja.

```
        ● (pointi ya radi — bonyeza au andika)
       /
      / ← radi
     /
    ● kituo
```

Hakikisho la duara hai linafuatilia kishale baada ya kuweka kituo ili uweze kuona ukubwa kabla ya kuthibitisha.

## Uingizaji wa kuratibu ya kituo

Badala ya kubonyeza kituo, andika nafasi halisi:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka kituo.

## Uingizaji wa radi kwa maandishi

| Hali | Jinsi ya kuingiza |
|------|-------------------|
| Bonyeza nafasi ya radi | Bonyeza pointi yoyote — umbali kutoka kituo ni radi |
| Andika radi | Andika nambari (kwa mfano `50`) na ubonyeze **Enter** |
| Radi hasi | Hairuhusiwi; ingiza tena thamani chanya |

Thamani iliyokusanywa huonyeshwa kwenye kiashiria cha terminal (baada ya `Ingiza nusukipenyo au [Kipenyo (D)=imezimwa]:`). Hakikisho husasishwa kuonyesha nusukipenyo kilichoandikwa huku kishale kikidhibiti mwelekeo wa alama ya mstari wa nusukipenyo.

## Njia nyingine za kuchora duara

| Njia | Jinsi | Kisha chagua |
|---|---|---|
| Kitovu, nusu kipenyo | chaguo-msingi | kitovu, kisha nusu kipenyo |
| Kitovu, kipenyo | bonyeza `D` kwenye kiashiria cha nusu kipenyo | kitovu, kisha kipenyo |
| Nukta 2 | andika `2P` kwenye kiashiria cha kwanza | ncha mbili za kipenyo |
| Nukta 3 | andika `3P` kwenye kiashiria cha kwanza | pointi tatu kwenye duara |

Unaweza pia kuchagua njia kutoka mshale kwenye kitufe cha **Circle**, au kwa kushikilia kitufe chini. Amri huanza kwa njia ambayo duara la mwisho lilichorwa, hadi ukurasa upakiwe upya. Pointi tatu kwenye mstari mmoja hazitengenezi duara, hivyo unaweza kuchagua ya tatu tena. Herufi za chaguo hufuata lugha ya kiolesura.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza kuingiza kuratibu X (kuchagua nukta), au tarakimu ya nusukipenyo (kiashiria cha nusukipenyo; hakuna `-`) |
| `,` | Funga X na uhamie uingizaji wa Y (kwa kuratibu ya kituo) |
| `2P`, `3P` | Badilisha kwenda njia ya Nukta 2 au Nukta 3 (kiashiria cha kwanza) |
| `D` | Toa kipenyo badala ya nusu kipenyo (kiashiria cha nusu kipenyo) |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` / `Space` | Thibitisha kuratibu au nusukipenyo kilichoandikwa |
| `Escape` | Ghairi na uondoke |

## Uhariri wa kipeo — kubadilisha ukubwa wa radi kwa kuburuta

Duara lililochaguliwa linaonyesha vipeo vitano:

| Kipeo | Nafasi | Kinachofanya |
|-------|--------|--------------|
| **Center** | Katikati ya duara | Husongesha duara lote; radi haibadiliki |
| **Left** | Pointi ya kushoto zaidi kwenye duara | Buruta ili kubadilisha radi; kituo kinabaki |
| **Right** | Pointi ya kulia zaidi kwenye duara | Buruta ili kubadilisha radi; kituo kinabaki |
| **Top** | Pointi ya juu zaidi kwenye duara | Buruta ili kubadilisha radi; kituo kinabaki |
| **Bottom** | Pointi ya chini zaidi kwenye duara | Buruta ili kubadilisha radi; kituo kinabaki |

Kuburuta kipeo chochote cha kardinali (Left, Right, Top, Bottom) hubadilisha radi hadi umbali kutoka kwa kituo hadi nafasi ya kuburuta. Kituo kinabaki mahali pake.

## Kuchagua duara

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Huchagua ikiwa klik inashuka karibu na mkondo wa duara (si eneo la ndani) |
| **Buruta kulia** (mkali) | Pointi za sampuli zilizosambazwa kando ya duara lazima zote ziwe ndani ya sanduku |
| **Buruta kushoto** (makutano) | Pointi yoyote ya sampuli kwenye duara inayoanguka ndani ya sanduku hulichagua |

## Amri za uhariri zinazosaidiwa

| Amri | Kinachotokea kwa duara |
|------|----------------------|
| [Move](../move/) | Hutafsiri kituo; radi haibadiliki |
| [Copy](../copy/) | Huunda duara linalofanana katika nafasi mpya |
| [Rotate](../rotate/) | Huzungusha nafasi ya kituo (duara lenyewe haliwezi kutofautiana kwa mzunguko) |
| [Mirror](../mirror/) | Huakisi nafasi ya kituo; radi haibadiliki |
| [Scale](../scale/) | Hupima ukubwa wa nafasi ya kituo na kuzidisha radi kwa kiwango cha ukubwa |
| [Offset](../offset/) | Huunda duara mseto kwa radi kubwa au ndogo |
| [Trim](../trim/) | Hukata sehemu ya duara kati ya makutano, na kubakiza tao |
| [Fillet](../fillet/) | Huunganisha duara na kitu kingine kwa tao tanjenti |
| [Delete](../delete/) | Huondoa duara |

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
| Center X / Center Y | Nafasi ya kituo cha duara |
| Radius | Radi ya duara |

## Circle dhidi ya Arc — lini kutumia lipi

| | Circle | Arc |
|---|--------|-----|
| Upeo | 360° kamili | Sehemu — kutoka pointi ya kwanza hadi ya tatu |
| Uingizaji | Kituo + radi | Pointi tatu kwenye mkondo, au [njia nyingine](../arc/) |
| Uingizaji wa maandishi | Nusu kipenyo au kipenyo | Pembe, urefu wa chodi, nusu kipenyo au mwelekeo, kulingana na njia |
| Kipimo | Nusukipenyo: [Dim Radius](../dim-radius/) · Kipenyo: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Kubadilisha ukubwa baada ya kuweka | Buruta kipeo chochote cha kardinali | Buruta vipeo vya mwanzo/mwisho |
| Bora zaidi kwa | Mashimo kamili, vipengele vya mviringo | Vipande vya pembe, kona za mviringo |

## DXF — kipengele cha CIRCLE

Maduara huhifadhiwa kama vipengele vya `CIRCLE` katika faili ya DXF. Kuratibu za kitovu, nusukipenyo, rangi, tabaka, aina ya mstari, kipimo cha aina ya mstari na unene wa mstari vyote hurudi bila kupotea. Programu yoyote inayoendana na DXF huyasoma kama maduara ya kawaida.
