---
title: Menedżer druku — Eksportowanie rysunku jako PNG, JPEG, WebP lub PDF
description: Polecenie PrintManager otwiera Menedżera druku — dedykowane okno eksportu z podglądem na żywo, który dokładnie odpowiada eksportowanemu plikowi, ustawieniem Jakości/DPI, selektorem formatu, stylem druku Default/Monochrome/Blueprint i opcjonalnym zaznaczaniem obszaru. Obsługuje PNG, JPEG, WebP i PDF.
keywords: [eksport PNG CAD, eksport PDF CAD, drukowanie rysunku CAD, menedżer druku, jakość druku DPI, monochromatyczny eksport, styl druku blueprint, kulmanlab eksport]
group: file
order: 4
---

# Menedżer druku

Polecenie `MenedżerWydruku` otwiera **Menedżera druku** — dedykowane okno eksportu z podglądem na żywo, selektorem formatu (PNG / JPEG / WebP / PDF), selektorem Style (Default / Monochrome / Blueprint) i opcjonalnym przycięciem obszaru. Nic nie jest wysyłane do fizycznej drukarki; wyjście jest pobierane jako plik. Obiekty ukryte poleceniem [Isolate](../isolate/) lub [Hide](../hide/) nie są drukowane, a obszar „dopasuj wszystko” w oknie je pomija, więc wyizolowana część wypełnia stronę.

## Otwieranie Menedżera druku

Kliknij przycisk **Menedżer wydruku** na pasku narzędzi, wpisz `MenedżerWydruku` w terminalu lub naciśnij `Ctrl`+`P` (`Cmd`+`P` w macOS). Menedżer druku otwiera się natychmiast z podglądem obszaru eksportu.

Podgląd jest renderowany dokładnie tą samą ścieżką kodu, w dokładnie tej samej rozdzielczości pikseli, co plik, który ostatecznie wyeksportujesz — zmiana Quality, Style lub obszaru eksportu natychmiast ponownie renderuje podgląd, więc to, co widzisz, jest tym, co zostaje pobrane, a nie przybliżeniem tego.

## Układ Menedżera druku

Okno ma dwa panele:
- **Lewy pasek boczny** — wszystkie kontrolki eksportu.
- **Prawy panel** — podgląd na żywo, który aktualizuje się po zmianie ustawień. Przewijaj nad nim, aby powiększać, i przeciągaj, aby przesuwać; zmienia to tylko podgląd, nie eksport.

### Kontrolki paska bocznego

| Kontrolka | Opis |
|----------|------|
| **Change Area** | Przytnij do niestandardowego prostokąta na płótnie (patrz poniżej) — faktycznie przycina eksportowany obraz, także w układzie z przestrzenią papieru, a nie tylko podgląd na ekranie |
| Lista rozwijana **Quality** | Ustawia rozdzielczość eksportu (patrz poniżej) |
| Lista rozwijana **Style** | Default, Monochrome lub Blueprint — patrz *Style druku* poniżej. Domyślnie Monochrome dla czystego wyjścia druku |
| Lista rozwijana **Format** | PNG, JPEG, WebP lub PDF |
| Przycisk **Eksportuj** | Generuje i pobiera plik |
| Przycisk **Anuluj** | Zamknij Menedżera druku |

## Style druku

Lista rozwijana **Style** kontroluje zarówno kolor atramentu, którym rysowane są encje, jak i tło strony:

| Styl | Atrament | Tło strony |
|------|----------|------------|
| **Default** | Własny kolor każdej encji | Białe |
| **Monochrome** *(domyślny)* | Jednolita czerń, niezależnie od koloru encji/warstwy | Białe |
| **Blueprint** | Jednolita biel, niezależnie od koloru encji/warstwy | Głęboki błękit pruski, z delikatną siatką odniesienia |

Blueprint odtwarza wygląd tradycyjnego architektonicznego wydruku cyjanotypowego — białe linie na ciemnoniebieskim arkuszu. Jej siatka odniesienia jest wymiarowana względem rozmiaru strony, a nie DPI, dzięki czemu wygląda tak samo gęsto przy dowolnym ustawieniu Quality, zamiast gęstnieć wraz ze wzrostem rozdzielczości.

## Jakość i rozdzielczość

Rozwijana lista **Quality** ustawia DPI, w jakim renderowany jest eksport:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(domyślnie)* | 150 |
| Presentation | 300 |
| Max | 600 |

