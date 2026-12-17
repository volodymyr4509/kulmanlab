---
title: Export Manager — Pobierz Rysunki jako DXF lub JSON
description: "Pobierz bieżący rysunek jako DXF lub JSON, zaznaczając, które typy obiektów i style mają trafić do pliku. Oba zawierają geometrię, tekst, wymiary, odnośniki, kreskowania, bryły i odniesienia do bloków, a także warstwy i rodzaje linii."
keywords: [eksport DXF, eksport pliku CAD, pobierz DXF przeglądarka, zapisz DXF online, eksport JSON CAD, eksport KulmanLab, pobierz plik CAD, eksport DXF, zapisz rysunek do pliku, pobieranie DXF]
group: file
order: 6
---

# Export Manager

Polecenie `MenedżerEksportu` pobiera bieżący rysunek do twojego systemu plików jako **DXF** dla zgodności z innymi narzędziami CAD albo jako **JSON** dla wiernych zapisów wewnątrz KulmanLab CAD. Jedna lista wyboru decyduje, co trafia do pliku.

## Jak eksportować

1. Kliknij przycisk **Export** na pasku narzędzi (ikona pobierania) w panelu plików lub wpisz `MenedżerEksportu` w terminalu.
2. Otwiera się okno **Menedżer eksportu** z listą typów obiektów rysunku i listą jego stylów; każdy wiersz ma pole wyboru i liczbę.
3. Odznacz to, co chcesz pominąć. Na starcie zaznaczone jest wszystko.
4. Kliknij **Eksportuj JSON** lub **Eksportuj DXF**. Plik trafia do domyślnego folderu pobierania, a okno się zamyka.

Naciśnij `Escape`, aby zamknąć okno bez eksportowania.

## Wybór tego, co zostanie wyeksportowane

Lista **Obiekt** ma wiersz dla każdego typu, który rysunek rzeczywiście zawiera, spośród:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Lista **Styl** ma trzy wiersze: style tekstu, style odnośników i style wymiarów. Odznaczenie któregoś zostawia w pliku tylko jego style wbudowane, takie jak `Standard`.

- **Jeden wybór służy obu formatom.** To, co odznaczysz, zostaje pominięte zarówno po kliknięciu **Eksportuj JSON**, jak i **Eksportuj DXF**.
- **Pole wyboru w nagłówku listy** zaznacza lub odznacza całą listę.
- **Liczby to migawka.** Powstają przy otwarciu okna. Zamknij i otwórz ponownie, aby je odświeżyć.
- **Lista Entity obejmuje przestrzeń modelu.** Liczy i filtruje tylko elementy przestrzeni modelu. Wszystko, co narysowano na arkuszu lub wewnątrz definicji bloku, trafia do pliku niezależnie od zaznaczeń.
- **Nic nie jest usuwane.** Odznaczanie kształtuje wyłącznie plik wynikowy; sam rysunek pozostaje nietknięty.

**Linear Dimensions** obejmuje wymiary liniowe, wyrównane i ciągłe: jeden typ obiektu tworzony przez trzy różne polecenia. Promień, średnica i kąt mają własne wiersze.

Dzięki temu łatwo przygotować plik do cięcia. Odznacz Text, wiersze wymiarów, Leaders i Hatches, a **Eksportuj DXF** pozostawi w przestrzeni modelu tylko geometrię cięcia — zobacz [przygotowanie DXF do cięcia laserem](/pl/blog/prepare-dxf-for-laser-cutting/).

## Wybór formatu

| Format | Rozszerzenie | Najlepsze do | Ograniczenia |
|--------|-------------|--------------|--------------|
| **JSON** *(natywny)* | `.json` | Zapisywanie pracy do ponownego otwarcia w KulmanLab CAD | Niekompatybilny z innymi narzędziami CAD |
| **DXF** | `.dxf` | Udostępnianie w FreeCAD, LibreCAD itp. | Ile przetrwa, zależy od programu odbierającego |

**Kiedy używać JSON:** zawsze, gdy chcesz zapisać pełną kopię swojej pracy. JSON to natywny format KulmanLab, który dokładnie zachowuje każdy element — w tym wymiary, odnośniki, hatch i wszystkie dane warstw.

