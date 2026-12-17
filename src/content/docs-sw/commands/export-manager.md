---
title: Export Manager — Pakua Michoro kama DXF au JSON
description: "Pakua mchoro wa sasa kama DXF au JSON, ukitia alama aina za vitu na mitindo inayoingia. Zote mbili hubeba jiometri, maandishi, vipimo, leader, hatch, solidi na marejeleo ya vizuizi, pamoja na safu na aina za mistari."
keywords: [hamisha DXF, hamisha faili ya CAD, pakua DXF kivinjari, hifadhi DXF mtandaoni, hamisha JSON CAD, uhamishaji wa KulmanLab, pakua faili ya CAD, uhamishaji wa DXF, hifadhi mchoro kwenye faili, upakuaji wa DXF]
group: file
order: 6
---

# Export Manager

Amri `KidhibitiUhamishaji` hupakua mchoro wa sasa kwenye mfumo wako wa faili, kama **DXF** kwa uoanifu na zana nyingine za CAD au kama **JSON** kwa kuhifadhi kamili ndani ya KulmanLab CAD. Orodha moja ya alama huamua kinachoingia kwenye faili.

## Jinsi ya kuhamisha

1. Bonyeza kitufe cha **Export** kwenye upau wa zana (aikoni ya kupakua) katika paneli ya faili, au andika `KidhibitiUhamishaji` kwenye terminal.
2. Dirisha la **Export Manager** hufunguka likiwa na orodha ya aina za vitu vya mchoro na orodha ya mitindo yake, kila safu ikiwa na kisanduku cha kutia alama na idadi.
3. Ondoa alama kwa kile unachotaka kuacha. Mwanzoni vyote vina alama.
4. Bofya **Hamisha nje JSON** au **Hamisha nje DXF**. Faili hupakuliwa kwenye folda yako ya kawaida na dirisha hufungwa.

Bonyeza `Escape` kufunga popup bila kuhamisha.

## Kuchagua kitakachohamishwa

Orodha ya **Kitu** ina safu kwa kila aina ambayo mchoro unayo kweli, kati ya:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Orodha ya **Mtindo** ina safu tatu: mitindo ya maandishi, mitindo ya leader na mitindo ya vipimo. Kuondoa alama kwenye mmoja huacha tu mitindo yake iliyojengwa ndani, kama `Standard`, kwenye faili.

- **Chaguo moja linahudumia miundo yote miwili.** Unachoondoa alama huachwa iwe unabofya **Hamisha nje JSON** au **Hamisha nje DXF**.
- **Kisanduku kwenye kichwa cha orodha** hutia au kuondoa alama kwenye orodha nzima.
- **Idadi ni picha ya wakati mmoja.** Huchukuliwa dirisha linapofunguka. Funga na ufungue tena ili kuzihuisha.
- **Orodha ya Entity inahusu nafasi ya Model.** Huhesabu na kuchuja vitu vya nafasi ya Model tu. Chochote kilichochorwa kwenye mpangilio, au ndani ya ufafanuzi wa bloku, huingia kwenye faili bila kujali ulichotia tiki.
- **Hakuna kinachofutwa.** Kuondoa alama huathiri faili inayohamishwa tu; mchoro wenyewe haubadiliki.

**Linear Dimensions** hujumuisha vipimo vya mstari, vilivyopangwa na vinavyoendelea: aina moja ya kitu inayoundwa na amri tatu tofauti. Nusukipenyo, kipenyo na pembe kila kimoja kina safu yake.

Hivi ndivyo faili ya kukata inavyokuwa rahisi. Ondoa tiki kwenye Text, safu za vipimo, Leaders na Hatches, na **Hamisha nje DXF** huacha jiometri ya kukata peke yake katika nafasi ya Model — angalia [kuandaa DXF kwa ukataji wa leza](/blog/prepare-dxf-for-laser-cutting/).

## Kuchagua muundo

| Muundo | Kiambishi | Bora kwa | Vikwazo |
|--------|-----------|----------|---------|
| **JSON** *(asili)* | `.json` | Kuhifadhi kazi ili kufungua tena katika KulmanLab CAD | Haifanani na zana nyingine za CAD |
| **DXF** | `.dxf` | Kushiriki na FreeCAD, LibreCAD, n.k. | Kiasi kinachosalia hutegemea programu inayopokea |

**Wakati wa kutumia JSON:** wakati wowote unapotaka kuhifadhi nakala kamili ya kazi yako. JSON ni muundo asili wa KulmanLab na unadumisha kila entiti kwa usahihi — ikiwa ni pamoja na dimensions, leaders, hatches, na data zote za layer.

