---
title: KulmanLab CAD — Sanggunian ng mga Command
description: Sanggunian ng mga command sa KulmanLab CAD — kumpletong gabay sa bawat command para sa pagguhit, pag-edit, anotasyon, layer, pagsukat, at file sa KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, mga command sa CAD, libreng CAD sa browser, DXF editor online, mga command sa pagguhit, kulmanlab commands]
group: overview
order: 1
---

# KulmanLab CAD — Sanggunian ng mga Command

Maligayang pagdating sa command reference ng **KulmanLab CAD**. Ang [KulmanLab CAD](https://kulmanlab.com) ay isang libreng browser-based na CAD tool para sa pagguhit, pag-edit, at pag-export ng mga DXF file — walang kailangang i-install. Gamitin ang sidebar para mag-browse sa lahat ng available na command na nakapangkat ayon sa panel.

## Mga Hugis

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Line](./commands/line/) | Gumuhit ng straight na linya sa pagitan ng dalawang punto |
| [Polyline](./commands/polyline/) | Gumuhit ng multi-segment na open path |
| [Rectangle](./commands/rectangle/) | Gumuhit ng axis-aligned na rectangle |
| [Polygon](./commands/polygon/) | Gumuhit ng regular na polygon mula sa gitna o gilid |
| [Circle](./commands/circle/) | Gumuhit ng circle mula sa center at radius o diameter, o sa dalawa o tatlong punto |
| [Arc](./commands/arc/) | Gumuhit ng arc sa tatlong punto, o mula sa simula, gitna, dulo, anggulo, haba, direksyon o radius nito |
| [Ellipse](./commands/ellipse/) | Gumuhit ng ellipse gamit ang center at dalawang axis |
| [Hatch](./commands/hatch/) | Punan ang region na nakapaligid sa isang na-click na punto ng pattern |
| [Spline CV](./commands/spline-cv/) | Gumuhit ng spline sa pamamagitan ng paglalagay ng control vertex |
| [Spline Fit](./commands/spline-fit/) | Gumuhit ng spline na dumadaan sa mga na-click na punto |
| [Point](./commands/point/) | Maglagay ng mga punto sa mga posisyong na-click o na-type |
| [Point Divide](./commands/point-divide/) | Maglagay ng mga punto na humahati sa bagay sa pantay na haba |
| [Point Interval](./commands/point-interval/) | Maglagay ng mga punto sa takdang pagitan sa kahabaan ng bagay |

## Edit

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Move](./commands/move/) | Ilipat ang mga napiling entity sa bagong posisyon |
| [Copy](./commands/copy/) | Kopyahin ang mga napiling entity sa bagong posisyon |
| [Rotate](./commands/rotate/) | I-rotate ang mga napiling entity sa paligid ng base point |
| [Mirror](./commands/mirror/) | I-mirror ang mga napiling entity sa kabilang panig ng linya |
| [Scale](./commands/scale/) | I-scale ang mga napiling entity mula sa base point |
| [Align](./commands/align/) | I-translate, i-rotate, at i-scale nang opsyonal ang mga entity gamit ang point pairs |
| [Stretch](./commands/stretch/) | Igalaw ang mga puntong nasa loob ng selection window at panatilihin ang iba sa puwesto |
| [Delete](./commands/delete/) | Alisin ang mga napiling entity sa drawing |
| [Trim](./commands/trim/) | Putulin ang linya, arko, bilog, ellipse, polyline o spline sa mga intersection nito |
| [Extend](./commands/extend/) | Palawigin ang linya, arko, ellipse o bukas na polyline hanggang sa pinakamalapit na hangganan |
| [Offset](./commands/offset/) | Gumawa ng parallel na kopya ng entity sa tiyak na distansya |
| [Fillet](./commands/fillet/) | I-round ang sulok sa pagitan ng dalawang linya, arc, circle, o polyline segment gamit ang tangent arc |
| [Chamfer](./commands/chamfer/) | Gumawa ng straight diagonal na sulok sa pagitan ng dalawang linya o polyline |
| [Explode](./commands/explode/) | Hatiin ang polyline sa mga linya at arko, o ang block sa iginuguhit nito |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopyahin ang seleksyon sa clipboard ng system |
| [Clipboard Paste](./commands/clipboard-paste/) | I-paste ang mga entity mula sa clipboard ng system |
| [Undo](./commands/undo/) | I-undo ang huling aksyon |
| [Redo](./commands/redo/) | I-redo ang huling na-undo na aksyon |
| [Array Grid](./commands/array-grid/) | Ulitin ang mga entity sa isang rectangular grid ng row at column |
| [Array Polar](./commands/array-polar/) | Ulitin ang mga bagay sa paligid ng gitnang punto |

