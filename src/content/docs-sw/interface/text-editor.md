---
title: "Text Editor — Hali Tajiri na Rahisi katika KulmanLab CAD"
description: "Kihariri cha maandishi cha KulmanLab CAD kina hali mbili — tajiri (uumbizaji kwa kila herufi, mistari mingi, kuvingirishwa kwa maneno kwa Text na Multileader) na rahisi (mtindo mmoja, mstari mmoja kwa viumbe vya dimension). Chip ya hali kwenye kichwa inaonyesha hali inayotumika."
keywords: [CAD text editor, MTEXT, bold italic CAD, text formatting CAD, multi-line text CAD, word wrap CAD, rich text editor, simple text editor, dimension text editor, custom font CAD, upload ttf CAD, kulmanlab]
group: interface
order: 6
---

# Text Editor

Kihariri cha maandishi hufunguka unapoweka au kubonyeza mara mbili kipande kinachoweza kuhaririwa. **Chip ndogo ya hali** kwenye kichwa — **rich** (rangi ya mkazo) au **simple** (rangi iliyofifia) — inaonyesha hali inayotumika kwa kipande cha sasa.

## Hali za kihariri

### Hali tajiri

Inatumiwa na: **Text** (lebo za MTEXT) na maelezo ya **Multileader**.

| Kipengele | Tabia |
|----------|-------|
| Nzito / Italiki / Mstari chini / Mstari katikati / Hati ya chini / Hati ya juu | Kwa herufi (hutumika kwa uchaguzi, au kitu chote kama hakuna uchaguzi) |
| Font na Height | Ubatilishaji kwa kila herufi, au msingi wa kipande kizima |
| Alignment (Left / Center / Right / Justify) | **Maandishi pekee** — haipatikani kwa Multileader |
| `Enter` | Inaingiza mapumziko ya mstari mgumu |
| `Shift+←/→` | Kupanua au kupunguza uchaguzi wa maandishi |
| `Home` / `End` | Ruka mwanzo/mwisho wa mstari mgumu wa sasa |
| Kuvingirishwa kwa maneno | Inasaidiwa kupitia vishiko vya kubadilisha upana wa rejeleo |

### Hali rahisi

Hutumika na: **Dimension Linear**, **Dimension Aligned**, **Dimension Angular**, **Dimension Radius**, **Dimension Diameter**, na sifa za bloku. Jedwali lililo hapa chini linaeleza vipimo; sifa ya bloku hutoa uga wa urefu tu.

Kihariri kimejazwa awali na lebo inayoonyeshwa ya dimension ya sasa ili uweze kuweka mshale na kuhariri thamani moja kwa moja.

| Kipengele | Tabia |
|----------|-------|
| Bold / Italic / Underline / Strikethrough / Font / Height | Inapatikana — inatumika kwa **lebo nzima** mara moja |
| Uumbizaji kwa kila herufi | Haisaidiwi |
| `Enter` | **Inathibitisha** thamani na kufunga kihariri (hakuna mapumziko ya mstari) |
| Mistari mingi | Haisaidiwi |
| Kuvingirishwa kwa maneno | Haisaidiwi |

## Kufungua kihariri

| Kitendo | Matokeo |
|---------|---------|
| Amri ya `text` → bonyeza nafasi | Huunda kipande kipya cha maandishi na kufungua kihariri (**tajiri**) |
| Bonyeza mara mbili kipande cha **Text** kilichopo | Hufungua tena kihariri katika hali **tajiri** |
| Bonyeza mara mbili **Multileader** iliyopo | Hufungua kihariri katika hali **tajiri** |
| Bonyeza mara mbili kipande cha **dimension** | Hufungua kihariri katika hali **rahisi** |
| Bonyeza mara mbili **rejeo la bloku** | Huhariri sifa iliyo chini ya kishale katika hali **rahisi**, kwenye mstari mmoja — Enter humaliza; thamani hubadilika kwa rejeo hilo tu. Upau wa zana una uga wa urefu tu |
| `Escape` ndani ya kihariri | Hufunga kihariri na kuhifadhi mabadiliko yote |
| Kitufe cha **✕**, au kubonyeza kanvasi nje ya maandishi (kwa kipimo, mbonyezo wowote kwenye kanvasi) | Hufunga kihariri na kuhifadhi mabadiliko yote |

## Upau wa zana

