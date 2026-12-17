---
title: Circle komanda — apskritimai pagal centrą, 2 ar 3 taškus
description: Circle komanda nubrėžia apskritimą pagal centrą ir spindulį ar skersmenį, pagal du skersmens galus arba per tris taškus. Rankenėlėmis keičiamas dydis, o DXF faile jis saugomas kaip CIRCLE objektas.
keywords: [CAD circle komanda, apskritimo braižymas CAD, apskritimo spindulio įvedimas, apskritimo dydžio keitimas rankenėle, CIRCLE DXF objektas, dimradius apskritimas, kulmanlab]
group: shapes
order: 4
---

# Circle

Komanda `circle` nubrėžia apskritimą vienu iš keturių būdų; pradinis – centras ir spindulys. Spustelėjus centrą, spindulį galite nustatyti arba spustelėję antrą tašką drobėje, arba įvesdami tikslų skaičių — abi parinktys veikia tuo pačiu metu.

## Apskritimo braižymas

1. Terminale įveskite `circle` arba spustelėkite įrankių juostos mygtuką **Circle**.
2. **Spustelėkite centro tašką** arba įveskite `X,Y` ir paspauskite **Enter**, kad gautumėte tikslią koordinatę.
3. Nustatykite spindulį — arba:
   - **Spustelėkite bet kurį tašką** drobėje — atstumas nuo centro tampa spinduliu, arba
   - **Įveskite spindulį** ir paspauskite **Enter**, kad gautumėte tikslią reikšmę.

Apskritimas padedamas iškart ir komanda išeina.

```
  centras ●
          \  spindulio linijos peržiūra
           \
            ● ← spustelėkite čia arba įveskite skaičių
```

Spindulio fazėje gyva peržiūra rodo apskritimą dabartiniu žymeklio atstumu ir taip pat nubrėžia spindulio liniją nuo centro iki dabartinio taško.

## Centro koordinačių įvedimas

Užuot spustelėję, galite įvesti centro padėtį:

1. Įveskite X reikšmę.
2. Paspauskite `,` — terminalas parodo `[X], [Y{žymeklis}]`.
3. Įveskite Y reikšmę.
4. Paspauskite **Enter**, kad padėtumėte centrą ir pereitumėte prie spindulio įvedimo.

## Spindulio įvedimas

Padėjus centrą, iškart renkant kaupiama spindulio reikšmė:

| Klavišas | Veiksmas |
|----------|----------|
| `0`–`9`, `.` | Prideda skaitmenį prie spindulio reikšmės |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` | Padeda apskritimą įvestu spinduliu |

Sukaupta reikšmė rodoma terminalo raginime (po `Įveskite spindulį arba [Skersmuo (D)=išjungta]:`). Peržiūra atsinaujina rodydama įvestą spindulį, o žymeklis valdo spindulio linijos žymeklio kryptį.

## Kiti būdai nubraižyti apskritimą

| Būdas | Kaip | Tada nurodykite |
|---|---|---|
| Centras, spindulys | numatytasis | centrą, tada spindulį |
| Centras, skersmuo | spindulio raginime paspauskite `D` | centrą, tada skersmenį |
| 2 taškai | pirmame raginime įveskite `2P` | du skersmens galus |
| 3 taškai | pirmame raginime įveskite `3P` | tris apskritimo taškus |

Būdą galima pasirinkti ir per rodyklę ant mygtuko **Circle** arba nuspaudus ir laikant mygtuką. Komanda prasideda tuo būdu, kuriuo buvo nubraižytas paskutinis apskritimas, kol puslapis neįkeliamas iš naujo. Trys vienoje tiesėje esantys taškai apskritimo nesudaro, todėl trečiąjį galite nurodyti iš naujo. Parinkčių raidės priklauso nuo sąsajos kalbos.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `0`–`9`, `.`, `-` | Pradeda X koordinatės įvedimą (taškų nurodymas) arba spindulio skaitmenį (spindulio raginimas; be `-`) |
| `,` | Užrakina X ir pereina prie Y įvedimo (centro fazė) |
| `2P`, `3P` | Perjungia į 2 ar 3 taškų braižymo būdą (pirmas raginimas) |
| `D` | Leidžia nurodyti skersmenį vietoj spindulio (spindulio raginimas) |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` / `Space` | Patvirtina įvestą koordinatę ar spindulį |
| `Escape` | Atšaukia ir atstato |

