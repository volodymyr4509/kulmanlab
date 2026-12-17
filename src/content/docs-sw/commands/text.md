---
title: "Text Command — Place MTEXT Labels in KulmanLab CAD"
description: "Amri ya Text huweka lebo ya MTEXT ya mistari mingi yenye uumbizaji tajiri. Bonyeza nafasi, andika katika kihariri cha popup, na ubonyeze Escape kuthibitisha. Bonyeza mara mbili lebo yoyote iliyopo kufungua tena kihariri."
keywords: [CAD text command, MTEXT, place text label CAD, text annotation CAD, bold italic CAD, multi-line text CAD, kulmanlab]
group: markup
order: 0
---

# Text

Amri ya `Maandishi` huweka lebo ya maandishi ya mistari mingi. Baada ya kubonyeza nafasi kwenye kanvasi, kihariri cha popup hufunguka katika hali **tajiri** — unaweza kuandika maudhui, kutumia herufi nzito/italiki/mstari wa chini/kupigwa mstari kwa kila herufi, kubadilisha fonti na urefu, na kuingiza mapumziko ya mstari. Bonyeza **Escape** kuthibitisha na kufunga kihariri.

Angalia ukurasa wa [Text Editor](../../interface/text-editor/) kwa marejeo kamili ya kihariri, ikijumuisha ulinganisho wa hali **tajiri** na **rahisi**.

## Kuweka lebo ya maandishi

1. Andika `Maandishi` kwenye terminal au bonyeza kitufe cha **Text** kwenye upau wa zana.
2. **Bonyeza nafasi ya nanga** kwenye kanvasi. Au andika `X,Y` na ubonyeze **Enter** kwa kuratibu sahihi.
3. **Popup ya kihariri cha maandishi** hufunguka juu ya lebo mpya. Andika maudhui yako.
4. Bonyeza **Escape** kuthibitisha lebo na kufunga kihariri.

Maandishi mapya hunakili fonti, urefu, uzito, mlalo, nafasi ya mistari, mpangilio mlalo na fremu kutoka [MtindoWaMaandishi](../text-style/) wa sasa. Mtindo `Standard` hutumia urefu wa **kipimo 1 cha mchoro** na mpangilio wa kushoto.

## Kuhariri lebo iliyopo

**Bonyeza mara mbili** lebo yoyote ya maandishi kwenye kanvasi kufungua tena kihariri kwa lebo hiyo.

## Uingizaji wa kuratibu kwa nanga

Badala ya kubonyeza, andika nafasi sahihi:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka nanga na kufungua kihariri.

## Marejeo ya kibodi

**Awamu ya nanga**

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza uingizaji wa kuratibu ya X |
| `,` | Funga X na nenda kwa uingizaji wa Y |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Thibitisha kuratibu iliyoandikwa |

**Awamu ya kihariri cha maandishi** (angalia [Text Editor](../../interface/text-editor/) kwa marejeo kamili)

| Kitufe | Kitendo |
|--------|---------|
| Herufi yoyote inayochapishwa | Ingiza kwenye kishale |
| `Backspace` / `Delete` | Futa herufi iliyo karibu au uchaguzi |
| `Enter` | Ingiza mapumziko ya mstari |
| `←` / `→` | Sogeza kishale |
| `Home` / `End` | Ruka mwanzo / mwisho wa mstari mgumu |
| `Escape` | Thibitisha na funga kihariri |

## Uhariri wa kushika — kubadilisha nafasi

Lebo ya maandishi iliyochaguliwa huonyesha kishiko kwenye nukta yake ya nanga na vishiko kwenye kingo za kushoto na kulia za sanduku lake (kishiko cha ukingo ambacho kingekaa juu ya nanga huachwa):

| Kishiko | Mahali | Kinachofanya |
|---------|--------|--------------|
| **Nanga** | Nukta ya kiambatisho — juu-kushoto kwenye maandishi mapya | Buruta kuhamisha lebo |
| **Ukingo wa kushoto / kulia** | Katikati ya kila upande wa sanduku | Buruta kuweka upana wa rejea unaotumika kufunga maneno |