**Kiedy używać DXF:** gdy musisz przekazać rysunek komuś korzystającemu z innej aplikacji CAD. Wyeksportowany plik używa formatu DXF AC1032 i można go otworzyć w większości narzędzi zgodnych z DXF.

## Co jest eksportowane w każdym formacie

### Eksport JSON

Uwzględniony jest każdy typ elementu:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Wymiary (liniowy, wyrównany, ciągły, promień, średnica, kąt)
- Leaders (multileadery)
- Hatches, wraz z ich wzorem, skalą, kątem i punktem początkowym
- Layers i Linetypes
- Arkusze z ich rzutniami oraz style tekstu, linii odniesienia i wymiarowania
- Bryły i odniesienia do bloków wraz z blokami, które rysują

### Eksport DXF

Uwzględniony jest każdy typ elementu:

- Lines, Circles, Arcs, Ellipses, Polylines (eksportowane jako `LWPOLYLINE`), Splines, Points
- Text
- Wymiary (liniowy, wyrównany, ciągły, promień, średnica, kąt)
- Leaders (multileadery)
- Hatches, wraz z ich wzorem, skalą, kątem i punktem początkowym
- Layers i Linetypes
- Układy, z nazwami, formatem papieru i kolejnością zakładek, wszystkim, co na nich narysowano, oraz rzutniami ze skalą i blokadą — dzięki temu układ wraca nienaruszony po ponownym otwarciu pliku
- Bryły jako `SOLID`, a odniesienia do bloków jako `INSERT` z wartościami atrybutów; ich bloki są zapisywane jako definicje bloków

Plik jest zapisywany jako DXF AC1032, więc rysunek wyeksportowany z KulmanLab otwiera się w innych narzędziach obsługujących DXF z nienaruszonymi opisami, a nie dociera jako naga geometria.

To, co następnie zrobi z nim każdy program odbierający, wciąż bywa różne — obsługa DXF różni się między narzędziami, a starsze może pominąć obiekty, które nowsze odczytuje. Jeśli rysunek musi wyglądać identycznie wszędzie, [Menedżera druku](../print-manager/) uchwyci go zamiast tego jako PDF lub obraz.

## Jednostki DXF

Lista **Jednostki DXF** pod listami określa, jaką jednostkę deklaruje plik: Milimetry (domyślnie), Centymetry, Metry, Cale, Stopy lub Bez jednostek. Liczby są zapisywane dokładnie tak, jak narysowano; zmienia się tylko zadeklarowana jednostka, którą wycinarka laserowa lub inne narzędzie CAD odczytuje, by ustalić wymiary części. Lista zaczyna od wiersza **Jednostki** w [Opcjach](../options/) za każdym razem, gdy otwiera się Menedżer eksportu; jednostka wybrana tutaj dotyczy tylko tego eksportu, a następny znów zaczyna od Opcji.

## Nazwa eksportowanego pliku

Pobrany plik otrzymuje nazwę na podstawie bieżącego pliku rysunku (np. `myplan.json`). Rozszerzenie zmienia się zgodnie z wybranym formatem. Rysunek, któremu nigdy nie nadano nazwy, eksportuje się jako `drawing.dxf` lub `drawing.json`.

## Różnica między Export Manager a Menedżerem druku

| Funkcja | Export Manager | Menedżer druku |
|---------|-----------------|-----------------|
| Wyjście | Plik źródłowy wektorowy (.dxf / .json) | Obraz rastrowy (.png / .jpeg / .webp / .pdf) |
| Edytowalny w innych narzędziach | Tak (DXF) | Nie |
| Zachowuje layers i linetypes | Tak | Nie (renderowane płasko) |
| Przechwytuje wymiary i leadery | Tak | Tak |

Użyj **Export Manager**, gdy potrzebujesz edytowalnego pliku. Użyj [Menedżera druku](../print-manager/), gdy potrzebujesz wizualnego zrzutu.

## Powiązane polecenia

- [Import](../import/) — otwórz plik DXF lub JSON
- [Menedżer druku](../print-manager/) — eksportuj płótno jako obraz PNG, JPEG, WebP lub PDF
- [File Manager](../file-manager/) — przeglądaj rysunki zapisane w pamięci przeglądarki
