---
title: "Export Manager — Sauke Zane a matsayin DXF ko JSON"
description: "Sauke zanen yanzu a matsayin DXF ko JSON, kana zaɓar nau'ikan abubuwa da salon da za su shiga. Dukansu suna ɗauke da geometry, rubutu, girma-girma, leader, hatch, solid da block references, tare da layers da linetypes."
keywords: [fitar da DXF, fitar da fayil na CAD, sauke DXF ta burauza, adana DXF ta kan layi, fitar da JSON CAD, fitarwar KulmanLab, sauke fayil na CAD, fitar da DXF, adana zane a fayil, sauke DXF]
group: file
order: 6
---

# Export Manager

Umarnin `SarrafaFitarwa` yana sauke zanen yanzu zuwa tsarin fayilolinka, a matsayin **DXF** don daidaituwa da sauran kayan aikin CAD ko **JSON** don ajiya cikakke a cikin KulmanLab CAD. Jerin zaɓi guda ɗaya ne ke yanke shawarar abin da zai shiga fayil ɗin.

## Yadda ake fitarwa

1. Danna maɓallin **Export** na kayan aiki (aikon sauke) a cikin panel na fayil, ko rubuta `SarrafaFitarwa` a tashar umarni.
2. Taga **Sarrafa fitarwa** tana buɗewa da jerin nau'ikan abubuwan zanen da jerin salonsa, kowane layi da akwatin zaɓi da adadi.
3. Cire alamar daga abin da ba ka so. Tun farko duk suna da alama.
4. Danna **Fitar da JSON** ko **Fitar da DXF**. Fayil ɗin yana saukowa cikin babban fayil ɗin saukewa kuma taga tana rufewa.

Danna `Escape` don rufe popup ɗin ba tare da fitarwa ba.

## Zaɓar abin da za a fitar

Jerin **Abu** yana da layi ga kowane nau'in da zanen yake ɗauke da shi a zahiri, daga cikin:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Jerin **Salo** yana da layuka uku: salon rubutu, salon leader da salon aunawa. Cire alamar ɗaya yana barin salonsa na asali kawai, kamar `Standard`, a fayil ɗin.

- **Zaɓi ɗaya yana yi wa tsari biyun aiki.** Abin da ka cire wa alama ana barinsa ko ka danna **Fitar da JSON** ko **Fitar da DXF**.
- **Akwatin zaɓi a kan taken jerin** yana sa ko cire alama ga dukkan jerin.
- **Adadin hoto ne na lokaci ɗaya.** Ana ɗauka lokacin buɗe taga. Rufe ka sake buɗewa domin sabuntawa.
- **Jerin Entity ya shafi model space ne.** Yana ƙirga kuma yana tace abubuwan model space kawai. Duk abin da aka zana a layout, ko cikin ma'anar block, yana shiga fayil ɗin ko me aka yi wa alama.
- **Ba a share komai ba.** Cire alama tana tsara fayil ɗin da aka fitar kawai; zanen kansa bai canza ba.

**Linear Dimensions** ya haɗa da ma'aunin madaidaici, na jeri da na ci gaba: nau'i ɗaya da umarni uku daban-daban ke ƙirƙira. Radius, diamita da kusurwa kowanne yana da layinsa.

Domin fayil ɗin yankewa, cire alamar Text, layukan ma'auni, Leaders da Hatches sannan ka danna **Fitar da DXF**, geometry na yankewa kaɗai zai rage a model space —  duba [shirya DXF domin yankewa da laser](/ha/blog/prepare-dxf-for-laser-cutting/).

## Zaɓen tsari

| Tsari | Ƙari | Mafi kyau don | Iyakoki |
|-------|------|----------------|---------|
| **JSON** *(na asali)* | `.json` | Ajiye aiki don sake buɗewa a KulmanLab CAD | Ba ya dacewa da sauran kayan aikin CAD |
| **DXF** | `.dxf` | Raba tare da FreeCAD, LibreCAD, da sauransu | Nawa ke tsira ya dogara ga manhajar da ta karɓa |

**Yaushe za a yi amfani da JSON:** duk lokacin da kake son ajiye cikakkiyar kwafin aikinka. JSON shine tsarin asali na KulmanLab kuma yana dawwamar da kowace entity daidai — ciki har da Dimensions, Leaders, Hatches, da duk bayanan Layer.

**Yaushe za a yi amfani da DXF:** lokacin da kake buƙatar mika zanen ga wani wanda ke amfani da wata manhajar CAD. Fayil ɗin da aka fitar yana amfani da tsarin DXF na AC1032 kuma ana iya buɗe shi a mafi yawan kayan aikin da suka dace da DXF.

