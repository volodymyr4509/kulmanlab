---
title: Import — Buksan ang mga DXF o JSON File mula sa Iyong Computer o Google Drive
description: "Gamitin ang Import command para buksan ang mga DXF o KulmanLab JSON file mula sa iyong computer o Google Drive sa KulmanLab CAD. Sinusuportahan ang mga linya, bilog, arko, ellipse, polyline, spline, punto, text, dimension, leader, hatch, solid at block reference."
keywords: [i-import ang DXF file, i-import mula sa Google Drive, buksan ang DXF sa browser, i-import ang CAD file online, buksan ang DXF file, DXF viewer browser, i-import ang JSON CAD, KulmanLab import, libreng CAD DXF viewer, i-load ang drawing, DXF papunta sa browser]
group: file
order: 1
---

# Import

Ino-load ng **Import** command ang isang umiiral na drawing sa KulmanLab CAD, mula sa iyong computer o mula sa iyong Google Drive. Parehong sinusuportahan ang standard na **DXF** format at ang sariling **JSON** format ng KulmanLab.

## Paano mag-import ng file

1. I-click ang **Import** toolbar button (folder icon) sa File panel sa tuktok ng screen. Magbubukas ang isang maliit na menu na may dalawang item: **Mula sa computer na ito** at **Mula sa Google Drive**.
2. Piliin ang **Mula sa computer na ito**, o i-type ang `Iangkat` sa terminal. Magbubukas ang file picker ng iyong browser. Mag-navigate patungo sa iyong drawing file at piliin ito.
3. Nag-lo-load ang drawing sa canvas at awtomatikong nag-a-adjust ang viewport para makasya ang lahat ng entities. Sa malalaking file, may bar na gumagalaw sa ilalim ng toolbar hanggang lumitaw ang guhit.

Bilang alternatibo, puwede mo ring i-drag at i-drop ang isang file nang direkta sa canvas.

## Pag-import mula sa Google Drive

Piliin ang **Mula sa Google Drive** sa Import menu, o i-type ang `IangkatMulaSaGoogleDrive` sa terminal.

1. Sa unang beses, magbubukas ang Google ng sign-in window na humihingi ng access. Ang mga file lang na sarili nitong binubuksan o sine-save ang hinihingi ng KulmanLab, hindi kailanman ang iba pang laman ng iyong Drive.
2. Ipinapakita ng sariling file picker ng Google ang mga DXF at JSON file sa **My Drive** at **Shared with me**. Pumili ng isa.
3. Dina-download at ini-import ang file nang eksaktong gaya ng file mula sa iyong computer — parehong format, parehong pagpapangalan, parehong loading bar. Binabasa lang ang orihinal sa Drive, hindi kailanman binabago.

Hindi nakalista ang DXF na iniimbak ng Drive sa ilalim ng generic na uri ng file; i-download ito at i-import **mula sa computer na ito** sa halip.

Kapag nabigo ang import, sasabihin ng terminal kung bakit: *Hindi mabuksan ang file mula sa Google Drive — tingnan ang koneksyon mo at subukan ulit*, o *Wala na sa Google Drive ang file na iyon* kapag nailipat o nabura ito. Kung saan hindi naaabot ang Google, lalaktawan ng Import button ang menu at didiretso sa file picker.

## Mga sinusuportahang file format

| Format | Extension | Kailan gagamitin |
|--------|-----------|-------------------|
| **DXF** | `.dxf` | Mga drawing mula sa FreeCAD, LibreCAD, o iba pang CAD tools |
| **JSON** *(native)* | `.json` | Mga drawing na dati nang na-save mula sa KulmanLab CAD — full fidelity |

## Ano ang na-i-import mula sa DXF

Ini-parse ng KulmanLab ang mga sumusunod na DXF entity types:

