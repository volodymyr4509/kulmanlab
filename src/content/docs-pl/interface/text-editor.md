---
title: Edytor tekstu — Tryby Rich i Simple w KulmanLab CAD
description: Edytor tekstu KulmanLab CAD ma dwa tryby — rich (formatowanie poszczególnych znaków, wieloliniowy, zawijanie tekstu dla Text i Multileader) i simple (jednolity styl, jednowierszowy dla elementów wymiarowych). Chip trybu w nagłówku pokazuje, który tryb jest aktywny.
keywords: [edytor tekstu CAD, MTEXT, pogrubiony kursywa CAD, formatowanie tekstu CAD, wieloliniowy tekst CAD, zawijanie tekstu CAD, rich edytor tekstu, simple edytor tekstu, edytor tekstu wymiaru, niestandardowa czcionka CAD, przesyłanie TTF CAD, kulmanlab]
group: interface
order: 6
---

# Edytor tekstu

Edytor tekstu otwiera się podczas umieszczania lub dwukrotnego klikania edytowalnego elementu. Mały **chip trybu** w nagłówku — **rich** (kolor akcentu) lub **simple** (stonowany) — pokazuje, który tryb jest aktywny dla bieżącego elementu.

## Tryby edytora

### Tryb rich

Używany przez: **Text** (etykiety MTEXT) i adnotacje **Multileader**.

| Funkcja | Zachowanie |
|---------|-----------|
| Bold / Italic / Underline / Strikethrough / Subscript / Superscript | Dla poszczególnych znaków (stosuje się do zaznaczenia lub całego elementu bez zaznaczenia) |
| Font i Height | Nadpisanie dla poszczególnych znaków lub domyślna całego elementu |
| Alignment (Left / Center / Right / Justify) | **Tylko tekst** — niedostępne dla Multileader |
| `Enter` | Wstawia twardy podział wiersza |
| `Shift+←/→` | Rozszerza lub zmniejsza zaznaczenie tekstu |
| `Home` / `End` | Przejście na początek / koniec bieżącego twardego wiersza |
| Zawijanie tekstu | Obsługiwane przez uchwyty zmiany rozmiaru szerokości odniesienia |

### Tryb simple

Używany przez: **Dimension Linear**, **Dimension Aligned**, **Dimension Angular**, **Dimension Radius**, **Dimension Diameter** oraz atrybuty bloków. Poniższa tabela opisuje wymiary; atrybut bloku oferuje tylko pole wysokości.

Edytor jest wstępnie wypełniony bieżącą wyrenderowaną etykietą wymiaru, dzięki czemu możesz ustawić kursor i edytować wartość bezpośrednio.

| Funkcja | Zachowanie |
|---------|-----------|
| Bold / Italic / Underline / Strikethrough / Font / Height | Dostępne — stosowane do **całej** etykiety naraz |
| Formatowanie poszczególnych znaków | Nieobsługiwane |
| `Enter` | **Zatwierdza** wartość i zamyka edytor (bez podziału wiersza) |
| Wieloliniowość | Nieobsługiwana |
| Zawijanie tekstu | Nieobsługiwane |

## Otwieranie edytora

| Akcja | Wynik |
|-------|-------|
| Polecenie `text` → kliknij pozycję | Tworzy nowy element tekstowy i otwiera edytor (**rich**) |
| Dwukrotne kliknięcie istniejącego elementu **Text** | Ponownie otwiera edytor w trybie **rich** |
| Dwukrotne kliknięcie istniejącego elementu **Multileader** | Otwiera edytor w trybie **rich** |
| Dwukrotne kliknięcie elementu **wymiarowego** | Otwiera edytor w trybie **simple** |
| Dwuklik na **odniesieniu do bloku** | Edytuje atrybut pod kursorem w trybie **simple**, w jednej linii — Enter kończy; wartość zmienia się tylko dla tego odniesienia. Pasek narzędzi ma tylko pole wysokości |
| `Escape` wewnątrz edytora | Zamyka edytor i zachowuje wszystkie zmiany |

| Przycisk **✕** lub kliknięcie płótna poza tekstem (dla wymiaru dowolne kliknięcie płótna) | Zamyka edytor i zachowuje wszystkie zmiany |
## Pasek narzędzi

