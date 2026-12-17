---
title: "Linetype Toolbar Picker — Control Dash Patterns in KulmanLab CAD"
description: Kichaguzi cha aina ya mstari kwenye upau wa zana wa KulmanLab CAD huweka muundo wa vistari unaotumika kwa vitu vyote vipya. Kinaunga mkono aina zote za mistari zilizopakiwa kutoka faili ya DXF ya sasa pamoja na zilizojengewa ndani, Kutoka tabaka (ByLayer) na Continuous.
keywords: [CAD linetype, dash pattern, dashed line, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

Chipu ya **aina ya mstari** kwenye upau wa zana inadhibiti mfumo wa deshi uliowekwa kwa kila kipande kipya unachochora. Ibonyeze kufungua menyu ya kuchagua.

## Chaguo

| Thamani | Maana |
|---------|-------|
| **From Layer** | Kipande hurith aina ya mstari iliyofafanuliwa kwenye safu yake. Inaonyeshwa kama `ByLayer` katika DXF. |
| **Continuous** | Mstari mzima usiovunjika — hakuna mfumo wa deshi. |
| **Aina za mistari zenye majina** | Aina yoyote ya mstari wenye vistari iliyo kwenye mchoro (k.m. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Menyu huonyesha hakikisho hai la kila muundo na mfuatano wa ufafanuzi wake. |

## Jinsi inavyotumika

Aina ya mstari iliyochaguliwa inatumika kwa kila kipande kilichoundwa baada ya mabadiliko. Haibadilishi vipande vilivyopo kwa njia ya kurudisha nyuma.

Kubadilisha aina ya mstari ya vipande vilivyopo, vichague na uhariri uga wa **Aina ya mstari** kwenye paneli ya sifa, au tumia [MatchProperties](../../commands/match-properties/) kuinakili kutoka kwa kipande kingine.

## Kiwango cha aina ya mstari

Kila kipande pia kina sifa ya **Kiwango cha Aina ya Mstari** (chaguo-msingi `1`). Mfumo wa deshi huzidishwa na kipengele hiki. Thamani ya `2` hufanya deshi kuwa refu mara mbili; `0.5` huzifanya kuwa nusu ya urefu. Ihariri kwenye paneli ya sifa baada ya kuchagua kipande.

## Aina za mstari zinazopatikana

Menyu huorodhesha aina za mistari za mchoro wa sasa. Mchoro mpya tayari una seti ya kawaida — `ACAD_ISO02W100` hadi `ACAD_ISO15W100`, na `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` na `PHANTOM` pamoja na ukubwa wake wa `2` na `X2`. Unapoingiza DXF, aina za mistari katika jedwali lake la `LTYPE` huja kwanza, zikifuatwa na za kawaida ambazo faili haizitaji.

Ukihitaji aina ya mstari ambayo haimo kwenye orodha, ingiza faili ya DXF iliyo nayo — kisha aina hiyo itaonekana kwenye kichaguzi kwa mchoro huo.

## Uoanifu wa DXF

Majina ya aina za mistari huhifadhiwa kama mifuatano katika rekodi za vitu. `ByLayer` na `ByBlock` ni thamani maalum za kawaida za DXF. Aina za mistari zenye majina na miundo yake ya vistari, mapengo na vitone huhifadhiwa wakati wa kusafirisha. Maumbo au maandishi yaliyopachikwa katika aina changamano ya mstari hayahifadhiwi.
