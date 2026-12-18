---
title: KulmanLab CAD — Dokumentacja poleceń
description: Dokumentacja poleceń KulmanLab CAD — kompletny przewodnik po wszystkich poleceniach rysowania, edycji, opisu, warstw, pomiarów i plików w KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, polecenia CAD, darmowy CAD w przeglądarce, edytor DXF online, polecenia rysowania, kulmanlab polecenia]
group: overview
order: 1
---

# KulmanLab CAD — Dokumentacja poleceń

Witaj w dokumentacji poleceń **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) to darmowe, przeglądarkowe narzędzie CAD do rysowania, edycji i eksportowania plików DXF — bez instalacji. Użyj paska bocznego, aby przeglądać wszystkie dostępne polecenia pogrupowane według paneli.

## Kształty

| Polecenie | Co robi |
|-----------|---------|
| [Line](./commands/line/) | Rysuje prostą linię między dwoma punktami |
| [Polyline](./commands/polyline/) | Rysuje wielosegmentową otwartą ścieżkę |
| [Rectangle](./commands/rectangle/) | Rysuje prostokąt wyrównany do osi |
| [Polygon](./commands/polygon/) | Rysuje wielokąt foremny ze środka lub z boku |
| [Circle](./commands/circle/) | Rysuje okrąg ze środka i promienia lub średnicy albo przez dwa lub trzy punkty |
| [Arc](./commands/arc/) | Rysuje łuk przez trzy punkty albo z początku, środka, końca, kąta, długości, kierunku lub promienia |
| [Ellipse](./commands/ellipse/) | Rysuje elipsę przez środek i dwie osie |
| [Hatch](./commands/hatch/) | Wypełnia obszar otaczający kliknięty punkt wzorem |
| [Spline CV](./commands/spline-cv/) | Rysuje splajn przez umieszczanie wierzchołków kontrolnych |
| [Spline Fit](./commands/spline-fit/) | Rysuje splajn przechodzący przez klikane punkty |
| [Point](./commands/point/) | Umieszcza punkty w klikniętych lub wpisanych miejscach |
| [Point Divide](./commands/point-divide/) | Umieszcza punkty dzielące obiekt na równe długości |
| [Point Interval](./commands/point-interval/) | Umieszcza punkty w stałym odstępie wzdłuż obiektu |

## Edycja

| Polecenie | Co robi |
|-----------|---------|
| [Move](./commands/move/) | Przesuwa zaznaczone elementy na nowe miejsce |
| [Copy](./commands/copy/) | Kopiuje zaznaczone elementy na nowe miejsce |
| [Rotate](./commands/rotate/) | Obraca zaznaczone elementy wokół punktu bazowego |
| [Mirror](./commands/mirror/) | Odbija zaznaczone elementy przez oś |
| [Scale](./commands/scale/) | Skaluje zaznaczone elementy wokół punktu bazowego |
| [Align](./commands/align/) | Przesuwa, obraca i opcjonalnie skaluje elementy za pomocą par punktów |
| [Stretch](./commands/stretch/) | Przesuwa punkty wewnątrz okna zaznaczenia, a resztę zostawia na miejscu |
| [Delete](./commands/delete/) | Usuwa zaznaczone elementy z rysunku |
| [Trim](./commands/trim/) | Przycina linię, łuk, okrąg, elipsę, polilinię lub spline na przecięciach |
| [Extend](./commands/extend/) | Przedłuża linię, łuk, elipsę lub otwartą polilinię do najbliższej granicy |
| [Offset](./commands/offset/) | Tworzy równoległą kopię elementu w podanej odległości |
| [Fillet](./commands/fillet/) | Zaokrągla narożnik między dwiema liniami, łukami, okręgami lub segmentami polilinii łukiem stycznym |
| [Chamfer](./commands/chamfer/) | Ścina prosty ukośny narożnik między dwiema liniami lub poliliniami |
| [Explode](./commands/explode/) | Rozbij polilinię na linie i łuki, a blok na to, co rysuje |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopiuje zaznaczenie do schowka systemowego |
| [Clipboard Paste](./commands/clipboard-paste/) | Wkleja elementy ze schowka systemowego |
| [Undo](./commands/undo/) | Cofa ostatnią akcję |
| [Redo](./commands/redo/) | Ponawia ostatnio cofniętą akcję |
| [Array Grid](./commands/array-grid/) | Powiela elementy w prostokątnej siatce wierszy i kolumn |
| [Array Polar](./commands/array-polar/) | Powtarza obiekty wokół punktu środkowego |

