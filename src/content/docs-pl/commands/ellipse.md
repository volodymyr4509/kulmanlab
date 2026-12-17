---
title: Ellipse — Rysowanie obróconej elipsy przez środek i dwie osie
description: Polecenie Ellipse rysuje elipsę w trzech kliknięciach — środek, punkt końcowy pierwszej osi (w dowolnym kierunku), następnie długość drugiej osi. Obie osie są zawsze prostopadłe. Każda półoś ma własny uchwyt do niezależnej zmiany rozmiaru po umieszczeniu. Pełna obsługa zapisu i odczytu DXF jako elementy ELLIPSE.
keywords: [polecenie elipsy CAD, rysowanie elipsy CAD, obrócona elipsa CAD, osie elipsy, element ELLIPSE DXF, edycja uchwytu elipsy, stosunek osi, kulmanlab]
group: shapes
order: 6
---

# Ellipse

Polecenie `Elipsa` rysuje elipsę za pomocą trzech kliknięć: punkt środkowy, punkt końcowy pierwszej półosi pod dowolnym kątem i długość drugiej półosi. Dłuższa może być dowolna z nich. Obie osie są zawsze do siebie prostopadłe — kierunek drugiej osi jest wyprowadzany automatycznie z pierwszej.

## Rysowanie elipsy

1. Wpisz `Elipsa` w terminalu lub kliknij przycisk **Elipsa** na pasku narzędzi.
2. **Kliknij punkt środkowy** lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
3. **Kliknij punkt końcowy pierwszej osi** — ustawia zarówno kierunek, jak i długość pierwszej półosi. Tutaj również działa wprowadzanie współrzędnych.
4. **Ustaw długość drugiej osi** — kliknij (długością jest odległość kursora od środka) lub wpisz długość.

```
               ● ← punkt końcowy pierwszej osi (krok 3)
              /
  środek ●  /  ← pierwsza oś (dowolny kąt)
            |
            ● ← kursor tutaj ustawia długość drugiej osi (krok 4)
```

Elipsa jest umieszczana po kroku 4 i polecenie kończy się.

## Wprowadzanie osi — kliknięcie, współrzędna lub wpisana długość

**Środek (krok 2):** kliknij lub wpisz `X,Y` dla dokładnej pozycji.

**Punkt końcowy pierwszej osi (krok 3):** kliknij lub wpisz `X,Y` dla dokładnej współrzędnej. Blokowanie kąta również przyciąga do kroku śledzenia kąta (domyślnie 45°) — podczas blokowania wpisz długość i naciśnij **Enter**, aby umieścić punkt końcowy w tej dokładnej odległości.

**Druga oś (krok 4):** wpisana długość jest zawsze dostępna — bez wymaganego blokowania kąta. Kierunek jest już ustalony prostopadle do pierwszej osi; wpisanie ustawia tylko długość.

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.` | Dodaj cyfrę do długości osi (faza drugiej osi) |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` / `Spacja` | Umieść punkt końcowy osi przy wpisanej długości |