## Anotasyon

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Text](./commands/text/) | Maglagay ng text label sa canvas |
| [Leader](./commands/leader/) | Gumuhit ng multileader annotation na may arrowhead at text |
| [LeaderAdd](./commands/leader-add/) | Magdagdag ng extra na arm sa umiiral na multileader |
| [LeaderRemove](./commands/leader-remove/) | Alisin ang isang arm mula sa umiiral na multileader |
| [Dimension Linear](./commands/dim-linear/) | Magdagdag ng horizontal o vertical na dimension |
| [Dimension Aligned](./commands/dim-aligned/) | Magdagdag ng dimension na naka-align sa dalawang punto |
| [Dimension Continue](./commands/dim-continue/) | Ikadena ang bagong dimension mula sa huling dimension |
| [Dimension Radius](./commands/dim-radius/) | Magdagdag ng radius dimension sa circle o arc |
| [Dimension Diameter](./commands/dim-diameter/) | Magdagdag ng diameter dimension sa bilog o arc |
| [Dimension Angular](./commands/dim-angular/) | Magdagdag ng angular dimension sa dalawang linya, arc, o circle |

## Layer

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Magdagdag ng layer at i-edit ang freeze, lock, plot, kulay, lineweight, at linetype ng bawat isa |
| [LayerMakeCurrent](./commands/layer-make-current/) | Itakda ang kasalukuyang layer para tumugma sa layer ng na-click na entity |
| [LayerMatch](./commands/layer-match/) | Baguhin ang layer ng mga napiling entity para tumugma sa layer ng source entity |
| [LayerIsolate](./commands/layer-isolate/) | I-freeze ang lahat ng layer maliban sa mga layer ng napiling entity |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | I-unfreeze ang lahat ng layer sa isang hakbang |
| [Isolate](./commands/isolate/) | Itago ang lahat maliban sa mga object na pinili mo |
| [Hide](./commands/hide/) | Itago ang mga object na pinili mo |
| [Unisolate](./commands/unisolate/) | Ipakita ang lahat ng itinago ng Isolate at Hide |

## Mga Layout

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Gumawa ng viewport sa paper layout sa pamamagitan ng pagpili ng dalawang sulok |
| [ViewportCopy](./commands/viewport-copy/) | I-duplicate ang viewport sa bagong posisyon |
| [PageManager](./commands/page-manager/) | I-edit ang paper size at scale para sa isang layout |

## Mga Block

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Block Create](./commands/block-create/) | Gumawa ng block mula sa mga bagay |
| [Block Insert](./commands/block-insert/) | Maglagay ng block na pinili mula sa mga preview ng mga block ng drawing |

## Pag-navigate

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Pan](./commands/pan/) | I-click at i-drag para ilipat ang viewport |
| [Zoom In](./commands/zoom-in/) | I-zoom in ang viewport |
| [Zoom Out](./commands/zoom-out/) | I-zoom out ang viewport |
| [Fit](./commands/fit/) | I-fit ang lahat ng entity sa viewport |
| [Object Snap Settings](./commands/object-snap-settings/) | Mga setting ng pagguhit: object snap, tracking, grid at input sa iisang window |
| [Options](./commands/options/) | Tema, kulay ng accent, liwanag kapag tinapatan, wika at yunit ng DXF |
| [Help](./commands/help/) | Contact address at ang mga teknikal na detalyeng kailangan ng ulat ng bug |

## Pagsukat

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Measure](./commands/measure/) | Basahin ang mga distansya, haba, anggulo at lawak sa paligid ng cursor |
| [Distance](./commands/distance/) | Sukatin ang distansya sa pagitan ng dalawang punto |
| [Angle](./commands/angle/) | Sukatin ang angle sa pagitan ng tatlong punto |
| [Area](./commands/area/) | Sukatin ang area at perimeter ng isang polygon |

