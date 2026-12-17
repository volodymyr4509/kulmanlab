---
title: "Print Manager — Safirisha Mchoro kama PNG, JPEG, WebP, au PDF"
description: "Amri ya PrintManager inafungua Print Manager — dirisha la maalum la kusafirisha na hakiki ya moja kwa moja inayolingana kabisa na faili itakayosafirishwa, mpangilio wa Quality/DPI, kichaguo cha muundo, mtindo wa kuchapisha wa Default/Monochrome/Blueprint, na uchaguzi wa eneo maalum. Inasaidia PNG, JPEG, WebP, na PDF."
keywords: [CAD export PNG, CAD export PDF, print CAD drawing, print manager, ubora wa kuchapisha DPI, monochrome export, mtindo wa kuchapisha blueprint, kulmanlab export]
group: file
order: 4
---

# Print Manager

Amri ya `KidhibitiUchapishaji` inafungua **Print Manager** — dirisha la maalum la kusafirisha lenye kanvasi ya hakiki ya moja kwa moja, kichaguo cha muundo (PNG / JPEG / WebP / PDF), kichaguo cha Style (Default / Monochrome / Blueprint), na upunguzaji wa eneo la hiari. Hakuna kinachopelekwa kwa printa halisi; matokeo hupakuliwa kama faili. Vitu vilivyofichwa kwa [Isolate](../isolate/) au [Hide](../hide/) havichapishwi, na eneo la kutosheleza vyote la dirisha huviacha, kwa hivyo sehemu iliyotengwa hujaza ukurasa.

## Kufungua Print Manager

