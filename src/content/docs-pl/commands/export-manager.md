---
title: Export Manager — Zapisuj rysunki jako DXF lub JSON na komputerze lub Dysku Google
description: "Zapisz bieżący rysunek jako DXF lub JSON na komputerze albo na własnym Dysku Google, zaznaczając, które typy obiektów i style mają trafić do pliku. Oba zawierają geometrię, tekst, wymiary, odnośniki, kreskowania, bryły i odniesienia do bloków, a także warstwy i rodzaje linii."
keywords: [eksport DXF, zapis DXF na Dysk Google, eksport na Dysk Google, eksport pliku CAD, pobierz DXF przeglądarka, zapisz DXF online, eksport JSON CAD, eksport KulmanLab, pobierz plik CAD, eksport DXF, zapisz rysunek do pliku, pobieranie DXF]
group: file
order: 6
---

# Export Manager

Polecenie `MenedżerEksportu` zapisuje bieżący rysunek jako **DXF** dla zgodności z innymi narzędziami CAD albo jako **JSON** dla wiernych zapisów wewnątrz KulmanLab CAD. Trafia na Twój komputer jako pobrany plik albo do folderu KulmanLab na Twoim [Dysku Google](#zapisywanie-na-dysku-google). Jedna lista wyboru decyduje, co trafia do pliku.

## Jak eksportować

1. Kliknij przycisk **Export** na pasku narzędzi (ikona pobierania) w panelu plików lub wpisz `MenedżerEksportu` w terminalu.
2. Otwiera się okno **Menedżer eksportu**. Po lewej są karty **Format** i **Zapisz w**; po prawej, pod **Wybierz, co dołączyć**, lista typów obiektów rysunku i lista jego stylów, każdy wiersz z polem wyboru i liczbą. Wiersz nad nimi pokazuje na przykład *12 z 12 obiektów*.
3. Wybierz **DXF** lub **JSON** w polu **Format** i sprawdź listę **Jednostki** obok.
4. W polu **Zapisz w** wybierz **Ten komputer** lub **Dysk Google**.
5. Odznacz to, co chcesz pominąć. Na starcie zaznaczone jest wszystko.
6. Kliknij **Eksportuj**. Okno zamyka się po pobraniu pliku lub zapisaniu go na Dysku.

Naciśnij `Escape`, kliknij **Anuluj** lub ✕ albo kliknij poza oknem, aby zamknąć je bez eksportowania. Okno ma stały rozmiar niezależnie od wybranego formatu i miejsca zapisu. **Format** i **Zapisz w** są zapamiętywane na następny raz; nowy użytkownik zaczyna od JSON i Dysku Google.

## Wybór tego, co zostanie wyeksportowane

Lista **Obiekt** ma wiersz dla każdego typu, który rysunek rzeczywiście zawiera, spośród:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Lista **Styl** ma trzy wiersze: style tekstu, style odnośników i style wymiarów. Odznaczenie któregoś zostawia w pliku tylko jego style wbudowane, takie jak `Standard`.

- **Jeden wybór służy obu formatom.** To, co odznaczysz, zostaje pominięte niezależnie od tego, czy format to **JSON**, czy **DXF**.
- **Pole wyboru w nagłówku listy** zaznacza lub odznacza całą listę.
- **Liczby to migawka.** Powstają przy otwarciu okna. Zamknij i otwórz ponownie, aby je odświeżyć.
- **Lista Entity obejmuje przestrzeń modelu.** Liczy i filtruje tylko elementy przestrzeni modelu. Wszystko, co narysowano na arkuszu lub wewnątrz definicji bloku, trafia do pliku niezależnie od zaznaczeń.
- **Nic nie jest usuwane.** Odznaczanie kształtuje wyłącznie plik wynikowy; sam rysunek pozostaje nietknięty.

**Linear Dimensions** obejmuje wymiary liniowe, wyrównane i ciągłe: jeden typ obiektu tworzony przez trzy różne polecenia. Promień, średnica i kąt mają własne wiersze.

Dzięki temu łatwo przygotować plik do cięcia. Odznacz Text, wiersze wymiarów, Leaders i Hatches, a eksport jako **DXF** pozostawi w przestrzeni modelu tylko geometrię cięcia — zobacz [przygotowanie DXF do cięcia laserem](/pl/blog/prepare-dxf-for-laser-cutting/).

## Wybór formatu

Przełącznik **Format** u góry lewej kolumny wybiera typ pliku dla jednego przycisku **Eksportuj**.

| Format | Rozszerzenie | Najlepsze do | Ograniczenia |
|--------|-------------|--------------|--------------|
| **JSON** *(natywny)* | `.json` | Zapisywanie pracy do ponownego otwarcia w KulmanLab CAD | Niekompatybilny z innymi narzędziami CAD |
| **DXF** | `.dxf` | Udostępnianie w FreeCAD, LibreCAD itp. | Ile przetrwa, zależy od programu odbierającego |

**Kiedy używać JSON:** zawsze, gdy chcesz zapisać pełną kopię swojej pracy. JSON to natywny format KulmanLab, który dokładnie zachowuje każdy element — w tym wymiary, odnośniki, hatch i wszystkie dane warstw.

**Kiedy używać DXF:** gdy musisz przekazać rysunek komuś korzystającemu z innej aplikacji CAD. Wyeksportowany plik używa formatu DXF AC1032 i można go otworzyć w większości narzędzi zgodnych z DXF.

## Zapisywanie na Dysku Google

W polu **Zapisz w** wybierz **Dysk Google**, aby umieścić plik na własnym Dysku zamiast go pobierać. Notatka pod wyborem mówi, dokąd trafia.

- **Folder KulmanLab.** Plik ląduje w folderze o nazwie KulmanLab na Twoim Dysku. KulmanLab prosi Google tylko o dostęp do plików, które sam zapisuje (uprawnienie `drive.file`), więc nie sięga do niczego innego na Dysku.
- **Ponowny zapis aktualizuje plik.** Ponowny eksport tego samego rysunku w tym samym formacie nadpisuje jego plik na Dysku zamiast dodawać kopię. DXF i JSON jednego rysunku to dwa osobne pliki.
- **Logowanie.** Za pierwszym razem Google otwiera okno logowania z prośbą o ten dostęp. Potem KulmanLab korzysta z niego, dopóki trwa, więc pytania pojawiają się rzadziej. Dostęp możesz w każdej chwili odebrać w uprawnieniach swojego konta Google.
- **Po zakończeniu.** Terminal podaje *Zapisano na Dysk Google* wraz z nazwą pliku.

Jeśli zapis się nie uda, obok **Eksportuj** pojawia się komunikat, a okno zostaje otwarte, żebyś mógł spróbować ponownie:

| Komunikat | Co zrobić |
|---|---|
| Nie zezwolono na dostęp do Dysk Google | Zamknąłeś okno Google lub odmówiłeś. Wyeksportuj ponownie i zezwól na dostęp. |
| Okno logowania Google zostało zablokowane | Zezwól na wyskakujące okna dla tej witryny i spróbuj ponownie. |
| Nie udało się zapisać na Dysk Google | Sprawdź połączenie i spróbuj ponownie. |

Wybierz zamiast tego **Ten komputer**, a przeglądarka pobierze plik, zwykle do folderu Pobrane, i każdy eksport tworzy nowy plik.

:::note Niedostępne wszędzie
Google jest nieosiągalny w niektórych krajach. Tam karta **Zapisz w** jest ukryta, a Export Manager tylko pobiera pliki.
:::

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

## Jednostki

Lista **Jednostki** pod polem **Format** określa, jaką jednostkę deklaruje DXF: milimetry (domyślnie), centymetry, metry, cale, stopy lub bez jednostek. Liczby są zapisywane dokładnie tak, jak narysowano; zmienia się tylko zadeklarowana jednostka, którą wycinarka laserowa lub inne narzędzie CAD odczytuje, by ustalić wymiary części. Jest pokazana także dla JSON, ale jednostkę ma tylko zapisany DXF.

Lista zaczyna od wiersza **Jednostki** w [Opcjach](../options/) za każdym razem, gdy otwiera się Export Manager; jednostka wybrana tutaj dotyczy tylko tego eksportu, a następny znów zaczyna od Opcji.

## Nazwa eksportowanego pliku

Plik otrzymuje nazwę na podstawie bieżącego pliku rysunku (np. `myplan.json`), a rozszerzenie zmienia się zgodnie z wybranym formatem, niezależnie od tego, czy jest pobierany, czy zapisywany na Dysku. Rysunek, któremu nigdy nie nadano nazwy, eksportuje się jako `drawing.dxf` lub `drawing.json`.

## Różnica między Export Manager a Menedżerem druku

| Funkcja | Export Manager | Menedżer druku |
|---------|-----------------|-----------------|
| Wyjście | Plik źródłowy wektorowy (.dxf / .json) | Obraz rastrowy (.png / .jpeg / .webp / .pdf) |
| Edytowalny w innych narzędziach | Tak (DXF) | Nie |
| Zachowuje layers i linetypes | Tak | Nie (renderowane płasko) |
| Przechwytuje wymiary i leadery | Tak | Tak |

Użyj **Export Manager**, gdy potrzebujesz edytowalnego pliku. Użyj [Menedżera druku](../print-manager/), gdy potrzebujesz wizualnego zrzutu.

## Powiązane polecenia

- [Import](../import/) — otwórz plik DXF lub JSON z komputera albo Dysku Google
- [Udostępnij](../share/) — utwórz link otwierający kopię rysunku
- [Menedżer druku](../print-manager/) — eksportuj płótno jako obraz PNG, JPEG, WebP lub PDF
- [File Manager](../file-manager/) — przeglądaj rysunki zapisane w pamięci przeglądarki
