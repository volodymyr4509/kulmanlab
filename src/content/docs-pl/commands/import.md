---
title: Import — Otwieranie plików DXF lub JSON z komputera albo Dysku Google
description: "Użyj polecenia Import, aby otworzyć pliki DXF lub JSON KulmanLab z komputera albo Dysku Google w KulmanLab CAD. Obsługuje linie, okręgi, łuki, elipsy, polilinie, splajny, punkty, tekst, wymiary, odnośniki, kreskowania, bryły i odniesienia do bloków."
keywords: [import pliku DXF, import z Dysku Google, otwieranie DXF w przeglądarce, import pliku CAD online, otwieranie pliku DXF, przeglądarka DXF w przeglądarce, import JSON CAD, KulmanLab import, darmowa przeglądarka DXF CAD, ładowanie rysunku, DXF do przeglądarki]
group: file
order: 1
---

# Import

Polecenie **Import** ładuje istniejący rysunek do KulmanLab CAD, z komputera albo z Dysku Google. Obsługiwany jest zarówno standardowy format **DXF**, jak i własny format **JSON** KulmanLab.

## Jak zaimportować plik

1. Kliknij przycisk **Import** na pasku narzędzi (ikona folderu) w panelu Plik u góry ekranu. Otwiera się małe menu z dwiema pozycjami: **Z tego komputera** i **Z Dysku Google**.
2. Wybierz **Z tego komputera** albo wpisz `Importuj` w terminalu. Otwiera się selektor plików przeglądarki. Przejdź do pliku rysunku i go zaznacz.
3. Rysunek ładuje się na płótno, a widok automatycznie dopasowuje się do wszystkich elementów. Przy dużych plikach pod paskiem narzędzi przesuwa się pasek postępu, dopóki rysunek się nie pojawi.

Alternatywnie możesz przeciągnąć i upuścić plik bezpośrednio na płótno.

## Import z Dysku Google

Wybierz **Z Dysku Google** w menu Import albo wpisz `ImportujZDyskuGoogle` w terminalu.

1. Za pierwszym razem Google otwiera okno logowania z prośbą o dostęp. KulmanLab prosi tylko o pliki, które sam otwiera lub zapisuje, nigdy o resztę Twojego Dysku.
2. Własny selektor plików Google pokazuje pliki DXF i JSON w **Mój dysk** i **Udostępnione mi**. Wybierz jeden.
3. Plik jest pobierany i importowany dokładnie jak plik z komputera — te same formaty, to samo nazewnictwo, ten sam pasek ładowania. Oryginał na Dysku jest tylko odczytywany, nigdy zmieniany.

DXF, który Dysk przechowuje pod ogólnym typem pliku, nie jest wyświetlany; pobierz go i zaimportuj **z tego komputera**.

Jeśli import się nie uda, terminal podaje przyczynę: *Nie udało się otworzyć pliku z Dysku Google — sprawdź połączenie i spróbuj ponownie* albo *Tego pliku nie ma już na Dysku Google*, gdy został przeniesiony lub usunięty. Tam, gdzie Google jest nieosiągalny, przycisk Import pomija menu i od razu otwiera selektor plików.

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

Rysunek jest automatycznie zapisywany w pamięci przeglądarki (IndexedDB) po zaimportowaniu, dzięki czemu pojawia się w panelu [File Manager](../file-manager/) i przeżywa przeładowania strony. Jeśli przeglądarka nie może go zapisać (jej pamięć jest pełna lub zablokowana), terminal ostrzega raz, że zmiany przepadną po zamknięciu karty, i radzi wyeksportować rysunek, aby zachować pracę.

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

- [Export Manager](../export-manager/) — zapisz bieżący rysunek jako DXF lub JSON na komputerze albo Dysku Google
- [Udostępnij](../share/) — wyślij link otwierający kopię rysunku
- [File Manager](../file-manager/) — przeglądanie i przywracanie rysunków zapisanych w przeglądarce
- [New File](../new-file/) — tworzenie pustego rysunku