## Abin da ake fitarwa a kowane tsari

### Fitar da JSON

Kowane nau'in entity yana ciki:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Dimensions (madaidaici, daidaitacce, ci gaba, radius, diameter, kusurwa)
- Leaders (multileaders)
- Hatches, ciki har da pattern, scale, angle, da origin nasu
- Layers da Linetypes
- Layout-layout da tagogin kallonsu, da salon rubutu, na jagora da na aunawa
- Solids da block references, tare da blocks da suke zanawa

### Fitar da DXF

Kowane nau'in entity yana ciki:

- Lines, Circles, Arcs, Ellipses, Polylines (ana fitar dasu a matsayin `LWPOLYLINE`), Splines, Points
- Text, ana rubuta shi a matsayin `MTEXT` tare da tsarin kowane sashe — font, tsayi, bold, italic, layin ƙasa, layin gogewa
- Dimensions (madaidaici, daidaitacce, ci gaba, radius, diameter, kusurwa), a matsayin abubuwan `DIMENSION` na yau da kullum
- Leaders, a matsayin `MULTILEADER`
- Hatches, ciki har da pattern, scale, angle, da origin nasu
- Layers da Linetypes
- Layouts, tare da sunayensu, girman takarda da tsarin shafuka, duk abin da aka zana a kan kowanne, da viewports ɗinsu tare da sikeli da kulle — don haka layout yana dawowa cikakke idan aka sake buɗe fayil ɗin
- Solids a matsayin `SOLID`, kuma block references a matsayin `INSERT` tare da ƙimar attributes ɗinsu; ana rubuta blocks ɗinsu a matsayin ma'anonin block

Ana rubuta fayil ɗin a matsayin DXF na AC1032, don haka zanen da aka fitar daga KulmanLab yana buɗewa a wasu kayan aikin da ke goyon bayan DXF tare da bayanansa cikakke, ba a matsayin siffofi kawai ba.

Abin da kowace manhajar da ta karɓa za ta yi da shi kuma ya bambanta — goyon bayan DXF ya sha bamban tsakanin kayan aiki, kuma tsohuwar na iya ƙyale abubuwan da sabuwar take karantawa. Idan dole zane ya zama iri ɗaya a ko'ina, [Print Manager](../print-manager/) yana ɗaukarsa a matsayin PDF ko hoto maimakon haka.

## Ma'aunin DXF

Jerin **Ma'aunin DXF** da ke ƙarƙashin jerukan yana faɗin raka'ar da fayil ɗin ke ayyanawa: **Milimita** (tsoho), **Santimita**, **Mita**, **Inci**, **Ƙafa** ko **Babu ma'auni**. Ana rubuta lambobin daidai kamar yadda aka zana; raka'ar da aka ayyana kaɗai ke canzawa, ita ce abin da na'urar yankan laser ko wani kayan aikin CAD ke karantawa don auna girman sashin. Jerin yana farawa daga layin **Raka'a** a cikin [Zaɓuɓɓuka](../options/) duk lokacin da Export Manager ya buɗe; raka'ar da aka zaɓa a nan ta wannan fitarwar ce kaɗai, kuma ta gaba tana farawa daga Zaɓuɓɓuka kuma.

## Sunan fayil ɗin da aka fitar

Ana sanya wa fayil ɗin da aka sauke suna bisa fayil ɗin zane na yanzu (misali `myplan.json`). Ƙarin yana canzawa don ya dace da tsarin da aka zaɓa. Zanen da ba a taɓa ba shi suna ba yana fita da sunan `drawing.dxf` ko `drawing.json`.

## Bambanci tsakanin Export Manager da Print Manager

| Fasali | Export Manager | Print Manager |
|--------|-----------------|-----------------|
| Fitarwa | Fayil na tushen vector (.dxf / .json) | Hoton raster (.png / .jpeg / .webp / .pdf) |
| Ana iya gyara a wasu kayan aiki | Eh (DXF) | A'a |
| Yana dawwamar da Layers & Linetypes | Eh | A'a (an rendar shi lebur) |
| Yana kama Dimensions & Leaders | Eh | Eh |

Yi amfani da **Export Manager** lokacin da kake buƙatar fayil da za a iya gyarawa. Yi amfani da [Print Manager](../print-manager/) lokacin da kake buƙatar hoton gani.

## Umarnin da suka shafi wannan

- [Import](../import/) — buɗe fayil na DXF ko JSON
- [Print Manager](../print-manager/) — fitar da canvas a matsayin hoton PNG, JPEG, WebP, ko PDF
- [File Manager](../file-manager/) — bincika zane-zanen da aka ajiye a cikin ajiyar burauza
