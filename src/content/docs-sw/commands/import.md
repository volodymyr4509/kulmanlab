---
title: Import — Fungua Faili za DXF au JSON kutoka Kompyuta Yako au Google Drive
description: "Tumia amri ya Import kufungua faili za DXF au JSON za KulmanLab kutoka kompyuta yako au Google Drive katika KulmanLab CAD. Inaauni mistari, duara, tao, elipsi, polyline, spline, nukta, maandishi, vipimo, leader, hatch, solidi na marejeleo ya vizuizi."
keywords: [import DXF file, import from Google Drive, open DXF in browser, import CAD file online, open DXF file, DXF viewer browser, import JSON CAD, KulmanLab import, free CAD DXF viewer, load drawing, DXF to browser]
group: file
order: 1
---

# Import

Amri ya **Import** hupakia mchoro uliopo kwenye KulmanLab CAD, kutoka kompyuta yako au kutoka Google Drive yako. Umbizo la kawaida la **DXF** na umbizo la **JSON** la asili la KulmanLab vyote vinaaungwa mkono.

## Jinsi ya kuingiza faili

1. Bonyeza kitufe cha **Import** kwenye upau wa zana (ikoni ya folda) katika jopo la Faili juu ya skrini. Menyu ndogo hufunguka na vipengee viwili: **Kutoka kompyuta hii** na **Kutoka Google Drive**.
2. Chagua **Kutoka kompyuta hii**, au andika `Leta` kwenye terminal. Kichaguzi cha faili cha kivinjari chako kinafunguka. Nenda kwenye faili yako ya mchoro na uichague.
3. Mchoro unapakiwa kwenye turubai na dirisha linarekebishwa kwa viumbe vyote kiotomatiki. Kwa faili kubwa, upau hupita chini ya upau wa zana hadi mchoro uonekane.

Njia mbadala, unaweza kukokota na kudondosha faili moja kwa moja kwenye turubai.

## Kuleta kutoka Google Drive

Chagua **Kutoka Google Drive** kwenye menyu ya Import, au andika `LetaKutokaGoogleDrive` kwenye terminal.

1. Mara ya kwanza, Google hufungua dirisha la kuingia likiomba ufikiaji. KulmanLab huomba tu faili inazofungua au kuhifadhi yenyewe, kamwe si sehemu nyingine ya Drive yako.
2. Kichaguzi cha faili cha Google chenyewe huonyesha faili za DXF na JSON katika **Hifadhi Yangu** na **Zilizoshirikiwa nami**. Chagua moja.
3. Faili hupakuliwa na kuingizwa kama faili kutoka kompyuta yako — miundo ileile, majina yaleyale, upau uleule wa upakiaji. Asili iliyo kwenye Drive husomwa tu, haibadilishwi kamwe.

DXF ambayo Drive huihifadhi chini ya aina ya jumla ya faili haionyeshwi; ipakue na uiingize **kutoka kompyuta hii** badala yake.

Uingizaji ukishindikana, terminal husema sababu: *Haikuweza kufungua faili kutoka Google Drive — angalia muunganisho wako kisha ujaribu tena*, au *Faili hiyo haipatikani tena kwenye Google Drive* ikiwa ilihamishwa au kufutwa. Mahali ambapo Google haipatikani, kitufe cha Import huruka menyu na kwenda moja kwa moja kwenye kichaguzi cha faili.

## Miundo ya faili inayoungwa mkono

| Umbizo | Kiongezi | Lini kutumia |
|--------|----------|--------------|
| **DXF** | `.dxf` | Michoro kutoka FreeCAD, LibreCAD, au zana nyingine za CAD |
| **JSON** *(ya asili)* | `.json` | Michoro iliyohifadhiwa hapo awali kutoka KulmanLab CAD — uaminifu kamili |

## Kinachoingazwa kutoka DXF

KulmanLab huchambua aina zifuatazo za viumbe vya DXF:

