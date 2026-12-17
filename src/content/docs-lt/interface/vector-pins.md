---
title: "Objektų pritraukimo sekimas — pritraukimas prie linijų per prisegtus taškus"
description: Objektų pritraukimo sekimas leidžia prisegti prisitraukimo tašką užvedus žymeklį pusei sekundės, tada sekti žymeklį brūkšninėmis horizontaliomis ir vertikaliomis atskaitos linijomis per prisegtą tašką — sulygiuokite naują geometriją su esamais taškais be konstrukcinių linijų.
keywords: [vektoriniai smeigtukai, objektų prisitraukimo sekimas, atskaitos linijos, lygiavimo sekimas, prisitraukimo sekimas CAD, konstrukcinės linijos, kulmanlab]
group: interface
order: 2
---

# Objektų pritraukimo sekimas

**Objektų pritraukimo sekimas** yra braižymo priemonė, leidžianti sulygiuoti naują geometriją su esamais taškais nebraižant konstrukcinių linijų. Palaikykite žymeklį ant pritraukimo taško pusę sekundės, kad jį *prisegtumėte* — smeigtukas tada projektuoja nematomas horizontalias ir vertikalias atskaitos linijas, o žymeklis prie jų pritraukiamas, kai tik priartėja.

Funkciją valdo mygtukas **Objektų pritraukimo sekimas** (`OTRACK`) valdymo juostoje. Ji **pagal numatytuosius nustatymus įjungta**, o nustatymas išlieka tarp sesijų. Ji taip pat išvardyta grupėje **Sekimas** lange [Braižymo nustatymai](../../commands/object-snap-settings/).

## Taško prisegimas

1. Paleiskite komandą, kuri prašo taško — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/) ir taip toliau.
2. Perkelkite žymeklį ant esamos geometrijos prisitraukimo taško — galo, vidurio taško ar centro žymos.
3. **Palaikykite žymeklį nejudinamą 500 ms.** Ant žymės atsiranda žalias **pliusas** — taškas dabar prisegtas.
4. Kartokite, kad prisegtumėte tiek taškų, kiek reikia. Kiekvienas smeigtukas toliau projektuoja savo atskaitos linijas.

Prisegimas veikia ir už komandos ribų: užvedus žymeklį ant pasirinkto objekto **rankenėlės** ji prisegama taip pat. Vykdant komandą, prisegimui turi būti įjungtas **Objektų pritraukimas**, nes būtent jis uždeda žymeklį ant pritraukimo taškų.

## Sekimas atskaitos linijomis

Kiekvienas prisegtas taškas projektuoja dvi nematomas atskaitos linijas — vieną **horizontalią** ir vieną **vertikalią** — per tikslias savo koordinates. Judant žymekliui:

- Per **12 px** nuo smeigtuko vertikalios linijos žymeklis prie jos prisitraukia: per visą vaizdą per smeigtuką nubrėžiama brūkšninė akcento linija, o **X žymė** rodo prisitraukusią padėtį. Jūsų X koordinatė dabar yra *tiksliai* smeigtuko X.
- Tas pats taikoma horizontaliai linijai ir smeigtuko Y koordinatei.
- Arti vienos kiekvienos orientacijos linijos — net nuo **dviejų skirtingų smeigtukų** — žymeklis prisitraukia prie jų **sankirtos** ir rodomos abi brūkšninės linijos. Taip taškas padedamas tiksliai ties (smeigtuko A X, smeigtuko B Y).

```
                    ┆ (brūkšninė, smeigtuko ■ vertikali linija)
                    ┆
   ■ smeigtukas A ┄┄ ✕ ← žymeklis prisitraukė prie sankirtos:
                    ┆    X iš smeigtuko B, Y iš smeigtuko A
                    ┆
                    ■ smeigtukas B
```

Prisitraukusios koordinatės imamos tiesiai iš smeigtuko, todėl lygiavimas tikslus — jokio apvalinimo ar slankiojo kablelio paklaidų.

## Prisitraukimo pirmenybė