Upau wa zana huelea juu ya sanduku la mipaka la maandishi na kubaki umeshikwa kwenye kipande unavyopanua au kupanua. Mikato ya kibodi hapa chini hutumia **Ctrl** kwenye Windows/Linux na **Cmd** kwenye Mac — kidokezo cha kila kitufe kinaonyesha kitufe sahihi kwa jukwaa lako.

### Nzito · Italiki · Mstari wa Chini · Kupigwa Mstari

| Kitufe | Mkato | Kinachofanya |
|--------|-------|--------------|
| **B** | `Ctrl+B` / `Cmd+B` | Kubadilisha nzito |
| *I* | `Ctrl+I` / `Cmd+I` | Kubadilisha italiki |
| <u>U</u> | `Ctrl+U` / `Cmd+U` | Kubadilisha mstari wa chini |
| ~~S~~ | `Ctrl+Shift+X` / `Cmd+Shift+X` | Kubadilisha kupigwa mstari |
| Hati ya chini | `Ctrl+,` / `Cmd+,` | Washa/zima hati ya chini (hali **tajiri** tu) |
| Hati ya juu | `Ctrl+.` / `Cmd+.` | Washa/zima hati ya juu (hali **tajiri** tu) |

Hati ya chini na ya juu haziwezi kuwa pamoja: kuwasha moja huzima nyingine.

**Jinsi kubadilisha kunavyotumika:**

- **Na uchaguzi wa maandishi** — mtindo unatumika kwa herufi zilizochaguliwa tu hasa.
- **Hakuna uchaguzi, kishale kwenye maandishi yaliyopo** — hubadilisha mtindo kwenye kipande kizima (sehemu zote).
- **Maandishi tupu au kipande kipya** — mtindo huhifadhiwa kwenye sehemu tupu na kutumika kwa kila herufi unayoandika kutoka hapo.

Kitufe kinaonekana kimewekwa alama (kikifanya kazi) wakati kila herufi katika uchaguzi wa sasa — au herufi moja kwa kushoto ya kishale — ina mtindo huo umewekwa.

### Fonti

Menyu huweka fonti zinazopatikana katika makundi ya **Chaguo-msingi** (sans-serif iliyojengewa ndani), **Mtumiaji** (fonti zako ulizopakia, zikiwepo), **Bure** (seti ya Google Fonts zilizojumuishwa), na **Mfumo** (fonti za kawaida za mfumo wa uendeshaji kama Helvetica, Times New Roman, Georgia, Courier New, Arial, Verdana, Tahoma, Trebuchet MS, Lucida Console na Impact).

- **Na uchaguzi** — hubatilisha fonti kwa herufi zilizochaguliwa tu.
- **Hakuna uchaguzi** — hutumia fonti kwenye kipande kizima.

Menyu ya kuchagua inaonyesha fonti ya herufi ya kushoto ya kishale wakati hakuna uchaguzi.

Haikomei kwenye orodha iliyojengwa ndani — bonyeza kitufe cha **Font Manager** kwenye upau wa zana ili kupakia faili yako mwenyewe ya `.ttf` na kuiongeza kwenye kikundi cha **User**. Angalia [Font Manager](../../commands/font-manager/) kwa maelezo zaidi.

### Urefu

Uga wa nambari huweka **urefu wa kichwa** (urefu wa herufi kubwa) katika vitengo vya kuchora.

- **Na uchaguzi** — hubatilisha urefu kwa herufi zilizochaguliwa, kwa kujitegemea na urefu wa msingi wa kipande.
- **Hakuna uchaguzi** — hubadilisha urefu wa msingi wa kipande (inatumika kwa herufi zote ambazo hazina ubatilishaji wa urefu wa mtu binafsi).

Uga huonyesha urefu wa herufi iliyo kushoto ya kishale, na huwa tupu herufi zilizochaguliwa zinapotofautiana kwa urefu. Thamani zilizo chini ya `0.01` hukataliwa.

### Ulinganifu

Vitufe vinne — **Align Left** (`Ctrl+Shift+L` / `Cmd+Shift+L`), **Align Center** (`Ctrl+Shift+E` / `Cmd+Shift+E`), **Align Right** (`Ctrl+Shift+R` / `Cmd+Shift+R`), **Justify** (`Ctrl+Shift+J` / `Cmd+Shift+J`) — huweka ulinganifu wa aya. Inapatikana kwa vipande vya **Text** pekee; lebo za Multileader na vipimo hazionyeshi vitufe hivi.

