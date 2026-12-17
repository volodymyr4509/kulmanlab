---
title: Match Properties — kopírování vlastností objektů v KulmanLab CAD
description: Příkaz MatchProperties zkopíruje barvu, hladinu a další sdílené vlastnosti ze zdrojového objektu na jeden nebo více cílových objektů. Přenáší vlastnosti stejným způsobem jako desktopové CAD nástroje.
keywords: [shoda vlastností CAD, kopírování vlastností objektu, MATCHPROP, shoda hladiny a barvy, přenos vlastností, kulmanlab match properties, přenesení vlastností, kopírování hladiny CAD]
group: style
order: 1
---

# Match Properties

Příkaz `MatchProperties` zkopíruje **vizuální vlastnosti a vlastnosti hladiny** ze zdrojového objektu na jeden nebo více cílových objektů. Přenášejí se pouze vlastnosti sdílené mezi typem zdrojového a cílového objektu — geometrie se nikdy nemění.

## Jak aktivovat

Klikněte na tlačítko **Match Properties** (ikona malířského válečku) v panelu Stroke, nebo napište `MatchProperties` do terminálu.

## Postup

**Nejdřív aktivovat, pak vybrat zdroj:**

1. Napište `MatchProperties` nebo klikněte na tlačítko v panelu nástrojů, když není nic předem vybráno.
2. **Klikněte na zdrojový objekt** — ten, jehož vlastnosti chcete zkopírovat.
3. **Klikněte na každý cílový objekt**, na který se mají zdrojové vlastnosti použít. Můžete klikat na více objektů postupně.
4. Chcete-li vlastnosti použít na skupinu najednou, **kliknutím na dva rohy výběrového rámečku** obklopte cíle.
5. Dokončíte stisknutím **Enter** nebo **Escape**.

**Nejdřív vybrat zdroj, pak aktivovat:**

1. Kliknutím vyberte jediný objekt.
2. Aktivujte `MatchProperties`. Vybraný objekt se automaticky použije jako zdroj.
3. Klikejte na cílové objekty nebo je vyberte tažením, poté dokončete stisknutím **Enter** nebo **Escape**.

## Jaké vlastnosti se kopírují

Co se zkopíruje, závisí na tom, co mají zdroj a cíl společného:

| Vlastnost | Kopíruje se mezi |
|-----------|------------------|
| **Color**, **Layer** | Libovolnými dvěma objekty |
| **Lineweight**, **Linetype**, **Linetype Scale** | Libovolnými dvěma z: úsečky, polylinie, kružnice, oblouky, elipsy, spliny, kóty, odkazové čáry — nemusí být stejného typu |

Když jsou zdroj a cíl stejného druhu (například oba kóty), zkopírují se i vlastnosti specifické pro daný typ — výška textu, velikost šipky, nastavení přesahových čar a podobně, nebo vzor, měřítko a úhel šrafy.

Geometrie (souřadnice, poloměr, délka atd.) se nikdy neovlivňuje.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `Enter` / `Space` | Dokončí příkaz (po výběru zdroje) |
| `Escape` | Dokončí použití (pokud je zdroj nastaven), nebo zruší |

## Podrobnosti chování

- Samotný zdrojový objekt se nikdy neupravuje.
- Každé kliknutí nebo výběr tažením použije zdrojové vlastnosti okamžitě — potvrzovací krok neexistuje.
- Výběr oblastí se řídí standardními pravidly: tažení **doprava** pro přísný výběr (zcela obsažené), tažení **doleva** pro protínající výběr (jakýkoli průsečík).
- Kliknutí na zdrojový objekt jako na cíl se ignoruje.
- U objektů s textem se samotný text, písmo, tučné ani kurzíva nikdy nekopírují. **Text** a **Multileaders** převezmou výšku textu zdroje (úseky s vlastní výškou se odpovídajícím způsobem změní); **Dimensions** ji zkopírují spolu s ostatními vlastnostmi, ale ne vlastní přepsání textu.

## Související příkazy

- [LayerMatch](../layer-match/) — přesune vybrané objekty na stejnou hladinu jako zdroj (pouze vlastnost hladiny)
- [LayerMakeCurrent](../layer-make-current/) — nastaví aktuální kreslicí hladinu podle objektu, na který kliknete