## Wprowadzanie współrzędnych (środek i punkt końcowy pierwszej osi)

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby potwierdzić.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X (fazy środka/pierwszej osi) lub długość osi przy zablokowanym kącie |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` / `Spacja` | Potwierdź wpisaną współrzędną lub długość |
| `Escape` | Anuluj i zresetuj |

## Edycja uchwytów — niezależna zmiana rozmiaru osi

Zaznaczona pełna elipsa eksponuje pięć uchwytów:

| Uchwyt | Liczba | Co robi |
|--------|--------|---------|
| **Środek** | 1 | Przesuwa całą elipsę; obie osie bez zmian |
| **Punkty końcowe pierwszej osi** | 2 (przeciwne końce pierwszej osi) | Przeciągnij, aby zmienić pierwszą półoś; druga zachowuje długość |
| **Punkty końcowe drugiej osi** | 2 (przeciwne końce drugiej osi) | Przeciągnij, aby zmienić drugą półoś; pierwsza bez zmian |

Obie osie są niezależne — możesz zmienić kształt elipsy bez ponownego uruchamiania polecenia. Łuk eliptyczny (z [Trim](../trim/) lub z importowanego DXF) ma też uchwyt na każdym z dwóch końców, który przesuwa ten koniec wzdłuż elipsy.

## Zaznaczanie elips

| Metoda | Zachowanie |
|--------|-----------|
| **Kliknięcie** | Zaznacza, jeśli kliknięcie trafia blisko konturu elipsy |
| **Przeciągnij w prawo** (ścisłe) | Wyrównany do osi prostokąt ograniczający elipsę musi w całości mieścić się wewnątrz ramki zaznaczenia |
| **Przeciągnij w lewo** (przecinające) | Dowolna część konturu elipsy przecinająca granicę ramki zaznaczenia ją zaznacza |

## Obsługiwane polecenia edycji

| Polecenie | Co dzieje się z elipsą |
|-----------|-----------------------|
| [Move](../move/) | Translacja środka; obie osie bez zmian |
| [Copy](../copy/) | Tworzy identyczną elipsę w nowym środku |
| [Rotate](../rotate/) | Obraca pozycję środka i wektor głównej osi o ten sam kąt |
| [Mirror](../mirror/) | Odbija środek i przelicza kierunek głównej osi przez oś odbicia |
| [Scale](../scale/) | Skaluje pozycję środka i mnoży obie długości półosi przez współczynnik |
| [Offset](../offset/) | Tworzy współśrodkową elipsę odsuniętą na zewnątrz lub do wewnątrz o stałą odległość |
| [Trim](../trim/) | Odcina część elipsy między przecięciami, pozostawiając łuk eliptyczny |
| [Extend](../extend/) | Wydłuża koniec łuku eliptycznego do granicy |
| [Delete](../delete/) | Usuwa elipsę |

## Właściwości

**Ogólne**

| Właściwość | Domyślna | Znaczenie |
|------------|----------|-----------|
| Kolor | 256 (ByLayer) | Indeks koloru ACI |
| Warstwa | `0` | Przypisanie warstwy |
| Typ linii | ByLayer | Wzór nazwanego typu linii |
| Skala typu linii | 1 | Współczynnik skali wzoru typu linii |
| Grubość linii | ByLayer | Szerokość kreski na ekranie i na wydruku |

**Geometria**

| Właściwość | Znaczenie |
|------------|-----------|
| Środek X / Środek Y | Środek elipsy |
| Główna oś X / Główna oś Y | Wektor od środka do punktu końcowego pierwszej osi (koduje zarówno kierunek, jak i długość) |
| Stosunek osi | Druga półoś podzielona przez pierwszą; powyżej 1, gdy druga jest dłuższa |
| Kąt początku / Kąt końca | Kąty parametryczne w stopniach; oba to 0°/360° dla pełnej elipsy |

## Elipsa a Okrąg — kiedy którego używać

| | Elipsa | Okrąg |
|---|---------|--------|
| Osie | Dwie niezależne półosie pod dowolnym kątem | Jeden promień, symetryczny |
| Obrót | Można umieścić pod dowolnym kątem | Brak obrotu |
| Wpisane wejście | Długość na oś | Tylko promień |
| Zmiana rozmiaru uchwytem | Główna i poboczna niezależnie | Wszystkie cztery punkty kardynalne jednakowo |
| Najlepsze do | Widoki ukośne, owalne cechy, otwory w perspektywie | Symetryczne okrągłe cechy |

## DXF — element ELLIPSE

Elipsy zapisywane są jako elementy `ELLIPSE` w pliku DXF. Format przechowuje punkt środkowy, pełny wektor głównej osi (kierunek + długość) i stosunek osi. Jeśli dłuższa jest druga oś, zapisywana jest jako oś główna, zgodnie z wymogiem DXF. Obrót, kształt i wszystkie właściwości stylu zachowywane są bez utraty danych. Okrąg **nie** jest przechowywany jako zdegenerowana elipsa — oba typy elementów pozostają odrębne w modelu DXF.