## Mga Estilo

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Kopyahin ang kulay, layer, at iba pang property mula sa isang entity papunta sa iba |
| [Font Manager](./commands/font-manager/) | I-browse, piliin, at mag-upload ng custom na TTF font |
| [FontAdd](./commands/font-add/) | Mag-upload ng custom na TTF font direkta mula sa terminal |
| [Hatch Manager](./commands/hatch-manager/) | I-browse ang hatch pattern library at mag-upload ng .pat files |
| [HatchAdd](./commands/hatch-add/) | Mag-upload ng .pat pattern file mula sa terminal |
| [EstiloNgTeksto](./commands/text-style/) | Gumawa at mamahala ng pinangalanang estilo para sa bagong teksto |
| [EstiloNgLeader](./commands/leader-style/) | Gumawa at mamahala ng pinangalanang multileader style |
| [EstiloNgSukat](./commands/dimension-style/) | Gumawa at mamahala ng pinangalanang istilo para sa bagong sukat |

## File

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Import](./commands/import/) | Buksan ang DXF o JSON drawing file, mula sa iyong computer o Google Drive |
| [New File](./commands/new-file/) | Simulan ang bagong blangkong drawing |
| [File Manager](./commands/file-manager/) | Mag-browse, magpalit ng pangalan, o magbura ng mga drawing na naka-save sa iyong browser |
| [Print Manager](./commands/print-manager/) | I-export ang drawing area bilang image o PDF |
| [Share](./commands/share/) | Gumawa ng link na nagbubukas ng kopya ng drawing, sa pamamagitan ng Google Drive |
| [Export Manager](./commands/export-manager/) | I-save ang drawing bilang DXF o JSON, sa iyong computer o Google Drive |
| [WipeStorage](./commands/wipestorage/) | Burahin ang lahat ng drawing mula sa browser storage |

## Pagbawi

Kung nag-crash ang app sa bawat startup (halimbawa, pagkatapos gumamit ng napakalaking coordinate), puwede mong burahin ang lahat ng locally stored na data sa pamamagitan ng pagdagdag ng `?resetKulmanLocalStorage` sa URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Binubura nito ang lahat mula sa lokal na database ng browser at binubuksan ang sample drawing na pinagsisimulan ng app. Kusang naaalis sa URL ang parameter na `?resetKulmanLocalStorage`. Gamitin ito bilang huling paraan kapag hindi maabot ang [WipeStorage](./commands/wipestorage/) dahil ayaw mag-load ng app.

## Paano Gumagana ang mga Command

Sinusunod ng bawat command ang parehong pattern:

1. **I-activate** — i-click ang toolbar button o i-type ang pangalan ng command sa terminal sa ilalim ng screen.
2. **Sundin ang prompt** — ipinapakita ng terminal kung anong input ang inaasahan sunod.
3. **Tapusin o kanselahin** — karamihan sa mga command ay awtomatikong natatapos pagkatapos ng huling input. Pindutin ang **Escape** anumang oras para kanselahin.

Tumatanggap din ang mga tina-type na command ng karaniwang maiikling alias, gaya ng `L` para sa Line, `C` para sa Circle, `TR` para sa Trim at `X` para sa Explode.

## Pagpili ng mga Object

Maraming edit command (Move, Copy, Rotate, Mirror, Scale, Delete) ang may parehong selection behavior:

- **I-click** ang isang entity para piliin o alisin ito sa pagkakapili.
- **Kahon pakanan** (mag-click sa bakanteng lugar, gumalaw mula kaliwa pakanan at mag-click muli) para sa strict na pagpili — mga entity lang na ganap na nasa loob ang pinipili.
- **Kahon pakaliwa** (kanan pakaliwa) para sa crossing na pagpili — pinipili ang anumang entity na tumatawid sa kahon.
- Pindutin ang **Enter** o **Space** para kumpirmahin ang selection at magpatuloy sa susunod na hakbang.

Kapag walang tumatakbong command, maaari ka ring pumili gamit ang **lasso**: pindutin ang bakanteng puwesto at i-drag sa paligid ng gusto mo. Kapag iginuhit pakanan, kinukuha lang nito ang buong nasa loob; kapag pakaliwa, kinukuha rin ang nadadaanan nito. Naka-off ito bilang default: i-on ito gamit ang **Lasso** toggle sa control bar.
