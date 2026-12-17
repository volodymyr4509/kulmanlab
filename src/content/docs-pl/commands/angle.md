---
title: Angle — Kąt wewnętrzny w wierzchołku przez trzy punkty
description: Polecenie Angle mierzy kąt wewnętrzny (0°–180°) w wierzchołku wyznaczonym przez trzy kliknięte punkty. Kliknij pierwszy koniec, wierzchołek, drugi koniec. Wynik wyświetlany w terminalu z dokładnością do 4 miejsc po przecinku.
keywords: [pomiar kąta CAD, kąt przez trzy punkty, kąt wewnętrzny CAD, polecenie pomiaru kąta, kąt wierzchołka, kulmanlab]
group: measure
order: 3
---

# Angle

Polecenie `Kąt` mierzy kąt wewnętrzny w wierzchołku utworzonym przez dwa odcinki linii przechodzące przez trzy kliknięte punkty. Wynik — zawsze między 0° a 180° — wyświetlany jest w terminalu z dokładnością do 4 miejsc po przecinku. Obok polecenia [Measure](../measure/), które odczytuje rysunek bez wskazywania punktów, są jeszcze dwa: [Distance](../distance/) mierzy długość prostoliniową, a [Area](../area/) mierzy pole powierzchni i obwód wielokąta.

## Anatomia pomiaru kąta

```
  ● pierwszy punkt (koniec pierwszego promienia)
   \
    \  podgląd pierwszego promienia
     \
      ● wierzchołek (krok 3)
     /
    /  podgląd drugiego promienia (do kursora)
   /
  ● trzeci punkt  →  terminal: "Kąt: 45.0000°"
```

- **Pierwszy punkt** — jeden koniec kąta (krok 2).
- **Wierzchołek** — narożnik, w którym mierzony jest kąt (krok 3).
- **Trzeci punkt** — drugi koniec kąta (krok 4).

## Mierzenie kąta

1. Wpisz `Kąt` w terminalu lub kliknij przycisk **Kąt** na pasku narzędzi.
2. **Kliknij pierwszy punkt** — jeden koniec kąta. Lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
3. **Kliknij wierzchołek** — narożnik, w którym spotykają się oba ramiona. Tutaj również działa wprowadzanie współrzędnych.
4. **Kliknij trzeci punkt** — drugi koniec kąta. Umieszczenie tego punktu wyświetla wynik.
5. **Kliknij gdziekolwiek lub naciśnij dowolny klawisz**, aby ukryć wynik i zakończyć polecenie.

## Konwencja kąta wewnętrznego

Polecenie oblicza kąt, używając iloczynu skalarnego dwóch promieni z wierzchołka:

- **Zawsze wewnętrzny**: wynik jest mniejszym kątem, między 0° a 180°.
- Kolejność klikania punktów końcowych nie wpływa na wynik — liczy się tylko pozycja wierzchołka.
- Punkty współliniowe (wszystkie trzy na jednej linii) zwracają 0° lub 180°.

## Po wyniku

Wynik pozostaje w wierszu zachęty do następnego kliknięcia lub naciśnięcia klawisza, które kończy polecenie. Aby zmierzyć ponownie, uruchom `Kąt` jeszcze raz (**Enter** lub **Spacja** bez wpisanego tekstu powtarza ostatnie polecenie).

## Kąt a Odległość

| | Kąt | Odległość |
|---|-------|---------|
| Co mierzy | Kąt wewnętrzny w wierzchołku | Długość prostoliniowa |
| Liczba kliknięć | 3 | 2 |
| Format wyniku | `45.0000°` | `12.3456` (jednostki) |
| Podgląd na płótnie | Dwie linie od wierzchołka do obu końców | Linia od pierwszego punktu do kursora |
| Najlepsze do | Kąt otwarcia między dwiema cechami | Długość szczeliny lub segmentu |

## Wprowadzanie współrzędnych

Zamiast klikania, wpisz dokładną pozycję dla dowolnego z trzech punktów:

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
- Dokładność wynosi zawsze 4 miejsca po przecinku w stopniach.