Bonyeza kitufe cha **Kidhibiti uchapishaji** kwenye upau wa zana, andika `KidhibitiUchapishaji` kwenye terminal, au bonyeza `Ctrl`+`P` (`Cmd`+`P` kwenye macOS). Print Manager hufunguka mara moja na hakikisho la [eneo la kusafirisha](#selecting-a-custom-export-area).

Hakiki hutolewa kupitia njia ile ile ya code, kwa azimio lile lile la pikseli, kama faili utakayosafirisha mwishoni — kubadilisha Quality, Style, au eneo la kusafirisha hurenderi upya hakiki papo hapo, hivyo unachokiona ndicho kinachopakuliwa, si makadirio yake.

## Muundo wa Print Manager

Dirisha lina paneli mbili:
- **Upande wa kushoto** — udhibiti wote wa kusafirisha.
- **Paneli ya kulia** — kanvasi ya hakikisho hai inayosasishwa unapobadilisha mipangilio. Sogeza gurudumu juu yake kukuza na buruta kusogeza; hii hubadilisha hakikisho tu, si usafirishaji.

### Udhibiti wa upande

| Udhibiti | Maelezo |
|----------|---------|
| **Change Area** | Punguza kwa mstatili maalum kwenye kanvasi (angalia hapa chini) — hupunguza kwa hakika picha itakayosafirishwa, hata kwenye muundo wenye nafasi ya karatasi, si hakiki ya skrini pekee |
| Kishuka cha **Quality** | Huweka azimio la kusafirisha (angalia hapa chini) |
| Kishuka cha **Style** | Default, Monochrome, au Blueprint — angalia *Mitindo ya kuchapisha* hapa chini. Monochrome kwa chaguo-msingi kwa matokeo safi ya kuchapisha |
| Menyu ya **Format** | PNG, JPEG, WebP, au PDF |
| Kitufe cha **Export** | Tengeneza na upakue faili |
| Kitufe cha **Ghairi** | Funga Print Manager |

## Mitindo ya kuchapisha

Kishuka cha **Style** hudhibiti rangi ya wino ambayo entities huchorwa nayo na mandharinyuma ya ukurasa vyote viwili:

| Style | Wino | Mandharinyuma ya ukurasa |
|-------|------|----------------------------|
| **Default** | Rangi yake ya entity kila moja | Nyeupe |
| **Monochrome** *(chaguo-msingi)* | Nyeusi thabiti, bila kujali rangi ya entity/layer | Nyeupe |
| **Blueprint** | Nyeupe thabiti, bila kujali rangi ya entity/layer | Bluu ya Prussia ya kina, yenye gridi ya rejea hafifu |

Blueprint hurudisha mwonekano wa uchapishaji wa jadi wa usanifu wa cyanotype — michoro nyeupe kwenye karatasi ya bluu iliyokoza. Gridi yake ya rejea hupimwa kulingana na ukubwa wa ukurasa badala ya DPI, hivyo huonekana kwa msongamano uleule katika mpangilio wowote wa Quality badala ya kuwa mnene zaidi azimio linapoongezeka.

## Ubora na azimio

Kishuka cha **Quality** huweka DPI ambayo usafirishaji hurenderiwa:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(chaguo-msingi)* | 150 |
| Presentation | 300 |
| Max | 600 |

Kwenye karatasi kubwa DPI hupunguzwa kiasi cha kutosha tu ili karatasi itoshee kwenye turubai moja ya kivinjari, hivyo uchapishaji haupatikani tupu kamwe: A1 kwa Max huchapishwa kwa 568 DPI na A0 kwa 401. DPI inayoonyeshwa kando ya menyu ya Quality ndiyo inayotumika kweli, na unene wa mistari na ukubwa wa ukurasa wa PDF hukokotolewa kutoka kwake.

Ubora wa juu hutoa picha kubwa na kali zaidi kwa ukubwa uleule halisi — unene wa mistari huongezeka pamoja na azimio, hivyo mstari hubaki na unene uleule *halisi* kwenye karatasi kwa mpangilio wowote wa Ubora badala ya kuonekana mwembamba DPI inapoongezeka. Mistari myembamba mno (unene `0`) na mistari ya unene Chaguo-msingi hukuzwa kwa njia hiyohiyo. **Onyesha unene wa mistari** ukiwa umezimwa kwenye upau wa udhibiti, mistari huchorwa kwa upana mwembamba wa pikseli usiobadilika kulingana na Ubora.

Kubadilisha Quality hurenderi upya hakiki mara moja, hivyo unaona ukali halisi (na mzani wa saizi ya faili) kabla ya kusafirisha.

## Kuchagua eneo maalum la kusafirisha

Kwa chaguo-msingi hakiki huonyesha kisanduku kinachozunguka entiti zote katika nafasi ya Model — kiwango kile kile ambacho [Fit](../fit/) hukuza — au karatasi nzima kwenye mpangilio. Ili kuhamisha eneo mahususi:

1. Bonyeza **Change Area** — Print Manager inajificha na kanvasi inakuwa ya mwingiliano.
2. **Bonyeza kona ya kwanza** ya mstatili wa kusafirisha.
3. **Bonyeza kona iliyo kinyume** — Print Manager inafunguliwa tena na eneo lililochaguliwa katika hakiki.

Bonyeza `Escape` wakati wa uchaguzi wa eneo kufuta na kurejesha eneo la awali.

Kanvasi ya hakiki inabadilisha ukubwa wake kwa nguvu kulingana na **uwiano sahihi wa upande** wa eneo lililochaguliwa, hivyo hakiki ni sahihi kwa pikseli.

Eneo lililochaguliwa hukumbukwa kivyake kwa nafasi ya Model na kwa kila mpangilio hadi ufungue mchoro mwingine au upakie ukurasa upya.

## Muundo wa kusafirisha

| Muundo | Bora kwa | Maelezo |
|--------|---------|---------|
| **PNG** | Bila kupoteza, mistari mikali | Mandharinyuma ya ukurasa ya Style imejumuishwa, bila uwazi |
| **JPEG** | Faili ndogo kwa kushiriki | Ubora 95%, ubanishaji mdogo |
| **WebP** | Faili ndogo zaidi kwa wavuti | Ubora 95% uleule, ubanishaji bora kuliko JPEG |
| **PDF** | Nyaraka tayari kuchapishwa | Picha imewekwa ndani ya chombo cha PDF kwa DPI ya Quality iliyochaguliwa, kwa ukubwa unaofanya ukurasa kuchapishwa kwa kipimo halisi cha kimwili |

Faili iliyosafirishwa huitwa `kulman-<nambari>.<kiendelezi>` — nambari ni wakati wa kusafirisha kwa milisekunde, na faili za JPEG huishia `.jpg` — na hupakuliwa mara moja.

## Azimio la kusafirisha na mandharinyuma

- **Usafirishaji wa nafasi ya Model**: upande mrefu wa eneo lililochaguliwa ni pikseli 2000 kwa Ubora wa chaguo-msingi Kawaida (150 DPI), na upande mwingine hufuata uwiano wake. Hii hukua pamoja na Ubora — 960 kwa Rasimu, 4000 kwa Uwasilishaji, 8000 kwa Upeo.
- **Usafirishaji wa mpangilio (nafasi ya karatasi)**: ukubwa hutokana moja kwa moja na vipimo vya karatasi vya mpangilio kwa DPI iliyochaguliwa — k.m. karatasi ya A4 (210 × 297 mm) kwa ubora wa Kawaida husafirishwa kwa takriban 1240 × 1754 px — hivyo ukubwa wa pikseli wa nafasi ya Model hauhusiki.
- Mandharinyuma hufuata **Style** ya kuchapisha iliyochaguliwa — nyeupe kwa Default na Monochrome, bluu ya Prussia ya kina kwa Blueprint (angalia *Mitindo ya kuchapisha* hapo juu).
- Tabaka zilizowekwa alama ya **kutochapishwa** haziingii kwenye usafirishaji, isipokuwa vitu vya model vinavyoonekana kupitia dirisha la mpangilio.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Escape` (wakati wa uchaguzi wa eneo) | Futa uchaguzi wa eneo, rejesha eneo la awali |
| `Escape` (katika Print Manager) | Funga Print Manager |
