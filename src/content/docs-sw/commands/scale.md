---
title: "Scale Command — Resize Entities Uniformly Around a Base Point"
description: "Amri ya Scale hubadilisha ukubwa wa vipande kwa usawa karibu na nukta ya msingi. Andika kigezo au kiweke kwa kusogeza kishale, na hakiki ya moja kwa moja. Zaidi ya 1 hukuza; chini ya 1 hupunguza. Kila aina ya kipande inasaidiwa."
keywords: [CAD scale command, resize entities CAD, scale objects CAD, uniform scale CAD, scale factor CAD, enlarge shrink CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Amri ya `BadiliUkubwa` hubadilisha ukubwa wa vipande vilivyochaguliwa kwa usawa karibu na nukta ya msingi. Umbali wote kutoka kwa nukta ya msingi huzidishwa na kiwango cha pima — kiwango cha `2` hukuza vipimo vyote mara mbili, `0.5` hupunguza nusu. Unaweza kuandika kiwango au kukiweka kwa kishale.

## Njia mbili za kuanza

**Chagua kwanza, kisha pima** — chagua vipande kwanza, kisha washa:

1. Chagua kipande kimoja au zaidi kwenye kanvasi.
2. Andika `BadiliUkubwa` kwenye terminal au bonyeza kitufe cha **Scale** kwenye upau wa zana.
3. **Bonyeza nukta ya msingi** — nukta iliyowekwa isiyosogea wakati wa kupima. Au andika `X,Y` na ubonyeze **Enter** kwa kuratibu sahihi.
4. **Sogeza kishale na ubonyeze** kuweka kiwango, au **kiandike** na ubonyeze **Enter**.

**Washa kwanza, kisha chagua** — anza amri bila chochote kilichochaguliwa:

1. Andika `BadiliUkubwa` au bonyeza kitufe cha upau wa zana.
2. **Chagua vitu** — bonyeza kubadilisha, au buruta kuchagua kwa eneo.
3. Bonyeza **Enter** au **Space** kuthibitisha uchaguzi.
4. **Bonyeza nukta ya msingi** (uingizaji wa kuratibu unapatikana), kisha buruta au andika kiwango.

```
  Msingi ●                Msingi ●
          [kipande]   →           [kipande kikubwa]
  kiwango = 2 → umbali kutoka ● unakuwa mara mbili
```

## Kuandika kiwango cha pima

Baada ya nukta ya msingi kuwekwa terminal inaonyesha `Ingiza kigezo cha ukubwa au [Nakala=imezimwa]:` na kusubiri uingizaji wa kibodi:

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.` | Ongeza tarakimu kwa kiwango |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `N` | Washa au zima Nakala |
| `Enter` / `Space` | Tekeleza upimaji kwa kiwango kilichoandikwa |

Kiwango lazima kiwe nambari chanya; alama ya kutoa inapuuzwa. Thamani za kawaida:

| Kiwango | Athari |
|---------|--------|
| `2` | Hukuza vipimo vyote mara mbili |
| `0.5` | Hupunguza vipimo vyote nusu |
| `1.5` | Huongeza kwa 50% |

Uteuzi huonyeshwa kwa ukubwa wake mpya unaposogeza kishale au unapoandika. Unapoburuta, kiwango ni 1 kishale kikiwa umbali wa nusu ya upande mrefu wa uteuzi kutoka nukta ya msingi, na 2 kwa umbali mara mbili ya huo, na kiashiria hukionyesha.

## Chaguo la Nakala

Kwenye kiashiria cha kiwango, andika `N` kubadilisha `[Nakala=imezimwa]` kuwa `[Nakala=imewashwa]`: vitu vilivyopimwa huongezwa kama nakala na asili hubaki kama zilivyo. Kila Scale huanza Nakala ikiwa imezimwa.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Enter` / `Space` | Thibitisha uchaguzi |
| `0`–`9`, `.`, `-` | Anza uingizaji wa kuratibu ya X (awamu ya nukta ya msingi) |
| `0`–`9`, `.` | Andika kiwango cha pima (awamu ya kiwango) |
| `,` | Funga X na nenda kwa uingizaji wa Y (awamu ya nukta ya msingi) |
| `N` | Washa au zima Nakala (awamu ya kiwango) |
| `Backspace` | Futa herufi ya mwisho iliyoandikwa |
| `Enter` | Thibitisha kuratibu au tekeleza upimaji |
| `Escape` | Futa na rejesha |

## Uchaguzi wakati wa amri

| Njia | Tabia |
|------|-------|
| **Bonyeza** | Hubadilisha kipande chini ya kishale |
| **Buruta kulia** (mkali) | Huongeza vipande vilivyo ndani kabisa ya sanduku |
| **Buruta kushoto** (inayopita) | Huongeza vipande vinavyoingilia sanduku |
| **Enter** / **Space** | Huthibitisha uchaguzi |

## Kinachopimwa

Aina zote za vipande zinasaidiwa. Kila kipande hupima jiometri yake kulingana na nukta ya msingi:

| Kipande | Kinachobadilika |
|---------|----------------|
| Line | Nukta zote mbili za mwisho zimepimwa mbali na nukta ya msingi |
| Circle | Kitovu kimepimwa kutoka kwa nukta ya msingi; radi imezidishwa na kiwango |
| Arc | Kitovu kimepimwa; radi imezidishwa na kiwango; pembe hazibadiliki |
| Ellipse | Kitovu kimepimwa; urefu wa nusu-mhimili wote umezidishwa na kiwango |
| Polyline / Rectangle | Kila ncha imepimwa kutoka kwa nukta ya msingi |
| Text | Nukta ya nanga imepimwa; urefu umezidishwa na kiwango |
| Spline | Ncha zote za udhibiti / nukta za ulingano zimepimwa |