Pasek narzędzi unosi się nad prostokątem ograniczającym tekstu i pozostaje zakotwiczony do elementu podczas panoramowania lub powiększania. Poniższe skróty klawiszowe używają **Ctrl** w Windows/Linux i **Cmd** na Mac — podpowiedź każdego przycisku pokazuje właściwy klawisz dla Twojej platformy.

### Pogrubienie · Kursywa · Podkreślenie · Przekreślenie

| Przycisk | Skrót | Co robi |
|----------|-------|---------|
| **B** | `Ctrl+B` / `Cmd+B` | Przełącz pogrubienie |
| *I* | `Ctrl+I` / `Cmd+I` | Przełącz kursywę |
| <u>U</u> | `Ctrl+U` / `Cmd+U` | Przełącz podkreślenie |
| ~~S~~ | `Ctrl+Shift+X` / `Cmd+Shift+X` | Przełącz przekreślenie |

| Indeks dolny | `Ctrl+,` / `Cmd+,` | Przełącz indeks dolny (tylko tryb **rich**) |
| Indeks górny | `Ctrl+.` / `Cmd+.` | Przełącz indeks górny (tylko tryb **rich**) |

Indeks dolny i górny wykluczają się: włączenie jednego wyłącza drugi.
**Jak przełączanie ma zastosowanie:**

- **Z zaznaczonym tekstem** — styl jest stosowany dokładnie tylko do zaznaczonych znaków.
- **Bez zaznaczenia, kursor w istniejącym tekście** — przełącza styl na całym elemencie (wszystkich segmentach).
- **Pusty tekst lub nowy element** — styl jest przechowywany na pustym segmencie i stosowany do każdego znaku wpisanego od tej chwili.

Przycisk pojawia się podświetlony (aktywny), gdy każdy znak w bieżącym zaznaczeniu — lub znak bezpośrednio po lewej stronie kursora — ma ustawiony ten styl.

### Czcionka

Lista rozwijana grupuje dostępne czcionki na **Default** (wbudowana czcionka bezszeryfowa), **User** (Twoje własne przesłane czcionki, jeśli takie są), **Free** (zestaw dołączonych czcionek Google Fonts) i **System** (popularne czcionki systemowe, takie jak Helvetica, Times New Roman, Georgia, Courier New, Arial, Verdana, Tahoma, Trebuchet MS, Lucida Console i Impact).

- **Z zaznaczeniem** — nadpisuje czcionkę tylko dla zaznaczonych znaków.
- **Bez zaznaczenia** — stosuje czcionkę do całego elementu.

Lista rozwijana odzwierciedla czcionkę znaku po lewej stronie kursora, gdy nie ma zaznaczenia.

Nie jesteś ograniczony do wbudowanej listy — kliknij przycisk **Font Manager** na pasku narzędzi, aby przesłać własny plik `.ttf` i dodać go do grupy **User**. Szczegóły znajdziesz w [Font Manager](../../commands/font-manager/).

### Wysokość

Pole liczbowe ustawia **wysokość kapitalika** (wysokość dużej litery) w jednostkach rysunkowych.

- **Z zaznaczeniem** — nadpisuje wysokość dla zaznaczonych znaków, niezależnie od podstawowej wysokości elementu.
- **Bez zaznaczenia** — zmienia podstawową wysokość elementu (stosuje się do wszystkich znaków, które nie mają indywidualnego nadpisania wysokości).

Pole odzwierciedla wysokość znaku po lewej stronie kursora i jest puste, gdy zaznaczone znaki różnią się wysokością. Wartości poniżej `0.01` są odrzucane.

### Wyrównanie

Cztery przyciski — **Align Left** (`Ctrl+Shift+L` / `Cmd+Shift+L`), **Align Center** (`Ctrl+Shift+E` / `Cmd+Shift+E`), **Align Right** (`Ctrl+Shift+R` / `Cmd+Shift+R`), **Justify** (`Ctrl+Shift+J` / `Cmd+Shift+J`) — ustawiają wyrównanie akapitu. Dostępne tylko dla elementów **Text**; etykiety Multileader i wymiarów nie pokazują tych przycisków.

