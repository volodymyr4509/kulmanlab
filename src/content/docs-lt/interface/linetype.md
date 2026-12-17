---
title: "Linijos tipo pasirinkiklis — brūkšnių raštų valdymas"
description: Linijos tipo pasirinkiklis KulmanLab CAD įrankių juostoje nustato brūkšnių raštą, taikomą visiems naujai nubraižytiems objektams. Palaiko visus linijų tipus, įkeltus iš dabartinio DXF failo, plius įtaisytuosius linijų tipus, From Layer (ByLayer) ir Continuous.
keywords: [CAD linijos tipas, brūkšnių raštas, brūkšninė linija, DXF linijos tipas, ByLayer linijos tipas, kulmanlab]
group: interface
order: 4
---

# Linetype

Įrankių juostoje esantis **linetype** ženkliukas valdo brūkšnių raštą, priskiriamą kiekvienam naujam nubraižytam objektui. Spustelėkite jį, kad atvertumėte išskleidžiamąjį pasirinkiklį.

## Parinktys

| Reikšmė | Reikšmė |
|---------|---------|
| **From Layer** | Objektas paveldi linijos tipą, apibrėžtą jo sluoksnyje. DXF rodoma kaip `ByLayer`. |
| **Continuous** | Vientisa nepertraukiama linija — be brūkšnių rašto. |
| **Įvardyti linijų tipai** | Bet kuris brūkšninis brėžinio linijos tipas (pvz., `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Išskleidžiamajame meniu rodoma kiekvieno rašto gyva peržiūra ir jo apibrėžimo eilutė. |

## Kaip taikoma

Pasirinktas linijos tipas taikomas kiekvienam po pakeitimo sukurtam objektui. Jis nekeičia esamų objektų atgaline data.

Norėdami pakeisti esamų objektų linijos tipą, pasirinkite juos ir redaguokite lauką **Linetype** savybių skydelyje arba naudokite [MatchProperties](../../commands/match-properties/), kad nukopijuotumėte iš kito objekto.

## Linijos tipo mastelis

Kiekvienas objektas taip pat turi savybę **Linetype Scale** (numatytoji `1`). Brūkšnių raštas dauginamas iš šio koeficiento. Reikšmė `2` padaro brūkšnius dvigubai ilgesnius; `0.5` — perpus trumpesnius. Redaguokite ją savybių skydelyje pasirinkę objektą.

## Prieinami linijų tipai

Išskleidžiamajame meniu išvardyti dabartinio brėžinio linijų tipai. Naujame brėžinyje jau yra standartinis rinkinys — nuo `ACAD_ISO02W100` iki `ACAD_ISO15W100`, taip pat `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` ir `PHANTOM` su `2` ir `X2` dydžiais. Importavus DXF, pirmiausia rodomi jo `LTYPE` lentelės linijų tipai, po jų — standartiniai, kurių faile nėra.

Jei reikia linijos tipo, kurio nėra sąraše, importuokite DXF failą, kuriame jis yra — tada jis atsiras to brėžinio pasirinkiklyje.

## DXF suderinamumas

Linijų tipų pavadinimai saugomi kaip eilutės objektų įrašuose. `ByLayer` ir `ByBlock` yra standartinės DXF vietos rezervavimo reikšmės. Įvardyti linijų tipai ir jų brūkšnių, tarpų bei taškų raštai eksportuojant išsaugomi. Į sudėtinį linijos tipą įterptos figūros ar tekstas neišsaugomi.
