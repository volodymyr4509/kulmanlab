---
title: "Arc komanda — lankų braižymas per tris taškus"
description: Arc komanda nubrėžia apskritimo lanką per tris taškus arba dar devyniais būdais pagal pradžią, centrą, pabaigą, kampą, ilgį, kryptį ar spindulį. Pradžios ir galo rankenėlės leidžia po padėjimo nutempti lanko galus. Pilnas DXF keitimasis kaip ARC objektai.
keywords: [CAD arc komanda, trijų taškų lankas CAD, apibrėžtinio apskritimo lankas, lanko braižymas CAD, ARC DXF objektas, lanko redagavimas rankenėlėmis, kulmanlab]
group: shapes
order: 5
---

# Arc

Pagal numatytuosius nustatymus komanda `arc` nubrėžia apskritimo lanką per tris jūsų spustelėtus taškus. Toks lankas apskaičiuojamas kaip vienintelis apibrėžtinis apskritimas, einantis per visus tris taškus — nereikia tiesiogiai nurodyti centro ar spindulio. Lankas eina nuo pirmo spustelėjimo iki trečio, praeidamas per antrą.

## Lanko braižymas

1. Terminale įveskite `arc` arba spustelėkite įrankių juostos mygtuką **Arc**.
2. **Spustelėkite pirmą tašką** — vieną lanko galą. Arba įveskite `X,Y` ir paspauskite **Enter**, kad gautumėte tikslią koordinatę.
3. **Spustelėkite antrą tašką** — tašką, per kurį lankas turi praeiti (valdo kreivumą ir kryptį). Koordinačių įvedimas veikia ir čia.
4. **Spustelėkite trečią tašką** — kitą lanko galą. Lankas padedamas ir komanda išeina. Koordinačių įvedimas veikia ir čia.

```
           ● (2-as spustelėjimas — taškas ant kreivės)
          / \
         /   \
        ●     ●
     1-as       3-ias
```

Linijos peržiūra jungia pirmus du spustelėjimus, kol dedate trečią. Nuo antro spustelėjimo gyva lanko peržiūra seka žymeklį.

> **Kolinearūs taškai**: jei visi trys taškai guli ant vienos tiesės, lanko apskaičiuoti neįmanoma ir objektas nepadedamas, o komanda baigiasi. Paleiskite `arc` iš naujo su antruoju tašku ne ant tiesės.

## Kiti būdai nubraižyti lanką

Rodyklė ant mygtuko **Arc** (arba nuspaustas ir laikomas mygtukas) išvardija visus būdus su piktograma kiekvienam: 3 taškai; Pradžia, centras, pabaiga / kampas / ilgis; Pradžia, pabaiga, kampas / kryptis / spindulys; ir Centras, pradžia, pabaiga / kampas / ilgis. Pasirinkus būdą, lankas pradedamas tuo būdu, o mygtukas tada jį rodo. Komanda prasideda tuo būdu, kuriuo buvo nubraižytas paskutinis lankas, kol puslapis neįkeliamas iš naujo.

Numatytasis būdas – trys taškai. Kai kuriuose raginimuose terminalas rodo parinktis laužtiniuose skliaustuose, pavyzdžiui, `[Centras=išjungta]` — įveskite parinkties raidę, kad ją įjungtumėte (`[Centras=įjungta]`), ir dar kartą, kad išjungtumėte. Jas derinant lanką galima nubraižyti dar šešiais būdais:

| Būdas | Įjungti | Paskutinis žingsnis |
|---|---|---|
| Pradžia, centras, pabaiga | `C` | galinis taškas |
| Pradžia, centras, kampas | `C`, `K` | kampas |
| Pradžia, centras, ilgis | `C`, `I` | stygos ilgis |
| Pradžia, pabaiga, kampas | `P` | kampas |
| Pradžia, pabaiga, kryptis | `P`, `K` | liestinės kryptis |
| Pradžia, pabaiga, spindulys | `P`, `S` | spindulys |

- Paskutiniame kiekvieno būdo žingsnyje, išskyrus „Pradžia, centras, pabaiga“, įveskite skaičių ir paspauskite **Enter** arba **Space**, arba pajudinkite žymeklį ir spustelėkite — žymeklis nuskaitomas kaip tas skaičius (kryptis kampui ar liestinės krypčiai, atstumas stygos ilgiui ar spinduliui).
- Teigiamas kampas eina nuo pradžios prieš laikrodžio rodyklę, neigiamas – pagal. 0° kampas ar pilni apsisukimai lanko nesukuria, ir terminalas tai pasako.
- Teigiamas stygos ilgis ar spindulys renkasi trumpesnį kelią, neigiamas – ilgesnį. Už skersmenį ilgesnė styga ar už pusę stygos mažesnis spindulys atmetamas, o terminalas nurodo ribą.
- „Pradžia, centras, pabaiga“ naudoja tik galinio taško kryptį nuo centro: lankas eina nuo pradžios prieš laikrodžio rodyklę ten, kur ta kryptis kerta apskritimą. Liestinės kryptis – kryptis laipsniais nuo X ašies, kuria lankas palieka savo pradžią.
- Norėdami pasirinkti centrą prieš pradžios tašką, pačiame pirmame raginime įveskite `C`.
- Parinkčių raidės priklauso nuo sąsajos kalbos.

## Koordinačių įvedimas

Bet kuriame iš trijų žingsnių vietoj spustelėjimo galite įvesti tikslią padėtį:

