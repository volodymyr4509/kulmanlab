---
title: Export Manager — I-save ang mga Drawing bilang DXF o JSON sa Iyong Computer o Google Drive
description: "I-save ang kasalukuyang drawing bilang DXF o JSON, sa iyong computer o sa sarili mong Google Drive, pinipili kung aling uri ng entity at estilo ang isasama. Parehong dala ang geometry, text, dimension, leader, hatch, solid at block reference, pati mga layer at linetype."
keywords: [export DXF, i-save ang DXF sa Google Drive, i-export sa Google Drive, export CAD file, i-download ang DXF sa browser, i-save ang DXF online, export JSON CAD, KulmanLab export, i-download ang CAD file, DXF export, i-save ang drawing sa file, DXF download]
group: file
order: 6
---

# Export Manager

Sine-save ng utos na `TagapamahalaNgExport` ang kasalukuyang guhit bilang **DXF** para sa pagkakatugma sa ibang kasangkapang CAD o bilang **JSON** para sa buong-katapatang pag-save sa loob ng KulmanLab CAD. Napupunta ito sa iyong computer bilang download, o sa isang folder na KulmanLab sa sarili mong [Google Drive](#pag-save-sa-google-drive). Iisang checklist ang nagpapasya kung ano ang mapupunta sa file.

## Paano mag-export

1. I-click ang **I-export** toolbar button (download icon) sa File panel, o i-type ang `TagapamahalaNgExport` sa terminal.
2. Bumubukas ang window na **Export Manager**. Sa kaliwa ang mga card na **Format** at **I-save sa**; sa kanan, sa ilalim ng **Piliin ang nilalaman**, ang listahan ng mga uri ng entity sa guhit at ang listahan ng mga estilo nito, na may checkbox at bilang ang bawat hanay. Isang linya sa itaas ng mga ito ang nagsasabi, halimbawa, ng *12 sa 12 na object*.
3. Piliin ang **DXF** o **JSON** sa ilalim ng **Format**, at tingnan ang listahan ng **Mga yunit** sa tabi nito.
4. Sa ilalim ng **I-save sa**, piliin ang **Computer na ito** o **Google Drive**.
5. Alisin ang tsek sa gusto mong iwanan. Nakatsek ang lahat sa simula.
6. I-click ang **I-export**. Nagsasara ang window kapag na-download na o na-save na sa Drive ang file.

Pindutin ang `Escape`, i-click ang **Kanselahin** o ang ✕, o mag-click sa labas ng window para isara ito nang hindi nag-export. Iisa ang laki ng window anuman ang piliin mong format o destinasyon. Natatandaan para sa susunod ang **Format** at **I-save sa**; ang unang beses na bisita ay magsisimula sa JSON at Google Drive.

## Pagpili kung ano ang ie-export

May hanay ang listahang **Object** para sa bawat uri na talagang nasa guhit, mula sa:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

May tatlong hanay ang listahang **Estilo**: mga text style, leader style at dimension style. Kapag inalisan ng tsek ang isa, ang mga built-in na estilo lang nito, gaya ng `Standard`, ang maiiwan sa file.

- **Iisang pagpili para sa parehong pormat.** Ang inalisan mo ng tsek ay iiwan, **JSON** man o **DXF** ang format.
- **Ang checkbox sa header ng listahan** ay nagtsetsek o nag-aalis ng tsek sa buong listahan.
- **Snapshot ang mga bilang.** Kinukuha ang mga ito pagbukas ng popup. Isara at buksang muli para mag-refresh.
- **Model space ang saklaw ng listahang Entity.** Mga entity lang sa model space ang binibilang at sinasala nito. Ang anumang nakaguhit sa layout, o nasa loob ng depinisyon ng block, ay napupunta sa file anuman ang naka-tsek.
- **Walang binubura.** Ang pag-alis ng tsek ay humuhubog lamang sa na-export na file; hindi nagagalaw ang guhit mismo.

Saklaw ng **Linear Dimensions** ang linear, aligned at continued na sukat: iisang uri ng entity na likha ng tatlong magkaibang utos. May sariling hanay ang radius, diameter at anggulo.

Dahil dito, madali ang paggawa ng cut file. Alisan ng tsek ang Text, ang mga hanay ng sukat, Leaders at Hatches, at heometriyang pamputol lang ang maiiwan kapag nag-export bilang **DXF** sa model space — tingnan ang [paghahanda ng DXF para sa laser cutting](/blog/prepare-dxf-for-laser-cutting/).

## Pagpili ng format

Pinipili ng switch na **Format** sa itaas ng kaliwang hanay ang uri ng file para sa nag-iisang button na **I-export**.

| Format | Extension | Pinakamainam para sa | Mga limitasyon |
|--------|-----------|----------------------|-----------------|
| **JSON** *(native)* | `.json` | Pag-save ng trabaho para buksan muli sa KulmanLab CAD | Hindi compatible sa ibang CAD tool |
| **DXF** | `.dxf` | Pagbabahagi sa FreeCAD, LibreCAD, atbp. | Nakadepende sa tumatanggap na aplikasyon kung gaano karami ang matitira |

**Kailan gagamitin ang JSON:** anumang oras na gusto mong i-save ang kumpletong kopya ng iyong trabaho. Ang JSON ang native format ng KulmanLab at eksaktong pinapanatili ang bawat entity — kasama ang Dimensions, Leaders, Hatches, at lahat ng data ng layer.

**Kailan gagamitin ang DXF:** kapag kailangan mong ibigay ang drawing sa taong gumagamit ng ibang CAD application. Ang na-export na file ay gumagamit ng AC1032 DXF format at maaaring buksan sa karamihan ng mga tool na compatible sa DXF.

## Pag-save sa Google Drive

Sa ilalim ng **I-save sa**, piliin ang **Google Drive** para ilagay ang file sa sarili mong Drive sa halip na i-download. May tala sa ilalim ng pagpipilian na nagsasabi kung saan ito mapupunta.

- **Isang folder na KulmanLab.** Mapupunta ang file sa folder na pinangalanang KulmanLab sa iyong Drive. Access lang sa mga file na sarili nitong sine-save ang hinihingi ng KulmanLab sa Google (ang pahintulot na `drive.file`), kaya wala itong maaabot na iba pa sa iyong Drive.
- **Ina-update ng pag-save ulit ang file.** Kapag ie-export muli ang parehong drawing sa parehong format, ino-overwrite nito ang file nito sa Drive sa halip na magdagdag ng kopya. Dalawang magkahiwalay na file ang DXF at JSON ng iisang drawing.
- **Pag-sign in.** Sa unang beses, magbubukas ang Google ng sign-in window na humihingi ng access na iyon. Pagkatapos, ginagamit muli ng KulmanLab ang access habang tumatagal ito, kaya mas bihira kang tatanungin. Maaari mong bawiin ang access nito anumang oras sa mga pahintulot ng iyong Google account.
- **Kapag tapos na.** Iuulat ng terminal ang *Na-save sa Google Drive* kasama ang pangalan ng file.

Kung mabigo ang pag-save, may lalabas na mensahe sa tabi ng **I-export** at mananatiling bukas ang window para makapagsubok ka ulit:

| Mensahe | Ano ang gagawin |
|---|---|
| Hindi pinayagan ang access sa Google Drive | Isinara o tinanggihan mo ang window ng Google. I-export muli at payagan ang access. |
| Na-block ang window ng pag-sign in sa Google | Payagan ang mga pop-up para sa site na ito, saka subukan ulit. |
| Hindi ma-save sa Google Drive | Suriin ang koneksyon mo at subukan ulit. |

Piliin na lang ang **Computer na ito** at ida-download ng browser ang file, kadalasan sa Downloads folder nito, at bagong file ang bawat export.

:::note Hindi available kahit saan
Hindi naaabot ang Google mula sa ilang bansa. Doon, nakatago ang card na **I-save sa** at nagda-download lang ang Export Manager.
:::

## Ano ang ine-export bawat format

### JSON export

Kasama ang bawat entity type:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Dimensions (linear, aligned, continued, radius, diameter, anggulo)
- Leaders (multileaders)
- Hatches, kasama ang pattern, scale, angle, at origin nito
- Layers at Linetypes
- Mga layout kasama ang mga viewport nila, at mga estilo ng teksto, leader at dimension
- Mga solid at block reference, kasama ang mga block na iginuguhit nila

### DXF export

Kasama ang bawat entity type:

- Lines, Circles, Arcs, Ellipses, Polylines (ine-export bilang `LWPOLYLINE`), Splines, Points
- Text, isinusulat bilang `MTEXT` kasama ang formatting ng bawat bahagi — font, taas, bold, italic, underline, strikethrough
- Dimensions (linear, aligned, continued, radius, diameter, anggulo), bilang karaniwang `DIMENSION` entity
- Leaders, bilang `MULTILEADER`
- Hatches, kasama ang pattern, scale, angle, at origin nito
- Layers at Linetypes
- Mga layout, kasama ang kanilang pangalan, laki ng papel at pagkakasunod ng tab, lahat ng iginuhit sa bawat isa, at ang kanilang mga viewport na may scale at lock — kaya buo ang pagbabalik ng layout kapag binuksan muli ang file
- Mga solid bilang `SOLID`, at mga block reference bilang `INSERT` kasama ang kanilang mga attribute value; isinusulat ang kanilang mga block bilang block definition

Isinusulat ang file bilang AC1032 na DXF, kaya ang guhit na ini-export mula sa KulmanLab ay bumubukas nang buo ang anotasyon sa ibang kasangkapang marunong ng DXF, hindi dumarating bilang hubad na heometriya.

Kung ano naman ang gagawin dito ng bawat tumatanggap na aplikasyon ay nag-iiba pa rin — magkakaiba ang suporta sa DXF sa bawat kasangkapan, at maaaring balewalain ng mas luma ang mga entity na nababasa ng mas bago. Kung kailangang magmukhang eksaktong pareho ang guhit saanman, ang [Print Manager](../print-manager/) ang kumukuha nito bilang PDF o larawan.

## Mga yunit

Sinasabi ng listahang **Mga yunit** sa ilalim ng **Format** kung anong yunit ang idinedeklara ng DXF: Milimetro (default), Sentimetro, Metro, Pulgada, Talampakan o Walang yunit. Isinusulat ang mga numero nang eksakto gaya ng pagkakaguhit; ang idinedeklarang yunit lang ang nagbabago, na siyang binabasa ng laser cutter o ibang CAD tool para sukatin ang piyesa. Ipinapakita rin ito para sa JSON, pero DXF lang ang isinusulat sa isang yunit.

Nagsisimula ang listahan sa hanay na **Mga yunit** sa [Mga Opsyon](../options/) tuwing bubukas ang Export Manager; ang yunit na pinili rito ay para sa export na iyon lang, at ang susunod ay magsisimula muli sa Mga Opsyon.

## Pangalan ng na-export na file

Ipinapangalan ang file ayon sa kasalukuyang drawing file (hal. `myplan.json`), na binabago ang extension para tumugma sa napiling format, i-download man o i-save sa Drive. Ang drawing na hindi pa napapangalanan ay ine-export bilang `drawing.dxf` o `drawing.json`.

## Pagkakaiba ng Export Manager at Print Manager

| Feature | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Output | Vector source file (.dxf / .json) | Raster image (.png / .jpeg / .webp / .pdf) |
| Maaaring i-edit sa ibang tool | Oo (DXF) | Hindi |
| Pinapanatili ang layers at linetypes | Oo | Hindi (naka-render na patag) |
| Nakukuha ang dimensions at leaders | Oo | Oo |

Gamitin ang **Export Manager** kapag kailangan mo ng file na maaaring i-edit. Gamitin ang [Print Manager](../print-manager/) kapag kailangan mo ng visual na snapshot.

## Mga kaugnay na command

- [Import](../import/) — magbukas ng DXF o JSON file, mula sa iyong computer o Google Drive
- [Share](../share/) — gumawa ng link na nagbubukas ng kopya ng drawing
- [Print Manager](../print-manager/) — i-export ang canvas bilang PNG, JPEG, WebP, o PDF na larawan
- [File Manager](../file-manager/) — mag-browse ng mga drawing na naka-save sa browser storage
