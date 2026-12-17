---
title: Selektor typów linii — Kontrolowanie wzorców przerywanych
description: "Selektor typów linii na pasku narzędzi KulmanLab CAD ustawia wzorzec przerywany stosowany do wszystkich nowo rysowanych elementów. Obsługuje wszystkie typy linii załadowane z bieżącego pliku DXF oraz wbudowane typy linii: Jak warstwa (ByLayer) i Ciągły."
keywords: [typ linii CAD, wzorzec przerywany, linia przerywana, typ linii DXF, typ linii ByLayer, kulmanlab]
group: interface
order: 4
---

# Typ linii

Chip **typ linii** na pasku narzędzi kontroluje wzorzec przerywany przypisany do każdego nowego elementu, który rysujesz. Kliknij go, aby otworzyć listę rozwijaną selektora.

## Opcje

| Wartość | Znaczenie |
|---------|-----------|
| **Z warstwy** | Element dziedziczy typ linii zdefiniowany na swojej warstwie. Wyświetlany jako `ByLayer` w DXF. |
| **Ciągły** | Ciągła nieprzerwana linia — bez wzorca przerywanego. |
| **Nazwane typy linii** | Dowolny przerywany typ linii z rysunku (np. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, ...). Lista rozwijana pokazuje podgląd na żywo każdego wzorca i jego ciąg definicji. |

## Jak ma zastosowanie

Wybrany typ linii jest stosowany do każdego elementu utworzonego po zmianie. Nie wpływa retroaktywnie na istniejące elementy.

Aby zmienić typ linii istniejących elementów, zaznacz je i edytuj pole **Typ linii** w panelu właściwości, lub użyj [Match Properties](../../commands/match-properties/), aby skopiować go z innego elementu.

## Skala typu linii

Każdy element ma również właściwość **Skala typu linii** (domyślna `1`). Wzorzec przerywany jest mnożony przez ten współczynnik. Wartość `2` wydłuża kreski dwa razy; `0.5` skraca je o połowę. Edytuj ją w panelu właściwości po zaznaczeniu elementu.

## Dostępne typy linii

Lista rozwijana zawiera typy linii bieżącego rysunku. Nowy rysunek ma już standardowy zestaw — od `ACAD_ISO02W100` do `ACAD_ISO15W100` oraz `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` i `PHANTOM` wraz z ich rozmiarami `2` i `X2`. Po zaimportowaniu DXF najpierw pojawiają się typy linii z jego tabeli `LTYPE`, a po nich standardowe, których plik nie nazywa.

Jeśli potrzebujesz typu linii, którego nie ma na liście, zaimportuj plik DXF, który go zawiera — typ linii pojawi się w selektorze dla tego rysunku.

## Zgodność z DXF

Nazwy typów linii są przechowywane jako ciągi w rekordach elementów. `ByLayer` i `ByBlock` to standardowe wartości strażnicze DXF. Nazwane typy linii oraz ich wzorce kresek, przerw i kropek są zachowywane przy eksporcie. Kształty i tekst osadzone w złożonym typie linii nie są zachowywane.
