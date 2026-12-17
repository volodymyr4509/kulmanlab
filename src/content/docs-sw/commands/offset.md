---
title: "Offset Command — Create Parallel Copies at a Fixed Distance"
description: "Amri ya Offset huunda nakala sambamba ya Line, Circle, Arc, Ellipse, Polyline au Spline kwa umbali ulioandikwa. Umbali huingizwa mara moja na kutumika tena. Bonyezo la upande huamua upande nakala inaonekana."
keywords: [CAD offset command, parallel copy CAD, offset line CAD, offset circle CAD, offset polyline CAD, concentric offset, kulmanlab]
group: edit
order: 11
---

# Offset

Amri ya `Sambamba` huunda nakala sambamba ya kipengele kwa umbali wa perpendicular uliowekwa, au huhamisha kipengele hadi huko. Unaandika umbali mara moja, kisha ubonyeze vipengele na kuchagua upande — amri inabaki tayari kwa umbali uleule ili uweze kuoffset vipengele vingi katika kikao kimoja.

Aina za vipengele zinazosaidiwa: **Line, Circle, Arc, Ellipse, Polyline** (pamoja na Rectangles) na **Spline**.

Kiashiria cha umbali huonyesha `[Nakala=imewashwa]`. Andika `N` kukizima, na kila offset huchukua nafasi ya kitu unachochagua badala ya kuongezwa kando yake; huwashwa tena wakati ujao unapoanzisha Offset. Umbali wa mwisho uliotumia hujazwa: bonyeza **Enter** kuukubali, au andika mpya.

Offset ya spline huchorwa kama spline mpya laini kupitia pointi zilizo kwenye umbali uliowekwa kutoka kwa asili. Pale mkunjo unapopinda kwa ukali mno kwa umbali huo, vitanzi hukatwa, hivyo matokeo yanaweza kutoka vipande kadhaa.

## Kutumia offset

1. Andika `Sambamba` kwenye terminal au bonyeza kitufe cha **Offset** kwenye upau wa zana.
2. **Andika umbali wa offset** na ubonyeze **Enter** au **Space**.
3. **Bonyeza kipengele** cha kuoffset — kama kipengele si aina inayosaidiwa, ujumbe wa hitilafu unaonekana na unaweza kubonyeza kipengele tofauti.
4. **Sogeza kishale** kuelekea upande ambapo nakala inapaswa kuonekana — hakiki ya moja kwa moja inafuata.
5. **Bonyeza** kuweka nakala ya offset.

Baada ya kila uwekaji amri inarudi hatua ya 3 kwa **umbali uleule**, tayari kwa offset inayofuata. Bonyeza **Enter** au **Space** wakati wa kusubiri kumaliza amri, au **Escape** kuighairi.

```
  Umbali: 10

  ─────────────────    ← mstari wa asili
  ─────────────────    ← nakala ya offset (vitengo 10 chini)
```

## Tabia ya offset kwa kila kipengele

| Kipengele | Jinsi offset inavyohesabiwa |
|-----------|----------------------------|
| **Line** | Mstari sambamba uliobadilishwa perpendicular kwa mwelekeo wa asili |
| **Circle** | Duara linalofanana katikati; bonyeza nje → radius kubwa, ndani → radius ndogo |
| **Arc** | Upinde unaofanana katikati kwa radius mpya; upeo uleule wa pembe unahifadhiwa |
| **Ellipse** | Mihimili yote miwili imeongezwa au kupunguzwa kwa umbali sawa |
| **Polyline** | Kila sehemu husogezwa kivyake; sehemu jirani zilizosogezwa huunganishwa kwa kona. Pale polyline ni nyembamba kuliko umbali, matokeo yanaweza kutoka vipande kadhaa, au yasitoke kabisa |
| **Spline** | Mkunjo unaokwenda sambamba na asili kwa umbali wa offset |

Kwa **Circle**, **Arc**, na **Ellipse**: kama offset ya ndani ingepunguza radius yoyote au mihimili hadi sifuri au chini, offset haitekelezwi.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.` | Ongeza tarakimu kwa thamani ya umbali |
| `N` | Washa au zima Nakala (kiashiria cha umbali) |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` / `Space` (wakati wa kuandika umbali) | Thibitisha umbali ulioandikwa na endelea kwa uchaguzi wa kipengele |
| `Enter` / `Space` (wakati wa kusubiri kipengele kinachofuata) | Maliza amri ya Offset |
| `Escape` | Ghairi amri |

## Dokezo la mtiririko wa kazi

Umbali unabaki umewekwa amri inapoendelea, na hutolewa tena wakati ujao unapoianzisha. Hii inafanya iwe na ufanisi kuoffset vipengele vingi kwa nafasi sawa — andika umbali mara moja, kisha ubonyeze na uchague upande kwa kila kipengele kwa mpangilio.

## Offset dhidi ya Copy

| | Offset | Copy |
|---|--------|------|
| Msogeo | Perpendicular kwa jiometri ya kipengele | Vekta ya kiholela (msingi → lengwa) |
| Vipengele vinavyosaidiwa | Line, Circle, Arc, Ellipse, Polyline, Spline | Aina zote za vipengele |
| Uingizaji wa umbali | Unaandikwa kabla ya kuchagua kipengele | Unaandikwa au kubonyezwa baada ya kuchagua |
| Bora kwa | Mistari sambamba, miduara inayofanana katikati, njia za ndani/nje | Kuweka nakala katika nafasi za kiholela |
