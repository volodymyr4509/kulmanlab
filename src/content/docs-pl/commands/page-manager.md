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
- Kliknij prawym przyciskiem myszy na zakładkę układu na dole i wybierz **Menedżer stron**.

## Ustawienia

| Ustawienie | Opis |
|------------|------|
| **Arkusz** | Układ, którego dotyczą ustawienia |
| **Format papieru** | Standardowy rozmiar arkusza (A4, A3, A2, Letter itp.) |
| **Orientacja** | Pionowa lub pozioma |
| **Skala** | Jak jednostki rysunkowe przekładają się na papier: wybierz z listy albo wpisz własną jako tyle mm lub cali = tyle jednostek |

Zmiana rozmiaru papieru lub skali proporcjonalnie przeskalowuje wszystkie istniejące okna widoku w układzie, aby ich pozycje pozostały poprawne.

## Uwagi

- MenedżerStron dotyczy tylko układów papierowych. Nie jest dostępny w przestrzeni modelu.
- Przełączenie między Model a układem kończy działające polecenie, tak jak Escape, ponieważ jego punkty należą do przestrzeni, w której się zaczęło.
- Aby dodać nowy układ, kliknij przycisk **+** na pasku zakładek u dołu.
- Aby zmienić nazwę lub usunąć układ, kliknij prawym przyciskiem myszy jego zakładkę.
- Aby zmienić kolejność układów, przeciągnij zakładkę wzdłuż paska zakładek i upuść ją tam, gdzie ma być; Model zostaje pierwszy. Nowa kolejność jest zapisywana, można ją cofnąć i trafia do DXF.