**Wakati wa kutumia DXF:** unapohitaji kukabidhi mchoro kwa mtu anayetumia programu nyingine ya CAD. Faili iliyohamishwa hutumia muundo wa DXF wa AC1032 na inaweza kufunguliwa katika zana nyingi zinazolingana na DXF.

## Kinachohamishwa kwa kila muundo

### Uhamishaji wa JSON

Kila aina ya entiti imejumuishwa:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Dimensions (linear, aligned, continued, radius, diameter, pembe)
- Leaders (multileaders)
- Hatches, ikiwa ni pamoja na pattern, scale, angle, na origin yake
- Layers na Linetypes
- Mipangilio pamoja na madirisha yake, na mitindo ya maandishi, viashiria na vipimo
- Solidi na marejeleo ya vizuizi, pamoja na vizuizi wanavyovichora

### Uhamishaji wa DXF

Kila aina ya entiti imejumuishwa:

- Lines, Circles, Arcs, Ellipses, Polylines (zinahamishwa kama `LWPOLYLINE`), Splines, Points
- Text, inayoandikwa kama `MTEXT` pamoja na uumbizaji wa kila kipande — fonti, urefu, nzito, italiki, mstari chini, mstari katikati
- Dimensions (linear, aligned, continued, radius, diameter, pembe), kama vitu vya kawaida vya `DIMENSION`
- Leaders, kama `MULTILEADER`
- Hatches, ikiwa ni pamoja na pattern, scale, angle, na origin yake
- Layers na Linetypes
- Mipangilio, pamoja na majina, ukubwa wa karatasi na mpangilio wa vichupo, kila kitu kilichochorwa kwenye kila mmoja, na viewports zake pamoja na kipimo na kufuli — hivyo mpangilio hurudi kamili faili linapofunguliwa tena
- Solidi kama `SOLID`, na marejeleo ya vizuizi kama `INSERT` pamoja na thamani za sifa; vizuizi vyake huandikwa kama ufafanuzi wa vizuizi

Faili huandikwa kama DXF ya AC1032, hivyo mchoro uliohamishwa kutoka KulmanLab hufunguka katika zana nyingine zinazoweza DXF ukiwa na maelezo yake salama, badala ya kufika kama jiometri tupu.

Kile ambacho kila programu inayopokea hufanya nacho baadaye bado hutofautiana — uwezo wa DXF hutofautiana kati ya zana, na ya zamani inaweza kupuuza vitu ambavyo mpya huvisoma. Kama mchoro lazima uonekane vilevile kila mahali, [Print Manager](../print-manager/) huunasa kama PDF au picha badala yake.

## Vipimo vya DXF

Orodha ya **Vipimo vya DXF** chini ya orodha hizo inasema faili linatangaza kipimo gani: Milimita (chaguo-msingi), Sentimita, Mita, Inchi, Futi au Bila kipimo. Nambari huandikwa hasa kama zilivyochorwa; kipimo kinachotangazwa pekee ndicho hubadilika, na ndicho mashine ya kukata kwa leza au zana nyingine ya CAD husoma kupima kipande. Orodha huanza kutoka safu ya **Vipimo** katika [Chaguo](../options/) kila Export Manager inapofunguka; kipimo kilichochaguliwa hapa ni cha usafirishaji huo tu, na unaofuata huanza tena kutoka Chaguo.

## Jina la faili iliyohamishwa

Faili iliyopakuliwa inaitwa kulingana na faili ya mchoro wa sasa (mfano `myplan.json`). Kiambishi hubadilika kulingana na muundo uliochaguliwa. Mchoro ambao haujawahi kupewa jina huhamishwa kama `drawing.dxf` au `drawing.json`.

## Tofauti kati ya Export Manager na Print Manager

| Kipengele | Export Manager | Print Manager |
|-----------|-----------------|-----------------|
| Matokeo | Faili chanzo cha vector (.dxf / .json) | Picha ya raster (.png / .jpeg / .webp / .pdf) |
| Inaweza kuhaririwa katika zana nyingine | Ndiyo (DXF) | Hapana |
| Inadumisha layers na linetypes | Ndiyo | Hapana (inaonyeshwa gorofa) |
| Inakamata dimensions na leaders | Ndiyo | Ndiyo |

Tumia **Export Manager** unapohitaji faili inayoweza kuhaririwa. Tumia [Print Manager](../print-manager/) unapohitaji picha ya haraka ya kuona.

## Amri zinazohusiana

- [Import](../import/) — fungua faili ya DXF au JSON
- [Print Manager](../print-manager/) — hamisha kanvasi kama picha ya PNG, JPEG, WebP, au PDF
- [File Manager](../file-manager/) — vinjari michoro iliyohifadhiwa katika hifadhi ya kivinjari
