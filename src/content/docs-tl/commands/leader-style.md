---
title: "Utos na EstiloNgLeader — Gumawa at Pamahalaan ang mga Pinangalanang Estilo ng Leader"
description: "Gumawa at pamahalaan ang mga pinangalanang CAD leader style na may default na palaso, laki ng palaso, landing gap, attachment ng teksto, rotation, font, taas, format at kuwadro."
keywords: [leader style CAD, multileader style, MLEADERSTYLE, estilo ng palaso CAD, attachment ng teksto ng leader, landing gap, DXF leader style, kulmanlab]
group: style
order: 7
---

# EstiloNgLeader

Binubuksan ng `EstiloNgLeader` command ang dialog para gumawa, mag-edit at pumili ng mga pinangalanang estilo ng leader. Kinokopya ng bawat bagong [Panuro](../leader/) ang mga setting ng leader at teksto ng *kasalukuyang* estilo kapag ginawa.

## Pagbukas ng Estilo ng Leader dialog

- I-type ang `EstiloNgLeader` sa terminal, **o**
- I-click ang label ng **Anotasyon** panel para buksan ang mga setting nito, pagkatapos ay ang button na **Estilo ng Leader**.

Nasa listahan sa kaliwa ang lahat ng nakikitang estilo ng leader. Tsek ang tumutukoy sa kasalukuyang estilo. I-click ang estilo para i-edit; gamitin ang lapis sa tabi ng pangalan para palitan ito.

## Mga setting ng leader

| Field | Ano ang kinokontrol |
|---|---|
| Attachment ng teksto | Kung saan nagtatagpo ang landing at label: Itaas, Gitna, Ibaba o Salungguhit |
| Palaso | Ang simbolo sa dulo ng bawat braso, pinipili mula sa visual na picker ng palaso |
| Laki ng palaso | Laki ng palaso sa drawing units |
| Landing gap | Espasyo sa pagitan ng dulo ng landing at ng teksto |
| Rotation ng teksto | Rotation ng label sa degrees; ang pagbura sa field ay ibinabalik sa `0` |

## Mga setting ng teksto

| Field | Ano ang kinokontrol |
|---|---|
| Estilo ng teksto | Mabilis na pinupuno ang Font, Taas ng teksto, Makapal at Pahilig mula sa pinangalanang [EstiloNgTeksto](../text-style/) |
| Font | Typeface ng label ng bagong leader |
| Taas ng teksto | Taas ng label sa drawing units |
| Makapal / Pahilig | Magkahiwalay na default na format |
| Kuwadro | Gumuguhit ng parihabang kuwadro sa paligid ng label |

Isang beses na pagpuno ang Estilo ng teksto, hindi live link. Hindi binabago ng pag-edit ng kinopyang value ang pinagmulang estilo ng teksto, at hindi ina-update ng mga susunod na pagbabago nito ang estilo ng leader.

Gumagamit ang preview ng parehong multileader renderer ng canvas at agad na nag-a-update. Ipinapakita ng zoom value nito ang scale na ginamit para magkasya sa preview ang buong palaso, landing at teksto.

## Paggawa, pagpapalit ng pangalan at pagbura ng mga estilo

- Kinokopya ng **Kopyahin** ang napiling estilo sa susunod na bakanteng pangalan (`Leader1`, `Leader2`, …).
- Gamitin ang lapis sa hanay ng estilo para palitan ang pangalan. Hindi mapapalitan ang pangalan ng `Standard`.
- Inaalis ng **Burahin** ang napiling estilo kung hindi ito `Standard` o ang kasalukuyang estilo.

Dapat may laman ang pangalan, natatangi kahit sa mga nakatagong estilo, at balido sa DXF. Tinatanggihan ang mga pangalang may `` < > / \ " : ; ? * | , = ` ``, at naka-disable ang **OK** hanggang balido ang pangalan ng bawat nakikitang estilo.

Kasalukuyang nakatago ang mga annotative style na na-import mula sa DXF dahil hindi pa nire-render ang annotative scaling. Nananatili ang mga record nito sa drawing.

## Pagtatakda ng kasalukuyang estilo

Ginagawa ng **Gawing kasalukuyan** na default ng mga susunod na leader ang napiling estilo. Ganoon din ang pagpipilian sa dropdown sa tabi ng **Estilo ng Leader** sa mga setting ng Anotasyon panel, nang hindi binubuksan ang dialog.

Kinokopya ang estilo ng leader sa oras ng paggawa. Hindi live-linked ang mga dati nang leader at hindi nagbabago kapag in-edit, pinalitan ng pangalan o binura ang estilo.

## Pag-save ng mga pagbabago

Walang kanselasyon: sine-save ang mga pag-edit habang gumagawa ka — kapag lumipat ng estilo, kumopya, nagbura, nagtakda ng kasalukuyan o isinara ang dialog. Ang **OK**, ang button na **✕**, pag-click sa backdrop at `Escape` ay pawang nagsasara at nagpapanatili ng mga pagbabago. Walang nase-save habang may di-balidong pangalan ng estilo, kaya ayusin muna ito bago isara.

| Key | Aksyon |
|---|---|
| `↑` / `↓` | Gumalaw sa listahan ng estilo kapag wala ang focus sa input |
| `Escape` | Isara ang dialog, pinananatili ang mga pagbabago |

## Pagkakatugma sa DXF

Ini-import at ine-export ng KulmanLab ang mga `MLEADERSTYLE` record. Napapanatili bilang field ng pinangalanang estilo ang pangalan, palaso, laki ng palaso, landing gap, taas ng teksto, attachment ng teksto, kuwadro at annotative flag. Sa export, itinuturo ng group `342` ang TextStyle na tumutugma ang font, makapal, pahilig at taas sa LeaderStyle, o `Standard` kung walang tumugma. Hindi ginagawang live link ng DXF na sangguniang ito ang mabilis na pagpuno sa loob ng app. Hindi iniimbak ang Rotation ng teksto sa record ng estilo. Isinusulat ang iisang setting ng attachment sa kaliwa at kanang field para manatiling tama kapag lumipat ng panig ang leader.

## Mga kaugnay na command

| Command | Ano ang ginagawa nito |
|---|---|
| [Panuro](../leader/) | Gumuguhit ng multileader gamit ang kasalukuyang estilo ng leader |
| [MagdagdagBrasoPanuro](../leader-add/) | Nagdaragdag ng brasong may palaso sa umiiral na leader |
| [AlisinBrasoPanuro](../leader-remove/) | Nag-aalis ng braso sa leader na may maraming braso |
| [EstiloNgTeksto](../text-style/) | Nagbibigay ng mga setting ng teksto sa pamamagitan ng mabilis na pagpuno |
