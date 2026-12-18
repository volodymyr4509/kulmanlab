---
title: Export Manager — brėžinių įrašymas kaip DXF ar JSON į kompiuterį arba Google Drive
description: "Įrašykite dabartinį brėžinį kaip DXF arba JSON į savo kompiuterį ar savo Google Drive, pažymėdami, kurie objektų tipai ir stiliai pateks į failą. Abu formatai turi geometriją, tekstą, matmenis, išnašas, užbrūkšniavimus, užpildus ir blokų nuorodas, taip pat sluoksnius ir linijų tipus."
keywords: [eksportuoti DXF, įrašyti DXF į Google Drive, eksportas į Google Drive, CAD failo eksportas, atsisiųsti DXF naršyklėje, išsaugoti DXF internete, eksportuoti JSON CAD, KulmanLab eksportas, CAD failo atsisiuntimas, DXF eksportas, brėžinio išsaugojimas į failą, DXF atsisiuntimas]
group: file
order: 6
---

# Export Manager

Komanda `EksportoTvarkytuvė` įrašo dabartinį brėžinį kaip **DXF** suderinamumui su kitais CAD įrankiais arba kaip **JSON** išsaugojimui be praradimų KulmanLab CAD viduje. Jis atsisiunčiamas į jūsų kompiuterį arba įrašomas į KulmanLab aplanką jūsų paties [Google Drive](#įrašymas-į-google-drive). Vienas žymimasis sąrašas nusprendžia, kas pateks į failą.

## Kaip eksportuoti

1. Spustelėkite mygtuką **Export** (atsisiuntimo piktograma) failų skydelyje arba terminale įveskite `EksportoTvarkytuvė`.
2. Atsidaro langas **Eksporto tvarkytuvė**. Kairėje yra kortelės **Formatas** ir **Įrašyti į**; dešinėje, po **Pasirinkite, ką įtraukti**, — brėžinio objektų tipų sąrašas ir stilių sąrašas, kiekvienoje eilutėje žymimasis langelis ir kiekis. Eilutė virš jų rodo, pavyzdžiui, *12 iš 12 objektų*.
3. Po **Formatas** pasirinkite **DXF** arba **JSON** ir patikrinkite šalia esantį sąrašą **Vienetai**.
4. Po **Įrašyti į** pasirinkite **Šis kompiuteris** arba **Google Drive**.
5. Nuimkite žymėjimą nuo visko, ką norite praleisti. Pradžioje viskas pažymėta.
6. Spustelėkite **Eksportuoti**. Failui atsisiuntus arba įrašius į Drive langas užsidaro.

Paspauskite `Escape`, spustelėkite **Atšaukti** ar ✕ arba spustelėkite už lango ribų, kad uždarytumėte langą neeksportavę. Langas išlieka to paties dydžio, kad ir kokį formatą ar paskirtį pasirinktumėte. **Formatas** ir **Įrašyti į** įsimenami kitam kartui; pirmą kartą apsilankęs naudotojas pradeda nuo JSON ir Google Drive.

## Ką eksportuoti pasirinkimas

Sąraše **Objektas** yra po eilutę kiekvienam tipui, kurio brėžinyje tikrai yra, iš šių:

Linija · Apskritimas · Lankas · Elipsė · Polilinija · Splainas · Taškas · Tekstas · Spindulio matmuo · Skersmens matmuo · Kampinis matmuo · Matmuo · Išnaša · Brūkšniuotė · 2D užpildas · Bloko nuoroda

Sąraše **Stilius** yra trys eilutės: teksto stiliai, išnašų stiliai ir matmenų stiliai. Nuėmus vieno žymėjimą, faile lieka tik jo įtaisytieji stiliai, pavyzdžiui, `Standard`.

- **Vienas pasirinkimas galioja abiem formatams.** Tai, nuo ko nuėmėte žymėjimą, praleidžiama, ar formatas būtų **JSON**, ar **DXF**.
- **Žymimasis langelis sąrašo antraštėje** pažymi arba atžymi visą sąrašą.
- **Kiekiai yra momentinė nuotrauka.** Jie paimami atidarius langą. Uždarykite ir vėl atverkite, kad juos atnaujintumėte.
- **Sąrašas Entity apima modelio erdvę.** Jis skaičiuoja ir filtruoja tik modelio erdvės objektus. Viskas, kas nubraižyta makete ar bloko apibrėžime, patenka į failą, kad ir kas būtų pažymėta.
- **Nieko neištrinama.** Žymėjimo nuėmimas formuoja tik eksportuojamą failą — pats brėžinys lieka nepaliestas.

Eilutė **Matmuo** apima linijinius, lygiagrečius ir grandininius matmenis: tai vienas objekto tipas, sukuriamas trijų skirtingų komandų. Spindulio, skersmens ir kampiniai matmenys turi savo eilutes.

Būtent tai padaro pjovimo failo paruošimą paprastą. Nuimkite žymėjimą nuo teksto, matmenų eilučių, išnašų ir brūkšniuočių, ir eksportuojant kaip **DXF** modelio erdvėje lieka tik pjovimo geometrija — žr. [DXF paruošimas lazeriniam pjovimui](/lt/blog/prepare-dxf-for-laser-cutting/).

## Formato pasirinkimas

Perjungiklis **Formatas** kairiojo stulpelio viršuje parenka failo tipą vienam mygtukui **Eksportuoti**.


| Formatas | Plėtinys | Geriausiai tinka | Apribojimai |
|----------|----------|------------------|-------------|
| **JSON** *(vietinis)* | `.json` | Darbo išsaugojimui, kad vėl atvertumėte KulmanLab CAD | Nesuderinamas su kitais CAD įrankiais |
| **DXF** | `.dxf` | Dalijimuisi su FreeCAD, LibreCAD ir kt. | Kiek išlieka, priklauso nuo priimančios programos |

**Kada naudoti JSON:** kai tik norite išsaugoti pilną savo darbo kopiją. JSON yra vietinis KulmanLab formatas ir išsaugo kiekvieną objektą tiksliai — įskaitant matmenis, išnašas, brūkšniuotes ir visus sluoksnių duomenis.

**Kada naudoti DXF:** kai brėžinį reikia perduoti kam nors, naudojančiam kitą CAD programą. Eksportuotas failas naudoja AC1032 DXF formatą ir gali būti atvertas daugelyje DXF suderinamų įrankių.

## Įrašymas į Google Drive

Po **Įrašyti į** pasirinkite **Google Drive**, kad failas atsidurtų jūsų paties Drive, o ne būtų atsisiųstas. Pastaba po pasirinkimu nurodo, kur jis pateks.

- **KulmanLab aplankas.** Failas patenka į aplanką KulmanLab jūsų Drive. KulmanLab prašo Google tik prieigos prie failų, kuriuos pati įrašo (leidimas `drive.file`), todėl negali pasiekti nieko kito jūsų Drive.
- **Įrašius iš naujo failas atnaujinamas.** Dar kartą eksportavus tą patį brėžinį tuo pačiu formatu, jo Drive failas perrašomas, o ne pridedama kopija. Vieno brėžinio DXF ir JSON yra du atskiri failai.
- **Prisijungimas.** Pirmą kartą Google atidaro prisijungimo langą, prašantį tos prieigos. Vėliau KulmanLab naudoja prieigą, kol ji galioja, todėl klausiama rečiau. Prieigą bet kada galite panaikinti savo Google paskyros leidimuose.
- **Kai viskas baigta.** Terminale pasirodo *Įrašyta į Google Drive* su failo pavadinimu.

Jei įrašyti nepavyksta, šalia **Eksportuoti** pasirodo pranešimas, o langas lieka atidarytas, kad galėtumėte bandyti dar kartą:

| Pranešimas | Ką daryti |
|---|---|
| Prieiga prie Google Drive neleista | Uždarėte arba atmetėte Google langą. Eksportuokite dar kartą ir leiskite prieigą. |
| Google prisijungimo langas užblokuotas | Leiskite šioje svetainėje iššokančiuosius langus ir bandykite dar kartą. |
| Nepavyko įrašyti į Google Drive | Patikrinkite ryšį ir bandykite dar kartą. |

Vietoje to pasirinkite **Šis kompiuteris**, ir naršyklė atsisiųs failą, dažniausiai į aplanką „Atsisiuntimai“, o kiekvienas eksportas sukurs naują failą.

:::note Prieinama ne visur
Kai kuriose šalyse Google nepasiekiamas. Ten kortelė **Įrašyti į** paslėpta, o Export Manager tik atsisiunčia.
:::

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

## Vienetai

Sąrašas **Vienetai** po **Formatas** nurodo, kokį vienetą DXF deklaruoja: milimetrai (numatytasis), centimetrai, metrai, coliai, pėdos arba be vienetų. Skaičiai įrašomi tiksliai taip, kaip nubraižyta; keičiasi tik deklaruojamas vienetas, kurį lazerinė pjovimo staklė ar kitas CAD įrankis skaito detalės dydžiui nustatyti. JSON jis irgi rodomas, bet vienetu įrašomas tik DXF.

Kai atsidaro Export Manager, sąrašas pradedamas nuo eilutės **Vienetai** [Parinktyse](../options/); čia pasirinktas vienetas galioja tik tam eksportui, o kitas vėl prasideda nuo Parinkčių.

## Eksportuoto failo pavadinimas

Failas pavadinamas pagal dabartinį brėžinio failą (pvz., `myplan.json`), su plėtiniu, pakeistu pagal pasirinktą formatą — ar jis atsisiunčiamas, ar įrašomas į Drive. Niekada nepavadintas brėžinys eksportuojamas kaip `drawing.dxf` arba `drawing.json`.

## Skirtumas tarp Export Manager ir Print Manager

| Savybė | Export Manager | Print Manager |
|--------|--------|-------|
| Išvestis | Vektorinis šaltinio failas (.dxf / .json) | Rastrinis vaizdas (.png / .jpeg / .webp / .pdf) |
| Redaguojama kituose įrankiuose | Taip (DXF) | Ne |
| Išsaugo sluoksnius ir linijų tipus | Taip | Ne (atvaizduojama plokščiai) |
| Užfiksuoja matmenis ir išnašas | Taip | Taip |

**Export Manager** naudokite, kai reikia redaguojamo failo. [Print Manager](../print-manager/) naudokite, kai reikia vizualios nuotraukos.

## Susijusios komandos

- [Import](../import/) — atverti DXF ar JSON failą iš savo kompiuterio arba Google Drive
- [Share](../share/) — sukurti nuorodą, atveriančią brėžinio kopiją
- [Print Manager](../print-manager/) — eksportuoti drobę kaip PNG, JPEG, WebP ar PDF vaizdą
- [File Manager](../file-manager/) — naršyti naršyklės saugykloje išsaugotus brėžinius