## Kuchagua maandishi

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Huchagua kama bonyeza iko ndani ya sanduku la mipaka la maandishi lililozungushwa |
| **Buruta kulia** (mkali) | Kona zote nne za sanduku la mipaka lazima ziwe ndani ya eneo la uchaguzi |
| **Buruta kushoto** (inayopita) | Mwingiliano wowote kati ya sanduku la mipaka la maandishi na eneo la uchaguzi huchagua lebo |

## Amri za uhariri zinazosaidiwa

| Amri | Kinachotokea kwa maandishi |
|------|---------------------------|
| [Move](../move/) | Husogeza nukta ya nanga |
| [Copy](../copy/) | Huunda lebo inayofanana katika nafasi mpya |
| [Rotate](../rotate/) | Huzungusha nafasi ya nanga na kuongeza pembe kwa Digrii ya Kuzungusha |
| [Mirror](../mirror/) | Huakisi nukta ya nanga kwenye mhimili wa kioo (mnyororo wa maandishi haupinduliwi) |
| [Scale](../scale/) | Hupima nafasi ya nanga na kuzidisha urefu na kiwango cha pima |
| [Delete](../delete/) | Huondoa lebo |

Maandishi hayasaidii **Offset**, **Trim**, au **Extend**.

## Sifa

Lebo ya maandishi inapochaguliwa paneli ya sifa inaonyesha:

**Jumla**

| Sifa | Chaguo-msingi | Maana |
|------|---------------|-------|
| Rangi | 256 (ByLayer) | Faharasa ya rangi ya ACI |
| Safu | `0` | Ugawaji wa safu |

**Jiometri**

| Sifa | Maana |
|------|-------|
| Nafasi X / Nafasi Y | Kuratibu za nukta ya nanga |
| Height | Urefu wa msingi katika vipimo vya mchoro, unaonakiliwa kutoka MtindoWaMaandishi wa sasa unapoundwa |
| Digrii ya Kuzungusha | Kuzungusha kinyume cha saa katika digrii |

**Sifa**

| Sifa | Maana |
|------|-------|
| Sehemu ya Kushikamanisha | Ni sehemu ipi ya kisanduku cha maandishi iko kwenye nafasi: Juu Kushoto … Chini Kulia |
| Mpangilio mlalo | Kushoto, Katikati, Kulia au Sawazisha ndani ya upana wa marejeo |
| Upana wa marejeo | Upana unaotumika kufunga mistari na kupanga aya; `0` inamaanisha hakuna upana uliowekwa |
| Nafasi ya mistari | Kizidishi kinachotumika kati ya safu za maandishi |
| Fremu | Huchora fremu ya mstatili kuzunguka maandishi |

Maandishi hayana sifa za Aina ya Mstari, Kiwango cha Aina ya Mstari, au Unene.

## DXF — kipande cha MTEXT

Lebo huhifadhiwa kama vipengee vya **MTEXT** kwenye faili ya DXF. Nzito na mlalo hutumia misimbo ya ndani ya kubadilisha fonti (`\f`), mstari chini `\L`/`\l`, mstari katikati `\K`/`\k`, hati ya chini na juu hutumia mirundiko ya `\S`, na urefu wa kila herufi hutumia `\H`. Upana wa marejeo, nafasi ya mistari, mpangilio wa aya, mzunguko na kiambatisho pia huhifadhiwa. Fremu ya Maandishi husafirishwa kwa alama ya fremu ya MTEXT na kipimo cha mpaka.

## Amri zinazohusiana

| Amri | Inachofanya |
|---|---|
| [MtindoWaMaandishi](../text-style/) | Huweka chaguo-msingi za uumbizaji zinazonakiliwa na Maandishi mapya |
| [KidhibitiFonti](../font-manager/) | Husimamia fonti zinazopatikana kwa Maandishi na MtindoWaMaandishi |
