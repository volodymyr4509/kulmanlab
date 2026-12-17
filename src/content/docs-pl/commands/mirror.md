---
title: Polecenie Mirror — Odbijanie elementów przez dwupunktową oś
description: Polecenie Mirror odbija zaznaczone elementy przez oś zdefiniowaną dwoma kliknięciami. Domyślnie oryginały zostają, a dodawane są odbite kopie. Oś może być pod dowolnym kątem i blokuje się na kroku śledzenia kąta.
keywords: [polecenie odbijania CAD, odbijanie elementów CAD, symetria lustrzana CAD, odwracanie obiektów CAD, oś odbicia CAD, kulmanlab]
group: edit
order: 4
---

# Mirror

Polecenie `Odbij` odbija zaznaczone elementy przez dwupunktową oś. Domyślnie zachowuje oryginały i dodaje odbite kopie; z wyłączoną opcją **Kopia** odwraca zaznaczone obiekty w miejscu.

## Dwa sposoby uruchamiania

**Wstępne zaznaczenie, a następnie odbicie** — najpierw zaznacz elementy, a następnie aktywuj:

1. Zaznacz jeden lub więcej elementów na płótnie.
2. Wpisz `Odbij` w terminalu lub kliknij przycisk **Odbij** na pasku narzędzi.
3. **Kliknij pierwszy punkt** osi odbicia lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej.
4. **Kliknij drugi punkt** — odbite kopie są umieszczane i polecenie kończy się. Tutaj również działa wprowadzanie współrzędnych.

**Aktywuj, a następnie zaznacz** — uruchom polecenie bez zaznaczonego niczego:

1. Wpisz `Odbij` lub kliknij przycisk paska narzędzi.
2. **Zaznacz obiekty** — kliknij, aby przełączać, lub przeciągnij, aby zaznaczyć obszarem.
3. Naciśnij **Enter** lub **Spację**, aby potwierdzić zaznaczenie.
4. **Kliknij pierwszy punkt**, następnie **kliknij drugi punkt** osi odbicia (wprowadzanie współrzędnych dostępne na obu krokach).

```
  Oryginał:          Oś odbicia:        Wynik:
                     |
  [element A]    →   |    →    [element A] + [odbity A]
                     |
```

Podgląd na żywo odbitych kopii podąża za kursorem podczas pozycjonowania drugiego punktu osi.

## Opcja Kopia

Oba monity o punkty osi pokazują `[Kopia=włączony]`. Wpisz `K`, aby ją przełączyć: przy `wyłączony` oryginały są zastępowane swoimi odbiciami zamiast pozostać. Mirror za każdym razem startuje z włączoną opcją Kopia. Litera zależy od języka interfejsu.

## Oś odbicia

Oś jest nieskończoną linią przez dwa kliknięte punkty. Może być pod dowolnym kątem:

- Przesuń kursor blisko **kierunku śledzenia kąta** (domyślnie co 45°), a oś blokuje do tego kąta — przydatne do czystych odbić poziomych, pionowych lub ukośnych.
- Kliknij poza strefą przyciągania dla osi o swobodnym kącie.

## Wprowadzanie współrzędnych

Na każdym kroku osi wpisz dokładną pozycję zamiast klikać:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal pokazuje `[X], [Y{kursor}]`.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby potwierdzić.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Enter` / `Spacja` | Potwierdź zaznaczenie |
| `0`–`9`, `.`, `-` | Rozpocznij wprowadzanie współrzędnej X |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` | Potwierdź wpisaną współrzędną |
| `K` | Włącz lub wyłącz opcję Kopia (monity o punkty osi) |
| `Escape` | Anuluj i zresetuj |

## Zaznaczanie podczas polecenia

| Metoda | Zachowanie |
|--------|-----------|
| **Kliknięcie** | Przełącza element pod kursorem |
| **Przeciągnij w prawo** (ścisłe) | Dodaje elementy w całości wewnątrz ramki |
| **Przeciągnij w lewo** (przecinające) | Dodaje elementy przecinające ramkę |
| **Enter** / **Spacja** | Potwierdza zaznaczenie |

## Co jest odbijane

Każdy typ elementu jest obsługiwany. Geometria jest matematycznie odbijana przez oś:

| Element | Co się zmienia |
|---------|-------------|
| Linia | Oba punkty końcowe odbite |
| Okrąg | Środek odbity; promień bez zmian |
| Łuk | Środek odbity; kąty początku i końca przeliczone przez oś |
| Elipsa | Środek odbity; kierunek głównej osi odwrócony przez oś |
| Polilinia / Prostokąt | Każdy wierzchołek odbity |
| Tekst | Punkt kotwicy odbity; ciąg tekstu **nie** jest odwracany |
| Splajn | Wszystkie wierzchołki kontrolne / punkty dopasowania odbite |
| Odniesienie do bloku | Odbijane w całości, więc tekst rysowany przez blok czyta się wspak; tekst atrybutów pozostaje czytelny |

## Odbij a Kopiuj

| | Odbij | Kopiuj |
|---|--------|------|
| Oryginały | Zachowane, chyba że Kopia jest wyłączona | Zawsze zachowane |
| Pozycja nowego elementu | Odbita przez oś | Przesunięta wektorem przemieszczenia |
| Najlepsze do | Symetryczne projekty, dwustronne cechy | Powtarzanie geometrii w dowolnym kierunku |
