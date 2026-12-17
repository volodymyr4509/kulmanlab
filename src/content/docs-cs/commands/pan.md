---
title: Příkaz Pan — navigace v okně tažením v KulmanLab CAD
description: Příkaz Pan zapne trvalý režim posunu tažením. Kliknutím a tažením kdekoli na plátně posunete pohled beze změny zvětšení. Tažení prostředním tlačítkem funguje kdykoli bez aktivace příkazu Pan.
keywords: [CAD posun okna, příkaz pan, navigace tažením, posun plátna CAD, navigace v okně, kulmanlab]
group: navigate
order: 1
---

# Pan

Příkaz `pan` zapne trvalý režim posunu tažením — kliknutím a tažením kdekoli na plátně posunete pohled. Úroveň zvětšení se nemění. Režim Pan zůstává aktivní, dokud nestisknete `Escape`, takže můžete během jedné aktivace táhnout opakovaně.

## Posun pohledu

1. Napište `pan` do terminálu nebo klikněte na tlačítko **Pan** v panelu nástrojů.
2. **Klikněte a táhněte** kdekoli na plátně, čímž pohled posunete.
3. Pusťte a táhněte znovu, kolikrát je potřeba.
4. Stisknutím `Escape` režim Pan ukončíte.

## Tažení prostředním tlačítkem — posun bez aktivace příkazu

Nejrychlejší způsob posunu: **podržte prostřední tlačítko myši a táhněte** kdykoli, i když je aktivní jiný příkaz. Není třeba aktivovat žádný příkaz. Puštěním prostředního tlačítka se vrátíte do stavu, ve kterém jste byli.

Na rozvržení tažení prostředním tlačítkem, které začne uvnitř vybraného odemčeného výřezu, posouvá model uvnitř výřezu, nikoli list.

## Okraj kreslicího prostoru

Pohled nemůže zajít dál než 10 000 000 000 (10¹⁰) kreslicích jednotek od počátku v žádném směru. Posun nebo zvětšování o tento okraj zastaví pohled a podél strany, na kterou se tlačilo, ukáže červenou čáru, která zmizí dvě sekundy po posledním tlačení.

Posun skončí tam, kde pustíte tlačítko myši, i nad terminálem nebo mimo okno prohlížeče.

## Pan vs ovládání zvětšení

| Akce | Účinek | Vyžaduje režim Pan? |
|------|--------|---------------------|
| Tažení levým tlačítkem (režim Pan) | Posune okno | Ano |
| Tažení prostředním tlačítkem | Posune okno | Ne — funguje vždy |
| Kolečko myši | Přiblíží směrem ke kurzoru | Ne — funguje vždy |
| Dvojité kliknutí prostředním tlačítkem | Zobrazí všechny objekty | Ne — funguje vždy |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Krokuje zvětšení 1,5× | Ne |
| [Fit](../fit/) | Přizpůsobí okno všem objektům | Ne |

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `Escape` | Ukončí režim Pan |

## Tipy

- Kolečkem myši přibližte cílovou oblast a poté posunem doladíte polohu.
- **Dvojité kliknutí prostředním tlačítkem** okamžitě spustí [Fit](../fit/) — nejrychlejší způsob, jak obnovit ztracený pohled.
- Pokud jste uprostřed příkazu (např. umísťujete koncový bod úsečky), táhněte prostředním tlačítkem a pohled se posune bez zrušení příkazu.