## Opisy

| Polecenie | Co robi |
|-----------|---------|
| [Text](./commands/text/) | Umieszcza etykietę tekstową na płótnie |
| [Leader](./commands/leader/) | Rysuje adnotację z grotem i tekstem |
| [LeaderAdd](./commands/leader-add/) | Dodaje dodatkowe ramię do istniejącej linii prowadzącej |
| [LeaderRemove](./commands/leader-remove/) | Usuwa ramię z istniejącej linii prowadzącej |
| [Dimension Linear](./commands/dim-linear/) | Dodaje wymiar poziomy lub pionowy |
| [Dimension Aligned](./commands/dim-aligned/) | Dodaje wymiar wyrównany do dwóch punktów |
| [Dimension Continue](./commands/dim-continue/) | Łączy nowy wymiar z poprzednim |
| [Dimension Radius](./commands/dim-radius/) | Dodaje wymiar promienia do okręgu lub łuku |
| [Dimension Diameter](./commands/dim-diameter/) | Dodaje wymiar średnicy do okręgu lub łuku |
| [Dimension Angular](./commands/dim-angular/) | Dodaje wymiar kąta dla dwóch linii, łuku lub okręgu |

## Warstwy

| Polecenie | Co robi |
|-----------|---------|
| [LayerManager](./commands/layer-manager/) | Dodawaj warstwy i edytuj dla każdej zamrożenie, blokadę, wydruk, kolor, grubość i typ linii |
| [LayerMakeCurrent](./commands/layer-make-current/) | Ustawia bieżącą warstwę na warstwę klikniętego elementu |
| [LayerMatch](./commands/layer-match/) | Przypisuje zaznaczone elementy do warstwy elementu źródłowego |
| [LayerIsolate](./commands/layer-isolate/) | Zamraża wszystkie warstwy oprócz warstw zaznaczonych elementów |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Odmraża wszystkie warstwy w jednym kroku |
| [Isolate](./commands/isolate/) | Ukryj wszystko oprócz wskazanych obiektów |
| [Hide](./commands/hide/) | Ukryj wskazane obiekty |
| [Unisolate](./commands/unisolate/) | Pokaż wszystko, co ukryły Isolate i Hide |

## Układy

| Polecenie | Co robi |
|-----------|---------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Tworzy okno widoku w układzie papieru przez wyznaczenie dwóch rogów |
| [ViewportCopy](./commands/viewport-copy/) | Duplikuje okno widoku na nową pozycję |
| [PageManager](./commands/page-manager/) | Edytuje rozmiar papieru i skalę dla układu |

## Bloki

| Polecenie | Co robi |
|-----------|---------|
| [Block Create](./commands/block-create/) | Utwórz blok z obiektów |
| [Block Insert](./commands/block-insert/) | Umieść blok wybrany z podglądów bloków rysunku |

## Nawigacja

| Polecenie | Co robi |
|-----------|---------|
| [Pan](./commands/pan/) | Kliknij i przeciągnij, aby przesunąć widok |
| [Zoom In](./commands/zoom-in/) | Powiększa widok |
| [Zoom Out](./commands/zoom-out/) | Pomniejsza widok |
| [Fit](./commands/fit/) | Dopasowuje wszystkie elementy do widoku |
| [Object Snap Settings](./commands/object-snap-settings/) | Ustawienia rysowania: przyciąganie do obiektów, śledzenie, siatka i wprowadzanie w jednym oknie |
| [Opcje](./commands/options/) | Motyw, kolor akcentu, poświata po najechaniu, język i jednostka DXF |
| [Help](./commands/help/) | Adres kontaktowy i szczegóły techniczne potrzebne w zgłoszeniu błędu |

## Pomiary

| Polecenie | Co robi |
|-----------|---------|
| [Measure](./commands/measure/) | Odczytuje odległości, długości, kąty i pola wokół kursora |
| [Distance](./commands/distance/) | Mierzy odległość między dwoma punktami |
| [Angle](./commands/angle/) | Mierzy kąt między trzema punktami |
| [Area](./commands/area/) | Mierzy pole powierzchni i obwód wielokąta |

## Style