| Entity type | DXF code | Mga tala |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Nilalaktawan ang mga polygon at polyface mesh |
| Spline | `SPLINE` | |
| Punto | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Binabasa bilang multileader na walang sariling text; ang annotation sa tabi nito ay binabasa bilang text |
| Hatch | `HATCH` | Nababasa ang pangalan, scale, at angle ng pattern; ang pangalan na wala sa pattern library mo ay babalik sa ANSI31. Tingnan ang [Hatch](../hatch/) |
| Block Reference | `INSERT` | Iginuguhit gaya ng pagkaka-save ng file: ipinapakita ang mga attribute value, iniiwan ang mga entity na itinatago ng state ng dynamic block |
| Solid | `SOLID` | Patag na fill na may tatlo o apat na sulok, gaya ng itim na bahagi ng scale bar |

Ini-import din mula sa DXF file, kung mayroon, ang mga depinisyon ng layer, mga talahanayan ng linetype, at mga estilo ng teksto, leader at dimension.

Ini-import din ang mga layout, bawat isa ay may sariling laki ng papel, mga viewport at entity, at bumubukas ang mga tab nito ayon sa sariling pagkakasunod ng file. Ang anumang iginuhit sa isang layout — title block, border, mga tala — ay nananatili sa layout na iyon sa halip na mapunta sa model space.

Ang mga entity na gumagamit ng unsupported DXF types ay nili-skip — nag-lo-load pa rin ang natitirang bahagi ng drawing, at inililista ng terminal ang bawat na-skip na type kasama ang bilang.

## Pangalan ng file at storage

Pinapanatili ng na-import na file ang orihinal nitong pangalan. Kung ang pangalang iyon ay ginagamit na ng ibang naka-save na drawing, awtomatikong idinaragdag ang isang suffix na estilong Finder/Explorer (`myplan (2)`, `myplan (3)`, …) para hindi na ma-overwrite ang umiiral na entry. Maaari mong palitan ang pangalan ng file pagkatapos mula sa [File Manager](../file-manager/#pagpapalit-ng-pangalan-ng-file).

Awtomatikong na-save ang drawing sa browser storage (IndexedDB) pagkatapos ng import, kaya lilitaw ito sa [File Manager](../file-manager/) panel at mananatili kahit mag-reload ang page. Kung hindi ito ma-store ng browser (puno o naka-block ang storage nito), isang beses magbababala ang terminal na mawawala ang mga pagbabago mo kapag isinara ang tab, at sasabihing i-export ang drawing para mapanatili ang iyong gawa.

## Ano ang mangyayari sa kasalukuyang drawing

Pinapalitan ng pag-import ang kasalukuyang canvas. Walang pagsasama o pagdurugtong. Naka-save na sa storage ng browser ang drawing na nakabukas at mabubuksan muli mula sa [File Manager](../file-manager/).

## Sa startup

Awtomatikong binubuksan muli ng KulmanLab ang huling na-edit na file kapag nag-load ang page. Kung walang saved files, ang default na sample drawing ang lo-load-in.

## Troubleshooting

| Problema | Malamang na sanhi | Ayos |
|---------|-------------|-----|
| Walang laman ang canvas pagkatapos mag-import | Mga uri lang ng entity na hindi binabasa ang laman ng file | Nilalaktawan ang mga iyon — inililista ng terminal ang bawat nilaktawang type kasama ang bilang, halimbawa `Hindi mabasa ang 3DFACE: 12`. Ang file na hindi talaga valid na guhit ay nag-uulat ng `Hindi mabasa ang <file>: hindi wastong drawing file` |
| Walang ginagawa ang Import button | Na-block ng browser ang file picker | I-click muli ang button; kailangan ng ilang browser ng bagong user gesture |
| Mali ang itsura ng Dimensions | DXF mula sa tool na sumusulat ng non-standard dimension geometry | I-export muli mula sa source app gamit ang kasalukuyang bersyon ng DXF |

## Kaugnay na commands

- [Export Manager](../export-manager/) — i-save ang kasalukuyang drawing bilang DXF o JSON, sa iyong computer o Google Drive
- [Share](../share/) — magpadala ng link na nagbubukas ng kopya ng drawing
- [File Manager](../file-manager/) — mag-browse at mag-restore ng mga drawing na naka-save sa browser
- [New File](../new-file/) — simulan ang isang blangkong drawing
