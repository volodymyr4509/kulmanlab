---
title: Hatch Manager Command — Mag-browse at Mag-upload ng .pat Patterns
description: Binubuksan ng Hatch Manager command ang dialog para mag-browse ng mga hatch pattern na may live na swatch preview, at mag-upload ng sarili mong .pat file. Sine-save sa browser ang mga na-upload na pattern at tinatabunan ang mga built-in na may parehong pangalan.
keywords: [hatch manager, custom hatch pattern CAD, mag-upload ng pat file, acad.pat, hatch pattern library, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Ang `TagapamahalaNgPadron` command ay nagbubukas ng dialog para mag-browse ng hatch patterns na may live swatch preview, at para mag-upload ng sarili mong `.pat` pattern files na gagamitin sa [Hatch](../hatch/).

## Pagbukas ng Hatch Manager

I-type ang `TagapamahalaNgPadron` sa terminal, o i-click ang **Tagapamahala ng padron** sa ibaba ng pattern picker. Hiwalay ito sa pattern picker na bumubukas kapag na-click mo ang **Padron** chip ng isang hatch — pumipili ang picker ng pattern para sa isang hatch, at sa Hatch Manager ka nagdaragdag o nagtatanggal ng mga `.pat` file.

## Mga Grupo ng Pattern

| Grupo | Nilalaman |
|-------|-----------|
| **User** | Mga pattern na idinagdag mo mula sa mga `.pat` file, nakalista ayon sa pangalan (ipinapakita lamang kapag nakapagdagdag ka na ng isa) |
| **Standard** | `SOLID` kasama ang sariling pattern table ng drawing na ito — bawat bagong drawing ay nagsisimula sa parehong built-in na library, katulad ng mga layer at linetype nito |

I-click ang anumang pattern sa listahan (o gamitin ang `↑`/`↓`) para i-preview ito sa kanan — isang swatch na iginuhit gamit ang parehong code na kinaka-fill-an ng canvas, kaya eksakto itong ipapakita ng drawing, kasama ang pangalan, deskripsyon, at bilang ng linya ng pattern.

## Pag-upload ng Custom na Pattern File

1. I-click ang **Magdagdag ng .pat file** sa footer ng dialog.
2. Pumili ng `.pat` file — ang standard na hatch pattern format. Madalas na tinutukoy ng iisang file ang maraming pinangalanang pattern nang sabay-sabay; lahat ng ito ay lumalabas bilang magkakahiwalay na entry sa grupong **User**, nakalista ayon sa pangalan. Hindi iniingatan ang file mismo.
3. Permanenteng naka-save sa browser (IndexedDB) ang mga pattern at awtomatikong nire-reload sa susunod na buksan mo ang KulmanLab CAD.

Ang pag-upload ng file na may pattern na kapangalan ng built-in ay **tumatabon** sa default — ito ang suportadong paraan para makuha ang mga awtoritatibong depinisyon ng pattern: mag-upload ng tunay na `acad.pat` at papalit ang mga bersyon nito ng ANSI31 at iba pang karaniwang pangalan sa mga sariling pagtatantya ng KulmanLab.

Kung ang isang drawing ay tumutukoy sa isang pangalan ng pattern na wala sa library mo — na-import mula sa isang DXF na gumamit ng pattern mula sa isang `acad.pat` na hindi mo na-upload — nagre-render pa rin ang hatch, gamit ang `ANSI31` bilang panghalili, sa halip na bumalik sa isang patag, walang-pattern na fill.

## Pag-alis ng pattern

I-click ang **×** sa tabi ng pattern sa grupong **User** para alisin ito. Hiwalay na inaalis ang bawat pattern. Anumang hatch na gumagamit nito ay babalik sa `ANSI31`, maliban kung may built-in na pattern ang guhit na kapareho ang pangalan. Hindi puwedeng alisin ang mga built-in na **Standard** pattern.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `↑` / `↓` | Ilipat ang seleksyon paitaas o pababa sa listahan ng pattern |
| `Escape` | Isara ang Hatch Manager |

## Mga Kaugnay na Command

- [Hatch](../hatch/) — pinupunan ang piniling lugar gamit ang huling pinili sa pattern picker
- [Font Manager](../font-manager/) — ang parehong upload/browse na pattern, para sa custom fonts sa halip na hatch patterns
