---
title: Polecenie Dimension Radius — Opisywanie promieni łuków i okręgów
description: Polecenie Dimension Radius umieszcza radialny wymiar z prefiksem R na łuku lub okręgu. Kliknij element, a następnie przesuń kursor, aby ustawić orientację linii wymiarowej od środka do obwodu. Pełna obsługa zapisu i odczytu DXF jako elementy DIMENSION typu promień.
keywords: [wymiar promienia CAD, dimradius, opis promienia okręgu, wymiar promienia łuku, wymiar z prefiksem R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Polecenie `DimensionRadius` (alias `dra`) umieszcza wymiar promienia na łuku lub okręgu. Grot strzałki leży na obwodzie w kierunku kursora od środka, a promieniowa linia odniesienia łączy go z etykietą, wewnątrz lub na zewnątrz okręgu. Etykieta ma postać `R<wartość>`. Aby zamiast tego wymiarować pełną średnicę, użyj [Dimension Diameter](../dim-diameter/).

## Anatomia wymiaru promienia

```
  ● (środek)
   \
    \  R5.00
     \
      ●────── tekst (strona kursora)
   (punkt łuku)
```

- **Linia wymiarowa** — linia odniesienia wzdłuż kierunku promieniowego, od grotu na łuku do kursora, z krótkim poziomym odcinkiem niosącym etykietę.
- **Etykieta** — `R` po której następuje wartość promienia.

## Umieszczanie wymiaru promienia

1. Wpisz `DimensionRadius` (lub `dra`) w terminalu lub kliknij przycisk **Wymiar promienia** na pasku narzędzi.
2. **Kliknij łuk lub okrąg**, aby go zaznaczyć.
3. **Przesuń kursor**, aby ustawić orientację linii wymiarowej — punkt łuku podąża za kierunkiem kursora od środka.
4. **Kliknij**, aby umieścić wymiar.

Można zaznaczać tylko elementy **Łuk** i **Okrąg**. Kliknięcie jakiegokolwiek innego typu elementu nie ma efektu.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Escape` | Anuluj |

## Wymiar promienia a Wymiar średnicy

| | Wymiar promienia | Wymiar średnicy |
|---|-----------------|-------------------|
| Mierzy | Promień (od środka do krawędzi) | Średnica (od krawędzi do krawędzi przez środek) |
| Linia wymiarowa | Promieniowa linia odniesienia od łuku do etykiety | Przez okrąg i środek lub linia odniesienia od łuku, gdy etykieta jest na zewnątrz |
| Prefiks etykiety | `R` | `⌀` |
| Groty strzałek | Jeden (przy punkcie łuku) | Dwa z etykietą wewnątrz, jeden z etykietą na zewnątrz |
| Najlepsze do | Opisywanie jednej strony zakrzywionej cechy | Opisywanie pełnych wymiarów kołowych |

## Edytowanie etykiety — tryb simple

**Dwukrotnie kliknij** umieszczony wymiar promienia, aby otworzyć edytor tekstu w trybie **simple**. Edytor jest wstępnie wypełniony bieżącą wyrenderowaną wartością (np. `R5.00`), dzięki czemu możesz ustawić kursor i edytować ją bezpośrednio.

| Funkcja | Zachowanie |
|---------|-----------|
| Bold / Italic / Font / Height | Stosowane do **całej** etykiety naraz |
| Formatowanie poszczególnych znaków | Nieobsługiwane |
| `Enter` | Zatwierdza wartość i zamyka edytor |
| Wieloliniowość | Nieobsługiwana |

Zobacz [Edytor tekstu — tryb simple](../../interface/text-editor/#tryb-simple) w celu uzyskania pełnej dokumentacji.

## DXF — element DIMENSION typu promień

Wymiary promienia zapisywane są jako elementy `DIMENSION` z geometrią typu promień, przechowując współrzędne środka, pozycję punktu łuku i zmierzoną wartość promienia. Wszystkie właściwości zachowywane są bez utraty danych.


## Format jednostek i dokładność

Właściwość **Unit Format** w oknie właściwości wybiera sposób zapisu miary: Scientific, Decimal (domyślnie), Engineering, Architectural, Fractional lub System, który podąża za stylem liczb Twojego systemu. **Precision** wyświetla swoje wybory tak, jak zapisuje je wybrany format — na przykład ułamki cala w Architectural i Fractional. Własny format jednostek pliku DXF jest wczytywany, a nowe wymiary biorą oba ustawienia z bieżącego [DimensionStyle](../dimension-style/). Ułamki zapisywane są w jednym wierszu, nie piętrowo.

## Styl wymiaru

Nowe wymiary kopiują bieżący [styl wymiaru](../dimension-style/), w tym strzałki, linie pomocnicze, tekst, precyzję, wyrównanie, odstęp i ramkę. Wartości są kopiowane przy tworzeniu, więc późniejsze zmiany stylu nie zmieniają istniejących wymiarów.
