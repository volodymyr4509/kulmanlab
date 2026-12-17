---
title: "Příkaz KótovacíStyl — správa pojmenovaných kótovacích stylů"
description: "Vytvářejte a spravujte pojmenované kótovací styly CAD pro šipky, vynášecí čáry, středové značky, text, přesnost, zarovnání a kompatibilitu s DXF DIMSTYLE."
keywords: [kótovací styl CAD, DIMSTYLE, správce kót CAD, kótovací šipky, přesnost kót, středové značky, kótovací styl DXF, kulmanlab]
group: style
order: 8
---

# KótovacíStyl

Příkaz `KótovacíStyl` otevře dialog pro vytváření, úpravu, náhled a výběr pojmenovaných kótovacích stylů. Každá nová lineární, zarovnaná, poloměrová, průměrová nebo úhlová kóta při vytvoření zkopíruje *aktuální* styl. Existující kóty nejsou se stylem živě propojeny.

## Otevření dialogu Kótovací styl

- Napište `KótovacíStyl` do terminálu, **nebo**
- klikněte na název panelu **Popisy**, čímž otevřete jeho nastavení, a poté na tlačítko **Kótovací styl**.

Seznam vlevo obsahuje všechny viditelné kótovací styly. Zaškrtnutí označuje aktuální styl. Kliknutím styl upravíte; tužkou u názvu jej přejmenujete.

## Čáry a šipky

| Pole | Co ovládá |
|---|---|
| Šipka 1 / Šipka 2 | Dva symboly šipek. Lze je vybrat nezávisle. |
| Velikost šipky | Velikost šipky v jednotkách výkresu. |
| Odsazení vynášecí čáry | Mezera mezi měřenou geometrií a začátkem každé vynášecí čáry. |
| Přesah vynášecí čáry | O kolik každá vynášecí čára pokračuje za kótovací čáru. |
| Značka středu / Velikost značky středu | `Žádná`, středová `Značka`, nebo středové `Osy` u kót poloměru a průměru a jejich velikost. |

## Text

| Pole | Co ovládá |
|---|---|
| Styl textu | Jednorázové rychlé vyplnění Písma, Výšky textu, Tučného, Kurzívy a Textu v rámečku z pojmenovaného [StylTextu](../text-style/). |
| Písmo / Výška textu | Písmo a výška popisku nových kót. |
| Tučné / Kurzíva / Text v rámečku | Formátování popisku a volitelný obdélníkový rámeček. |
| Mezera textu | Vzdálenost mezi kótovací čárou a popiskem. |
| Zarovnání textu | Jedna z devíti poloh kolem kótovací čáry. |
| Text rovnoběžně s kótou | Otáčí popisek s kótovací čárou místo ponechání vodorovně. |
| Formát jednotek | Jak se zapisují délky: Vědecký, Desetinný, Inženýrský, Architektonický, Zlomkový nebo Systémový. |
| Přesnost | Přesnost lineárních, zarovnaných, poloměrových a průměrových hodnot, čtená tak, jak ji zapisuje formát délkových jednotek. |
| Formát úhlových jednotek | Jak se zapisují úhly: Desetinné stupně, Stupně/minuty/vteřiny, Grady nebo Radiány. |
| Přesnost úhlu | Přesnost úhlových hodnot, čtená tak, jak ji zapisuje formát úhlových jednotek. |

Styl textu je rychlé vyplnění, ne živé propojení. Změna zkopírovaného pole nemění zdrojový styl textu a pozdější úpravy stylu textu neaktualizují kótovací styl.

Náhled používá stejné vykreslování jako plátno. Před uložením přepínejte mezi lineárním, poloměrovým, průměrovým a úhlovým vzorkem a zkontrolujte šipky, středové značky, umístění textu, přesnost a rámečky.

## Vytváření, přejmenování a mazání stylů

- **Duplikovat** zkopíruje vybraný styl pod dalším volným názvem (`DimStyle1`, `DimStyle2`, …).
- Styl přejmenujete tužkou v jeho řádku. `Standard` přejmenovat nelze.
- **Smazat** odstraní vybraný styl jen tehdy, když to není `Standard` ani aktuální styl.

Názvy musí být neprázdné, jedinečné i mezi skrytými styly a platné pro DXF. Názvy obsahující `` < > / \ " : ; ? * | , = ` `` se zamítnou a **OK** zůstane zakázáno, dokud nemá každý viditelný styl platný název.

Anotativní styly importované z DXF jsou skryté, protože anotativní měřítkování se zatím nevykresluje. Jejich záznamy zůstávají ve výkresu a při exportu se zachovávají.

## Nastavení aktuálního stylu

**Nastavit jako aktuální** učiní vybraný styl výchozím pro budoucí kóty. Rozbalovací nabídka vedle **Kótovací styl** v nastavení panelu **Popisy** nabízí stejnou volbu bez otevření dialogu.

Kótovací styl se kopíruje při vytvoření. Existující kóty se nemění, když je zdrojový styl upraven, přejmenován nebo smazán. [Dimension Continue](../dim-continue/) místo toho kopíruje většinu vzhledu ze své základní kóty.

## Ukládání změn

Zrušit změny nelze: úpravy se ukládají průběžně — když přepnete styl, duplikujete, smažete, nastavíte aktuální styl nebo dialog zavřete. **OK**, tlačítko **✕**, kliknutí na pozadí i `Escape` dialog zavřou a změny ponechají. Dokud je některý název stylu neplatný, nic se neuloží, proto jej před zavřením opravte.

## Kompatibilita s DXF

KulmanLab importuje a exportuje pojmenované záznamy tabulky `DIMSTYLE`, včetně samostatných šipek, velikosti šipky, odsazení a přesahu vynášecí čáry, výšky a mezery textu, uchycení a zarovnání textu, formátu a přesnosti délkových i úhlových jednotek, typu a velikosti středové značky, rámečků, odkazů na styl textu a příznaku anotativnosti. Přepsání `DSTYLE` u jednotlivých objektů mají při importu DXF přednost před pojmenovaným stylem. Písmo, tučné a kurzíva nejsou pole `DIMSTYLE`: vracejí se jen prostřednictvím odkazovaného stylu textu jiného než `Standard`, který jim odpovídá.

Při exportu používají odkazované záznamy `STYLE` proměnnou výšku (`40 = 0`) a naposledy použitou výšku uchovávají ve skupině `42`. To brání pevné výšce stylu textu přepsat vlastní výšku textu kótovacího stylu v jiných CAD aplikacích.

## Související příkazy

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
