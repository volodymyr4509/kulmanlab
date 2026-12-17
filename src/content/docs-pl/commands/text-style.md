---
title: "Polecenie TextStyle — tworzenie i zarządzanie nazwanymi stylami tekstu"
description: "Twórz i zarządzaj nazwanymi stylami tekstu CAD: czcionka, wysokość, pogrubienie, kursywa, interlinia, wyrównanie i ramka. Nowy tekst używa stylu bieżącego."
keywords: [styl tekstu CAD, styl czcionki CAD, nazwany styl tekstu, menedżer stylów tekstu, ramka tekstu CAD, interlinia CAD, wyrównanie tekstu CAD, styl tekstu DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Polecenie `StylTekstu` otwiera okno z listą wszystkich nazwanych stylów tekstu w rysunku. Twórz style, edytuj ich domyślne formatowanie i wybierz, który jest *bieżący*. Nowy [tekst](../text/) kopiuje ustawienia stylu bieżącego w chwili utworzenia.

## Otwieranie okna stylu tekstu

- Wpisz `StylTekstu` w terminalu **lub**
- Kliknij etykietę panelu **Opisy**, aby otworzyć jego ustawienia, a następnie przycisk **Styl tekstu**.

Okno otwiera się jako pływające: po lewej lista wszystkich stylów, po prawej właściwości wybranego.

## Lista stylów

Każdy wiersz pokazuje nazwę stylu. Znacznik wyboru wskazuje styl *bieżący* — używany przez nowy tekst.

| Znacznik | Znaczenie |
|--------|---------|
| ✓ | To styl *bieżący* — nowy tekst kopiuje jego domyślne formatowanie |

Kliknij wiersz, aby wybrać go do edycji; kliknij dwukrotnie, aby wybrać **i** ustawić jako bieżący za jednym razem. Użyj ołówka obok nazwy, aby zmienić ją w miejscu. Nazwy `Standard` nie można zmienić.

## Edycja stylu

Po wybraniu stylu jego właściwości znajdują się po prawej:

| Pole | Za co odpowiada |
|-------|-------------------|
| Czcionka | Krój pisma z tej samej listy, którą zarządza [FontManager](../font-manager/) — prześlij tam własną czcionkę, a pojawi się też tutaj. |
| Wysokość | Wymagana dodatnia wysokość tekstu. Nowe i starsze style z wysokością zerową lub ujemną używają `1`; menedżer przyjmuje wartości większe niż `0`. |
| Pogrubienie / Kursywa | Przełączane niezależnie; pole z żywą próbką powyżej aktualizuje się od razu. |
| Interlinia | Mnożnik stosowany między wierszami tekstu. `1` to zwykły odstęp; większe wartości rozsuwają wiersze. |
| Wyrównanie poziome | Domyślne wyrównanie akapitu nowego tekstu: Do lewej, Do środka, Do prawej lub Wyjustuj. |
| Ramka | Rysuje prostokątną ramkę wokół nowego tekstu utworzonego w tym stylu. |

Podgląd rysuje dwuwierszowe zdanie testowe tym samym mechanizmem co tekst na płótnie. Czcionka, wysokość, pogrubienie, kursywa, ramka, interlinia i wyrównanie poziome aktualizują się natychmiast; odczyt powiększenia pokazuje skalę użytą do zmieszczenia podglądu. Nowe style mają domyślnie wyrównanie **Do lewej**.

Style opisowe zaimportowane z DXF są obecnie ukryte, ponieważ skalowanie opisowe nie jest jeszcze rysowane. Ich rekordy są zachowywane, ale w tym oknie nie można ich wybrać ani edytować.

Nazwa pusta, już użyta przez inny styl lub zawierająca znak, którego plik DXF nie może przechować (`` < > / \ " : ; ? * | , = ` ``), jest odrzucana z komunikatem w polu, a **OK** pozostaje nieaktywne, dopóki wszystkie nazwy stylów nie będą poprawne.

## Tworzenie i usuwanie stylów

- **Duplikuj** kopiuje wybrany styl — ze wszystkimi domyślnymi ustawieniami formatowania — pod następną wolną nazwą (`Style1`, `Style2`, …) i wybiera go do edycji.
- **Usuń** usuwa wybrany styl, ale tylko gdy nie jest ani `Standard`, ani bieżący; w przeciwnym razie przycisk jest nieaktywny.

## Ustawianie stylu bieżącego

**Ustaw bieżący** sprawia, że nowy tekst jest tworzony w wybranym stylu; przycisk jest nieaktywny, gdy ten styl już jest bieżący. To samo można zrobić bez otwierania okna: lista rozwijana obok **Styl tekstu** w ustawieniach panelu Opisy zawiera wszystkie widoczne style.

Styl jest *szablonem z chwili tworzenia*. Czcionka, wysokość, pogrubienie, kursywa, interlinia, wyrównanie i ramka są kopiowane do nowego elementu tekstowego; element nie pozostaje powiązany ze stylem. Późniejsza edycja lub usunięcie stylu nie zmienia istniejącego tekstu.

## Zapisywanie zmian

Nie ma anulowania: zmiany są zapisywane na bieżąco — przy przełączaniu stylów, duplikowaniu, usuwaniu, ustawianiu stylu bieżącego lub zamykaniu okna. **OK**, przycisk **✕**, kliknięcie tła i `Escape` zamykają okno i zachowują zmiany. Dopóki któraś nazwa stylu jest niepoprawna, nic nie jest zapisywane, więc popraw ją przed zamknięciem.

## Skróty klawiaturowe

| Klawisz | Akcja |
|-----|--------|
| `↑` / `↓` | Przesuń wybór w górę lub w dół listy stylów |
| `Escape` | Zamknij okno, zachowując zmiany |

## Powiązane polecenia

| Polecenie | Co robi |
|---------|-------------|
| [Text](../text/) | Rysuje etykietę tekstową — czcionkę, grubość i wysokość bierze z bieżącego stylu tekstu |
| [FontManager](../font-manager/) | Przeglądanie, podgląd i przesyłanie własnych czcionek, z których korzysta pole Czcionka |
| [MatchProperties](../match-properties/) | Kopiuje wysokość elementu tekstowego na inne — nie czcionkę, pogrubienie ani kursywę |

## Zgodność z DXF

Nazwa, pliki czcionek, pogrubienie, kursywa i flaga opisowa należą do rekordów stylów tekstu DXF i są zachowywane przy imporcie i eksporcie. KulmanLab zapisuje grupę STYLE `40` jako `0` (zmienna wysokość) i przechowuje ostatnio użytą wysokość stylu w grupie `42`; dzięki temu stała wysokość STYLE w innych aplikacjach CAD nie nadpisuje własnej wysokości tekstu stylu wymiarowania. Ramka, interlinia i wyrównanie poziome to w KulmanLab ustawienia domyślne poszczególnych tekstów, a nie pola tabeli STYLE w DXF, więc nie są zapisywane w stylu nazwanym podczas zapisu i odczytu DXF.
