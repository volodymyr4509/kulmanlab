---
title: Import — otevření souborů DXF nebo JSON z počítače nebo z Google Drive
description: "Příkazem Import otevřete soubory DXF nebo KulmanLab JSON z počítače nebo z Google Drive v KulmanLab CAD. Podporuje úsečky, kružnice, oblouky, elipsy, polylinie, spline, body, text, kóty, odkazové čáry, šrafy, výplně SOLID a reference bloků."
keywords: [import souboru DXF, import z Google Drive, otevření DXF v prohlížeči, import CAD souboru online, otevření souboru DXF, prohlížeč DXF v prohlížeči, import JSON CAD, import KulmanLab, bezplatný CAD prohlížeč DXF, načtení výkresu, DXF do prohlížeče]
group: file
order: 1
---

# Import

Příkaz **Import** načte existující výkres do KulmanLab CAD, z vašeho počítače nebo z vašeho Google Drive. Podporován je jak standardní formát **DXF**, tak vlastní formát **JSON** KulmanLab.

## Jak importovat soubor

1. Klikněte na tlačítko **Import** (ikona složky) v panelu souborů v horní části obrazovky. Otevře se malá nabídka se dvěma položkami: **Z tohoto počítače** a **Z Disku Google**.
2. Vyberte **Z tohoto počítače**, nebo napište `Importovat` do terminálu. Otevře se dialog pro výběr souboru ve vašem prohlížeči. Přejděte k souboru s výkresem a vyberte jej.
3. Výkres se načte na plátno a zobrazení se automaticky přizpůsobí všem objektům. U velkých souborů pod panelem nástrojů běží pruh, dokud se výkres neobjeví.

Případně můžete soubor přetáhnout přímo na plátno.

## Import z Google Drive

Vyberte v nabídce Import **Z Disku Google**, nebo napište `ImportZDiskuGoogle` do terminálu.

1. Poprvé Google otevře přihlašovací okno a požádá o přístup. KulmanLab žádá jen o soubory, které sám otevírá nebo ukládá, nikdy o zbytek vašeho Drivu.
2. Vlastní výběr souborů od Google ukáže soubory DXF a JSON ve složkách **My Drive** a **Shared with me**. Vyberte jeden.
3. Soubor se stáhne a naimportuje přesně jako soubor z vašeho počítače — stejné formáty, stejné pojmenování, stejný pruh načítání. Originál na Drivu se jen čte, nikdy se nemění.

DXF, který Drive uchovává pod obecným typem souboru, se v seznamu neobjeví; stáhněte jej a naimportujte **Z tohoto počítače**.

Pokud import selže, terminál řekne proč: *Soubor z Disku Google se nepodařilo otevřít — zkontrolujte připojení a zkuste to znovu*, nebo *Tento soubor už na Disku Google není*, když byl přesunut či smazán. Tam, kde se na Google nelze dostat, tlačítko Import nabídku přeskočí a otevře rovnou výběr souboru.

## Podporované formáty souborů

| Formát | Přípona | Kdy použít |
|--------|---------|------------|
| **DXF** | `.dxf` | Výkresy z FreeCAD, LibreCAD nebo jiných CAD nástrojů |
| **JSON** *(nativní)* | `.json` | Výkresy dříve uložené z KulmanLab CAD — bez ztráty informací |

## Co se importuje z DXF

KulmanLab zpracovává následující typy objektů DXF:

| Typ objektu | Kód DXF | Poznámky |
|-------------|---------|----------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Polygonové a polyface sítě se přeskakují |
| Spline | `SPLINE` | |
| Bod | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Čte se jako víceřádková odkazová čára bez vlastního textu; poznámka vedle ní se čte jako text |
| Hatch | `HATCH` | Načte se název vzoru, měřítko a úhel; název, který není ve vaší knihovně vzorů, se vrátí k ANSI31. Viz [Hatch](../hatch/) |
| Block Reference | `INSERT` | Kreslí se tak, jak ji soubor uložil: hodnoty atributů zobrazeny, entity skryté stavem dynamického bloku vynechány |
| Solid | `SOLID` | Plochá výplň se třemi nebo čtyřmi rohy, jako černé úseky grafického měřítka |

Ze souboru DXF se rovněž importují definice hladin, tabulky typů čar a styly textu, odkazů a kót, pokud jsou přítomny.

Načtou se i rozvržení, každé s vlastní velikostí papíru, výřezy a objekty, a jejich záložky se otevřou v pořadí ze souboru. Co je nakresleno v rozvržení — rohové razítko, rámeček, poznámky — zůstane v tom rozvržení a nepřesune se do modelového prostoru.

Objekty, které používají nepodporované typy DXF, se přeskočí — zbytek výkresu se přesto načte a terminál vypíše každý přeskočený typ s počtem.

## Pojmenování souborů a úložiště

Importovaný soubor si ponechá svůj původní název. Pokud je tento název už použit jiným uloženým výkresem, automaticky se připojí přípona ve stylu Finderu/Průzkumníka (`myplan (2)`, `myplan (3)`, …), aby se stávající položka nikdy nepřepsala. Soubor můžete poté přejmenovat ve [File Manageru](../file-manager/#přejmenování-souboru).

Výkres se po importu automaticky uloží do úložiště prohlížeče (IndexedDB), takže se objeví v panelu [File Manager](../file-manager/) a přežije obnovení stránky. Pokud ho prohlížeč nemůže uložit (úložiště je plné nebo zablokované), terminál jednou upozorní, že se vaše změny po zavření karty ztratí, a vyzve vás, abyste výkres exportovali a práci si zachovali.

## Co se stane s aktuálním výkresem

Import nahradí aktuální plátno. Neexistuje slučování ani připojování. Výkres, který jste měli otevřený, je už uložen v úložišti prohlížeče a lze ho znovu otevřít z [File Manageru](../file-manager/).

## Při spuštění

KulmanLab při načtení stránky automaticky znovu otevře naposledy upravený soubor. Pokud neexistují žádné uložené soubory, načte se výchozí ukázkový výkres.

## Řešení potíží

| Problém | Pravděpodobná příčina | Řešení |
|---------|----------------------|--------|
| Plátno je po importu prázdné | Soubor obsahuje jen typy objektů, které se nečtou | Ty se přeskočí — terminál vypíše každý přeskočený typ s počtem, například `Nepodařilo se načíst 3DFACE: 12`. Soubor, který vůbec není platný výkres, ohlásí `Nepodařilo se načíst <soubor>: není to platný soubor výkresu` |
| Tlačítko Import nic nedělá | Prohlížeč zablokoval dialog výběru souboru | Klikněte na tlačítko ještě jednou; některé prohlížeče vyžadují novou akci uživatele |
| Kóty vypadají špatně | DXF z nástroje, který zapisuje nestandardní geometrii kót | Znovu exportujte ze zdrojové aplikace v aktuální verzi DXF |

## Související příkazy

- [Export Manager](../export-manager/) — uložení aktuálního výkresu jako DXF nebo JSON do počítače nebo na Google Drive
- [Share](../share/) — odeslání odkazu, který otevře kopii výkresu
- [File Manager](../file-manager/) — procházení a obnovení výkresů uložených v prohlížeči
- [New File](../new-file/) — zahájení prázdného výkresu
