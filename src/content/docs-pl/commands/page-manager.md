---
title: PageManager — Edytowanie rozmiaru papieru i skali układu
description: Polecenie PageManager otwiera panel ustawień strony dla układu, gdzie można zmienić format papieru, orientację i skalę jednostek rysunkowych.
keywords: [menedżer stron, ustawienia układu, rozmiar papieru, skala rysunku, przestrzeń układu, kulmanlab]
group: layouts
order: 3
---

# PageManager

Polecenie `MenedżerStron` otwiera okno dialogowe ustawień strony dla układu, pozwalając zmienić format papieru, orientację i skalę między jednostkami rysunkowymi a papierem.

## Otwieranie Menedżera stron

- Wpisz `MenedżerStron` w terminalu, **lub**
- Kliknij prawym przyciskiem myszy zakładkę arkusza na dole (lub płótno, będąc na tym arkuszu) i wybierz **Ustawienia strony**.

## Ustawienia

| Ustawienie | Opis |
|------------|------|
| **Arkusz** | Układ, którego dotyczą ustawienia |
| **Rozmiar strony** | Standardowy rozmiar arkusza (A4, A3, A2, Letter itp.) |
| **Orientacja** | Pionowa lub pozioma |
| **Skala** | Jak jednostki rysunkowe przekładają się na papier: wybierz z listy albo wpisz własną jako tyle mm lub cali = tyle jednostek |

Kliknij **OK** lub naciśnij `Enter`, aby zastosować; **Anuluj**, `Escape` lub kliknięcie poza oknem zamyka je bez zmian.

Zmiana skali proporcjonalnie przeskalowuje wszystkie istniejące rzutnie w arkuszu, aby pozostały w tym samym miejscu na karcie. Zmiana samego rozmiaru strony zostawia rzutnie bez zmian.

## Uwagi

- MenedżerStron dotyczy tylko układów papierowych. Uruchomiony z przestrzeni modelu otwiera się na pierwszym arkuszu; inny wybierz w wierszu **Arkusz**.
- Przełączenie między Model a układem kończy działające polecenie, tak jak Escape, ponieważ jego punkty należą do przestrzeni, w której się zaczęło.
- Aby dodać nowy układ, kliknij przycisk **+** na pasku zakładek u dołu.
- Aby zmienić nazwę lub usunąć układ, kliknij prawym przyciskiem myszy jego zakładkę.
- Aby zmienić kolejność układów, przeciągnij zakładkę wzdłuż paska zakładek i upuść ją tam, gdzie ma być; Model zostaje pierwszy. Nowa kolejność jest zapisywana, można ją cofnąć i trafia do DXF.
