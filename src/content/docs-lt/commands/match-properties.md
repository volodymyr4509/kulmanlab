---
title: Match Properties — objektų savybių kopijavimas KulmanLab CAD
description: MatchProperties komanda nukopijuoja spalvą, sluoksnį ir kitas bendras savybes iš šaltinio objekto į vieną ar kelis tikslinius objektus. Perkelia savybes taip pat kaip darbalaukio CAD įrankiai.
keywords: [savybių atitikimas CAD, objekto savybių kopijavimas, MATCHPROP, sluoksnio ir spalvos atitikimas, savybių perkėlimas, kulmanlab match properties, savybių tepimas, sluoksnio kopijavimas CAD]
group: style
order: 1
---

# Match Properties

Komanda `MatchProperties` nukopijuoja **vaizdines ir sluoksnio savybes** iš šaltinio objekto į vieną ar kelis tikslinius objektus. Perkeliamos tik savybės, kurias bendrai turi šaltinio ir tikslinio objekto tipai — geometrija niekada nekeičiama.

## Kaip aktyvuoti

Spustelėkite įrankių juostos mygtuką **Match Properties** (dažų volelio piktograma) Stroke skydelyje arba terminale įveskite `MatchProperties`.

## Eiga

**Pirmiausia aktyvuoti, tada pasirinkti šaltinį:**

1. Įveskite `MatchProperties` arba spustelėkite įrankių juostos mygtuką, kai nieko iš anksto nepasirinkta.
2. **Spustelėkite šaltinio objektą** — tą, kurio savybes norite nukopijuoti.
3. **Spustelėkite kiekvieną tikslinį objektą**, kad pritaikytumėte šaltinio savybes. Galite spustelėti kelis objektus po vieną.
4. Norėdami pritaikyti grupei iš karto, **spustelėkite du pasirinkimo rėmelio kampus** aplink tikslus.
5. Paspauskite **Enter** arba **Escape**, kad užbaigtumėte.

**Iš anksto pasirinkti šaltinį, tada aktyvuoti:**

1. Spustelėkite vieną objektą, kad jį pasirinktumėte.
2. Aktyvuokite `MatchProperties`. Pasirinktas objektas automatiškai naudojamas kaip šaltinis.
3. Spustelėkite tikslinius objektus arba pasirinkite tempimu, tada užbaikite paspausdami **Enter** arba **Escape**.

## Kokios savybės kopijuojamos

Kas kopijuojama, priklauso nuo to, ką bendro turi šaltinis ir tikslas:

| Savybė | Kopijuojama tarp |
|--------|------------------|
| **Color**, **Layer** | Bet kurių dviejų objektų |
| **Lineweight**, **Linetype**, **Linetype Scale** | Bet kurių dviejų iš: linijų, polilinijų, apskritimų, lankų, elipsių, splainų, matmenų, išnašų — jie nebūtinai to paties tipo |

Kai šaltinis ir tikslas yra tos pačios rūšies (pavyzdžiui, abu matmenys), nukopijuojamos ir jų tipui būdingos savybės — teksto aukštis, rodyklės dydis, pratęsimo linijų nustatymai ir panašiai, arba brūkšniuotės raštas, mastelis ir kampas.

Geometrija (koordinatės, spindulys, ilgis ir t. t.) niekada neveikiama.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `Enter` / `Space` | Užbaigia komandą (kai šaltinis jau pasirinktas) |
| `Escape` | Užbaigia taikymą (jei šaltinis nustatytas) arba atšaukia |

## Elgsenos detalės

- Pats šaltinio objektas niekada nekeičiamas.
- Kiekvienas spustelėjimas ar pasirinkimas tempimu šaltinio savybes pritaiko iškart — patvirtinimo žingsnio nėra.
- Srities pasirinkimas laikosi standartinių taisyklių: tempimas **į dešinę** griežtam pasirinkimui (visiškai apimta), tempimas **į kairę** kertančiam pasirinkimui (bet kuri sankirta).
- Šaltinio objekto spustelėjimas kaip tikslo ignoruojamas.
- Objektams su tekstu pats tekstas, šriftas, pusjuodis ir kursyvas niekada nekopijuojami. **Text** ir **Multileaders** perima šaltinio teksto aukštį (fragmentai su savo aukščiu atitinkamai keičiami); **Dimensions** jį nukopijuoja kartu su kitomis savybėmis, bet ne pasirinktinio teksto pakeitimo.

## Susijusios komandos

- [LayerMatch](../layer-match/) — perkelia pasirinktus objektus į tą patį sluoksnį kaip šaltinis (tik sluoksnio savybė)
- [LayerMakeCurrent](../layer-make-current/) — nustato dabartinį braižymo sluoksnį pagal spustelėtą objektą
