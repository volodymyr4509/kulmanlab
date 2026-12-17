---
title: "Polecenie DimensionStyle — tworzenie i zarządzanie nazwanymi stylami wymiarów"
description: "Twórz i zarządzaj nazwanymi stylami wymiarów CAD: strzałki, linie pomocnicze, znaczniki środka, tekst, dokładność, wyrównanie i zgodność z DXF DIMSTYLE."
keywords: [styl wymiarów CAD, DIMSTYLE, menedżer wymiarów CAD, strzałki wymiarowe, dokładność wymiarów, znaczniki środka, styl wymiarów DXF, kulmanlab]
group: style
order: 8
---

# DimensionStyle

Polecenie `StylWymiaru` otwiera okno do tworzenia, edytowania, podglądu i wybierania nazwanych stylów wymiarowania. Każdy nowy wymiar liniowy, dopasowany, promienia, średnicy lub kątowy kopiuje w chwili utworzenia styl *bieżący*. Istniejące wymiary nie są na bieżąco powiązane ze stylem.

## Otwieranie okna stylu wymiarowania

- Wpisz `StylWymiaru` w terminalu **lub**
- Kliknij etykietę panelu **Opisy**, aby otworzyć jego ustawienia, a następnie przycisk **Styl wymiarowania**.

Lista po lewej zawiera wszystkie widoczne style wymiarowania. Znacznik wyboru wskazuje styl bieżący. Kliknij styl, aby go edytować; użyj ołówka obok nazwy, aby ją zmienić.

## Linie i strzałki

| Pole | Za co odpowiada |
|---|---|
| Strzałka 1 / Strzałka 2 | Dwa symbole grotów. Można je wybierać niezależnie. |
| Rozmiar strzałki | Rozmiar grota w jednostkach rysunku. |
| Odsunięcie linii pomocniczej | Odstęp między mierzoną geometrią a początkiem każdej linii pomocniczej. |
| Wysunięcie linii pomocniczej | Jak daleko każda linia pomocnicza wystaje poza linię wymiarową. |
| Znacznik środka / Rozmiar znacznika środka | `Brak`, centralny `Znacznik` lub `Linie` środka dla wymiarów promienia i średnicy, oraz ich rozmiar. |

## Tekst

| Pole | Za co odpowiada |
|---|---|
| Styl tekstu | Jednorazowe szybkie wypełnienie pól Czcionka, Wysokość tekstu, Pogrubienie, Kursywa i Tekst w ramce z nazwanego [stylu tekstu](../text-style/). |
| Czcionka / Wysokość tekstu | Krój pisma i wysokość etykiety nowych wymiarów. |
| Pogrubienie / Kursywa / Tekst w ramce | Formatowanie etykiety i opcjonalna prostokątna ramka. |
| Odstęp tekstu | Odstęp między linią wymiarową a etykietą. |
| Wyrównanie tekstu | Jedna z dziewięciu pozycji wokół linii wymiarowej. |
| Tekst wyrównany | Obraca etykietę wraz z linią wymiarową, zamiast trzymać ją poziomo. |
| Format jednostek | Sposób zapisu długości: Naukowy, Dziesiętny, Inżynierski, Architektoniczny, Ułamkowy lub Systemowy. |
| Dokładność | Dokładność wartości liniowych, dopasowanych, promienia i średnicy, odczytywana tak, jak zapisuje ją format jednostek długości. |
| Format jednostek kąta | Sposób zapisu kątów: Stopnie dziesiętne, Stopnie/minuty/sekundy, Grady lub Radiany. |
| Dokładność kąta | Dokładność wartości kątowych, odczytywana tak, jak zapisuje ją format jednostek kąta. |

Styl tekstu to szybkie wypełnienie, a nie stałe powiązanie. Zmiana skopiowanego pola nie zmienia źródłowego stylu tekstu, a późniejsze edycje stylu tekstu nie aktualizują stylu wymiarowania.

Podgląd korzysta z tych samych mechanizmów rysowania co płótno. Przełączaj między próbkami liniową, promienia, średnicy i kątową, aby przed zapisem sprawdzić strzałki, znaczniki środka, położenie tekstu, dokładność i ramki.

## Tworzenie, zmiana nazwy i usuwanie stylów

- **Duplikuj** kopiuje wybrany styl pod następną wolną nazwą (`DimStyle1`, `DimStyle2`, …).
- Aby zmienić nazwę, użyj ołówka w wierszu stylu. Nazwy `Standard` nie można zmienić.
- **Usuń** usuwa wybrany styl tylko wtedy, gdy nie jest ani `Standard`, ani stylem bieżącym.

Nazwy nie mogą być puste, muszą być unikalne nawet wśród ukrytych stylów i poprawne dla DXF. Nazwy zawierające `` < > / \ " : ; ? * | , = ` `` są odrzucane, a **OK** pozostaje nieaktywne, dopóki każdy widoczny styl nie ma poprawnej nazwy.

Style opisowe (annotative) zaimportowane z DXF są ukryte, ponieważ skalowanie opisowe nie jest jeszcze rysowane. Ich rekordy pozostają w rysunku i są zachowywane przy eksporcie.

## Ustawianie stylu bieżącego

**Ustaw bieżący** sprawia, że wybrany styl staje się domyślny dla kolejnych wymiarów. Lista rozwijana obok **Styl wymiarowania** w ustawieniach panelu Opisy daje ten sam wybór bez otwierania okna.

Styl wymiarowania jest kopiowany w chwili tworzenia. Istniejące wymiary nie zmieniają się, gdy styl źródłowy jest edytowany, przemianowany lub usunięty. [Dimension Continue](../dim-continue/) kopiuje natomiast większość wyglądu z wymiaru bazowego.

## Zapisywanie zmian

Nie ma anulowania: zmiany są zapisywane na bieżąco — przy przełączaniu stylów, duplikowaniu, usuwaniu, ustawianiu stylu bieżącego lub zamykaniu okna. **OK**, przycisk **✕**, kliknięcie tła i `Escape` zamykają okno i zachowują zmiany. Dopóki któraś nazwa stylu jest niepoprawna, nic nie jest zapisywane, więc popraw ją przed zamknięciem.

## Zgodność z DXF

KulmanLab importuje i eksportuje nazwane rekordy tabeli `DIMSTYLE`, w tym oddzielne groty, rozmiar strzałki, odsunięcie i wysunięcie linii pomocniczych, wysokość i odstęp tekstu, przyleganie i wyrównanie tekstu, format i dokładność jednostek długości i kąta, typ i rozmiar znacznika środka, ramki, odwołania do stylów tekstu oraz flagę opisową. Przy imporcie DXF nadpisania `DSTYLE` poszczególnych elementów mają pierwszeństwo przed stylem nazwanym. Czcionka, pogrubienie i kursywa nie są polami `DIMSTYLE`: wracają tylko przez przywołany styl tekstu inny niż `Standard`, który do nich pasuje.

Przy eksporcie przywoływane rekordy `STYLE` używają zmiennej wysokości (`40 = 0`) i przechowują ostatnio użytą wysokość w grupie `42`. Dzięki temu stała wysokość stylu tekstu w innych aplikacjach CAD nie nadpisuje własnej wysokości tekstu stylu wymiarowania.

## Powiązane polecenia

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [StylTekstu](../text-style/)
