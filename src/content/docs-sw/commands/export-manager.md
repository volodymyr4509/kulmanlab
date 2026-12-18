---
title: Export Manager — Hifadhi Michoro kama DXF au JSON kwenye Kompyuta Yako au Google Drive
description: "Hifadhi mchoro wa sasa kama DXF au JSON, kwenye kompyuta yako au kwenye Hifadhi yako ya Google, ukitia alama aina za vitu na mitindo inayoingia. Zote mbili hubeba jiometri, maandishi, vipimo, leader, hatch, solidi na marejeleo ya vizuizi, pamoja na safu na aina za mistari."
keywords: [hamisha DXF, hifadhi DXF kwenye Google Drive, hamisha kwenye Google Drive, hamisha faili ya CAD, pakua DXF kivinjari, hifadhi DXF mtandaoni, hamisha JSON CAD, uhamishaji wa KulmanLab, pakua faili ya CAD, uhamishaji wa DXF, hifadhi mchoro kwenye faili, upakuaji wa DXF]
group: file
order: 6
---

# Export Manager

Amri `KidhibitiUhamishaji` huhifadhi mchoro wa sasa kama **DXF** kwa uoanifu na zana nyingine za CAD au kama **JSON** kwa kuhifadhi kamili ndani ya KulmanLab CAD. Huenda kwenye kompyuta yako kama upakuaji, au kwenye folda ya KulmanLab katika [Hifadhi yako ya Google](#kuhifadhi-kwenye-google-drive). Orodha moja ya alama huamua kinachoingia kwenye faili.

## Jinsi ya kuhamisha

1. Bonyeza kitufe cha **Hamisha nje** kwenye upau wa zana (aikoni ya kupakua) katika paneli ya faili, au andika `KidhibitiUhamishaji` kwenye terminal.
2. Dirisha la **Export Manager** hufunguka. Upande wa kushoto kuna kadi za **Muundo** na **Hifadhi kwenye**; upande wa kulia, chini ya **Chagua vya kujumuisha**, kuna orodha ya aina za vitu vya mchoro na orodha ya mitindo yake, kila safu ikiwa na kisanduku cha kutia alama na idadi. Mstari ulio juu yake husomeka, kwa mfano, *12 kati ya vitu 12*.
3. Chagua **DXF** au **JSON** chini ya **Muundo**, kisha angalia orodha ya **Vipimo** kando yake.
4. Chini ya **Hifadhi kwenye**, chagua **Kompyuta hii** au **Hifadhi ya Google**.
5. Ondoa alama kwa kile unachotaka kuacha. Mwanzoni vyote vina alama.
6. Bofya **Hamisha nje**. Dirisha hufungwa faili inapokuwa imepakuliwa au kuhifadhiwa kwenye Drive.

Bonyeza `Escape`, bofya **Ghairi** au ✕, au bofya nje ya dirisha ili kulifunga bila kuhamisha. Dirisha hubaki na ukubwa mmoja iwe unachagua muundo gani au mahali gani pa kuhifadhi. **Muundo** na **Hifadhi kwenye** hukumbukwa kwa mara ijayo; mgeni wa mara ya kwanza huanzia JSON na Hifadhi ya Google.

## Kuchagua kitakachohamishwa

Orodha ya **Kitu** ina safu kwa kila aina ambayo mchoro unayo kweli, kati ya:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Orodha ya **Mtindo** ina safu tatu: mitindo ya maandishi, mitindo ya leader na mitindo ya vipimo. Kuondoa alama kwenye mmoja huacha tu mitindo yake iliyojengwa ndani, kama `Standard`, kwenye faili.

- **Chaguo moja linahudumia miundo yote miwili.** Unachoondoa alama huachwa iwe muundo ni **JSON** au **DXF**.
- **Kisanduku kwenye kichwa cha orodha** hutia au kuondoa alama kwenye orodha nzima.
- **Idadi ni picha ya wakati mmoja.** Huchukuliwa dirisha linapofunguka. Funga na ufungue tena ili kuzihuisha.
- **Orodha ya Entity inahusu nafasi ya Model.** Huhesabu na kuchuja vitu vya nafasi ya Model tu. Chochote kilichochorwa kwenye mpangilio, au ndani ya ufafanuzi wa bloku, huingia kwenye faili bila kujali ulichotia tiki.
- **Hakuna kinachofutwa.** Kuondoa alama huathiri faili inayohamishwa tu; mchoro wenyewe haubadiliki.

**Linear Dimensions** hujumuisha vipimo vya mstari, vilivyopangwa na vinavyoendelea: aina moja ya kitu inayoundwa na amri tatu tofauti. Nusukipenyo, kipenyo na pembe kila kimoja kina safu yake.

Hivi ndivyo faili ya kukata inavyokuwa rahisi. Ondoa tiki kwenye Text, safu za vipimo, Leaders na Hatches, na kuhamisha kama **DXF** huacha jiometri ya kukata peke yake katika nafasi ya Model — angalia [kuandaa DXF kwa ukataji wa leza](/blog/prepare-dxf-for-laser-cutting/).

## Kuchagua muundo

Swichi ya **Muundo** juu ya safu ya kushoto huchagua aina ya faili kwa kitufe kimoja cha **Hamisha nje**.

| Muundo | Kiambishi | Bora kwa | Vikwazo |
|--------|-----------|----------|---------|
| **JSON** *(asili)* | `.json` | Kuhifadhi kazi ili kufungua tena katika KulmanLab CAD | Haifanani na zana nyingine za CAD |
| **DXF** | `.dxf` | Kushiriki na FreeCAD, LibreCAD, n.k. | Kiasi kinachosalia hutegemea programu inayopokea |

**Wakati wa kutumia JSON:** wakati wowote unapotaka kuhifadhi nakala kamili ya kazi yako. JSON ni muundo asili wa KulmanLab na unadumisha kila entiti kwa usahihi — ikiwa ni pamoja na dimensions, leaders, hatches, na data zote za layer.

**Wakati wa kutumia DXF:** unapohitaji kukabidhi mchoro kwa mtu anayetumia programu nyingine ya CAD. Faili iliyohamishwa hutumia muundo wa DXF wa AC1032 na inaweza kufunguliwa katika zana nyingi zinazolingana na DXF.

## Kuhifadhi kwenye Google Drive

Chini ya **Hifadhi kwenye**, chagua **Hifadhi ya Google** ili kuweka faili kwenye Drive yako mwenyewe badala ya kuipakua. Maelezo chini ya chaguo husema inakoenda.

- **Folda ya KulmanLab.** Faili hutua kwenye folda iitwayo KulmanLab katika Drive yako. KulmanLab huomba Google ufikiaji wa faili inazohifadhi yenyewe tu (ruhusa ya `drive.file`), kwa hiyo haiwezi kufikia kingine chochote kwenye Drive yako.
- **Kuhifadhi tena husasisha faili.** Kuhamisha mchoro uleule kwa muundo uleule tena huandika upya faili yake ya Drive badala ya kuongeza nakala. DXF na JSON za mchoro mmoja ni faili mbili tofauti.
- **Kuingia.** Mara ya kwanza, Google hufungua dirisha la kuingia likiomba ufikiaji huo. Baada ya hapo KulmanLab hutumia tena ufikiaji huo ukidumu, kwa hiyo huulizwi mara chache. Unaweza kuondoa ufikiaji wake wakati wowote katika ruhusa za akaunti yako ya Google.
- **Ikikamilika.** Terminal huripoti *Imehifadhiwa kwenye Hifadhi ya Google* pamoja na jina la faili.

Kuhifadhi kukishindikana, ujumbe huonekana kando ya **Hamisha nje** na dirisha hubaki wazi ili ujaribu tena:

| Ujumbe | Cha kufanya |
|---|---|
| Ufikiaji wa Hifadhi ya Google haukuruhusiwa | Ulifunga au ulikataa dirisha la Google. Hamisha tena na uruhusu ufikiaji. |
| Dirisha la kuingia la Google limezuiwa | Ruhusu madirisha ibukizi kwa tovuti hii, kisha ujaribu tena. |
| Imeshindwa kuhifadhi kwenye Hifadhi ya Google | Kagua muunganisho wako kisha ujaribu tena. |

Chagua **Kompyuta hii** badala yake na kivinjari hupakua faili, kwa kawaida kwenye folda ya Vipakuliwa, na kila uhamishaji hutengeneza faili jipya.

:::note Haipatikani kila mahali
Google haipatikani kutoka nchi fulani. Huko kadi ya **Hifadhi kwenye** hufichwa na Export Manager hupakua tu.
:::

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

## Vipimo

Orodha ya **Vipimo** chini ya **Muundo** inasema DXF inatangaza kipimo gani: milimita (chaguo-msingi), sentimita, mita, inchi, futi au bila kipimo. Nambari huandikwa hasa kama zilivyochorwa; kipimo kinachotangazwa pekee ndicho hubadilika, na ndicho mashine ya kukata kwa leza au zana nyingine ya CAD husoma kupima kipande. Pia huonyeshwa kwa JSON, lakini ni DXF pekee huandikwa kwa kipimo.

Orodha huanza kutoka safu ya **Vipimo** katika [Chaguo](../options/) kila Export Manager inapofunguka; kipimo kilichochaguliwa hapa ni cha uhamishaji huo tu, na unaofuata huanza tena kutoka Chaguo.

## Jina la faili iliyohamishwa

Faili inaitwa kulingana na faili ya mchoro wa sasa (mfano `myplan.json`), kiambishi kikibadilishwa kulingana na muundo uliochaguliwa, iwe inapakuliwa au inahifadhiwa kwenye Drive. Mchoro ambao haujawahi kupewa jina huhamishwa kama `drawing.dxf` au `drawing.json`.

## Tofauti kati ya Export Manager na Print Manager

| Kipengele | Export Manager | Print Manager |
|-----------|-----------------|-----------------|
| Matokeo | Faili chanzo cha vector (.dxf / .json) | Picha ya raster (.png / .jpeg / .webp / .pdf) |
| Inaweza kuhaririwa katika zana nyingine | Ndiyo (DXF) | Hapana |
| Inadumisha layers na linetypes | Ndiyo | Hapana (inaonyeshwa gorofa) |
| Inakamata dimensions na leaders | Ndiyo | Ndiyo |

Tumia **Export Manager** unapohitaji faili inayoweza kuhaririwa. Tumia [Print Manager](../print-manager/) unapohitaji picha ya haraka ya kuona.

## Amri zinazohusiana

- [Import](../import/) — fungua faili ya DXF au JSON, kutoka kompyuta yako au Google Drive
- [Share](../share/) — tengeneza kiungo kinachofungua nakala ya mchoro
- [Print Manager](../print-manager/) — hamisha kanvasi kama picha ya PNG, JPEG, WebP, au PDF
- [File Manager](../file-manager/) — vinjari michoro iliyohifadhiwa katika hifadhi ya kivinjari
