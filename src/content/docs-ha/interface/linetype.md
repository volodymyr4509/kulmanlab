---
title: Mai Zaɓen Nauʼin Layi — Sarrafa Tsarin Dash a KulmanLab CAD
description: Mai zaɓen nauʼin layi a kayan aikin KulmanLab CAD yana saita tsarin dash da ake amfani da shi ga dukkan abubuwan da aka zana sabo. Yana goyon bayan dukkan nauʼukan layi da aka loda daga fayil ɗin DXF na yanzu tare da nauʼukan da aka gina, Daga mataki (ByLayer) da Continuous.
keywords: [nauʼin layi CAD, tsarin dash, layi mai dash, nauʼin layi na DXF, nauʼin layi ByLayer, kulmanlab]
group: interface
order: 4
---

# Linetype

Chip na **nauʼin layi** a kayan aiki yana sarrafa tsarin dash da aka sanya ga kowace sabuwar abu da kake zana. Danna shi don buɗe dropdown na mai zaɓe.

## Zaɓuɓɓuka

| Ƙima | Ma'ana |
|-------|---------|
| **From Layer** | Abin yana gado nauʼin layi da aka bayyana a layer ɗinsa. Ana nuna shi a matsayin `ByLayer` a DXF. |
| **Continuous** | Layi cikakke mara-karyewa — babu tsarin dash. |
| **Nauʼukan layi masu suna** | Kowace nauʼin layi mai dash a cikin zane (misali `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Dropdown yana nuna preview mai rai na kowace tsari da mahrukin ma'anarta. |

## Yadda take shafarwa

Ana amfani da nauʼin layi da aka zaɓa ga kowace abu da aka ƙirƙira bayan canjin. Ba ta shafar abubuwan da ke akwai ba a baya.

Don canza nauʼin layi na abubuwan da ke akwai, zaɓi su ka gyara filin **Linetype** a panel na abubuwa, ko yi amfani da [MatchProperties](../../commands/match-properties/) don kwafinsa daga wani abu.

## Girman nauʼin layi

Kowace abu kuma tana da abin **Linetype Scale** (tsoho `1`). Ana ninka tsarin dash da wannan abin. Ƙima na `2` yana sa dash suna tsawon sau biyu; `0.5` yana sa su rabin tsawo. Gyara shi a panel na abubuwa bayan ka zaɓi abu.

## Nauʼukan layi da ake da su

Dropdown yana lissafa nauʼukan layi na zanen da ake ciki. Sabon zane yana da saitin asali tun farko — `ACAD_ISO02W100` zuwa `ACAD_ISO15W100`, da `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` da `PHANTOM` tare da girmansu na `2` da `X2`. Idan ka shigo da DXF, nauʼukan layi na teburinsa na `LTYPE` suna zuwa farko, sannan na asali da fayil ɗin bai ambata ba.

Idan kana bukatar nauʼin layi da ba ya cikin jerin, shigo da fayil na DXF wanda ke ɗauke da shi — nauʼin layin zai bayyana a mai zaɓen don wannan zanen.

## Dacewa da DXF

Ana ajiye sunayen nauʼin layi a matsayin mahrukai a rikodin abu. `ByLayer` da `ByBlock` su ne ƙima na sentinel na yau da kullum na DXF. Ana kiyaye nauʼukan layi masu suna da tsarin dash, tazara da ɗigonsu a fitarwa. Siffofi ko rubutu da aka saka cikin nauʼin layi mai sarƙaƙiya ba a kiyaye su.
