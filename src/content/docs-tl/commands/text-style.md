---
title: "Utos na EstiloNgTeksto — Gumawa at Pamahalaan ang mga Pinangalanang Estilo ng Teksto"
description: "Gumawa at pamahalaan ang mga pinangalanang CAD text style na may default na font, taas, makapal, pahilig, pagitan ng linya, pagkakahanay at kuwadro. Ginagamit ng bagong Text ang kasalukuyang estilo."
keywords: [text style CAD, estilo ng font CAD, pinangalanang estilo ng teksto, text style manager, makapal pahilig CAD, kuwadro ng teksto, pagitan ng linya, pagkakahanay ng teksto, DXF text style, kulmanlab]
group: style
order: 6
---

# EstiloNgTeksto

Binubuksan ng `EstiloNgTeksto` command ang dialog na naglilista ng lahat ng pinangalanang estilo ng teksto sa drawing. Gumawa ng mga estilo, i-edit ang mga default na format nito, at piliin kung alin ang *kasalukuyan*. Kinokopya ng bagong [Teksto](../text/) ang mga setting ng kasalukuyang estilo kapag ginawa.

## Pagbukas ng Estilo ng teksto dialog

- I-type ang `EstiloNgTeksto` sa terminal, **o**
- I-click ang label ng **Anotasyon** panel para buksan ang mga setting nito, pagkatapos ay ang button na **Estilo ng teksto**.

Bumubukas ang dialog bilang lumulutang na window: nakalista sa kaliwa ang bawat estilo, nasa kanan ang mga property ng napili.

## Ang listahan ng estilo

Ipinapakita ng bawat hanay ang pangalan ng estilo. Tsek ang tumutukoy sa *kasalukuyang* estilo—ang ginagamit ng bagong Text.

| Marka | Kahulugan |
|--------|---------|
| ✓ | Ito ang *kasalukuyang* estilo—kinokopya ng bagong Text ang mga default na format nito |

I-click ang hanay para piliin at i-edit; i-double-click para piliin **at** gawing kasalukuyan nang sabay. Gamitin ang lapis sa tabi ng pangalan para palitan ito sa mismong hanay. Hindi mapapalitan ang pangalan ng `Standard`.

## Pag-edit ng estilo

Kapag may napiling estilo, nasa kanan ang mga property nito:

| Field | Ano ang kinokontrol |
|-------|-------------------|
| Font | Ang typeface, pinipili mula sa parehong listahang pinamamahalaan ng [TagapamahalaNgFont](../font-manager/) — mag-upload ng sariling font doon at lalabas din dito. |
| Taas | Kinakailangang positibong taas ng teksto. Gumagamit ng `1` ang mga bago at lumang estilong sero o negatibo ang taas; tumatanggap ang manager ng value na higit sa `0`. |
| Makapal / Pahilig | I-toggle ang bawat isa nang hiwalay; agad na nag-a-update ang sample box sa itaas. |
| Pagitan ng linya | Multiplier sa pagitan ng mga hanay ng teksto. `1` ang normal; mas malaki ay mas magkakalayo. |
| Pahalang na hanay | Default na pagkakahanay ng talata ng bagong Text: Kaliwa, Gitna, Kanan o Justify. |
| Kuwadro | Gumuguhit ng parihabang kuwadro sa bagong Text na ginawa gamit ang estilo. |

Gumuguhit ang preview ng dalawang linyang pangungusap na may lahat ng letra gamit ang parehong renderer ng Text sa canvas. Agad na nag-a-update ang font, taas, makapal, pahilig, kuwadro, pagitan ng linya at pahalang na hanay; ipinapakita ng zoom readout ang scale na ginamit sa preview. **Kaliwa** ang default na pagkakahanay ng mga bagong estilo.

Kasalukuyang nakatago ang mga annotative style na na-import mula sa DXF dahil hindi pa nire-render ang annotative scaling. Napapanatili ang mga record nito, pero hindi mapipili o mae-edit sa dialog na ito.

Tinatanggihan na may inline na error ang pangalang walang laman, ginagamit na ng ibang estilo, o may karakter na hindi kayang hawakan ng DXF file (`` < > / \ " : ; ? * | , = ` ``), at naka-disable ang **OK** hanggang balido ang pangalan ng bawat estilo.

## Paggawa at pagbura ng mga estilo

- Kinokopya ng **Kopyahin** ang napiling estilo—lahat ng default na format nito—sa susunod na bakanteng pangalan (`Style1`, `Style2`, …), at pinipili ito para i-edit.
- Inaalis ng **Burahin** ang napiling estilo, pero kung hindi lang ito `Standard` o ang kasalukuyang estilo; kung hindi, naka-disable ang button.

## Pagtatakda ng kasalukuyang estilo

Ginagawa ng **Gawing kasalukuyan** na gamitin ng bagong Text ang napiling estilo, at naka-disable kapag kasalukuyan na ito. Magagawa rin ang pagpapalit nang hindi binubuksan ang dialog: inililista ng dropdown sa tabi ng **Estilo ng teksto** sa mga setting ng Anotasyon panel ang lahat ng nakikitang estilo.

Ang estilo ay *template sa oras ng paggawa*. Kinokopya sa bagong Text entity ang font, taas, makapal, pahilig, pagitan ng linya, pagkakahanay at kuwadro; hindi ito nananatiling nakaugnay sa estilo. Hindi binabago ng pag-edit o pagbura ng estilo kalaunan ang mga dati nang Text.

## Pag-save ng mga pagbabago

Walang kanselasyon: sine-save ang mga pag-edit habang gumagawa ka — kapag lumipat ng estilo, kumopya, nagbura, nagtakda ng kasalukuyan o isinara ang dialog. Ang **OK**, ang button na **✕**, pag-click sa backdrop at `Escape` ay pawang nagsasara at nagpapanatili ng mga pagbabago. Walang nase-save habang may di-balidong pangalan ng estilo, kaya ayusin muna ito bago isara.

## Sanggunian sa keyboard

| Key | Aksyon |
|-----|--------|
| `↑` / `↓` | Ilipat ang pinili pataas o pababa sa listahan ng estilo |
| `Escape` | Isara ang dialog, pinananatili ang mga pagbabago |

## Mga kaugnay na command

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Teksto](../text/) | Gumuguhit ng text label — kinukuha ang font, bigat at taas mula sa kasalukuyang estilo ng teksto |
| [TagapamahalaNgFont](../font-manager/) | Mag-browse, mag-preview at mag-upload ng mga sariling font na pinagpipilian ng Font field ng estilo |
| [ItugmaKatangian](../match-properties/) | Kinokopya ang taas ng text entity sa iba — hindi ang font, makapal o pahilig |

## Pagkakatugma sa DXF

Kabilang sa mga DXF text-style record ang pangalan, mga font file, makapal, pahilig at annotative flag, at pinananatili sa import at export. Isinusulat ng KulmanLab ang group `40` ng STYLE bilang `0` (variable height) at iniimbak ang huling ginamit na taas sa group `42`; pinipigilan nito ang nakapirming taas ng STYLE na pumalit sa taas ng teksto ng estilo ng sukat sa ibang CAD application. Ang kuwadro, pagitan ng linya at pahalang na hanay ay default kada Text sa KulmanLab sa halip na field ng DXF STYLE table, kaya hindi iniimbak sa pinangalanang estilo sa DXF round trip.
