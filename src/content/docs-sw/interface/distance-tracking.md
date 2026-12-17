---
title: "Ufuatiliaji wa umbali — urefu kamili kutoka kitone kilichobandikwa"
description: Ufuatiliaji wa kunasa kwa vitu ukiwa umewashwa, nukta iliyobandikwa mwisho inaweza kuwa nanga ambayo ufuatiliaji wa pembe hupimia, ili uweze kuandika urefu kamili na kuweka nukta kwa umbali na pembe sahihi kutoka nukta iliyopo — ikiwemo nukta ya kwanza ya umbo.
keywords: [ufuatiliaji wa umbali CAD, andika umbali kamili CAD, ufuatiliaji wa kunasa kwa vitu, ufuatiliaji wa umbali kutoka pini, ufuatiliaji wa polar CAD, uingizaji wa urefu kamili, uingizaji wa umbali wa moja kwa moja, kulmanlab]
group: interface
order: 3
---

# Ufuatiliaji wa umbali

**Distance Tracking** hukuruhusu kuweka nukta kwa kuandika urefu kamili badala ya kubonyeza. Haina kitufe chake: ni sehemu ya [Ufuatiliaji wa kunasa kwa vitu](../vector-pins/), ambao **umewashwa kwa chaguo-msingi** na mpangilio wake hubaki kati ya vikao.

Inachoongeza ni kidogo lakini chenye manufaa: **nukta iliyobandikwa mwisho** hutenda kama nanga ambayo ufuatiliaji wa pembe hupimia. Bila hiyo, amri inaweza kupima tu kutoka nukta ambayo yenyewe imekwisha kusanya — maana yake nukta ya *kwanza* ya umbo haina cha kupimia kabisa.

## Swichi mbili hufanya kazi pamoja

| Kitufe | Jukumu |
|--------|--------|
| **Ufuatiliaji wa kunasa kwa vitu** (`OTRACK`) | Hutoa nukta ya rejea. Elea juu ya nukta ya kunasa kwa ms 500 kuibandika — angalia [Ufuatiliaji wa kunasa kwa vitu](../vector-pins/). |
| **ANGL** | Hutoa pembe. Unaweza kuandika urefu kishale kikishafungwa kwenye pembe, hivyo weka ANGL kwenye hatua (10°, 20°, 30°, 45°, 90°, au maalum) badala ya Off. |

ANGL ikiwa **Off** hakuna hatua ya pembe ya kujifunga, na hivyo hakuna mwelekeo uliofungwa wa kupimia urefu kutoka kwa pini.

## Kuweka kitone kwa umbali kamili

1. Washa **Ufuatiliaji wa kunasa kwa vitu** na uweke **ANGL** kwenye hatua ya pembe.
2. Anzisha amri inayoomba kitone — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) na kadhalika.
3. **Bandika nukta ya rejea**: elea juu ya nukta ya kunasa iliyopo hadi alama ya kujumlisha ya kijani itokee juu yake.
4. Sogeza kishale mbali na kitone, takribani kwenye pembe unayotaka. Kinapokaribia mojawapo ya hatua za ANGL, mwelekeo **hufungwa** — kiashiria cha ufuatiliaji huonekana kutoka kwenye kitone.
5. **Andika urefu** kisha bonyeza **Enter** au **Space**. Kitone huwekwa umbali huo hasa kutoka kwenye kitone kilichobandikwa, kwenye pembe iliyofungwa.

Kidokezo kwenye terminali hukuambia lini unaweza kuandika. Ikiwa imefungwa, husomeka:

```
Chagua nukta ya mwanzo au ingiza urefu:
```

na thamani unayoandika hutokea baada yake.

## Kwa nini kitone cha kwanza ni muhimu

Hii ndiyo hali ambayo vinginevyo isingewezekana. Tuseme mstari unatakiwa kuanza umbali wa vipimo 250 kulia mwa kona iliyopo:

1. Anzisha [Line](../../commands/line/).
2. Bandika kona hiyo iliyopo.
3. Sogea kulia mpaka mwelekeo ufungwe kwenye 0°.
4. Andika `250`, bonyeza **Enter**.

Sasa mstari unaanzia nukta iliyo vipimo 250 kutoka kona, bila jiometri ya ujenzi wala hesabu. Bila pini, amri ya Line haijakusanya nukta zozote bado, hivyo hakuna kitu ambacho urefu ulioandikwa ungepimwa *kutoka* kwake — ungeweza tu kubonyeza kwa kukadiria, au kuchora mstari wa ujenzi na kuufuta baadaye.

Kwa kitone cha **pili na kuendelea**, amri tayari ina nanga yake (kitone kilichotangulia), na hiyo ndiyo hutumika kwanza. Kitone kilichobandikwa hurejewa kama mbadala pale tu nanga yako mwenyewe haijafungwa, hivyo kubandika kitu hakunyang'anyi ufungaji ulionao tayari.

## Kuandika hugandisha ufungaji

Mara tu unapoanza kuandika tarakimu, nanga huacha kubadilika. Kitone chochote kilichokuwa kimefungwa wakati tarakimu ya kwanza iliingia hubaki kuwa nanga mpaka uthibitishe au ufute kilichomo — kusogeza kipanya katikati ya kuandika hakutahamisha kimya kimya kipimo kwenda kitone kingine au kitone cha amri yenyewe.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.` | Huongeza kwenye urefu |
| `-` | Urefu hasi — hugeuza mwelekeo kwenye pembe iliyofungwa (kama herufi ya kwanza pekee) |
| `Backspace` | Hufuta herufi ya mwisho |
| `Enter` / `Space` | Huweka kitone kwenye urefu ulioandikwa |
| `Escape` | Hughairi amri; ufungaji na thamani iliyoandikwa hufutwa |

Kuandika urefu ni hiari. Mwelekeo ukiwa umefungwa bado unaweza kubofya, na kitone hukadiriwa kwenye pembe iliyofungwa.

## Inapofanya kazi

Ufuatiliaji wa umbali unapatikana katika amri nyingi zinazokuomba uchague nukta, zikiwemo:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) na [ViewportCopy](../../commands/viewport-copy/).

## Angalia pia

- [Ufuatiliaji wa kunasa kwa vitu](../vector-pins/) — kubandika nukta na kufuatilia kufuata mistari yake ya rejea
- [Grid & Snap](../grid-snap/) — visaidizi vingine vya usahihi kwenye upau wa udhibiti
- [Distance](../../commands/distance/) — kupima umbali uliopo badala ya kuandika mpya
