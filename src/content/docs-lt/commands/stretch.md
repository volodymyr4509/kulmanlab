---
title: "Komanda Stretch — perkelkite dalį figūros, o likusią palikite vietoje"
description: "Komanda Stretch perkelia tuos pasirinktų objektų taškus, kurie yra pasirinkimo lango viduje, o kitus palieka, todėl linija, polilinija, stačiakampis, lankas, splainas ar brūkšniuotė pakeičia formą."
keywords: ["CAD ištempimo komanda", "ištempti objektus CAD", "kertančio lango ištempimas", "ištempti polilinijos viršūnes", "praplatinti stačiakampį CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Komanda `Ištempti` perkelia tuos pasirinktų objektų taškus, kurie yra **lango, kuriuo juos pasirinkote, viduje**, o likusius palieka vietoje. Naudokite ją daliai pailginti, stačiakampiui praplatinti ar vienam brėžinio galui pastumti jo neperbraižant.

## Objektų ištempimas

1. Terminale įveskite `Ištempti` (arba tik `s`) arba pasirinkite **Stretch** iš skydelio Edit išskleidžiamojo meniu.
2. **Pasirinkite į kairę tempiamu langu** (kertantis pasirinkimas) aplink taškus, kuriuos norite perkelti. Galite pridėti daugiau langų; patvirtinkite paspausdami **Enter** arba **Space**.
3. **Spustelėkite bazinį tašką** arba įveskite `X,Y` ir paspauskite **Enter**.
4. **Spustelėkite paskirtį**. Langų viduje esantys taškai pasislenka atstumu nuo bazinio taško iki paskirties, o peržiūra parodo rezultatą prieš spustelint.

Visas lango viduje esantis objektas perkeliamas ištisai, kaip su [Move](../move/). Taip pat ir spustelėjimu pasirinktas objektas. Norint pakeisti formą, langas turi apimti dalį jos taškų, o kitus palikti išorėje.

## Pirmiausia pasirinkimas

Jei pasirinksite objektus langu ar lasu ir tada paleisite `Ištempti`, komanda panaudos tas sritis ir iškart pereis prie bazinio taško. Jei pasirinkime yra kas nors, ko nepaaiškina joks langas ar spustelėjimas — po Select All arba po redagavimo, — pasirinkimas išvalomas ir paprašoma pasirinkti iš naujo.

## Kas perkeliama

| Objektas | Ką daro Stretch |
|----------|-------------------|
| [Line](../line/) | Perkelia kiekvieną viduje esantį galą |
| [Polyline](../polyline/) ir [Rectangle](../rectangle/) | Perkelia viduje esančias viršūnes; lankiniai segmentai išlaiko išgaubimą, todėl segmentas tarp perkeltos ir neperkeltos viršūnės pakeičia formą |
| [Arc](../arc/) ir elipsiniai lankai | Kai viduje vienas galas, perkelia jį ir išlaiko kampą, kuriuo lankas pasisuka; kai abu — perkelia visą lanką. Elipsinis lankas taip pat išlaiko ašių kryptį ir santykį |
| Splainai | Perkelia viduje esančius pritaikymo taškus arba valdymo taškus, jei splainas neturi pritaikymo taškų |
| Vientisi užpildai | Perkelia viduje esančius kampus |
| [Hatch](../hatch/) | Perkelia viduje esančius ribos kampus arba seka kartu su juo ištemptas figūras — žr. žemiau |
| [Circle](../circle/) ir pilna [Ellipse](../ellipse/) | Perkeliami ištisai, kai centras viduje |
| [Text](../text/), [Point](../point/) ir blokų nuorodos | Perkeliami ištisai, kai įterpimo taškas viduje |
| [Tiesiniai](../dim-linear/) ir [lygiagretūs](../dim-aligned/) matmenys | Perkelia viduje esančius matuojamus taškus ir parodo naują reikšmę. Matmens linija pasislenka, kai vienas jos galas yra viduje. Už lango likęs tekstas išlaiko vietą linijos vidurio atžvilgiu |
| [Spindulio](../dim-radius/), [skersmens](../dim-diameter/) ir [kampiniai](../dim-angular/) matmenys | Perkelia kiekvieną viduje esantį apibrėžiantį tašką ir tekstą ir matuoja iš naujo |
| [Leaders](../leader/) | Perkelia viduje esančius rodyklių galus. Tekstas ir jo lentynėlė perkeliami kartu, kai bent vienas jų yra viduje |

## Brūkšniuotės ištempimas kartu su figūromis

Pasirinkite brūkšniuotę kartu su jos ribą sudarančiais objektais, ir jos kraštinės seks paskui juos:

- Ant ištempto objekto gulinti kraštinė seka tą objektą. Dvi tokios kraštinės susitinka ten, kur jų objektai dabar kertasi.
- Kraštinė, kurios objektas liko vietoje, nelenkiama: kampas slenka juo, todėl ant apskritimo esanti pusė lieka ant apskritimo.
- Ant jokio ištempto objekto negulinti kraštinė perkeliama pagal savo pačios kampus.

Raštas pasislenka tik tada, kai visa riba yra langų viduje.

Objektų užšaldytuose ar užrakintuose sluoksniuose pasirinkti negalima, todėl jie nekeičiami.

## Kryptis ir atstumas

Paskirties žingsnyje kryptis užsirakina ties kampo sekimo žingsniu, nustatomu su **ANGL**, kaip ir [Move](../move/). Kol ji užrakinta, įveskite atstumą ir paspauskite **Enter**, kad ištemptumėte lygiai tiek.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `Enter` / `Space` | Patvirtina pasirinkimą |
| `0`–`9`, `.`, `-` | Įveda X koordinatę arba atstumą, kai kryptis užrakinta |
| `,` | Užrakina X ir pereina prie Y įvedimo |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` | Patvirtina įvestą koordinatę arba atstumą |
| `Escape` | Atšaukia |

Po ištempimo objektai lieka pasirinkti. [Undo](../undo/) atšaukia visą ištempimą.

---

*Susiję: [Move](../move/) ištisiems objektams perkelti, [Scale](../scale/) jų dydžiui keisti ir [Extend](../extend/) linijai pailginti iki ribos.*
