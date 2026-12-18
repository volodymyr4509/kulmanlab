---
title: KulmanLab CAD — komandų žinynas
description: KulmanLab CAD komandų žinynas — išsamus vadovas apie kiekvieną braižymo, redagavimo, anotavimo, sluoksnių, matavimo ir failų komandą KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD komandos, nemokamas naršyklinis CAD, DXF redaktorius internete, braižymo komandos, kulmanlab komandos]
group: overview
order: 1
---

# KulmanLab CAD — komandų žinynas

Sveiki atvykę į **KulmanLab CAD** komandų žinyną. [KulmanLab CAD](https://kulmanlab.com) yra nemokamas naršyklinis CAD įrankis DXF failams braižyti, redaguoti ir eksportuoti — be diegimo. Naudokite šoninę juostą, kad naršytumėte visas prieinamas komandas, sugrupuotas pagal skydelius.

## Shapes

| Komanda | Ką daro |
|---------|---------|
| [Line](./commands/line/) | Nubrėžia tiesią liniją tarp dviejų taškų |
| [Polyline](./commands/polyline/) | Nubrėžia daugiaatkarpį atvirą kelią |
| [Rectangle](./commands/rectangle/) | Nubrėžia ašims lygiagretų stačiakampį |
| [Polygon](./commands/polygon/) | Nubraižykite taisyklingą daugiakampį iš centro ar kraštinės |
| [Circle](./commands/circle/) | Nubrėžia apskritimą pagal centrą ir spindulį ar skersmenį arba per du ar tris taškus |
| [Arc](./commands/arc/) | Nubrėžia lanką per tris taškus arba pagal pradžią, centrą, pabaigą, kampą, ilgį, kryptį ar spindulį |
| [Ellipse](./commands/ellipse/) | Nubrėžia elipsę pagal centrą ir dvi ašis |
| [Hatch](./commands/hatch/) | Užpildo sritį, supančią pasirinktą tašką, raštu |
| [Spline CV](./commands/spline-cv/) | Nubrėžia splainą dedant valdymo viršūnes |
| [Spline Fit](./commands/spline-fit/) | Nubrėžia splainą, einantį per spustelėtus taškus |
| [Point](./commands/point/) | Deda taškus spustelėtose ar įvestose vietose |
| [Point Divide](./commands/point-divide/) | Padėti taškus, dalijančius objektą į vienodus ilgius |
| [Point Interval](./commands/point-interval/) | Padėti taškus fiksuotu atstumu išilgai objekto |

## Edit

| Komanda | Ką daro |
|---------|---------|
| [Move](./commands/move/) | Perkelia pasirinktus objektus į naują padėtį |
| [Copy](./commands/copy/) | Nukopijuoja pasirinktus objektus į naują padėtį |
| [Rotate](./commands/rotate/) | Pasuka pasirinktus objektus aplink bazinį tašką |
| [Mirror](./commands/mirror/) | Atspindi pasirinktus objektus per liniją |
| [Scale](./commands/scale/) | Keičia pasirinktų objektų mastelį aplink bazinį tašką |
| [Align](./commands/align/) | Perkelia, pasuka ir pasirinktinai keičia objektų mastelį taškų poromis |
| [Stretch](./commands/stretch/) | Perkelti pasirinkimo lango viduje esančius taškus, o likusius palikti vietoje |
| [Delete](./commands/delete/) | Pašalina pasirinktus objektus iš brėžinio |
| [Trim](./commands/trim/) | Apkerpa liniją, lanką, apskritimą, elipsę, laužtę ar splainą jų sankirtose |
| [Extend](./commands/extend/) | Pratęsia liniją, lanką, elipsę ar atvirą laužtę iki artimiausios ribos |
| [Offset](./commands/offset/) | Sukuria lygiagrečią objekto kopiją nurodytu atstumu |
| [Fillet](./commands/fillet/) | Suapvalina kampą tarp dviejų linijų, lankų, apskritimų ar polilinijos atkarpų liestiniu lanku |
| [Chamfer](./commands/chamfer/) | Nuskelia tiesų įstrižą kampą tarp dviejų linijų ar polilinijų |
| [Explode](./commands/explode/) | Išskaidykite poliliniją į linijas ir lankus, o bloką — į tai, ką jis braižo |
| [Clipboard Copy](./commands/clipboard-copy/) | Nukopijuoja pasirinkimą į sistemos iškarpinę |
| [Clipboard Paste](./commands/clipboard-paste/) | Įklijuoja objektus iš sistemos iškarpinės |
| [Undo](./commands/undo/) | Atšaukia paskutinį veiksmą |
| [Redo](./commands/redo/) | Pakartotinai atlieka paskutinį atšauktą veiksmą |
| [Array Grid](./commands/array-grid/) | Kartoja objektus stačiakampiame eilučių ir stulpelių tinklelyje |
| [Array Polar](./commands/array-polar/) | Pakartoti objektus aplink centro tašką |

## Annotate

| Komanda | Ką daro |
|---------|---------|
| [Text](./commands/text/) | Padeda teksto užrašą drobėje |
| [Leader](./commands/leader/) | Nubrėžia daugiašakės išnašos anotaciją su rodykle ir tekstu |
| [LeaderAdd](./commands/leader-add/) | Prideda papildomą šaką prie esamos daugiašakės išnašos |
| [LeaderRemove](./commands/leader-remove/) | Pašalina šaką iš esamos daugiašakės išnašos |
| [Dimension Linear](./commands/dim-linear/) | Prideda horizontalų ar vertikalų matmenį |
| [Dimension Aligned](./commands/dim-aligned/) | Prideda matmenį, sulygiuotą pagal du taškus |
| [Dimension Continue](./commands/dim-continue/) | Sugrandina naują matmenį nuo paskutinio |
| [Dimension Radius](./commands/dim-radius/) | Prideda spindulio matmenį apskritimui ar lankui |
| [Dimension Diameter](./commands/dim-diameter/) | Prideda skersmens matmenį apskritimui ar lankui |
| [Dimension Angular](./commands/dim-angular/) | Prideda kampinį matmenį dviem linijoms, lankui ar apskritimui |

## Layer

| Komanda | Ką daro |
|---------|---------|
| [LayerManager](./commands/layer-manager/) | Prideda sluoksnius ir redaguoja kiekvieno užšaldymą, užraktą, spausdinimą, spalvą, linijos storį ir linijos tipą |
| [LayerMakeCurrent](./commands/layer-make-current/) | Nustato dabartinį sluoksnį pagal spustelėto objekto sluoksnį |
| [LayerMatch](./commands/layer-match/) | Priskiria pasirinktus objektus šaltinio objekto sluoksniui |
| [LayerIsolate](./commands/layer-isolate/) | Užšaldo visus sluoksnius, išskyrus pasirinktų objektų sluoksnius |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Atšildo visus sluoksnius vienu žingsniu |
| [Isolate](./commands/isolate/) | Paslepia viską, išskyrus pasirinktus objektus |
| [Hide](./commands/hide/) | Paslepia pasirinktus objektus |
| [Unisolate](./commands/unisolate/) | Parodo viską, ką paslėpė Isolate ir Hide |

## Layouts

| Komanda | Ką daro |
|---------|---------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Sukuria vaizdo langą popieriaus makete pasirinkus du kampus |
| [ViewportCopy](./commands/viewport-copy/) | Dubliuoja vaizdo langą į naują padėtį |
| [PageManager](./commands/page-manager/) | Redaguoja maketo popieriaus dydį ir mastelį |

## Blokai

| Komanda | Ką daro |
|---------|---------|
| [Block Create](./commands/block-create/) | Sukurti bloką iš objektų |
| [Block Insert](./commands/block-insert/) | Padėti bloką, pasirinktą iš brėžinio blokų peržiūrų |

## Navigate

| Komanda | Ką daro |
|---------|---------|
| [Pan](./commands/pan/) | Spustelėkite ir tempkite, kad perstumtumėte vaizdą |
| [Zoom In](./commands/zoom-in/) | Priartina vaizdą |
| [Zoom Out](./commands/zoom-out/) | Nutolina vaizdą |
| [Fit](./commands/fit/) | Pritaiko visus objektus lange |
| [Object Snap Settings](./commands/object-snap-settings/) | Braižymo nustatymai: objektų pritraukimai, sekimas, tinklelis ir įvestis viename lange |
| [Parinktys](./commands/options/) | Tema, akcento spalva, švytėjimas užvedus, kalba ir DXF vienetas |
| [Help](./commands/help/) | Kontaktinis adresas ir techniniai duomenys, kurių reikia pranešant apie klaidą |

## Measure

| Komanda | Ką daro |
|---------|---------|
| [Measure](./commands/measure/) | Skaitykite atstumus, ilgius, kampus ir plotus aplink žymeklį |
| [Distance](./commands/distance/) | Išmatuoja atstumą tarp dviejų taškų |
| [Angle](./commands/angle/) | Išmatuoja kampą tarp trijų taškų |
| [Area](./commands/area/) | Išmatuoja daugiakampio plotą ir perimetrą |

## Styles

| Komanda | Ką daro |
|---------|---------|
| [Match Properties](./commands/match-properties/) | Nukopijuoja spalvą, sluoksnį ir kitas savybes iš vieno objekto kitiems |
| [Font Manager](./commands/font-manager/) | Naršo, pasirenka ir įkelia nuosavus TTF šriftus |
| [FontAdd](./commands/font-add/) | Įkelia nuosavą TTF šriftą tiesiai iš terminalo |
| [Hatch Manager](./commands/hatch-manager/) | Naršo brūkšniuotės raštų biblioteką ir įkelia .pat failus |
| [HatchAdd](./commands/hatch-add/) | Įkelia .pat raštų failą iš terminalo |
| [TextStyle](./commands/text-style/) | Kuria ir valdo įvardytus teksto stilius naujam Text |
| [LeaderStyle](./commands/leader-style/) | Kuria ir valdo įvardytus daugiašakių išnašų stilius |
| [MatmenųStilius](./commands/dimension-style/) | Kurti ir valdyti įvardytus stilius naujiems matmenims |

## File

| Komanda | Ką daro |
|---------|---------|
| [Import](./commands/import/) | Atveria DXF ar JSON brėžinio failą iš kompiuterio arba Google Drive |
| [New File](./commands/new-file/) | Pradeda naują tuščią brėžinį |
| [File Manager](./commands/file-manager/) | Naršo, pervadina ar ištrina naršyklėje išsaugotus brėžinius |
| [Print Manager](./commands/print-manager/) | Eksportuoja brėžinio sritį kaip vaizdą ar PDF |
| [Share](./commands/share/) | Sukuria nuorodą, atveriančią brėžinio kopiją, per Google Drive |
| [Export Manager](./commands/export-manager/) | Įrašo brėžinį kaip DXF ar JSON į kompiuterį arba Google Drive |
| [WipeStorage](./commands/wipestorage/) | Išvalo visus brėžinius iš naršyklės saugyklos |

## Atkūrimas

Jei programa strigsta kiekvieną kartą paleidžiant (pavyzdžiui, dirbant su itin didelėmis koordinatėmis), galite išvalyti visus vietoje saugomus duomenis pridėję `?resetKulmanLocalStorage` prie URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Tai ištrina viską iš naršyklės vietinės duomenų bazės ir atveria pavyzdinį brėžinį, su kuriuo programa paleidžiama. Parametras `?resetKulmanLocalStorage` pats automatiškai pašalinamas iš URL. Naudokite tai kaip paskutinę priemonę, kai [WipeStorage](./commands/wipestorage/) nepasiekiamas, nes programa visiškai neįsikelia.

## Kaip veikia komandos

Kiekviena komanda vadovaujasi tuo pačiu principu:

1. **Aktyvavimas** — spustelėkite įrankių juostos mygtuką arba įveskite komandos pavadinimą terminale ekrano apačioje.
2. **Sekite raginimą** — terminalas rodo, kokio įvedimo tikimasi toliau.
3. **Užbaigimas ar atšaukimas** — dauguma komandų baigiasi automatiškai po paskutinio įvedimo. Bet kada paspauskite **Escape**, kad atšauktumėte.

Įvedamos komandos priima ir įprastus trumpuosius slapyvardžius, pvz., `L` — Line, `C` — Circle, `TR` — Trim ir `X` — Explode.

## Objektų pasirinkimas

Kelios redagavimo komandos (Move, Copy, Rotate, Mirror, Scale, Delete) dalijasi ta pačia pasirinkimo elgsena:

- **Spustelėkite** objektą, kad jį pasirinktumėte ar panaikintumėte pasirinkimą.
- **Rėmelis į dešinę** (spustelėkite tuščią vietą, veskite iš kairės į dešinę ir spustelėkite dar kartą) griežtam pasirinkimui — pasirenkami tik objektai, visiškai esantys rėmelyje.
- **Rėmelis į kairę** (iš dešinės į kairę) kertančiam pasirinkimui — pasirenkamas kiekvienas objektas, kertantis rėmelį.
- Paspauskite **Enter** arba **Space**, kad patvirtintumėte pasirinkimą ir pereitumėte prie kito žingsnio.

Kai nevykdoma jokia komanda, galite žymėti ir **lasu**: paspauskite tuščią vietą ir vilkite aplink tai, ko norite. Nubrėžtas pagal laikrodžio rodyklę, jis paima tik tai, kas visiškai viduje; prieš laikrodžio rodyklę — ir tai, ką paliečia. Pagal numatytuosius nustatymus jis išjungtas: įjunkite jį valdymo juostos jungikliu **Lasso**.