- Kubonyeza kitufe hulinganisha upya kila mstari ndani ya sanduku la mipaka lililopo la kipande — hakuhamishi sehemu ya kuingiza wala kubadilisha ukubwa wa sanduku.
- Kubonyeza kitufe kilichokwisha kuwa hai husafisha ubatilishaji, ukirudi kwenye safu inayodokezwa na sehemu ya kushikamana ya kipande.
- **Justify** hunyoosha nafasi kati ya maneno ili kila mstari ujaze upana mzima wa mstari.

## Kishale na urambazaji

| Kitufe | Kitendo |
|--------|---------|
| `←` / `→` | Sogeza kishale herufi moja kushoto au kulia |
| `Home` | Ruka mwanzo wa mstari mgumu wa sasa |
| `End` | Ruka mwisho wa mstari mgumu wa sasa |
| `Shift` + `←` / `→` | Panua au punguza uchaguzi |
| Bonyeza, `Shift`+bonyeza, au buruta ndani ya maandishi | Weka kishale au chagua (si kwenye vipimo) |
| Bonyeza neno mara mbili | Chagua neno (si kwenye vipimo) |
| `Backspace` | Futa herufi ya kushoto (au uchaguzi) |
| `Delete` | Futa herufi ya kulia (au uchaguzi) |
| `Enter` | Ingiza mapumziko ya mstari |
| `Escape` | Funga kihariri |

Urefu wa kishale hulingana kiotomatiki na urefu wa kichwa wa herufi iliyo karibu, ikijumuisha ukubwa mdogo unaotumika kwa hali ya chini na ya juu.

## Kunakili, kukata, na kubandika

| Kitufe | Kitendo |
|--------|---------|
| `Ctrl+A` / `Cmd+A` | Chagua maandishi yote katika kihariri kinachotumika |
| `Ctrl+C` / `Cmd+C` | Nakili maandishi yaliyochaguliwa |
| `Ctrl+X` / `Cmd+X` | Kata maandishi yaliyochaguliwa |
| `Ctrl+V` / `Cmd+V` | Bandika kwenye kishale |

Kunakili na kukata vinahitaji uchaguzi wa maandishi hai. Maandishi yaliyobandikwa daima ni wazi — huchukua mtindo (herufi nzito, italiki, fonti, urefu) uliopo tayari kwenye kishale badala ya kubeba mtindo uliokuwa nao wakati wa kunakiliwa.

Katika **Hali tajiri**, mapumziko ya mstari katika maandishi yaliyobandikwa yanahifadhiwa. Katika **Hali rahisi**, mapumziko ya mstari yanaondolewa, kwa kuwa lebo za vipimo ni mstari mmoja.

## Kuvingirishwa kwa maneno

Kipande cha maandishi kikiwa na **upana wa rejeleo** uliowekwa, mistari mirefu huvingiriwa laini kwenye mipaka ya maneno kulingana na upana huo.

Ili kuweka au kubadilisha upana wa rejea kitu kikiwa kimechaguliwa, buruta **vishiko vya ukubwa** — mistatili myembamba kwenye kingo za kushoto na kulia za sanduku la vistari. Multileader ina kishiko upande ulio mbali na mahali maandishi yake yanapoanzia tu. Maudhui hupangika upya unapoburuta.

Kuweka upana wa rejea kuwa sifuri (buruta vishiko vikutane, au weka `0` kwa **Upana wa rejea** — **Upana wa maandishi** kwenye Multileader — katika paneli ya sifa) huondoa kufunga maneno na kuacha mistari ikue kwa uhuru.

## Maandishi ya mistari mingi

Bonyeza `Enter` kuingiza mapumziko ya mstari mgumu. Kila mstari mgumu ni huru — `Home` na `End` huabiri ndani ya mstari mgumu wa sasa tu.

Mapumziko ya mstari mgumu na uumbizaji wa kila herufi huhifadhiwa kwa kutumia muundo wa MTEXT na husalia baada ya safari kamili ya DXF.

## Uoanifu wa DXF

Lebo huhifadhiwa kama vipengee vya **MTEXT**. Nzito na mlalo hutumia `\f`, mstari chini `\L`/`\l`, mstari katikati `\K`/`\k`, hati ya chini na juu hutumia mirundiko ya `\S`, na urefu kwa herufi hutumia `\H`. Upana wa marejeo, nafasi ya mistari, mpangilio wa aya, mzunguko na kiambatisho pia huhifadhiwa. Fremu husafirishwa kwa alama ya fremu ya MTEXT na kipimo cha mpaka. Tazama [MtindoWaMaandishi](../../commands/text-style/) na [Kidhibiti Fonti](../../commands/font-manager/).