## Redagavimas rankenėlėmis — spindulio keitimas

Pasirinktas apskritimas atskleidžia penkias rankenėles:

| Rankenėlė | Padėtis | Ką daro |
|-----------|---------|---------|
| **Center** | Centro taškas | Perkelia visą apskritimą; spindulys nekinta |
| **Left** | Kairiausias taškas (centras − spindulys) | Tempkite, kad nustatytumėte naują spindulį = atstumas iki centro |
| **Right** | Dešiniausias taškas (centras + spindulys) | Tempkite, kad nustatytumėte naują spindulį = atstumas iki centro |
| **Top** | Viršutinis taškas | Tempkite, kad nustatytumėte naują spindulį = atstumas iki centro |
| **Bottom** | Apatinis taškas | Tempkite, kad nustatytumėte naują spindulį = atstumas iki centro |

Visos keturios pagrindinės rankenėlės elgiasi vienodai — naujas spindulys lygus atstumui nuo centro iki tempimo vietos. Centras lieka nekintamas.

## Apskritimų pasirinkimas

| Metodas | Elgsena |
|---------|---------|
| **Spustelėjimas** | Pasirenka, jei spustelėjimas patenka šalia apskritimo linijos |
| **Tempimas į dešinę** (griežtas) | Visas apribojantis kvadratas (centras ± spindulys) turi būti rėmelio viduje |
| **Tempimas į kairę** (kertantis) | Apskritimą pasirenka bet kuri apskritimo linijos dalis, kertanti ar liečianti rėmelio ribą |

## Palaikomos redagavimo komandos

| Komanda | Kas nutinka apskritimui |
|---------|-------------------------|
| [Move](../move/) | Perkelia centrą; spindulys nekinta |
| [Copy](../copy/) | Sukuria identišką apskritimą naujame centre |
| [Rotate](../rotate/) | Pasuka centrą aplink bazinį tašką; spindulys nekinta |
| [Mirror](../mirror/) | Atspindi centrą per atspindžio ašį; spindulys nekinta |
| [Scale](../scale/) | Keičia centro padėties mastelį ir padaugina spindulį iš mastelio koeficiento |
| [Offset](../offset/) | Sukuria koncentrinį apskritimą didesniu ar mažesniu spinduliu |
| [Trim](../trim/) | Iškerpa apskritimo dalį tarp sankirtų ir palieka lanką |
| [Fillet](../fillet/) | Sujungia apskritimą su kitu objektu liestiniu lanku |
| [Delete](../delete/) | Pašalina apskritimą |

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
| Center X / Center Y | Centro taško koordinatės |
| Radius | Apskritimo spindulys brėžinio vienetais |

## Circle ir Arc — kada kurį naudoti

| | Circle | Arc |
|---|--------|-----|
| Apimtis | Pilni 360° | Dalinė — apibrėžta pradžios ir galo kampu |
| Kaip braižyti | Centras + spindulys | Trys taškai ant kreivės arba [kiti būdai](../arc/) |
| Įvedimas klaviatūra | Spindulys arba skersmuo | Kampas, stygos ilgis, spindulys ar kryptis, priklausomai nuo būdo |
| Dydžio keitimo rankenėlė | 4 pagrindiniai taškai | Pradžios ir galo taškai (kampas + spindulys) |
| Matmenų žymėjimas | Spindulys: [Dim Radius](../dim-radius/) · Skersmuo: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Geriausiai tinka | Pilnoms skylėms, varžtų apskritimams, apvaliems elementams | Suapvalinimams, dalinėms kreivėms, lenktiems keliams |

## DXF — CIRCLE objektas

Apskritimai DXF faile saugomi kaip `CIRCLE` objektai. Centro koordinatės, spindulys, spalva, sluoksnis, linijos tipas, linijos tipo mastelis ir linijos storis keliauja tam ir atgal be praradimų. Bet kuri su DXF suderinama programa juos skaito kaip standartinius apskritimus.
