---
title: Grid & Snap — zarovnání výkresů na pravidelnou mřížku v KulmanLab CAD
description: Přepínače Grid a Snap v KulmanLab CAD překryjí plátno referenční mřížkou a zamknou pohyb kurzoru na body mřížky. Rozestup mřížky se automaticky přizpůsobuje aktuálnímu zvětšení, takže vždy ukazuje kulaté hodnoty modelu.
keywords: [CAD mřížka, přichycení k mřížce, rozestup mřížky, pomůcky pro kreslení, kulmanlab, tečky mřížky, ortogonální přichycení]
group: interface
order: 1
---

# Grid & Snap

Dvě přepínací tlačítka v ovládací liště umožňují překrýt plátno referenční mřížkou a při kreslení zamknout kurzor na její průsečíky.

| Tlačítko | Co dělá |
|----------|---------|
| **Grid** (*Zobrazit mřížku*) | Zobrazí na plátně mřížku z čar |
| **Snap** (*Přichytit k mřížce*) | Zamkne kurzor na nejbližší bod mřížky, když neplatí žádné přichycení ke geometrii, a tyto body zobrazí jako tečky |

Oba přepínače jsou nezávislé: můžete mřížku zobrazit bez přichytávání, nebo přichytávat s vypnutou Grid. Dokud je Snap zapnutý, jeho tečky se zobrazují v obou případech.

## Zapnutí mřížky a přichycení

Klikněte v ovládací liště na tlačítko **Zobrazit mřížku** nebo **Přichytit k mřížce** (tlačítka jsou značky; najetím na některé uvidíte jeho název). Aktivní stav je zvýrazněn. Nastavení se zachovává mezi relacemi. **Grid** je na začátku zapnutá a **Snap** vypnutý. Obojí najdete také ve skupině **Mřížka** v okně [Nastavení kreslení](../../commands/object-snap-settings/), kde jsou popsána i uchopení objektů, včetně přepínače **Uchopení objektů**, **F3**.

Když je zapnuto **Snap**, mřížka automaticky přepne zobrazení z čar na **tečky** — tečky označují přesné body, ke kterým se kurzor přichytí.

## Adaptivní rozestup mřížky

Rozestup mřížky se automaticky upravuje při přibližování tak, aby čáry mřížky byly na obrazovce vždy v příjemné vzdálenosti (~40 px). Krok je vždy „pěkné" číslo — násobek 1, 2 nebo 5 při jakékoli mocnině deseti:

| Příklad zvětšení / měřítka modelu | Krok mřížky |
|-----------------------------------|-------------|
| Oddáleno (velká oblast) | 100, 500, 1000 … |
| Střední zvětšení | 10, 20, 50 … |
| Přiblíženo (jemné detaily) | 1, 2, 5 … |
| Velmi blízko | 0,1, 0,2, 0,5 … |

To znamená, že každý bod přichycení leží na kulaté souřadnici v prostoru modelu — nehromadí se žádné odchylky v plovoucí řádové čárce.

## Priorita přichycení

**Přichycení ke kresbě má vždy přednost před mřížkou.** Kurzor se k bodu mřížky přichytí, pouze když není poblíž žádného kandidáta na přichycení ke geometrii (koncový bod, střed úsečky, střed kružnice, průsečík nebo uchopení objektů, které jste zapnuli, například tečna nebo kolmice). Přichycení k mřížce je označeno zvýrazněným křížkem, přichycení ke kresbě je zelené.

To znamená, že můžete kreslit se zapnutým přichytáváním k mřížce a přesto se přesně přichytávat k existující geometrii, když kurzor projde dostatečně blízko. Mřížka je záložní možnost, nikoli přepsání.

## Režim rozvržení

- **Modelový prostor** — tečky nebo čáry vyplňují celou viditelnou oblast plátna.
- **Prostor rozvržení (papír)** — se zapnutým Snap tečky pokrývají obdélník papíru, s roztečí a přichytáváním v jednotkách papíru. Je-li zapnutá jen Grid, samotný papír žádnou mřížku nemá.
- **Výřezy** — se zapnutou Grid a vypnutým Snap zobrazuje každý výřez čáry mřížky v souřadnicích modelu v měřítku výřezu.

## Typický postup

1. Před zahájením výkresu vyžadujícího pravidelné rozestupy zapněte **Grid** a **Snap**.
2. Přibližte na úroveň, kde krok mřížky odpovídá požadovanému přírůstku (např. přibližte, dokud nejsou tečky 10 jednotek od sebe).
3. Kreslete — kurzor se automaticky přichytává k bodům mřížky. Existující geometrie se stále přichytává normálně, když jste blízko ní.
4. **Snap** vypněte, když potřebujete volný pohyb kurzoru nebo chcete přichytávat pouze ke geometrii.