| Polecenie | Co robi |
|-----------|---------|
| [Match Properties](./commands/match-properties/) | Kopiuje kolor, warstwę i inne właściwości z jednego elementu na inne |
| [Font Manager](./commands/font-manager/) | Przeglądaj, wybieraj i przesyłaj własne czcionki TTF |
| [FontAdd](./commands/font-add/) | Prześlij własną czcionkę TTF bezpośrednio z terminala |
| [Hatch Manager](./commands/hatch-manager/) | Przeglądaj bibliotekę wzorów hatch i przesyłaj pliki .pat |
| [HatchAdd](./commands/hatch-add/) | Prześlij plik wzorów .pat z terminala |
| [StylTekstu](./commands/text-style/) | Tworzenie i zarządzanie nazwanymi stylami nowego tekstu |
| [StylOdniesienia](./commands/leader-style/) | Tworzenie i zarządzanie nazwanymi stylami wielolinii odniesienia |
| [StylWymiaru](./commands/dimension-style/) | Tworzenie i zarządzanie nazwanymi stylami nowych wymiarów |

## Plik

| Polecenie | Co robi |
|-----------|---------|
| [Import](./commands/import/) | Otwiera plik rysunku DXF lub JSON, z komputera albo Dysku Google |
| [New File](./commands/new-file/) | Tworzy nowy pusty rysunek |
| [File Manager](./commands/file-manager/) | Przeglądaj, zmieniaj nazwę lub usuwaj rysunki zapisane w przeglądarce |
| [Print Manager](./commands/print-manager/) | Eksportuje obszar rysunku jako obraz lub PDF |
| [Udostępnij](./commands/share/) | Tworzy link otwierający kopię rysunku, przez Dysk Google |
| [Export Manager](./commands/export-manager/) | Zapisuje rysunek jako DXF lub JSON, na komputerze albo Dysku Google |
| [Wipe Storage](./commands/wipestorage/) | Usuwa wszystkie rysunki z pamięci przeglądarki |

## Odzyskiwanie

Jeśli aplikacja zawiesza się przy każdym uruchomieniu (na przykład po pracy z bardzo dużymi współrzędnymi), możesz wyczyścić wszystkie lokalnie zapisane dane, dodając `?resetKulmanLocalStorage` do adresu URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Spowoduje to usunięcie wszystkiego z lokalnej bazy danych przeglądarki i otwarcie przykładowego rysunku, z którym aplikacja startuje. Parametr `?resetKulmanLocalStorage` usuwa się automatycznie z adresu URL. Użyj tej opcji jako ostateczności, gdy [Wipe Storage](./commands/wipestorage/) jest niedostępne, ponieważ aplikacja w ogóle się nie ładuje.

## Jak działają polecenia

Każde polecenie przebiega według tego samego schematu:

1. **Aktywuj** — kliknij przycisk paska narzędzi lub wpisz nazwę polecenia w terminalu na dole ekranu.
2. **Postępuj zgodnie z podpowiedzią** — terminal pokazuje, jakie dane należy wprowadzić jako następne.
3. **Zakończ lub anuluj** — większość poleceń kończy się automatycznie po ostatnim wejściu. Naciśnij **Escape** w dowolnym momencie, aby anulować.

Wpisywane polecenia przyjmują też standardowe krótkie aliasy, np. `L` dla Line, `C` dla Circle, `TR` dla Trim i `X` dla Explode.

## Zaznaczanie obiektów

Kilka poleceń edycji (Przesuń, Kopiuj, Obróć, Odbij, Skaluj, Usuń) korzysta z tego samego sposobu zaznaczania:

- **Kliknij** element, aby go zaznaczyć lub odznaczyć.
- **Ramka w prawo** (kliknij puste miejsce, przesuń od lewej do prawej i kliknij ponownie) — zaznaczenie ścisłe: wybierane są tylko elementy w całości wewnątrz ramki.
- **Ramka w lewo** (od prawej do lewej) — zaznaczenie przecinające: wybierany jest każdy element przecinający ramkę.
- Naciśnij **Enter** lub **Spację**, aby potwierdzić zaznaczenie i przejść do następnego kroku.

Gdy żadne polecenie nie działa, możesz też zaznaczać **lassem**: naciśnij puste miejsce i przeciągnij wokół tego, co chcesz. Narysowane zgodnie z ruchem wskazówek zegara bierze tylko to, co leży całkowicie w środku; przeciwnie — także to, czego dotyka. Domyślnie jest wyłączone: włącz je przełącznikiem **Lasso** na pasku sterowania.
