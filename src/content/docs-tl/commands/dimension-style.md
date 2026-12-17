---
title: "Utos na EstiloNgSukat — Gumawa at Pamahalaan ang mga Pinangalanang Estilo ng Sukat"
description: "Gumawa at pamahalaan ang mga pinangalanang CAD dimension style para sa arrow, extension line, center mark, text, precision, alignment, at pagkakatugma sa DXF DIMSTYLE."
keywords: [dimension style CAD, DIMSTYLE, CAD dimension manager, mga arrow ng sukat, precision ng sukat, center mark, DXF dimension style, kulmanlab]
group: style
order: 8
---

# EstiloNgSukat

Binubuksan ng `EstiloNgSukat` command ang dialog para gumawa, mag-edit, mag-preview at pumili ng mga pinangalanang estilo ng sukat. Kinokopya ng bawat bagong linear, aligned, radius, diameter o angular na sukat ang *kasalukuyang* estilo kapag ginawa. Hindi live-linked sa estilo ang mga dati nang sukat.

## Pagbukas ng Estilo ng Sukat dialog

- I-type ang `EstiloNgSukat` sa terminal, **o**
- I-click ang label ng **Anotasyon** panel para buksan ang mga setting nito, pagkatapos ay ang button na **Estilo ng Sukat**.

Nasa listahan sa kaliwa ang lahat ng nakikitang estilo ng sukat. Tsek ang tumutukoy sa kasalukuyang estilo. I-click ang estilo para i-edit; gamitin ang lapis sa tabi ng pangalan para palitan ito.

## Mga linya at palaso

| Field | Ano ang kinokontrol |
|---|---|
| Palaso 1 / Palaso 2 | Ang dalawang simbolo ng palaso. Pinipili nang hiwalay. |
| Laki ng palaso | Laki ng palaso sa drawing units. |
| Agwat ng ext. linya | Puwang sa pagitan ng sinusukat na heometriya at ng simula ng bawat extension line. |
| Ekstensyon ng ext. linya | Distansyang nilalampasan ng bawat extension line ang dimension line. |
| Marka ng sentro / Laki ng marka ng sentro | `None`, gitnang `Mark`, o center `Lines` para sa radius at diameter na sukat, kasama ang laki nito. |

## Teksto

| Field | Ano ang kinokontrol |
|---|---|
| Estilo ng teksto | Isang beses na pagpuno ng Font, Taas ng teksto, Makapal, Pahilig at Kuwadro mula sa pinangalanang [EstiloNgTeksto](../text-style/). |
| Font / Taas ng teksto | Typeface at taas ng label para sa mga bagong sukat. |
| Makapal / Pahilig / Kuwadro | Format ng label at opsyonal na parihabang kuwadro. |
| Puwang ng teksto | Espasyo sa pagitan ng dimension line at label. |
| Pagkakahanay ng teksto | Isa sa siyam na posisyon sa paligid ng dimension line. |
| Tekstong nakahanay | Iniikot ang label kasabay ng dimension line sa halip na panatilihing pahalang. |
| Format ng unit | Paraan ng pagsulat ng haba: Scientific, Decimal, Engineering, Architectural, Fractional o System. |
| Katumpakan | Precision para sa linear, aligned, radius at diameter na value, binabasa ayon sa pagsulat ng format ng unit ng haba. |
| Format ng unit ng anggulo | Paraan ng pagsulat ng anggulo: Decimal Degrees, Deg/Min/Sec, Gradians o Radians. |
| Katumpakan ng anggulo | Precision para sa mga value ng anggulo, binabasa ayon sa pagsulat ng format ng unit ng anggulo. |

Mabilis na pagpuno ang Estilo ng teksto, hindi live link. Hindi binabago ng pag-edit ng kinopyang field ang pinagmulang estilo ng teksto, at hindi ina-update ng mga susunod na pag-edit nito ang estilo ng sukat.

