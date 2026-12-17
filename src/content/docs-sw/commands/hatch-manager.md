---
title: Amri ya Hatch Manager — Vinjari na Pakia Muundo za .pat
description: Amri ya Hatch Manager hufungua mazungumzo ya kuvinjari miundo ya hatch kwa hakikisho hai la sampuli, na kupakia faili zako za .pat. Miundo iliyopakiwa huhifadhiwa kwenye kivinjari na kufunika miundo iliyojengewa ndani yenye jina lilelile.
keywords: [hatch manager, muundo wa hatch maalum CAD, pakia faili ya pat, acad.pat, maktaba ya muundo wa hatch, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Amri ya `KidhibitiMiundo` hufungua kisanduku cha mazungumzo cha kuvinjari muundo za hatch kwa muhtasari wa sampuli wa moja kwa moja, na kupakia faili zako mwenyewe za muundo za `.pat` kutumika na [Hatch](../hatch/).

## Kufungua Hatch Manager

Andika `KidhibitiMiundo` kwenye terminal, au bonyeza **Kidhibiti miundo** chini ya kichaguzi cha muundo. Hii ni tofauti na kichaguzi cha muundo kinachofunguka unapobonyeza chip ya **Muundo** ya hatch — kichaguzi huchagua muundo kwa hatch moja, Hatch Manager ndiko unakoongeza au kuondoa faili za `.pat`.

## Vikundi vya Muundo

| Kikundi | Yaliyomo |
|---------|----------|
| **User** | Muundo ulioongeza kutoka faili za `.pat`, ulioorodheshwa kwa jina (huonyeshwa tu baada ya kuongeza mmoja) |
| **Standard** | `SOLID` pamoja na jedwali la muundo la mchoro huu lenyewe — kila mchoro mpya huanza na maktaba ile ile iliyojengwa ndani, sawa na tabaka na aina za mstari zake |

Bofya muundo wowote kwenye orodha (au tumia `↑`/`↓`) kuiona kwenye muhtasari upande wa kulia — sampuli iliyochorwa kwa msimbo ule ule ambao turubai hujazwa nao, hivyo ni hasa kile mchoro utakachoonyesha, pamoja na jina, maelezo, na idadi ya mistari ya muundo.

## Kupakia Faili ya Muundo Maalum

1. Bofya **Ongeza faili .pat** kwenye sehemu ya chini ya kisanduku cha mazungumzo.
2. Chagua faili ya `.pat` — muundo wa kawaida wa muundo wa hatch. Faili moja mara nyingi hufafanua muundo mingi yenye majina kwa wakati mmoja; zote huonekana kama viingilio tofauti katika kundi la **User**, vilivyoorodheshwa kwa jina. Faili yenyewe haihifadhiwi.
3. Muundo huhifadhiwa kudumu kwenye kivinjari (IndexedDB) na hupakiwa upya kiotomatiki wakati ujao utakapofungua KulmanLab CAD.

Kupakia faili inayofafanua muundo wenye jina sawa na uliojengewa ndani **huufunika** ule wa chaguo-msingi — hii ndiyo njia inayoungwa mkono ya kupata fafanuzi za muundo zenye mamlaka: pakia `acad.pat` halisi na matoleo yake ya ANSI31 na majina mengine ya kawaida yatachukua nafasi ya makadirio ya KulmanLab yenyewe.

Ikiwa mchoro unarejelea jina la muundo lisilo kwenye maktaba yako — lililoingizwa kutoka DXF iliyotumia muundo kutoka `acad.pat` ambayo hujapakia — hatch bado huonyeshwa, ikitumia `ANSI31` kama mbadala, badala ya kurudi kwenye ujazaji tambarare, usio na muundo.

## Kuondoa Muundo

Bofya **×** karibu na muundo kwenye kikundi cha **User** kuuondoa. Kila muundo huondolewa peke yake. Hatch yoyote inayoutumia hurudi kwa `ANSI31`, isipokuwa mchoro una muundo uliojengwa ndani wenye jina lile lile. Muundo za **Standard** zilizojengwa ndani haziwezi kuondolewa.

## Rejea ya Kibodi

| Kitufe | Kitendo |
|--------|---------|
| `↑` / `↓` | Sogeza uteuzi juu au chini kwenye orodha ya muundo |
| `Escape` | Funga Hatch Manager |

## Amri Zinazohusiana

- [Hatch](../hatch/) — hujaza eneo lililochaguliwa kwa muundo uliochaguliwa mwisho katika kichaguzi cha muundo
- [Font Manager](../font-manager/) — muundo ule ule wa kupakia/kuvinjari, kwa fonti maalum badala ya muundo za hatch
