---
title: Polecenie Rectangle — Rysowanie prostokątów wyrównanych do osi
description: Polecenie Rectangle tworzy prostokąt wyrównany do osi z dwóch przeciwnych narożników. Wynikiem jest zamknięty element LWPOLYLINE z czterema wierzchołkami — identyczny z każdą inną polilinią po umieszczeniu, więc każde polecenie edycji polilinii ma do niego zastosowanie.
keywords: [polecenie prostokąta CAD, rysowanie prostokąta CAD, prostokąt wyrównany do osi, zamknięta polilinia CAD, LWPOLYLINE DXF, edycja uchwytu prostokąta, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Polecenie `Prostokąt` rysuje prostokąt wyrównany do osi, zdefiniowany przez dwa kliknięcia przeciwnych narożników. Wynik jest przechowywany jako **zamknięty element `LWPOLYLINE`** z czterema wierzchołkami — po jednym w każdym narożniku. Nie ma dedykowanego typu elementu prostokąt: po utworzeniu kształt zachowuje się dokładnie jak każda inna [Polyline](../polyline/) i każda edycja polilinii ma do niego zastosowanie.

## Rysowanie prostokąta

1. Wpisz `Prostokąt` w terminalu lub kliknij przycisk **Prostokąt** na pasku narzędzi.
2. **Kliknij pierwszy narożnik** lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
3. **Kliknij przeciwny narożnik** — prostokąt jest natychmiast umieszczany i polecenie kończy się. Tutaj również działa wprowadzanie współrzędnych. Możesz też nacisnąć `W`, aby wpisać dokładną szerokość i wysokość — zobacz [Wprowadzanie wymiarów](#wprowadzanie-wymiarów) poniżej.

```
  ● (pierwsze kliknięcie)────────────┐
  |                                  |
  |   podgląd na żywo podąża         |
  |   za kursorem po kroku 2         |
  └──────────────────────────────────● (drugie kliknięcie)
```

Dwa kliknięcia mogą być dowolną parą diagonalnie przeciwnych narożników — lewy górny + prawy dolny, lub lewy dolny + prawy górny itp. Kolejność nie ma znaczenia.

## Wprowadzanie współrzędnych

Na każdym kroku narożnika możesz wpisać dokładną pozycję:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby umieścić narożnik.

## Wprowadzanie wymiarów

Zamiast klikać drugi narożnik, naciśnij `W` zaraz po pierwszym narożniku, aby przełączyć się na wpisywanie szerokości × wysokości:

1. **Wpisz szerokość** i naciśnij **Enter**.
2. **Wpisz wysokość** i naciśnij **Enter** — monit teraz prosi o wybranie kierunku dla prostokąta.
3. **Przesuń kursor** wokół pierwszego narożnika — prostokąt jest podglądany na żywo w tej ćwiartce (lewy górny, prawy górny, lewy dolny, prawy dolny), nad którą aktualnie znajduje się kursor.
4. **Kliknij**, aby umieścić go w tym kierunku.

Naciśnij `W` w kroku wyboru kierunku, aby wyłączyć Wprowadzanie wymiarów i wrócić do wskazywania przeciwległego narożnika; naciśnij `W` ponownie, aby ponownie wprowadzić szerokość i wysokość, wstępnie wypełnione tym, co właśnie wpisano.

Szerokość i wysokość są zapamiętywane z ostatniego wymiarowanego prostokąta: przy obu monitach poprzednia wartość pojawia się wstępnie wypełniona i gotowa do potwierdzenia klawiszem **Enter**, albo możesz po prostu zacząć pisać, aby zastąpić ją nową liczbą.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X, lub (w trybie Wprowadzania wymiarów) pole szerokości/wysokości |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `W` | Po pierwszym narożniku włącz Wprowadzanie wymiarów; naciśnij ponownie, aby je wyłączyć |
| `Enter` / `Spacja` | Potwierdź wpisaną współrzędną, szerokość lub wysokość |
| `Escape` | Anuluj |

Boki są zawsze poziome i pionowe — nie ma blokowania kąta dla polecenia prostokąt.

## Edycja uchwytów — przekształcanie po utworzeniu

Zaznaczony prostokąt pokazuje uchwyty w każdym wierzchołku i w punkcie środkowym każdego boku:

| Uchwyt | Pozycja | Co robi |
|--------|---------|---------|
| **Narożnik** | Każdy z 4 wierzchołków | Przeciągnij, aby przesunąć ten wierzchołek; dwa sąsiednie boki rozciągają się za nim — przeciwny narożnik pozostaje nieruchomy |
| **Punkt środkowy boku** | Środek każdego z 4 boków | Przeciągnij, aby translować oba punkty końcowe tego boku razem, zachowując długość i kąt boku |

Przeciąganie uchwytu narożnika zamienia prostokąt w nieortogonalny czworokąt. Aby zmienić rozmiar prostokąta i zachować jego prostokątność, przeciągnij środek boku prosto na zewnątrz lub użyj [Stretch](../stretch/).

## Zaznaczanie prostokątów

Ponieważ prostokąt jest polilinią, zaznaczanie działa w ten sam sposób:

| Metoda | Zachowanie |
|--------|-----------|
| **Kliknięcie** | Zaznacza, jeśli kliknięcie trafia na dowolny z czterech boków |
| **Przeciągnij w prawo** (ścisłe) | Wszystkie cztery wierzchołki muszą mieścić się wewnątrz ramki zaznaczenia |
| **Przeciągnij w lewo** (przecinające) | Dowolny bok przecinający granicę ramki zaznacza cały prostokąt |

## Obsługiwane polecenia edycji

Wszystkie polecenia edycji polilinii mają zastosowanie. Prostokąt jest zamkniętą polilinią, więc [Trim](../trim/) może go przyciąć, ale [Extend](../extend/) nie ma końca, który mógłby wydłużyć:

| Polecenie | Co dzieje się z prostokątem |
|-----------|-----------------------------|
| [Move](../move/) | Translacja wszystkich czterech wierzchołków o to samo przesunięcie |
| [Copy](../copy/) | Tworzy identyczny prostokąt w nowej pozycji |
| [Rotate](../rotate/) | Obraca wszystkie cztery wierzchołki wokół wybranego punktu bazowego |
| [Mirror](../mirror/) | Odbija wszystkie cztery wierzchołki przez oś odbicia |
| [Scale](../scale/) | Skaluje wszystkie cztery wierzchołki równomiernie od punktu bazowego |
| [Offset](../offset/) | Tworzy równoległy (wewnętrzny lub zewnętrzny) prostokąt w stałej odległości |
| [Trim](../trim/) | Usuwa fragment między dwoma przecięciami, pozostawiając otwartą polilinię |
| [Fillet](../fillet/) | Zaokrągla narożnik łukiem stycznym |
| [Chamfer](../chamfer/) | Fazuje narożnik |
| [Explode](../explode/) | Rozbija prostokąt na cztery osobne linie |
| [Delete](../delete/) | Usuwa prostokąt z rysunku |

## Właściwości

Gdy prostokąt jest zaznaczony, panel właściwości pokazuje te same pola co każda polilinia:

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
| Zamknięty | `prawda` dla nowo narysowanego prostokąta |
| Wierzchołki | Współrzędne wszystkich czterech narożników |

## Prostokąt a Polilinia a Linia

| | Prostokąt | Polilinia | Linia |
|---|-----------|---------|------|
| Jak rysować | 2 kliknięcia (narożniki) | Kliknij każdy wierzchołek | Kliknij każdy punkt końcowy |
| Typ elementu | Zamknięty `LWPOLYLINE` | Otwarty lub zamknięty `LWPOLYLINE` | `LINE` na segment |
| Boki zawsze ortogonalne | Tak (przy tworzeniu) | Nie | Nie |
| Przytnij / Przedłuż | Tylko przytnij | Przytnij; Przedłuż, gdy otwarta | Tak |
| Najlepsze do | Pola, ramki, prostokątne obszary | Dowolne kontury i ścieżki | Pojedyncze segmenty, linie pomocnicze |

## DXF — element LWPOLYLINE

Prostokąty zapisywane są jako zamknięte elementy `LWPOLYLINE` z czterema wierzchołkami. Wszystkie właściwości — współrzędne wierzchołków, kolor, warstwa, typ linii, skala typu linii i grubość linii — zachowywane są bez utraty danych.

W DXF nie ma dedykowanego typu `RECTANGLE`. Gdy plik jest ponownie otwierany, kształt pojawia się jako zamknięta polilinia z czterema wierzchołkami, a nie jako prostokąt. Każdy podgląd lub edytor DXF obsługujący `LWPOLYLINE` (LibreCAD, FreeCAD itp.) wyświetli go poprawnie.
