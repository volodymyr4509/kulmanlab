---
title: Distance — Odległość prostoliniowa między dwoma punktami
description: Polecenie Distance mierzy odległość euklidesową między dwoma klikniętymi punktami i wyświetla wynik z dokładnością do 4 miejsc po przecinku.
keywords: [mierzenie odległości CAD, polecenie distance, pomiar punkt-punkt, odległość prostoliniowa, kulmanlab CAD pomiar]
group: measure
order: 2
---

# Distance

Polecenie `Odległość` mierzy odległość prostoliniową (euklidesową) między dwoma klikniętymi punktami i drukuje wynik w terminalu z dokładnością do 4 miejsc po przecinku. Obok polecenia [Measure](../measure/), które odczytuje rysunek bez wskazywania punktów, są jeszcze dwa: [Angle](../angle/) mierzy kąt otwierający w wierzchołku, a [Area](../area/) mierzy pole powierzchni i obwód wielokąta.

## Anatomia pomiaru odległości

```
  ● pierwszy punkt
   \
    \  linia podglądu (na żywo)
     \
      ● drugi punkt    →  terminal: "Odległość: 12.3456"
```

- **Pierwszy punkt** — początek pomiaru.
- **Drugi punkt** — punkt końcowy; umieszczenie go natychmiast drukuje wynik.
- **Wynik** — wyświetlany w terminalu, nie umieszczany na płótnie.

## Mierzenie odległości

1. Wpisz `Odległość` w terminalu lub kliknij przycisk **Odległość** na pasku narzędzi.
2. **Kliknij pierwszy punkt** lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
3. **Kliknij drugi punkt** — zmierzona odległość pojawia się w terminalu. Tutaj również działa wprowadzanie współrzędnych.
4. **Kliknij gdziekolwiek lub naciśnij dowolny klawisz**, aby ukryć wynik i zakończyć polecenie.

Naciśnij `Escape` w dowolnym momencie, aby anulować polecenie.

## Po wyniku

Wynik pozostaje w wierszu zachęty do następnego kliknięcia lub naciśnięcia klawisza, które kończy polecenie. Aby zmierzyć ponownie, uruchom `Odległość` jeszcze raz (**Enter** lub **Spacja** bez wpisanego tekstu powtarza ostatnie polecenie).

## Odległość a Kąt

| | Odległość | Kąt |
|---|---------|-------|
| Co mierzy | Długość prostoliniowa | Kąt wewnętrzny w wierzchołku |
| Liczba kliknięć | 2 | 3 |
| Format wyniku | `12.3456` (jednostki) | `45.0000°` |
| Podgląd na płótnie | Linia od pierwszego punktu do kursora | Dwie linie od wierzchołka do kursora |
| Najlepsze do | Długość szczeliny lub segmentu | Kąt otwarcia między dwiema cechami |

## Wprowadzanie współrzędnych

Zamiast klikać, wpisz dokładną pozycję dla dowolnego punktu:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby potwierdzić.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X lub wpisz długość, gdy kursor jest zablokowany na kącie |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` / `Spacja` | Potwierdź wpisaną współrzędną lub długość |
| `Escape` | Anuluj i wyjdź |

## Uwagi

- Wyniki wyświetlane są **wyłącznie w terminalu** — nic nie jest dodawane do rysunku.
- Wynik wyrażony jest w tych samych jednostkach co współrzędne rysunku (bez konwersji jednostek).
- Dokładność wynosi zawsze 4 miejsca po przecinku.
