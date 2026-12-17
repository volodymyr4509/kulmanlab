---
title: Polecenie Text — Umieszczanie etykiet MTEXT w KulmanLab CAD
description: Polecenie Text umieszcza wieloliniową, bogato sformatowaną etykietę MTEXT. Kliknij pozycję, wpisz w oknie podręcznym edytora i naciśnij Escape, aby zatwierdzić. Dwukrotne kliknięcie dowolnej istniejącej etykiety ponownie otwiera edytor.
keywords: [polecenie tekstu CAD, MTEXT, umieszczanie etykiety tekstowej CAD, adnotacja tekstowa CAD, pogrubiony kursywa CAD, wieloliniowy tekst CAD, kulmanlab]
group: markup
order: 0
---

# Text

Polecenie `Tekst` umieszcza wieloliniową etykietę tekstową. Po kliknięciu pozycji na płótnie otwiera się okno podręczne edytora w trybie **rich** — możesz wpisywać treść, stosować pogrubienie/kursywę/podkreślenie/przekreślenie dla poszczególnych znaków, zmieniać czcionki i wysokości oraz wstawiać podziały wierszy. Naciśnij **Escape**, aby zatwierdzić i zamknąć edytor.

Zobacz stronę [Edytor tekstu](../../interface/text-editor/), aby uzyskać pełną dokumentację edytora, w tym porównanie trybów **rich** i **simple**.

## Umieszczanie etykiety tekstowej

1. Wpisz `Tekst` w terminalu lub kliknij przycisk **Tekst** na pasku narzędzi.
2. **Kliknij pozycję kotwicy** na płótnie. Lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
3. Otwiera się **okno podręczne edytora tekstu** nad nową etykietą. Wpisz swoją treść.
4. Naciśnij **Escape**, aby zatwierdzić etykietę i zamknąć edytor.

Nowy tekst kopiuje czcionkę, wysokość, pogrubienie, kursywę, interlinię, wyrównanie poziome i ramkę z bieżącego [StyluTekstu](../text-style/). Wbudowany styl `Standard` używa wysokości **1 jednostki rysunku** i wyrównania do lewej.

## Edytowanie istniejącej etykiety

**Dwukrotnie kliknij** dowolną etykietę tekstową na płótnie, aby ponownie otworzyć edytor dla tej etykiety.

## Wprowadzanie współrzędnych dla kotwicy

Zamiast klikać, wpisz dokładną pozycję:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby umieścić kotwicę i otworzyć edytor.

## Skróty klawiaturowe

**Faza kotwicy**

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` | Potwierdź wpisaną współrzędną |

**Faza edytora tekstu** (patrz [Edytor tekstu](../../interface/text-editor/) dla pełnej dokumentacji)

| Klawisz | Akcja |
|---------|-------|
| Dowolny znak drukowalny | Wstaw przy kursorze |
| `Backspace` / `Delete` | Usuń sąsiedni znak lub zaznaczenie |
| `Enter` | Wstaw podział wiersza |
| `←` / `→` | Przesuń daszek |
| `Home` / `End` | Przejdź na początek / koniec twardego wiersza |
| `Escape` | Zatwierdź i zamknij edytor |

## Edycja uchwytu — repozycjonowanie

Zaznaczona etykieta tekstowa ma uchwyt w punkcie kotwicy oraz uchwyty na lewej i prawej krawędzi swojej ramki (uchwyt krawędzi pokrywający się z kotwicą jest pomijany):

| Uchwyt | Pozycja | Co robi |
|--------|---------|---------|
| **Kotwica** | Punkt zaczepienia — w nowym tekście lewy górny róg | Przeciągnij, aby zmienić położenie etykiety |
| **Lewa / prawa krawędź** | Środek każdego boku ramki | Przeciągnij, aby ustawić szerokość odniesienia używaną do zawijania wierszy |

## Zaznaczanie tekstu

| Metoda | Zachowanie |
|--------|-----------|
| **Kliknięcie** | Zaznacza, jeśli kliknięcie trafia w obrotowy prostokąt ograniczający tekstu |
| **Przeciągnij w prawo** (ścisłe) | Wszystkie cztery narożniki prostokąta ograniczającego muszą mieścić się wewnątrz obszaru zaznaczenia |
| **Przeciągnij w lewo** (przecinające) | Dowolne nakładanie się prostokąta ograniczającego tekstu z obszarem zaznaczenia zaznacza go |

## Obsługiwane polecenia edycji

| Polecenie | Co dzieje się z tekstem |
|-----------|------------------------|
| [Move](../move/) | Przesuwa punkt kotwicy |
| [Copy](../copy/) | Tworzy identyczną etykietę w nowej pozycji |
| [Rotate](../rotate/) | Obraca pozycję kotwicy i dodaje kąt do Stopni obrotu |
| [Mirror](../mirror/) | Odbija punkt kotwicy przez oś odbicia (ciąg tekstu nie jest odwracany) |
| [Scale](../scale/) | Skaluje pozycję kotwicy i mnoży wysokość przez współczynnik skali |
| [Delete](../delete/) | Usuwa etykietę |

Tekst nie obsługuje **Offset**, **Trim** ani **Extend**.

## Właściwości

Gdy etykieta tekstowa jest zaznaczona, panel właściwości pokazuje:

**Ogólne**

| Właściwość | Domyślna | Znaczenie |
|------------|----------|-----------|
| Kolor | 256 (ByLayer) | Indeks koloru ACI |
| Warstwa | `0` | Przypisanie warstwy |

**Geometria**

| Właściwość | Znaczenie |
|------------|-----------|
| Pozycja X / Pozycja Y | Współrzędne punktu kotwicy |
| Wysokość | Bazowa wysokość w jednostkach rysunku, kopiowana z bieżącego StyluTekstu podczas tworzenia |
| Stopnie obrotu | Obrót przeciwnie do ruchu wskazówek zegara w stopniach |

**Właściwości**

| Właściwość | Znaczenie |
|------------|-----------|
| Punkt wstawienia | Który punkt ramki tekstu leży w pozycji: Góra lewo … Dół prawo |
| Wyrównanie poziome | Do lewej, Do środka, Do prawej lub Wyjustuj w obrębie szerokości odniesienia |
| Szerokość odniesienia | Szerokość używana do zawijania i wyrównania akapitu; `0` oznacza brak jawnej szerokości |
| Interlinia | Mnożnik stosowany między wierszami tekstu |
| Ramka | Rysuje prostokątną ramkę wokół tekstu |

Tekst nie ma właściwości Typ linii, Skala typu linii ani Grubość.

## DXF — element MTEXT

Etykiety są zapisywane jako encje **MTEXT**. Pogrubienie i kursywa używają `\f`, podkreślenie `\L`/`\l`, przekreślenie `\K`/`\k`, indeksy dolne i górne stosów `\S`, a wysokości znaków `\H`. Zachowywane są również szerokość odniesienia, interlinia, wyrównanie akapitu, obrót i punkt zaczepienia. Ramka jest eksportowana z flagą MTEXT i skalą obramowania.

## Powiązane polecenia

| Polecenie | Co robi |
|---|---|
| [StylTekstu](../text-style/) | Ustawia domyślne formatowanie kopiowane przez nowo tworzony tekst |
| [Menedżer czcionek](../font-manager/) | Zarządza czcionkami dostępnymi dla Text i StylTekstu |
