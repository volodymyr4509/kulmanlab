---
title: "Dimension Diameter — Opisywanie pełnych średnic okręgów i łuków"
description: "Polecenie Dimension Diameter umieszcza wymiar średnicy (poprzedzony symbolem średnicy) przez łuk lub okrąg przez środek. Przesuń kursor, aby obrócić linię wymiarową pod dowolny kąt. Pełna obsługa zapisu i odczytu DXF jako elementy DIMENSION typu średnica."
keywords: [wymiar średnicy CAD, dimdiameter, opis średnicy okręgu, wymiar średnicy łuku, symbol średnicy CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Polecenie `DimensionDiameter` (alias `ddi`) umieszcza wymiar średnicy na łuku lub okręgu. Gdy kursor jest wewnątrz okręgu, linia wymiarowa obejmuje pełną średnicę — przechodząc przez środek między dwoma diametralnie przeciwnymi punktami łuku. Gdy kursor jest na zewnątrz, staje się linią odniesienia od bliższego punktu łuku do etykiety. Etykieta ma postać `⌀<wartość>`. Aby opisać tylko promień od środka do jednej krawędzi, użyj [Dimension Radius](../dim-radius/).

## Anatomia wymiaru średnicy

```
  ●──────────── ⌀10.00 ─────────────●
  (daleki punkt łuku)              (bliski punkt łuku / strona tekstu)
```

- **Linia wymiarowa** — z etykietą wewnątrz obejmuje pełną średnicę z grotami przy obu punktach łuku; z etykietą na zewnątrz jest linią odniesienia z jednym grotem przy bliższym punkcie łuku.
- **Bliski punkt łuku** — punkt obwodu po stronie kursora (gdzie umieszczona jest etykieta tekstowa).
- **Daleki punkt łuku** — punkt diametralnie przeciwny.
- **Etykieta** — `⌀` po której następuje wartość średnicy.

## Umieszczanie wymiaru średnicy

1. Wpisz `DimensionDiameter` (lub `ddi`) w terminalu lub kliknij przycisk **Wymiar średnicy** na pasku narzędzi.
2. **Kliknij łuk lub okrąg**, aby go zaznaczyć.
3. **Przesuń kursor**, aby obrócić linię wymiarową pod żądany kąt.
4. **Kliknij**, aby umieścić wymiar.

Można zaznaczać tylko elementy **Łuk** i **Okrąg**.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Escape` | Anuluj |

## Wymiar średnicy a Wymiar promienia

| | Wymiar średnicy | Wymiar promienia |
|---|-------------------|-----------------|
| Mierzy | Pełna średnica (2 × promień) | Promień (od środka do krawędzi) |
| Linia wymiarowa | Krawędź → krawędź przez środek lub linia odniesienia od łuku, gdy etykieta jest na zewnątrz | Promieniowa linia odniesienia od łuku do etykiety |
| Prefiks etykiety | `⌀` | `R` |
| Groty strzałek | Dwa z etykietą wewnątrz, jeden z etykietą na zewnątrz | Jeden (przy punkcie łuku) |
| Najlepsze do | Pełne wymiary okrągłego otworu lub wału | Opisywanie jednej strony zakrzywionej cechy |

## Edytowanie etykiety — tryb simple

**Dwukrotnie kliknij** umieszczony wymiar średnicy, aby otworzyć edytor tekstu w trybie **simple**. Edytor jest wstępnie wypełniony bieżącą wyrenderowaną wartością (np. `⌀10.00`), dzięki czemu możesz ustawić kursor i edytować ją bezpośrednio.

| Funkcja | Zachowanie |
|---------|-----------|
| Bold / Italic / Font / Height | Stosowane do **całej** etykiety naraz |
| Formatowanie poszczególnych znaków | Nieobsługiwane |
| `Enter` | Zatwierdza wartość i zamyka edytor |
| Wieloliniowość | Nieobsługiwana |

Zobacz [Edytor tekstu — tryb simple](../../interface/text-editor/#tryb-simple) w celu uzyskania pełnej dokumentacji.

## DXF — element DIMENSION typu średnica

Wymiary średnicy zapisywane są jako elementy `DIMENSION` z geometrią typu średnica, przechowując pozycje obu punktów łuku i zmierzoną wartość średnicy (2 × promień). Wszystkie właściwości zachowywane są bez utraty danych.


## Format jednostek i dokładność

Właściwość **Unit Format** w oknie właściwości wybiera sposób zapisu miary: Scientific, Decimal (domyślnie), Engineering, Architectural, Fractional lub System, który podąża za stylem liczb Twojego systemu. **Precision** wyświetla swoje wybory tak, jak zapisuje je wybrany format — na przykład ułamki cala w Architectural i Fractional. Własny format jednostek pliku DXF jest wczytywany, a nowe wymiary biorą oba ustawienia z bieżącego [DimensionStyle](../dimension-style/). Ułamki zapisywane są w jednym wierszu, nie piętrowo.

## Styl wymiaru

Nowe wymiary kopiują bieżący [styl wymiaru](../dimension-style/), w tym strzałki, linie pomocnicze, tekst, precyzję, wyrównanie, odstęp i ramkę. Wartości są kopiowane przy tworzeniu, więc późniejsze zmiany stylu nie zmieniają istniejących wymiarów.