- Kliknięcie przycisku ponownie wyrównuje każdy wiersz w obrębie istniejącego prostokąta ograniczającego elementu — nie przesuwa punktu wstawienia ani nie zmienia rozmiaru prostokąta.
- Kliknięcie już aktywnego przycisku usuwa nadpisanie, wracając do kolumny sugerowanej przez punkt zaczepienia elementu.
- **Justify** rozciąga odstępy między wyrazami tak, aby każdy wiersz wypełniał całą szerokość wiersza.

## Kursor i nawigacja

| Klawisz | Akcja |
|---------|-------|
| `←` / `→` | Przesuń daszek o jeden znak w lewo lub prawo |
| `Home` | Przejdź na początek bieżącego twardego wiersza |
| `End` | Przejdź na koniec bieżącego twardego wiersza |
| `Shift` + `←` / `→` | Rozszerz lub zmniejsz zaznaczenie |
| `Backspace` | Usuń znak po lewej stronie (lub zaznaczenie) |
| Kliknięcie, `Shift`+kliknięcie lub przeciągnięcie w tekście | Ustaw kursor lub zaznacz (nie w wymiarach) |
| Dwuklik na słowie | Zaznacz słowo (nie w wymiarach) |
| `Delete` | Usuń znak po prawej stronie (lub zaznaczenie) |
| `Enter` | Wstaw podział wiersza |
| `Escape` | Zamknij edytor |

Wysokość kursora automatycznie dopasowuje się do wysokości kapitalika sąsiedniego znaku, w tym mniejszego rozmiaru używanego dla indeksu dolnego i górnego.

## Kopiowanie, wycinanie i wklejanie

| Klawisz | Akcja |
|---------|-------|
| `Ctrl+A` / `Cmd+A` | Zaznacz cały tekst w aktywnym edytorze |
| `Ctrl+C` / `Cmd+C` | Kopiuj zaznaczony tekst |
| `Ctrl+X` / `Cmd+X` | Wytnij zaznaczony tekst |
| `Ctrl+V` / `Cmd+V` | Wklej w miejscu kursora |

Kopiowanie i wycinanie wymagają aktywnego zaznaczenia tekstu. Wklejony tekst jest zawsze zwykłym tekstem — przyjmuje formatowanie (pogrubienie, kursywa, czcionka, wysokość) już obecne przy kursorze, zamiast zachowywać formatowanie, jakie miał w momencie kopiowania.

W **trybie rich** podziały wiersza we wklejonym tekście są zachowywane. W **trybie simple** podziały wiersza są usuwane, ponieważ etykiety wymiarów są jednowierszowe.

## Zawijanie tekstu

Gdy element tekstowy ma ustawioną **szerokość odniesienia**, długie wiersze są miękko zawijane na granicach wyrazów, aby mieścić się w tej szerokości.

Aby ustawić lub zmienić szerokość odniesienia podczas gdy element jest zaznaczony, przeciągnij **uchwyty zmiany rozmiaru** — cienkie prostokąty na lewej i prawej krawędzi przerywanego prostokąta ograniczającego. Multileader ma uchwyt tylko po stronie przeciwnej do tej, od której zaczyna się tekst. Treść przepływa w czasie rzeczywistym podczas przeciągania.

Ustawienie szerokości odniesienia na zero (przeciągnij uchwyty razem lub wpisz `0` dla **Szerokość odniesienia** — **Szerokość tekstu** w Multileader — w panelu właściwości) usuwa zawijanie tekstu i pozwala wierszom rosnąć swobodnie.

## Tekst wieloliniowy

Naciśnij `Enter`, aby wstawić twardy podział wiersza. Każdy twardy wiersz jest niezależny — `Home` i `End` nawigują tylko w bieżącym twardym wierszu.

Twarde podziały wierszy i formatowanie poszczególnych znaków są przechowywane w formacie MTEXT i przeżywają pełny cykl zapisu i odczytu DXF.

## Zgodność z DXF

Etykiety są zapisywane jako encje **MTEXT**. Pogrubienie i kursywa używają `\f`, podkreślenie `\L`/`\l`, przekreślenie `\K`/`\k`, indeksy dolne i górne stosów `\S`, a wysokości znaków `\H`. Zachowywane są również szerokość odniesienia, interlinia, wyrównanie akapitu, obrót i punkt zaczepienia. Ramka jest eksportowana z flagą MTEXT i skalą obramowania. Zobacz [StylTekstu](../../commands/text-style/) i [Menedżer czcionek](../../commands/font-manager/).
