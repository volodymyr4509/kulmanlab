---
title: "Komanda MatmenųStilius — įvardytų matmenų stilių kūrimas ir valdymas"
description: "Kurkite CAD matmenų stilius rodyklėms, iškeltinėms linijoms, centro žymoms, tekstui, tikslumui, lygiavimui ir DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# MatmenųStilius

Komanda `DimensionStyle` atveria dialogą įvardytiems matmenų stiliams kurti, redaguoti, peržiūrėti ir pasirinkti. Kiekvienas naujas tiesinis, lygiagretus, spindulio, skersmens ar kampinis matmuo sukūrimo metu nukopijuoja *dabartinį* stilių. Esami matmenys su stiliumi gyvai nesusiejami.

## Matmenų stiliaus dialogo atvėrimas

- Terminale įveskite `DimensionStyle`, **arba**
- spustelėkite **Anotacijos** skydelio pavadinimą, kad atvertumėte jo nustatymus, tada mygtuką **Matmenų stilius**.

Sąraše kairėje yra visi matomi matmenų stiliai. Varnelė žymi dabartinį stilių. Spustelėkite stilių, kad jį redaguotumėte; pieštuku šalia pavadinimo jį pervadinsite.

## Linijos ir rodyklės

| Laukas | Ką valdo |
|---|---|
| Rodyklė 1 / Rodyklė 2 | Du rodyklių simboliai. Juos galima pasirinkti atskirai. |
| Rodyklės dydis | Rodyklės dydis brėžinio vienetais. |
| Iškeliamosios linijos atitraukimas | Tarpas tarp matuojamos geometrijos ir kiekvienos iškeliamosios linijos pradžios. |
| Iškeliamosios linijos iškyša | Atstumas, kiek kiekviena iškeliamoji linija tęsiasi už matmens linijos. |
| Centro žymė / Centro žymės dydis | `Nėra`, centrinė `Žymė` arba centro `Ašys` spindulio ir skersmens matmenims bei jų dydis. |

## Tekstas

| Laukas | Ką valdo |
|---|---|
| Teksto stilius | Vienkartinis greitas laukų Šriftas, Teksto aukštis, Pusjuodis, Kursyvas ir Tekstas rėmelyje užpildymas iš įvardyto [TextStyle](../text-style/). |
| Šriftas / Teksto aukštis | Naujų matmenų šriftas ir užrašo aukštis. |
| Pusjuodis / Kursyvas / Tekstas rėmelyje | Užrašo formatavimas ir pasirinktinis stačiakampis rėmelis. |
| Teksto tarpas | Tarpas tarp matmens linijos ir užrašo. |
| Teksto lygiuotė | Viena iš devynių padėčių aplink matmens liniją. |
| Tekstas lygiagretus matmeniui | Pasuka užrašą kartu su matmens linija, užuot laikęs jį horizontalų. |
| Vienetų formatas | Kaip rašomi ilgiai: Scientific, Decimal, Engineering, Architectural, Fractional ar System. |
| Tikslumas | Tiesinių, lygiagrečių, spindulio ir skersmens reikšmių tikslumas, rodomas taip, kaip jį rašo ilgio vienetų formatas. |
| Kampų vienetų formatas | Kaip rašomi kampai: Decimal Degrees, Deg/Min/Sec, Gradians ar Radians. |
| Kampų tikslumas | Kampinių reikšmių tikslumas, rodomas taip, kaip jį rašo kampų vienetų formatas. |

Teksto stilius yra greitas užpildymas, o ne gyvas ryšys. Pakeitus nukopijuotą lauką šaltinio teksto stilius nesikeičia, o vėlesni teksto stiliaus pakeitimai neatnaujina matmenų stiliaus.

Peržiūra naudoja tuos pačius braižymo modulius kaip ir drobė. Prieš išsaugodami perjunkite tiesinį, spindulio, skersmens ir kampinį pavyzdžius ir patikrinkite rodykles, centro žymes, teksto vietą, tikslumą ir rėmelius.

## Stilių kūrimas, pervadinimas ir trynimas

- **Dubliuoti** nukopijuoja pasirinktą stilių kitu laisvu pavadinimu (`DimStyle1`, `DimStyle2`, …).
- Pervadinkite pieštuku stiliaus eilutėje. `Standard` pervadinti negalima.
- **Ištrinti** pašalina pasirinktą stilių tik tada, kai jis nėra nei `Standard`, nei dabartinis.

Pavadinimai negali būti tušti, turi būti unikalūs net tarp paslėptų stilių ir tinkami DXF. Pavadinimai su `` < > / \ " : ; ? * | , = ` `` atmetami, o **Gerai** lieka išjungtas, kol kiekvieno matomo stiliaus pavadinimas netampa tinkamas.

Iš DXF importuoti anotaciniai stiliai paslėpti, nes anotacinis mastelis dar nebraižomas. Jų įrašai lieka brėžinyje ir išsaugomi eksportuojant.

## Dabartinio stiliaus nustatymas

**Padaryti dabartiniu** padaro pasirinktą stilių numatytuoju būsimiems matmenims. Išskleidžiamasis sąrašas šalia **Matmenų stilius** Anotacijos skydelio nustatymuose leidžia tą patį neatveriant dialogo.

Matmenų stilius nukopijuojamas sukūrimo metu. Redaguojant, pervadinant ar ištrinant šaltinio stilių esami matmenys nesikeičia. [Dimension Continue](../dim-continue/) didžiąją dalį išvaizdos perima iš bazinio matmens.

## Pakeitimų išsaugojimas

Atšaukimo nėra: pakeitimai išsaugomi dirbant — kai perjungiate stilius, dubliuojate, ištrinate, nustatote dabartinį stilių ar uždarote dialogą. **Gerai**, mygtukas **✕**, spustelėjimas ant užtemdyto fono ir `Escape` visi jį uždaro ir išsaugo pakeitimus. Kol bent vieno stiliaus pavadinimas netinkamas, niekas neišsaugoma, todėl ištaisykite jį prieš uždarydami.

## DXF suderinamumas

KulmanLab importuoja ir eksportuoja įvardytus `DIMSTYLE` lentelės įrašus, įskaitant atskiras rodykles, rodyklės dydį, iškeliamųjų linijų atitraukimą ir iškyšą, teksto aukštį ir tarpą, teksto prijungimą ir lygiuotę, ilgių ir kampų vienetų formatą ir tikslumą, centro žymės tipą ir dydį, rėmelius, teksto stiliaus nuorodas ir anotacinę vėliavėlę. Importuojant DXF, atskiro objekto `DSTYLE` pakeitimai turi pirmenybę prieš įvardytą stilių. Šriftas, pusjuodis ir kursyvas nėra `DIMSTYLE` laukai: jie grįžta tik per susietą teksto stilių, kitą nei `Standard`, kuris juos atitinka.

Eksportuojant susieti `STYLE` įrašai naudoja kintamą aukštį (`40 = 0`), o paskutinį naudotą aukštį saugo grupėje `42`. Taip fiksuotas teksto stiliaus aukštis kitose CAD programose nepakeičia paties matmenų stiliaus teksto aukščio.

## Susijusios komandos

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
