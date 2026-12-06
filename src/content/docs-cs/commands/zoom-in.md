---
title: "Příkaz Zoom In — zvětšení pohledu o 1,5× na krok"
description: "Příkaz Zoom In vynásobí aktuální úroveň zvětšení 1,5× a okamžitě skončí. Vystředěno na střed okna. Přibližuje až na 10 000×. Chcete-li přibližovat směrem ke kurzoru, použijte kolečko myši."
keywords: [CAD přiblížení, zvětšení pohledu, příkaz zoom CAD, "krok zvětšení 1,5x", kulmanlab]
group: navigate
order: 2
---

# Zoom In

Příkaz `zoomin` vynásobí aktuální úroveň zvětšení **1,5×** a okamžitě skončí, vystředěn na střed okna. Je to ekvivalent jednoho zářezu kolečka myši v panelu nástrojů, přibližující však ke středu obrazovky, nikoli ke kurzoru.

## Přiblížení

Klikněte na tlačítko **Zoom In** v panelu nástrojů nebo napište `zoomin` do terminálu. Zvětšení se použije okamžitě a příkaz skončí — není nutné klikat na plátno.

## Jak funguje krok 1,5×

| Aktuální zvětšení | Po jednom Zoom In |
|-------------------|-------------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6 667× | 10 000× (omezeno) |

Úroveň zvětšení se vždy zobrazuje v **pravém dolním rohu** plátna vedle popisku `zoom`. Horní limit je **10 000×**; další kroky nic neudělají a hodnota zvětšení zde zčervená, dokud se zvětšení od limitu nevzdálí.

## Zoom In v panelu nástrojů vs kolečko myši

| | Tlačítko Zoom In | Kolečko myši |
|---|------------------|--------------|
| Střed zvětšení | Střed okna | Poloha kurzoru |
| Velikost kroku | 1,5× na kliknutí | ~1,1× na zářez |
| Nutná aktivace | Ne | Ne — funguje vždy |
| Nejvhodnější pro | Hrubou navigaci | Přesné přiblížení k místu kurzoru |

## Přehled kláves

Pro tento příkaz neexistují žádné klávesové zkratky. Použijte místo toho kolečko myši — funguje kdykoli bez aktivace jakéhokoli příkazu.

## Související příkazy pohledu

| Příkaz | Co dělá |
|--------|---------|
| [Zoom Out](../zoom-out/) | Vydělí zvětšení 1,5× na krok |
| [Fit](../fit/) | Obnoví zvětšení tak, aby byly vidět všechny objekty |
| [Pan](../pan/) | Posune okno bez změny zvětšení |
