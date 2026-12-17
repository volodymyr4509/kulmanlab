---
title: Import — Otwieranie plików DXF lub JSON w KulmanLab CAD
description: "Użyj polecenia Import, aby otworzyć pliki DXF lub JSON KulmanLab w KulmanLab CAD. Obsługuje linie, okręgi, łuki, elipsy, polilinie, splajny, punkty, tekst, wymiary, odnośniki, kreskowania, bryły i odniesienia do bloków."
keywords: [import pliku DXF, otwieranie DXF w przeglądarce, import pliku CAD online, otwieranie pliku DXF, przeglądarka DXF w przeglądarce, import JSON CAD, KulmanLab import, darmowa przeglądarka DXF CAD, ładowanie rysunku, DXF do przeglądarki]
group: file
order: 1
---

# Import

Polecenie **Import** ładuje istniejący rysunek z lokalnego systemu plików do KulmanLab CAD. Obsługiwany jest zarówno standardowy format **DXF**, jak i własny format **JSON** KulmanLab.

## Jak zaimportować plik

1. Kliknij przycisk **Import** na pasku narzędzi (ikona folderu) w panelu Plik u góry ekranu.
2. Otwiera się selektor plików przeglądarki. Przejdź do pliku rysunku i go zaznacz.
3. Rysunek ładuje się na płótno, a widok automatycznie dopasowuje się do wszystkich elementów. Przy dużych plikach pod paskiem narzędzi przesuwa się pasek postępu, dopóki rysunek się nie pojawi.

Alternatywnie możesz przeciągnąć i upuścić plik bezpośrednio na płótno.

## Obsługiwane formaty plików

| Format | Rozszerzenie | Kiedy używać |
|--------|-------------|-------------|
| **DXF** | `.dxf` | Rysunki z FreeCAD, LibreCAD lub innych narzędzi CAD |
| **JSON** *(natywny)* | `.json` | Rysunki wcześniej zapisane z KulmanLab CAD — pełna wierność |

## Co jest importowane z DXF

KulmanLab analizuje następujące typy elementów DXF:

| Typ elementu | Kod DXF | Uwagi |
|-------------|----------|-------|
| Linia | `LINE` | |
| Okrąg | `CIRCLE` | |
| Łuk | `ARC` | |
| Elipsa | `ELLIPSE` | |
| Polilinia | `LWPOLYLINE`, `POLYLINE` | Siatki wielokątowe i wielościenne są pomijane |
| Splajn | `SPLINE` | |
| Punkt | `POINT` | |
| Tekst | `TEXT`, `MTEXT` | |
| Wymiar | `DIMENSION` | |
| Linia wielokierunkowa | `MULTILEADER` | |
| Leader | `LEADER` | Wczytywana jako wieloliniowa linia odniesienia bez własnego tekstu; sąsiadująca adnotacja jest wczytywana jako tekst |
| Hatch | `HATCH` | Odczytywane są nazwa, skala i kąt wzoru; nazwa, której nie ma w Twojej bibliotece wzorów, powraca do ANSI31. Zobacz [Hatch](../hatch/) |
| Block Reference | `INSERT` | Rysowane tak, jak zapisał je plik: z wartościami atrybutów i bez obiektów ukrytych przez stan bloku dynamicznego |
| Solid | `SOLID` | Płaskie wypełnienie o trzech lub czterech narożnikach, jak czarne odcinki podziałki |

Definicje warstw tabele typów linii oraz style tekstu, linii odniesienia i wymiarowania są również importowane z pliku DXF, gdy są obecne.

Importowane są też układy, każdy z własnym formatem papieru, rzutniami i obiektami, a ich zakładki otwierają się w kolejności z pliku. To, co narysowano na układzie — tabliczka rysunkowa, ramka, notatki — zostaje na tym układzie, zamiast trafić do przestrzeni modelu.

Elementy używające nieobsługiwanych typów DXF są pomijane — reszta rysunku i tak się ładuje, a terminal wymienia każdy pominięty typ wraz z liczbą.

## Nazewnictwo plików i przechowywanie

Zaimportowany plik zachowuje swoją oryginalną nazwę. Jeśli ta nazwa jest już używana przez inny zapisany rysunek, automatycznie dodawany jest przyrostek w stylu Findera/Eksploratora (`mojplan (2)`, `mojplan (3)`, …), dzięki czemu istniejący wpis nigdy nie zostaje nadpisany. Plik możesz później zmienić nazwę z poziomu [File Manager](../file-manager/#zmiana-nazwy-pliku).

Rysunek jest automatycznie zapisywany w pamięci przeglądarki (IndexedDB) po zaimportowaniu, dzięki czemu pojawia się w panelu [File Manager](../file-manager/) i przeżywa przeładowania strony.

## Co dzieje się z bieżącym rysunkiem

Import zastępuje bieżące płótno. Nie ma scalania ani dołączania. Otwarty wcześniej rysunek jest już zapisany w pamięci przeglądarki i można go ponownie otworzyć z [File Manager](../file-manager/).

## Przy uruchomieniu

KulmanLab automatycznie ponownie otwiera ostatnio edytowany plik przy ładowaniu strony. Jeśli nie istnieją żadne zapisane pliki, ładowany jest domyślny przykładowy rysunek.

## Rozwiązywanie problemów

| Problem | Prawdopodobna przyczyna | Rozwiązanie |
|---------|-------------|-----|
| Płótno jest puste po imporcie | Plik zawiera tylko typy elementów, które nie są odczytywane | Są one pomijane — terminal wypisuje każdy pominięty typ z liczbą, na przykład `Nie udało się odczytać 3DFACE: 12`. Plik, który w ogóle nie jest prawidłowym rysunkiem, zgłasza `Nie udało się odczytać <file>: to nie jest prawidłowy plik rysunku` |
| Przycisk importu nic nie robi | Przeglądarka zablokowała selektor plików | Kliknij przycisk jeszcze raz; niektóre przeglądarki wymagają nowego gestu użytkownika |
| Wymiary wyglądają nieprawidłowo | DXF z narzędzia zapisującego niestandardową geometrię wymiarów | Ponownie wyeksportuj z aplikacji źródłowej używając aktualnej wersji DXF |

## Powiązane polecenia

- [Export Manager](../export-manager/) — pobieranie bieżącego rysunku jako DXF lub JSON
- [File Manager](../file-manager/) — przeglądanie i przywracanie rysunków zapisanych w przeglądarce
- [New File](../new-file/) — tworzenie pustego rysunku
