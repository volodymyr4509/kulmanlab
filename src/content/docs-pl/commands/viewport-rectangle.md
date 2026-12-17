---
title: Polecenie ViewportRectangle — Tworzenie okna widoku w układzie
description: Polecenie ViewportRectangle tworzy okno widoku w aktywnym układzie papieru przez wyznaczenie dwóch przeciwnych narożników. Okno widoku pokazuje elementy przestrzeni modelu przy domyślnej skali układu.
keywords: [prostokąt widoku, tworzenie okna widoku, okno widoku układu, okno widoku przestrzeni papieru, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Polecenie `RzutniaProstokąt` tworzy nowe okno widoku w aktywnym układzie papieru przez wyznaczenie dwóch przeciwnych narożników. Dostępne tylko w przestrzeni układu.

## Tworzenie okna widoku

1. Przełącz się na układ papieru za pomocą zakładki na dole ekranu.
2. Wpisz `RzutniaProstokąt` w terminalu lub kliknij przycisk **Nowa rzutnia** w panelu Rzutnia po lewej.
3. **Kliknij pierwszy narożnik** lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
4. **Kliknij przeciwny narożnik** — okno widoku jest natychmiast umieszczane. Tutaj również działa wprowadzanie współrzędnych.

Nowa rzutnia pokazuje przestrzeń modelu wyśrodkowaną na jej początku (0,0) przy domyślnej skali arkusza. Gdy rzutnia jest zaznaczona, użyj kółka myszy wewnątrz niej, aby powiększać, przeciągnij środkowym przyciskiem, aby przesuwać widok modelu, albo uruchom [Fit](../fit/), aby zmieścić w niej cały model.

## Wprowadzanie współrzędnych

Na każdym kroku narożnika możesz wpisać dokładną współrzędną:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby umieścić punkt.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Enter` | Potwierdź wpisaną współrzędną |
| `Escape` | Anuluj |

## Edytowanie okna widoku

Po umieszczeniu okna widoku kliknij jego obramowanie, aby je zaznaczyć:

- **Kliknij uchwyt na krawędzi lub narożniku**, przesuń i kliknij ponownie, aby zmienić rozmiar.
- **Kliknij uchwyt środkowy**, przesuń i kliknij ponownie, aby ją przenieść.
- Naciśnij **Delete** lub **Backspace**, aby ją usunąć.
- Użyj **selektora skali** na pasku sterowania, aby ustawić dokładną skalę (np. 1:50). Aby wprowadzić skalę spoza listy, wpisz ją bezpośrednio w polu wprowadzania na dole listy rozwijanej — akceptuje format proporcji (`1:200`, `5:1`) lub zwykłą liczbę dziesiętną (`0.005`), a następnie naciśnij **Enter**.
- Użyj przycisku **Zablokuj skalę rzutni** na pasku sterowania, aby zapobiec przypadkowym zmianom: zablokowanej rzutni nie można zmienić rozmiaru, przesunąć, powiększyć, przewinąć ani usunąć.

## Uwagi

- ProstokątWidoku jest dostępny tylko gdy aktywna jest zakładka układu papieru. Uruchomienie w przestrzeni modelu pokazuje komunikat o błędzie i wychodzi.
- Aby skopiować istniejące okno widoku, użyj [ViewportCopy](../viewport-copy/).
