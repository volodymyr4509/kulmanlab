---
title: Dimension Angular — Kąty między liniami, łukami i okręgami
description: Polecenie WymiarKątowy umieszcza adnotację kąta na liniach, łukach lub okręgach. Obsługuje tryb kąta dwóch linii, zakresu łuku i sektora okręgu.
keywords: [wymiar kąta CAD, wymiar kąta, mierzenie kąta między liniami, WymiarKątowy, wymiar łuku, adnotacja kąta, opis kąta CAD, kulmanlab wymiar kąta]
group: markup
order: 9
---

# Dimension Angular

Polecenie `WymiarKątowy` umieszcza **adnotację kąta** — łukową adnotację na rysunku. Mierzy i opisuje kąt między dwiema liniami, zakres łuku lub sektor okręgu.

## Jak aktywować

Kliknij przycisk **Wymiar kąta** na pasku narzędzi w panelu Opisy lub wpisz `WymiarKątowy` (lub `dan`) w terminalu.

## Trzy tryby wejścia

Pierwsze kliknięcie określa, który tryb jest używany:

### Dwie linie

1. **Kliknij pierwszą linię.** Pozycja kursora określa, która strona linii jest używana.
2. **Kliknij drugą linię.** Dwie linie muszą się przecinać (przecięcie jest obliczane automatycznie; nie musi być widoczne na ekranie).
3. **Kliknij, aby umieścić** łuk wymiaru. Przesuń kursor, aby wybrać promień i który sektor kątowy jest opisany — adnotacja podąża za kursorem na tę stronę wierzchołka, po której się znajdujesz.

Linie równoległe nie mogą tworzyć wymiaru kąta; polecenie ignoruje drugie kliknięcie, jeśli linie się nie przecinają.

### Łuk

1. **Kliknij łuk.** Wymiar jest tworzony natychmiast od kąta początku łuku do kąta końca łuku, używając środka łuku jako wierzchołka.
2. **Kliknij, aby umieścić** łuk wymiaru przy żądanym promieniu.

### Okrąg

1. **Kliknij okrąg.** Pierwszy punkt kąta przyciąga się do najbliższego punktu na okręgu.
2. **Kliknij drugi punkt** na okręgu, aby zdefiniować drugi punkt kąta.
3. **Kliknij, aby umieścić** łuk wymiaru.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Escape` | Anuluj polecenie |

## Szczegóły zachowania

- Łuk wymiaru zawsze rysowany jest po tej stronie wierzchołka, gdzie go umieszczasz — przesuń kursor przez wierzchołek, aby przełączyć na kąt uzupełniający.
- Zmierzony kąt zapisywany jest w formacie jednostek kąta bieżącego stylu (domyślnie stopnie dziesiętne) i aktualizuje się na żywo podczas przesuwania kursora w fazie umieszczania.
- Wynikowa adnotacja jest pełnym elementem `DimensionAngular` przechowywana na bieżącej warstwie. Właściwości wyglądu (rozmiar strzałki, wysokość tekstu, długość linii przedłużenia) można dostosować w panelu Właściwości.
- Wymiary kątowe eksportują się zarówno do JSON, jak i do DXF, a w DXF zapisywane są jako standardowe obiekty `DIMENSION`.

## Edytowanie etykiety — tryb simple

**Dwukrotnie kliknij** umieszczony wymiar kąta, aby otworzyć edytor tekstu w trybie **simple**. Edytor jest wstępnie wypełniony bieżącą wyrenderowaną wartością, dzięki czemu możesz ustawić kursor i edytować ją bezpośrednio.

| Funkcja | Zachowanie |
|---------|-----------|
| Bold / Italic / Font / Height | Stosowane do **całej** etykiety naraz |
| Formatowanie poszczególnych znaków | Nieobsługiwane |
| `Enter` | Zatwierdza wartość i zamyka edytor |
| Wieloliniowość | Nieobsługiwana |

Zobacz [Edytor tekstu — tryb simple](../../interface/text-editor/#tryb-simple) w celu uzyskania pełnej dokumentacji.

## Powiązane polecenia

- [Dimension Linear](../dim-linear/) — wymiar poziomy lub pionowy
- [Dimension Aligned](../dim-aligned/) — wymiar wyrównany do dwóch punktów
- [Dimension Radius](../dim-radius/) — wymiar promienia dla łuków i okręgów
- [Dimension Diameter](../dim-diameter/) — wymiar średnicy dla okręgów


## Format jednostek i dokładność

Właściwość **Unit Format** wybiera sposób zapisu kąta: Decimal Degrees (domyślnie), Deg/Min/Sec, Gradians lub Radians. **Precision** podąża za formatem; dla Deg/Min/Sec wymienia tylko dokładności czytane inaczej. **Ext Line Offset** ustala odstęp na początku każdej linii pomocniczej i jest brany z [DimensionStyle](../dimension-style/) podczas rysowania wymiaru.

## Styl wymiaru

Nowe wymiary kopiują bieżący [styl wymiaru](../dimension-style/), w tym strzałki, linie pomocnicze, tekst, precyzję, wyrównanie, odstęp i ramkę. Wartości są kopiowane przy tworzeniu, więc późniejsze zmiany stylu nie zmieniają istniejących wymiarów.