Gumagamit ang preview ng parehong renderer ng canvas. Lumipat sa mga sample na linear, radius, diameter at angular para suriin ang mga palaso, center mark, puwesto ng teksto, precision at kuwadro bago i-save.

## Paggawa, pagpapalit ng pangalan at pagbura ng mga estilo

- Kinokopya ng **Kopyahin** ang napiling estilo sa susunod na bakanteng pangalan (`DimStyle1`, `DimStyle2`, …).
- Gamitin ang lapis sa hanay ng estilo para palitan ang pangalan. Hindi mapapalitan ang pangalan ng `Standard`.
- Inaalis ng **Burahin** ang napiling estilo kung hindi ito `Standard` o ang kasalukuyang estilo.

Dapat may laman ang pangalan, natatangi kahit sa mga nakatagong estilo, at balido sa DXF. Tinatanggihan ang mga pangalang may `` < > / \ " : ; ? * | , = ` ``, at naka-disable ang **OK** hanggang balido ang pangalan ng bawat nakikitang estilo.

Nakatago ang mga annotative style na na-import mula sa DXF dahil hindi pa nire-render ang annotative scaling. Nananatili ang mga record nito sa drawing at pinananatili sa export.

## Pagtatakda ng kasalukuyang estilo

Ginagawa ng **Gawing kasalukuyan** na default ng mga susunod na sukat ang napiling estilo. Ganoon din ang pagpipilian sa dropdown sa tabi ng **Estilo ng Sukat** sa mga setting ng Anotasyon panel, nang hindi binubuksan ang dialog.

Kinokopya ang estilo ng sukat sa oras ng paggawa. Hindi nagbabago ang mga dati nang sukat kapag in-edit, pinalitan ng pangalan o binura ang pinagmulang estilo. Ang [Sukat tuloy](../dim-continue/) naman ay kumokopya ng karamihan ng anyo mula sa base na sukat.

## Pag-save ng mga pagbabago

Walang kanselasyon: sine-save ang mga pag-edit habang gumagawa ka — kapag lumipat ng estilo, kumopya, nagbura, nagtakda ng kasalukuyan o isinara ang dialog. Ang **OK**, ang button na **✕**, pag-click sa backdrop at `Escape` ay pawang nagsasara at nagpapanatili ng mga pagbabago. Walang nase-save habang may di-balidong pangalan ng estilo, kaya ayusin muna ito bago isara.

## Pagkakatugma sa DXF

Ini-import at ine-export ng KulmanLab ang mga pinangalanang `DIMSTYLE` table record, kasama ang magkahiwalay na palaso, laki ng palaso, agwat at ekstensyon ng extension line, taas at puwang ng teksto, attachment at pagkakahanay ng teksto, format at precision ng unit ng haba at anggulo, uri at laki ng center mark, kuwadro, mga sanggunian sa estilo ng teksto at annotative flag. Nangingibabaw ang mga `DSTYLE` override kada entity sa pinangalanang estilo kapag nag-import ng DXF. Hindi field ng `DIMSTYLE` ang font, makapal at pahilig: bumabalik lang ang mga ito sa pamamagitan ng tinutukoy na estilo ng teksto na hindi `Standard` at tumutugma sa mga ito.

Sa export, gumagamit ang mga tinutukoy na `STYLE` record ng variable height (`40 = 0`) at iniingatan ang huling ginamit na taas sa group `42`. Pinipigilan nito ang nakapirming taas ng estilo ng teksto na pumalit sa taas ng teksto ng estilo ng sukat sa ibang CAD application.

## Mga kaugnay na command

- [Sukat linyar](../dim-linear/)
- [Sukat nakahanay](../dim-aligned/)
- [Sukat tuloy](../dim-continue/)
- [Sukat radyus](../dim-radius/)
- [Sukat diyametro](../dim-diameter/)
- [Sukat anggulo](../dim-angular/)
- [EstiloNgTeksto](../text-style/)