1. Įveskite X reikšmę.
2. Paspauskite `,` — terminalas parodo `[X], [Y{žymeklis}]`.
3. Įveskite Y reikšmę.
4. Paspauskite **Enter**, kad padėtumėte tašką.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `0`–`9`, `.`, `-` | Pradeda X koordinatės įvedimą arba įveda skaičių paskutiniame žingsnyje, kuris jo prašo |
| `,` | Užrakina X ir pereina prie Y įvedimo |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` / `Space` | Patvirtina įvestą koordinatę ar skaičių |
| `C` `P` `K` `I` `S` | Parinkties įjungimas ar išjungimas: `C` Centras, `P` Pabaiga, `K` Kampas arba Kryptis, `I` Ilgis, `S` Spindulys |
| `Escape` | Atmeta visus padėtus taškus ir išeina |

## Redagavimas rankenėlėmis — galų ir spindulio koregavimas

Pasirinktas lankas atskleidžia tris rankenėles:

| Rankenėlė | Padėtis | Ką daro |
|-----------|---------|---------|
| **Center** | Apibrėžtinio apskritimo geometrinis centras | Perkelia visą lanką; spindulys ir kampai nekinta |
| **Start** | Galas ties pradžios kampu | Tempkite, kad nustatytumėte naują pradžios kampą ir spindulį |
| **End** | Galas ties pabaigos kampu | Tempkite, kad nustatytumėte naują pabaigos kampą ir spindulį |

Tempiant pradžios ar galo rankenėlę, ji perkeliama į tempimo vietą ir iš naujos padėties centro atžvilgiu perskaičiuojamas ir kampas, ir spindulys. Centras ir priešingo galo kampas nesikeičia, todėl priešingas galas pasislenka į vidų arba išorę pagal naują spindulį.

## Lankų pasirinkimas

| Metodas | Elgsena |
|---------|---------|
| **Spustelėjimas** | Pasirenka, jei spustelėjimas patenka šalia lanko kreivės (ne stygos) |
| **Tempimas į dešinę** (griežtas) | Visi išilgai lanko paskirstyti mėginių taškai turi būti rėmelio viduje |
| **Tempimas į kairę** (kertantis) | Pasirenka, jei bet kuri lanko dalis patenka į rėmelį arba jį kerta |

## Palaikomos redagavimo komandos

| Komanda | Kas nutinka lankui |
|---------|--------------------|
| [Move](../move/) | Perkelia centrą; spindulys ir kampai nekinta |
| [Copy](../copy/) | Sukuria identišką lanką naujoje vietoje |
| [Rotate](../rotate/) | Pasuka centrą ir pastumia pradžios/galo kampus pasukimo dydžiu |
| [Mirror](../mirror/) | Atspindi centrą ir apverčia pradžios/galo kampus per atspindžio ašį |
| [Scale](../scale/) | Keičia centro padėties mastelį ir padaugina spindulį iš mastelio koeficiento |
| [Offset](../offset/) | Sukuria koncentrinį lanką didesniu ar mažesniu spinduliu, tas pats kampinis plotis |
| [Trim](../trim/) | Iškerpa lanko dalį ties sankirtomis |
| [Extend](../extend/) | Pratęsia galą išilgai jo apskritimo iki ribos |
| [Fillet](../fillet/) | Sujungia lanką su kitu objektu liestiniu lanku |
| [Delete](../delete/) | Pašalina lanką |

## Savybės

**Bendrosios**

| Savybė | Numatyta | Reikšmė |
|--------|----------|---------|
| Color | 256 (ByLayer) | ACI spalvos indeksas |
| Layer | `0` | Sluoksnio priskyrimas |
| Linetype | ByLayer | Įvardytas linijos tipo raštas |
| Linetype Scale | 1 | Linijos tipo rašto mastelio daugiklis |
| Lineweight | ByLayer | Linijos storis ekrane ir spausdinant |

**Geometrija**

| Savybė | Reikšmė |
|--------|---------|
| Center X / Center Y | Apibrėžtinio apskritimo centras |
| Radius | Apibrėžtinio apskritimo spindulys |
| Start Angle | Kampas laipsniais, kur prasideda lankas (matuojamas nuo teigiamos X ašies) |
| End Angle | Kampas laipsniais, kur baigiasi lankas |

## Arc ir Circle — kada kurį naudoti

| | Arc | Circle |
|---|-----|--------|
| Apimtis | Dalinė — nuo pirmo iki trečio spustelėjimo | Pilni 360° |
| Įvedimo būdas | Trys taškai ant kreivės | Centras + spindulys (spustelėjimas ar įvedimas) |
| Įvedimas klaviatūra | X,Y taškams; kai kuriais būdais – kampas, stygos ilgis, spindulys ar kryptis | Spindulys arba skersmuo |
| Dydžio keitimas po padėjimo | Tempkite pradžios/galo rankenėles | Tempkite bet kurią pagrindinę rankenėlę |
| Geriausiai tinka | Suapvalinimams, užapvalintiems kampams, lenktiems keliams | Pilnoms skylėms, apvaliems elementams |

## DXF — ARC objektas

Lankai DXF faile saugomi kaip `ARC` objektai, išsaugant centro koordinates, spindulį, pradžios kampą ir galo kampą. Visos savybės — įskaitant spalvą, sluoksnį, linijos tipą, linijos tipo mastelį ir linijos storį — keliauja tam ir atgal be praradimų. Bet kuri su DXF suderinama programa (LibreCAD, FreeCAD ir kt.) juos skaito kaip standartinius lankus.
