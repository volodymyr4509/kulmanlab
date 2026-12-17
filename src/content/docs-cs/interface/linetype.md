---
title: Výběr typu čáry v panelu nástrojů — ovládání vzorů čar v KulmanLab CAD
description: Výběr typu čáry v panelu nástrojů KulmanLab CAD nastavuje vzor čáry použitý na všechny nově nakreslené objekty. Podporuje všechny typy čar načtené z aktuálního souboru DXF plus vestavěné typy čar From Layer (ByLayer) a Continuous.
keywords: [CAD typ čáry, vzor čáry, čárkovaná čára, typ čáry DXF, ByLayer typ čáry, kulmanlab]
group: interface
order: 4
---

# Linetype

Čip **linetype** v panelu nástrojů řídí vzor čáry přiřazený každému novému objektu, který nakreslíte. Kliknutím na něj otevřete rozbalovací výběr.

## Možnosti

| Hodnota | Význam |
|---------|--------|
| **From Layer** | Objekt zdědí typ čáry definovaný na jeho hladině. V DXF se uvádí jako `ByLayer`. |
| **Continuous** | Plná nepřerušená čára — bez vzoru čárkování. |
| **Pojmenované typy čar** | Jakýkoli čárkovaný typ čáry ve výkresu (např. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Rozbalovací nabídka zobrazuje živý náhled každého vzoru a jeho definiční řetězec. |

## Jak se použije

Vybraný typ čáry se použije na každý objekt vytvořený po změně. Nemění zpětně existující objekty.

Chcete-li změnit typ čáry existujících objektů, vyberte je a upravte pole **Linetype** v panelu vlastností, nebo použijte [MatchProperties](../../commands/match-properties/) ke zkopírování z jiného objektu.

## Měřítko typu čáry

Každý objekt má také vlastnost **Linetype Scale** (výchozí `1`). Vzor čáry se tímto činitelem násobí. Hodnota `2` udělá čárky dvakrát delší; `0.5` poloviční. Upravte ji v panelu vlastností po výběru objektu.

## Dostupné typy čar

Rozbalovací nabídka vypisuje typy čar aktuálního výkresu. Nový výkres už má standardní sadu — `ACAD_ISO02W100` až `ACAD_ISO15W100` a `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` a `PHANTOM` s jejich velikostmi `2` a `X2`. Když importujete DXF, typy čar z jeho tabulky `LTYPE` jsou na prvním místě a za nimi standardní, které soubor neuvádí.

Pokud potřebujete typ čáry, který v seznamu není, importujte soubor DXF, který jej obsahuje — typ čáry se pak objeví ve výběru pro tento výkres.

## Kompatibilita s DXF

Názvy typů čar se ukládají jako řetězce v záznamech objektů. `ByLayer` a `ByBlock` jsou standardní zástupné hodnoty DXF. Pojmenované typy čar a jejich vzory čárek, mezer a teček se při exportu zachovávají. Tvary nebo text vložené do složeného typu čáry nikoli.
