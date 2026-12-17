---
title: Export Manager — brėžinių atsisiuntimas kaip DXF ar JSON KulmanLab CAD
description: "Atsisiųskite dabartinį brėžinį kaip DXF arba JSON, pažymėdami, kurie objektų tipai ir stiliai pateks į failą. Abu formatai turi geometriją, tekstą, matmenis, išnašas, užbrūkšniavimus, užpildus ir blokų nuorodas, taip pat sluoksnius ir linijų tipus."
keywords: [eksportuoti DXF, CAD failo eksportas, atsisiųsti DXF naršyklėje, išsaugoti DXF internete, eksportuoti JSON CAD, KulmanLab eksportas, CAD failo atsisiuntimas, DXF eksportas, brėžinio išsaugojimas į failą, DXF atsisiuntimas]
group: file
order: 6
---

# Export Manager

Komanda `exportmanager` atsisiunčia dabartinį brėžinį į jūsų failų sistemą kaip **DXF** suderinamumui su kitais CAD įrankiais arba kaip **JSON** išsaugojimui be praradimų KulmanLab CAD viduje. Vienas žymimasis sąrašas nusprendžia, kas pateks į failą.

## Kaip eksportuoti

1. Spustelėkite mygtuką **Export** (atsisiuntimo piktograma) failų skydelyje arba terminale įveskite `exportmanager`.
2. Atsidaro langas **Eksporto tvarkytuvė** su brėžinio objektų tipų sąrašu ir stilių sąrašu; kiekvienoje eilutėje yra žymimasis langelis ir kiekis.
3. Nuimkite žymėjimą nuo visko, ką norite praleisti. Pradžioje viskas pažymėta.
4. Spustelėkite **Eksportuoti JSON** arba **Eksportuoti DXF**. Failas atsisiunčiamas į numatytąjį atsisiuntimų aplanką ir langas užsidaro.

Paspauskite `Escape`, kad uždarytumėte langą neeksportavę.

## Ką eksportuoti pasirinkimas

Sąraše **Objektas** yra po eilutę kiekvienam tipui, kurio brėžinyje tikrai yra, iš šių:

Linija · Apskritimas · Lankas · Elipsė · Polilinija · Splainas · Taškas · Tekstas · Spindulio matmuo · Skersmens matmuo · Kampinis matmuo · Matmuo · Išnaša · Brūkšniuotė · 2D užpildas · Bloko nuoroda

Sąraše **Stilius** yra trys eilutės: teksto stiliai, išnašų stiliai ir matmenų stiliai. Nuėmus vieno žymėjimą, faile lieka tik jo įtaisytieji stiliai, pavyzdžiui, `Standard`.

- **Vienas pasirinkimas galioja abiem formatams.** Tai, nuo ko nuėmėte žymėjimą, praleidžiama ir spustelėjus **Eksportuoti JSON**, ir **Eksportuoti DXF**.
- **Žymimasis langelis sąrašo antraštėje** pažymi arba atžymi visą sąrašą.
- **Kiekiai yra momentinė nuotrauka.** Jie paimami atidarius langą. Uždarykite ir vėl atverkite, kad juos atnaujintumėte.
- **Sąrašas Entity apima modelio erdvę.** Jis skaičiuoja ir filtruoja tik modelio erdvės objektus. Viskas, kas nubraižyta makete ar bloko apibrėžime, patenka į failą, kad ir kas būtų pažymėta.
- **Nieko neištrinama.** Žymėjimo nuėmimas formuoja tik eksportuojamą failą — pats brėžinys lieka nepaliestas.

Eilutė **Matmuo** apima linijinius, lygiagrečius ir grandininius matmenis: tai vienas objekto tipas, sukuriamas trijų skirtingų komandų. Spindulio, skersmens ir kampiniai matmenys turi savo eilutes.

Būtent tai padaro pjovimo failo paruošimą paprastą. Nuimkite žymėjimą nuo teksto, matmenų eilučių, išnašų ir brūkšniuočių, ir po **Eksportuoti DXF** modelio erdvėje lieka tik pjovimo geometrija — žr. [DXF paruošimas lazeriniam pjovimui](/lt/blog/prepare-dxf-for-laser-cutting/).

## Formato pasirinkimas

| Formatas | Plėtinys | Geriausiai tinka | Apribojimai |
|----------|----------|------------------|-------------|
| **JSON** *(vietinis)* | `.json` | Darbo išsaugojimui, kad vėl atvertumėte KulmanLab CAD | Nesuderinamas su kitais CAD įrankiais |
| **DXF** | `.dxf` | Dalijimuisi su FreeCAD, LibreCAD ir kt. | Kiek išlieka, priklauso nuo priimančios programos |

**Kada naudoti JSON:** kai tik norite išsaugoti pilną savo darbo kopiją. JSON yra vietinis KulmanLab formatas ir išsaugo kiekvieną objektą tiksliai — įskaitant matmenis, išnašas, brūkšniuotes ir visus sluoksnių duomenis.