Przy dużym papierze DPI jest obniżane dokładnie na tyle, by arkusz zmieścił się w jednym płótnie przeglądarki, więc wydruk nigdy nie wychodzi pusty: A1 w jakości Max drukuje się w 568 DPI, a A0 w 401. DPI wyświetlane obok listy Quality to wartość faktycznie użyta i to z niej liczone są grubości linii oraz rozmiar strony PDF.

Wyższa Jakość daje większy, ostrzejszy obraz przy tym samym fizycznym rozmiarze — grubości linii skalują się razem z rozdzielczością, więc linia zachowuje tę samą *fizyczną* grubość na papierze przy dowolnym ustawieniu Jakości, zamiast wyglądać cieniej wraz ze wzrostem DPI. Cienkie linie (grubość `0`) i linie o grubości Default skalują się tak samo. Gdy **Pokaż grubości linii** jest wyłączone na pasku sterowania, linie są rysowane ze stałą, cienką szerokością w pikselach, która nie skaluje się z Jakością.

Zmiana Jakości natychmiast ponownie renderuje podgląd, dzięki czemu widzisz rzeczywistą ostrość (i kompromis w rozmiarze pliku) przed eksportem.

## Wybieranie niestandardowego obszaru eksportu

Domyślnie podgląd pokazuje prostokąt ograniczający wszystkie obiekty w przestrzeni modelu — ten sam zasięg, do którego przybliża [Fit](../fit/) — lub cały arkusz w układzie. Aby wyeksportować konkretny obszar:

1. Kliknij **Change Area** — Menedżer druku chowa się, a płótno staje się interaktywne.
2. **Kliknij pierwszy narożnik** prostokąta eksportu.
3. **Kliknij przeciwny narożnik** — Menedżer druku ponownie otwiera się z zaznaczonym obszarem w podglądzie.

Naciśnij `Escape` podczas zaznaczania obszaru, aby anulować i przywrócić poprzedni obszar.

Podgląd dynamicznie zmienia rozmiar, aby dopasować się do **dokładnego współczynnika kształtu** zaznaczonego obszaru, więc podgląd jest dokładny co do piksela.

Wybrany obszar jest zapamiętywany osobno dla przestrzeni modelu i dla każdego układu do czasu otwarcia innego rysunku lub przeładowania strony.

## Formaty eksportu

| Format | Najlepsze do | Uwagi |
|--------|----------|-------|
| **PNG** | Bezstratny, ostre linie | Wbudowane tło strony ze Style, bez przezroczystości |
| **JPEG** | Mniejszy plik do udostępniania | Jakość 95%, lekka kompresja |
| **WebP** | Najmniejszy plik na strony internetowe | Ta sama jakość 95%, lepsza kompresja niż JPEG |
| **PDF** | Dokumenty gotowe do druku | Obraz osadzony w kontenerze PDF przy DPI wybranej Quality, o rozmiarze zapewniającym wydruk strony w prawdziwej skali fizycznej |

Wyeksportowany plik nazywa się `kulman-<liczba>.<rozszerzenie>` — liczba to czas eksportu w milisekundach, a pliki JPEG kończą się na `.jpg` — i jest pobierany od razu.

## Rozdzielczość eksportu i tło

- **Eksport przestrzeni modelu**: dłuższy bok zaznaczonego obszaru ma 2000 pikseli przy domyślnej jakości Normal (150 DPI), a drugi bok wynika z proporcji. Skaluje się to z Quality — 960 przy Draft, 4000 przy Presentation, 8000 przy Max.
- **Eksport układu (przestrzeń papieru)**: wymiarowany bezpośrednio na podstawie wymiarów papieru układu przy wybranym DPI — np. arkusz A4 (210 × 297 mm) przy jakości Normal eksportuje się przy około 1240 × 1754 px — więc rozmiar w pikselach dla przestrzeni modelu tu nie obowiązuje.
- Tło podąża za wybranym **Style** druku — białe dla Default i Monochrome, głęboki błękit pruski dla Blueprint (patrz *Style druku* powyżej).
- Warstwy oznaczone jako **niedrukowane** są wykluczone z eksportu, z wyjątkiem obiektów modelu widocznych przez rzutnię arkusza.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Escape` (podczas zaznaczania obszaru) | Anuluj zaznaczanie obszaru, przywróć poprzedni obszar |
| `Escape` (w Menedżerze druku) | Zamknij Menedżera druku |
