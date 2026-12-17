---
title: Leader — Maelezo ya Multileader yenye Mshale na Maandishi
description: "Amri ya Leader huchora multileader yenye kichwa cha mshale, kiwiko na maandishi. Viashiria vipya hutumia MtindoWaKiongozi wa sasa na huhifadhiwa katika DXF."
keywords: [CAD leader command, multileader annotation, leader CAD, arrow label annotation, dogleg leader, text direction CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Amri ya `Kiashiria` inachora maelezo ya multileader katika hatua nne: mshale unaogusa kipengele, mstari wa kiongozi unaopinda kwenye dogleg, nanga ya maandishi, na lebo iliyoandikwa. Lebo huandikwa katika kihariri cha maandishi.

## Muundo wa multileader

```
  ◄── arrowhead tip  (hatua ya 2 — inagusa kipengele)
      \
       \  mstari wa kiongozi
        \
         ●──── dogleg (hatua ya 3) ──── nanga ya maandishi (hatua ya 4)
                                        Maandishi ya lebo  (hatua ya 5)
```

- **Ncha ya mshale** — ncha ya kuelekeza inayowekwa kwenye kipengele kinachofafanuliwa.
- **Dogleg** — kiwiko ambapo mstari wa kiongozi unapinda kuelekea maandishi.
- **Nanga ya maandishi** — mahali ambapo lebo inawekwa. Maandishi yanalingana kushoto au kulia moja kwa moja.

## Kuchora kiongozi

1. Andika `Kiashiria` kwenye terminal au bonyeza kitufe cha **Leader** kwenye upau wa zana.
2. **Bonyeza ncha ya mshale**, au andika `X,Y` na bonyeza **Enter** kwa kuratibu sahihi.
3. **Bonyeza dogleg** — mpindo katika kiongozi. Kufunga pembe kunatumika (hatua iliyowekwa kwa **ANGL**, 45° kwa chaguo-msingi); andika urefu na bonyeza **Enter** kwa uwekaji sahihi. Au andika `X,Y` kuingiza kuratibu kamili.
4. **Bonyeza nafasi ya maandishi** — mahali ambapo lebo inashikamana. Chaguzi sawa zinatumika: bonyeza, kufunga pembe + urefu, au `X,Y`.
5. **Andika lebo** katika kihariri cha maandishi, kinachofunguka kwenye nafasi ya maandishi. Bonyeza **Escape** kuithibitisha na kufunga kihariri.

## Uingizaji wa kuratibu (awamu zote za pointi)

Katika hatua yoyote ya kuchagua pointi (ncha, dogleg, nafasi ya maandishi) unaweza kuandika kuratibu sahihi badala ya kubonyeza:

1. Andika thamani ya X (tarakimu, `.`, au `-`).
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]` ikithibitisha X imefungwa.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka pointi.

## Kufunga pembe (hatua za 3 na 4)

Baada ya kila pointi iliyowekwa, amri inashikamana na hatua ya ufuatiliaji wa pembe (45° kwa chaguo-msingi) wakati mshale uko mbali ya kutosha. Wakati umefungwa:
- Mwanga unashikamana na mhimili.
- Andika urefu na bonyeza **Enter** kuweka pointi inayofuata kwa umbali huo sahihi.

Kufunga pembe na uingizaji wa kuratibu vinashindana — mara tu ukiandika tarakimu bila `,` ya awali, amri inatafsiri kama umbali (kufunga pembe lazima kuwe hai). Ili kuingiza kuratibu kamili badala yake, anza na nambari ya X ikifuatiwa na koma.

## Kuhariri lebo ya maandishi

Lebo huandikwa katika [kihariri cha maandishi](../../interface/text-editor/) kile kile ambacho [Text](../text/) hutumia, katika hali **tajiri**: **Enter** huingiza mapumziko ya mstari na **Escape** huthibitisha lebo na kufunga kihariri.

## Mwelekeo wa maandishi wa moja kwa moja

Mwelekeo wa maandishi unabadilishwa kulingana na nafasi ya mshale relative na dogleg:

| Nafasi ya mshale | Mwelekeo wa maandishi |
|------------------|-----------------------|
| Upande wa **kulia** wa dogleg | Kushoto kwenda kulia kutoka nanga ya maandishi |
| Upande wa **kushoto** wa dogleg | Kulia kwenda kushoto (imeshikamana upande wa kulia) |

Hakuna marekebisho ya mkono yanayohitajika — sogeza mshale upande unaotaka lebo na itajilinganya sahihi.

## Marejeo ya kibodi

**Awamu za pointi (ncha, dogleg, nafasi ya maandishi)**

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza kuandika kuratibu ya X (kisha `,` kufunga X na kuingiza Y) |
| `,` | Thibitisha X na hamia uingizaji wa Y |
| `0`–`9`, `.`, `-` | Jenga umbali wakati pembe imefungwa |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Thibitisha kuratibu au umbali ulioandikwa |

Kihariri cha maandishi kikiwa wazi, vitufe vyake vyenyewe vinatumika — angalia [Text Editor](../../interface/text-editor/).

| Kitufe | Kitendo |
|--------|---------|
| `Escape` | Ghairi amri (awamu za pointi), au thibitisha lebo (kihariri cha maandishi) |

## Kuhariri kiongozi kilichopo

**Bonyeza mara mbili** multileader iliyowekwa kufungua tena kihariri cha maandishi katika hali **tajiri**. Katika hali tajiri unaweza kutumia herufi nzito, italiki, mstari chini na mstari katikati, pamoja na ubatilishaji wa fonti au urefu kwa kila herufi, na kuingiza mapumziko ya mstari kwa `Enter`. Bonyeza **Escape** kuthibitisha na kufunga.

Angalia [Text Editor — hali tajiri](../../interface/text-editor/#hali-tajiri) kwa marejeo kamili.

## Kuongeza na kuondoa mikono

- Ili kuongeza mkono wa mshale wa ziada kwenye kiongozi kilichopo: [LeaderAdd](../leader-add/)
- Ili kuondoa mkono kutoka kwa kiongozi chenye mikono miwili au zaidi: [LeaderRemove](../leader-remove/)
- Ili kuchagua chaguo-msingi za mshale, kiwiko, kiambatisho na maandishi kwa viashiria vipya: [LeaderStyle](../leader-style/)

## Uoanifu wa DXF

KulmanLab husoma na kuandika vitu vya `MULTILEADER` na rekodi za `MLEADERSTYLE` zenye majina. Vichwa vya mishale, mikono, jiometri ya kutua, maandishi na umbizo lake, kiambatisho, mzunguko na fremu huhifadhiwa pale DXF inapoviunga mkono. Kiashiria hakiunganishwi na mtindo wenye jina: viashiria vinavyosafirishwa hurejelea `Standard`.
