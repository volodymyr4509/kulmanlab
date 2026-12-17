---
title: Hatch Manager komanda — .pat raštų naršymas ir įkėlimas
description: Hatch Manager komanda atveria dialogą brūkšniuotės raštams naršyti su gyva pavyzdžio peržiūra ir nuosavų .pat raštų failų įkėlimui. Įkelti raštai išsaugomi naršyklėje ir uždengia to paties pavadinimo įtaisytuosius raštus.
keywords: [brūkšniuočių tvarkytuvė, nuosavas brūkšniuotės raštas CAD, pat failo įkėlimas, acad.pat, brūkšniuotės raštų biblioteka, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Komanda `HatchManager` atveria dialogą brūkšniuotės raštams naršyti su gyva pavyzdžio peržiūra ir nuosavų `.pat` raštų failų įkėlimui, naudojamų su [Hatch](../hatch/).

## Hatch Manager atvėrimas

Terminale įveskite `HatchManager` arba spustelėkite **Brūkšniuočių tvarkytuvė** raštų pasirinkiklio apačioje. Tai atskira nuo raštų pasirinkiklio, kuris atsidaro spustelėjus brūkšniuotės lauką **Pattern** — pasirinkiklis parenka raštą vienai brūkšniuotei, o Hatch Manager yra vieta, kur pridedate ar šalinate `.pat` failus.

## Raštų grupės

| Grupė | Turinys |
|-------|---------|
| **User** | Raštai, kuriuos pridėjote iš `.pat` failų, išvardyti pagal pavadinimą (rodoma tik kai bent vieną pridėjote) |
| **Standard** | `SOLID` plius šio brėžinio paties raštų lentelė — kiekvienas naujas brėžinys prasideda su ta pačia įtaisytąja biblioteka, kaip ir jo sluoksniai bei linijų tipai |

Spustelėkite bet kurį sąrašo raštą (arba naudokite `↑`/`↓`), kad peržiūrėtumėte jį dešinėje — pavyzdys nupieštas tuo pačiu kodu, kuriuo drobė užpildo, todėl tai tiksliai tai, ką rodys brėžinys, plius rašto pavadinimas, aprašymas ir linijų skaičius.

## Nuosavo raštų failo įkėlimas

1. Spustelėkite **Pridėti .pat brūkšniuotės failą** dialogo apačioje.
2. Pasirinkite `.pat` failą — standartinį brūkšniuotės raštų formatą. Vienas failas paprastai apibrėžia daug įvardytų raštų vienu metu; visi jie pasirodo kaip atskiri įrašai grupėje **User**, išvardyti pagal pavadinimą. Pats failas nesaugomas.
3. Raštai išsaugomi naršyklėje visam laikui (IndexedDB) ir automatiškai įkeliami kitą kartą atvėrus KulmanLab CAD.

Įkėlus failą, apibrėžiantį raštą tuo pačiu pavadinimu kaip įtaisytasis, numatytasis **uždengiamas** — tai palaikomas būdas gauti autoritetingus raštų apibrėžimus: įkelkite tikrą `acad.pat` ir jo ANSI31 bei kitų standartinių pavadinimų versijos perima iš KulmanLab aproksimacijų.

Jei brėžinys nurodo rašto pavadinimą, kurio nėra jūsų bibliotekoje — importuotą iš DXF, naudojusio raštą iš `acad.pat`, kurio neįkėlėte — brūkšniuotė vis tiek atvaizduojama, naudojant `ANSI31` kaip pakaitą, užuot grįžusi prie plokščio užpildo be rašto.

## Rašto pašalinimas

Spustelėkite **×** šalia rašto grupėje **User**, kad jį pašalintumėte. Kiekvienas raštas šalinamas atskirai. Jį naudojanti brūkšniuotė grįžta prie `ANSI31`, nebent brėžinys turi įtaisytąjį to paties pavadinimo raštą. Įtaisytųjų **Standard** raštų pašalinti negalima.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `↑` / `↓` | Perkelia pasirinkimą aukštyn ar žemyn raštų sąraše |
| `Escape` | Uždaro Hatch Manager |

## Susijusios komandos

- [Hatch](../hatch/) — užpildo pasirinktą sritį raštu, paskutinį kartą pasirinktu raštų pasirinkiklyje
- [Font Manager](../font-manager/) — tas pats įkėlimo/naršymo principas, tik nuosavų šriftų, o ne brūkšniuotės raštų