| Aina ya kiumbe | Msimbo wa DXF | Maelezo |
|----------------|---------------|---------|
| Mstari | `LINE` | |
| Mduara | `CIRCLE` | |
| Upinde | `ARC` | |
| Duaradufu | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Wavu wa poligoni na wa nyuso nyingi hurukwa |
| Spline | `SPLINE` | |
| Nukta | `POINT` | |
| Maandishi | `TEXT`, `MTEXT` | |
| Kipimo | `DIMENSION` | |
| Kiongozi wa kuzidisha | `MULTILEADER` | |
| Leader | `LEADER` | Husomwa kama multileader isiyo na maandishi yake; maelezo yaliyo kando yake husomwa kama maandishi |
| Hatch | `HATCH` | Jina, kipimo, na pembe ya muundo husomwa; jina lisilo kwenye maktaba yako ya muundo hurudi kwa ANSI31. Angalia [Hatch](../hatch/) |
| Block Reference | `INSERT` | Huchorwa kama faili lilivyolihifadhi: thamani za sifa huonyeshwa, vitu vilivyofichwa na hali ya kizuizi badilifu huachwa |
| Solid | `SOLID` | Kujaza bapa kwa pembe tatu au nne, kama sehemu nyeusi za upau wa kipimo |

Fafanuzi za tabaka, majedwali ya aina za mistari, na mitindo ya maandishi, viashiria na vipimo pia huingizwa kutoka faili ya DXF inapokuwa navyo.

Mipangilio pia huletwa, kila mmoja na ukubwa wake wa karatasi, viewports na vitu vyake, na vichupo vyake hufunguka kwa mpangilio wa faili lenyewe. Chochote kilichochorwa kwenye mpangilio — kizuizi cha kichwa, mpaka, maelezo — hubaki kwenye mpangilio huo badala ya kuingia model space.

Viumbe vinavyotumia aina za DXF zisizooungwa mkono hupitwa — sehemu iliyobaki ya mchoro bado inapakiwa, na terminal huorodhesha kila aina iliyopitwa pamoja na idadi yake.

## Kutaja faili na uhifadhi

Faili lililoingizwa huhifadhi jina lake la asili. Ikiwa jina hilo tayari linatumika na mchoro mwingine uliohifadhiwa, kiambatanisho cha mtindo wa Finder/Explorer huongezwa kiotomatiki (`myplan (2)`, `myplan (3)`, …) ili ingizo lililopo lisibadilishwe kamwe. Unaweza kubadilisha jina la faili baadaye kutoka kwa [File Manager](../file-manager/#kubadilisha-jina-la-faili).

Mchoro huhifadhiwa kiotomatiki kwenye hifadhi ya kivinjari (IndexedDB) baada ya kuingizwa, hivyo huonekana katika jopo la [File Manager](../file-manager/) na hunusurika upakiaji upya wa ukurasa. Kivinjari kikishindwa kuuhifadhi (hifadhi yake imejaa au imezuiwa), terminal huonya mara moja kwamba mabadiliko yako yatapotea kichupo kitakapofungwa, na kukuambia uhamishe mchoro ili kuweka kazi yako.

## Kinachotokea kwa mchoro wa sasa

Kuingiza hubadilisha kanvasi ya sasa. Hakuna kuunganisha wala kuongezea. Mchoro uliokuwa umefungua tayari umehifadhiwa kwenye hifadhi ya kivinjari na unaweza kufunguliwa tena kutoka [File Manager](../file-manager/).

## Wakati wa kuanza

KulmanLab hufungua upya kiotomatiki faili iliyohaririwa hivi karibuni zaidi ukurasa unapopakiwa. Ikiwa hakuna faili zilizohifadhiwa, mchoro wa sampuli wa chaguo-msingi hupakiwa.

## Utatuzi wa matatizo

| Tatizo | Sababu inayowezekana | Suluhisho |
|--------|----------------------|-----------|
| Turubai ni tupu baada ya kuingiza | Faili ina aina za viumbe zisizosomwa pekee | Hizo hurukwa — terminal huorodhesha kila aina iliyorukwa pamoja na idadi, kwa mfano `Could not read 3DFACE: 12`. Faili ambayo si mchoro halali kabisa huripoti `Could not read <file>: not a valid drawing file` |
| Kitufe cha Import hakifanyi chochote | Kivinjari kilizuia kichaguzi cha faili | Bonyeza kitufe mara moja zaidi; vivinjari vingine vinahitaji ishara mpya ya mtumiaji |
| Vipimo vinaonekana vibaya | DXF kutoka kwa zana inayoandika jiometri ya kipimo isiyo ya kawaida | Hamisha tena kutoka kwa programu ya chanzo ukitumia toleo la sasa la DXF |

## Amri zinazohusiana

- [Export Manager](../export-manager/) — hifadhi mchoro wa sasa kama DXF au JSON, kwenye kompyuta yako au Google Drive
- [Share](../share/) — tuma kiungo kinachofungua nakala ya mchoro
- [File Manager](../file-manager/) — tazama na urejeshe michoro iliyohifadhiwa kwenye kivinjari
- [New File](../new-file/) — anza mchoro tupu
