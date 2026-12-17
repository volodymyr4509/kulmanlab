---
title: New File — Simulan ang Isang Blangkong Drawing sa KulmanLab CAD
description: Nililinis ng New File command ang canvas at nagbubukas ng bagong blangkong drawing. Awtomatikong nabubuo ang isang simpleng pangalan ng file at na-save sa browser storage.
keywords: [bagong CAD file, bagong drawing, blangkong canvas CAD, gumawa ng bagong drawing online, simulan ang bagong DXF, KulmanLab new file, i-reset ang canvas, linisin ang drawing]
group: file
order: 2
---

# New File

Nililinis ng **New File** command ang canvas at sinisimulan ang isang bagong blangkong drawing. Awtomatikong nabubuo ang isang natatanging pangalan ng file.

## Paano gumawa ng bagong file

I-click ang **New File** toolbar button (new-page icon) sa File panel. Agad na naglilinis ang canvas — walang prompts o confirmation dialogs.

## Ano ang nilalaman ng bagong file

Ang isang bagong gawang file ay nagsisimula nang mayroong:

- **Walang entities** sa canvas.
- **Isang default na layer** na pinangalanang `0` na may kulay na puti at linetype na `Continuous`.
- **Isang layout tab**, `layout1`, isang A4 sheet na may isang viewport.
- Isang **generated na pangalan ng file**, `kulman.dxf` — o `kulman (2).dxf`, `kulman (3).dxf`, … kung nagamit na ang pangalang iyon.

Bumabalik sa default ang kasalukuyang layer, kulay, linetype, lineweight at mga estilo, anuman ang ginamit ng huling drawing.

Awtomatikong na-save ang file sa browser storage, lilitaw sa [File Manager](../file-manager/), at maaaring [palitan ang pangalan](../file-manager/#pagpapalit-ng-pangalan-ng-file) anumang oras.

## Pinananatili ang dating drawing

Nililinis ng pag-click sa **New File** ang canvas nang hindi nagtatanong, pero walang nawawala: naka-save na sa storage ng browser ang drawing na nakabukas at mabubuksan muli mula sa [File Manager](../file-manager/). Para magtago ng kopya sa labas ng browser, [i-export](../export-manager/) ito.

## Kailan gagamitin ang New File kumpara sa Import

| Sitwasyon | Inirerekumendang aksyon |
|-----------|-------------------|
| Magsisimula ng drawing mula sa wala | **New File** |
| Magbubukas ng umiiral na DXF o JSON file | [Import](../import/) |
| Kokopyahin ang isang drawing para gawan ng variant | [Export Manager](../export-manager/) ang kasalukuyang file, pagkatapos ay [i-import](../import/) ang kopya |

## Kaugnay na commands

- [Import](../import/) — buksan ang umiiral na DXF o JSON drawing
- [Export Manager](../export-manager/) — i-download ang drawing bago magsimula ng panibago
- [File Manager](../file-manager/) — i-restore ang naunang drawing mula sa browser storage