Geometrijos pritraukimai — galas, vidurio taškas, centras, sankirta, liestinė ir statmuo — **turi pirmenybę** prieš smeigtukų atskaitos linijas. Jei žymeklis arčiau taškinio pritraukimo nei atskaitos linijos, laimi taškinis pritraukimas. Smeigtukų sekimas užpildo tarpus tarp geometrijos ir niekada neužblokuoja pritraukimo prie pačios geometrijos.

## Derinimas su kampo užraktu

Objektų pritraukimo sekimas veikia kartu su kampo sekimu (**ANGL** jungiklis valdymo juostoje). Kai komanda užrakino žymeklį kampo sekimo spinduliui:

- Žymeklis lieka apribotas užrakinta kryptimi.
- Prisitraukimas prie smeigtukų pereina į **užrakinto spindulio ir smeigtukų atskaitos linijų sankirtų** taikymą (tik prieš spindulio pradžią).

Tai atsako į klausimus kaip *„kur 45° kryptis nuo mano paskutinio taško kerta to apskritimo centro aukštį?"* — užrakinkite kampą ir žymeklis įsikabina į sankirtos tašką. Prisitraukimas prie spindulio veikia komandose su kampo užrakinimu, pavyzdžiui, Line, Polyline, Arc, Circle, Move, Copy, Area, Leader ir ViewportCopy.

## Smeigtukų gyvavimo ciklas

Smeigtukai skirti dabartinei operacijai, o ne kaip nuolatinės žymos. Visi smeigtukai išvalomi, kai:

| Įvykis | Kodėl |
|--------|-------|
| Paleidžiama **nauja komanda** | Kiekviena operacija prasideda su švaria atskaitų aibe |
| Vykdoma komanda **baigiasi** | Jos atskaitų nebereikia |
| Paspaudžiamas **Escape** | Standartinė „atšaukti viską" elgsena |
| **Objektų pritraukimo sekimas** išjungiamas | Funkcijos išjungimas pašalina jos būseną |
| Perjungiama tarp **modelio ir popieriaus erdvės** | Smeigtukų koordinatės būdingos vienai erdvei |

Vienos komandos viduje galite prisegti, braižyti, vėl prisegti ir tęsti — smeigtukai išlieka po kiekvieno spustelėjimo daugiataškėje komandoje, pavyzdžiui, Polyline.

## Tipinė darbo eiga

Nubrėžkite liniją, kuri prasideda tiesiai po apskritimo centru:

1. Įveskite `line` (arba spustelėkite Line mygtuką).
2. Užveskite žymeklį ant apskritimo **centro žymos** pusei sekundės — ji tampa žaliu pliusu.
3. Perkelkite žymeklį žemyn: arti apskritimo vertikalės žymeklis užsirakina ant brūkšninės atskaitos linijos.
4. Spustelėkite — linija prasideda tiksliai ties apskritimo X koordinate.
5. Tęskite liniją kaip įprasta; smeigtukas lieka prieinamas kitiems taškams.

## Pastabos

- 500 ms palaikymas veikia ant geometrijos pritraukimo taškų, tokių kaip galai, vidurio taškai ir centrai, įskaitant nubraižytus komandos viduryje. Sankirtos, liestinės, statmens, artimiausio ar tinklelio pritraukimai neprisegami.
- Užvedimas ant jau prisegto taško nieko nedaro; atsegimo užvedimu nėra. Smeigtukus išvalykite paspausdami **Escape** arba išjungdami **Objektų pritraukimo sekimą**.
- Atskaitos linijų prisitraukimo atstumas yra tie patys 12 ekrano pikselių, naudojami įprastam taškiniam prisitraukimui, todėl pojūtis nuoseklus bet kokiu masteliu.
- Prisegti taškai žymimi žaliais pliusais. Kol žymeklis yra ant tokio, aplink pliusą rodomas pritraukimo kvadratas.
- Įjungus pritraukimą **Pratęsimas**, tiesi linija, kuri baigiasi prisegtame taške, tęsiasi už jo taškiniu tęsiniu, kuriuo gali sekti žymeklis.