**Kada naudoti DXF:** kai brėžinį reikia perduoti kam nors, naudojančiam kitą CAD programą. Eksportuotas failas naudoja AC1032 DXF formatą ir gali būti atvertas daugelyje DXF suderinamų įrankių.

## Kas eksportuojama kiekvienu formatu

### JSON eksportas

Įtraukiami visi objektų tipai:

- Lines, circles, arcs, ellipses, polylines, splines, points
- Text
- Matmenys (linijiniai, lygiagretūs, grandininiai, spindulio, skersmens, kampiniai)
- Leaders (daugiašakės išnašos)
- Brūkšniuotės, įskaitant jų raštą, mastelį, kampą ir pradžios tašką
- Sluoksniai ir linijų tipai
- Maketai su jų rodinio langais, taip pat teksto, išnašų ir matmenų stiliai
- Užpildai ir blokų nuorodos kartu su blokais, kuriuos jos braižo

### DXF eksportas

Įtraukiami visi objektų tipai:

- Lines, circles, arcs, ellipses, polylines (eksportuojamos kaip `LWPOLYLINE`), splines, points
- Text, rašomas kaip `MTEXT` su formatavimu pagal atkarpas — šriftas, aukštis, pusjuodis, kursyvas, pabraukimas, perbraukimas
- Matmenys (linijiniai, lygiagretūs, grandininiai, spindulio, skersmens, kampiniai) kaip standartiniai `DIMENSION` objektai
- Leaders kaip `MULTILEADER`
- Brūkšniuotės su jų raštu, masteliu, kampu ir pradžios tašku
- Sluoksniai ir linijų tipai
- Išdėstymai su pavadinimais, popieriaus dydžiu ir skirtukų tvarka, viskuo, kas juose nubraižyta, ir peržiūros langais su masteliu bei užraktu — todėl vėl atidarius failą išdėstymas grįžta nepakitęs
- Užpildai kaip `SOLID`, o blokų nuorodos kaip `INSERT` su atributų reikšmėmis; jų blokai įrašomi kaip blokų apibrėžimai

Failas rašomas kaip AC1032 DXF, todėl iš KulmanLab eksportuotas brėžinys kituose DXF gebančiuose įrankiuose atsiveria su nepažeistomis anotacijomis, o ne kaip nuoga geometrija.

Ką su juo daro kiekviena priimanti programa, vis tiek skiriasi — DXF palaikymas įrankiuose nevienodas, o senesnis gali ignoruoti objektus, kuriuos naujesnis skaito. Jei brėžinys visur turi atrodyti vienodai, [Print Manager](../print-manager/) jį užfiksuoja kaip PDF ar vaizdą.

## DXF vienetai

Po sąrašais esantis sąrašas **DXF vienetai** nurodo, kokį vienetą failas deklaruoja: Milimetrai (numatytasis), Centimetrai, Metrai, Coliai, Pėdos arba Be vienetų. Skaičiai įrašomi tiksliai taip, kaip nubraižyta; keičiasi tik deklaruojamas vienetas, kurį lazerinė pjovimo staklė ar kitas CAD įrankis skaito detalės dydžiui nustatyti. Kai atsidaro Export Manager, sąrašas pradedamas nuo eilutės **Vienetai** [Parinktyse](../options/); čia pasirinktas vienetas galioja tik tam eksportui, o kitas vėl prasideda nuo Parinkčių.

## Eksportuoto failo pavadinimas

Atsisiųstas failas pavadinamas pagal dabartinį brėžinio failą (pvz., `myplan.json`), su plėtiniu, pakeistu pagal pasirinktą formatą. Niekada nepavadintas brėžinys eksportuojamas kaip `drawing.dxf` arba `drawing.json`.

## Skirtumas tarp Export Manager ir Print Manager

| Savybė | Export Manager | Print Manager |
|--------|--------|-------|
| Išvestis | Vektorinis šaltinio failas (.dxf / .json) | Rastrinis vaizdas (.png / .jpeg / .webp / .pdf) |
| Redaguojama kituose įrankiuose | Taip (DXF) | Ne |
| Išsaugo sluoksnius ir linijų tipus | Taip | Ne (atvaizduojama plokščiai) |
| Užfiksuoja matmenis ir išnašas | Taip | Taip |

**Export Manager** naudokite, kai reikia redaguojamo failo. [Print Manager](../print-manager/) naudokite, kai reikia vizualios nuotraukos.

## Susijusios komandos

- [Import](../import/) — atverti DXF ar JSON failą
- [Print Manager](../print-manager/) — eksportuoti drobę kaip PNG, JPEG, WebP ar PDF vaizdą
- [File Manager](../file-manager/) — naršyti naršyklės saugykloje išsaugotus brėžinius
