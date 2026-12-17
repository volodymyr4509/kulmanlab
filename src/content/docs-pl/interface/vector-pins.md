---
title: Śledzenie przyciągania do obiektów — Przyciąganie wzdłuż linii odniesienia z punktami
description: Śledzenie przyciągania do obiektów pozwala przypiąć punkt przyciągania, najeżdżając na niego kursorem na pół sekundy, a następnie śledzić kursor wzdłuż przerywanych poziomych i pionowych linii odniesienia przechodzących przez przypięty punkt — wyrównuj nową geometrię z istniejącymi punktami bez linii konstrukcyjnych.
keywords: [vector pins, śledzenie przyciągania do obiektów, linie odniesienia, śledzenie wyrównania, śledzenie przyciągania CAD, linie konstrukcyjne, kulmanlab]
group: interface
order: 2
---

# Śledzenie przyciągania do obiektów

**Śledzenie przyciągania do obiektów** to pomoc rysunkowa pozwalająca wyrównywać nową geometrię z istniejącymi punktami bez rysowania linii konstrukcyjnych. Najedź kursorem na punkt przyciągania na pół sekundy, aby go *przypiąć* — pinezka rzutuje wtedy niewidzialne poziome i pionowe linie odniesienia, a kursor przyciąga się do nich, gdy tylko się zbliży.

Funkcją steruje przycisk **Śledzenie przyciągania do obiektów** (`OTRACK`) na pasku sterowania. Jest **domyślnie włączona**, a ustawienie jest zachowywane między sesjami. Znajduje się też w grupie **Śledzenie** okna [Ustawienia rysowania](../../commands/object-snap-settings/).

## Przypinanie punktu

1. Uruchom polecenie, które prosi o punkt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/) itd.
2. Przesuń kursor nad punkt przyciągania istniejącej geometrii — znacznik punktu końcowego, środkowego lub środka.
3. **Przytrzymaj kursor nieruchomo przez 500 ms.** Na znaczniku pojawia się zielony **plus** — punkt jest przypięty.
4. Powtarzaj, aby przypiąć tyle punktów, ile potrzebujesz. Każda pinezka nadal rzutuje swoje linie odniesienia.

Przypinanie działa też poza poleceniem: najechanie na **uchwyt** zaznaczonego elementu przypina go w ten sam sposób. Podczas polecenia przypinanie wymaga włączonego **Przyciągania do obiektów**, bo to ono stawia kursor na punktach przyciągania.

## Śledzenie wzdłuż linii odniesienia

Każdy przypięty punkt rzutuje dwie niewidzialne linie odniesienia — **poziomą** i **pionową** — przez swoje dokładne współrzędne. Gdy poruszasz kursorem:

- W odległości do **12 px** od pionowej linii pinezki kursor przyciąga się do niej: przez pinezkę przez cały widok rysowana jest przerywana linia w kolorze akcentu, a **znacznik X** pokazuje przyciągniętą pozycję. Twoja współrzędna X jest teraz *dokładnie* równa X pinezki.
- To samo dotyczy linii poziomej i współrzędnej Y pinezki.
- W pobliżu po jednej linii z każdej orientacji — nawet z **dwóch różnych pinezek** — kursor przyciąga się do ich **przecięcia**, a obie przerywane linie są widoczne. To umieszcza punkt dokładnie w (X pinezki A, Y pinezki B).

```
                    ┆ (przerywana, pionowa linia pinezki ■)
                    ┆
   ■ pinezka A ┄┄┄┄ ✕ ← kursor przyciągnięty do przecięcia:
                    ┆    X z pinezki B, Y z pinezki A
                    ┆
                    ■ pinezka B
```

Przyciągnięte współrzędne są brane bezpośrednio z pinezki, więc wyrównanie jest dokładne — bez zaokrągleń i dryfu zmiennoprzecinkowego.

## Priorytet przyciągania

Zwykłe przyciągania geometryczne — punkt końcowy, środkowy, środek, przecięcie, styczna i prostopadła — **mają pierwszeństwo** przed liniami odniesienia pinezek. Jeśli kursor jest bliżej przyciągania punktowego niż linii odniesienia, wygrywa przyciąganie punktowe. Śledzenie pinezek wypełnia luki między geometrią; nigdy nie blokuje przyciągania do samej geometrii.

## Łączenie z blokadą kąta

Śledzenie przyciągania do obiektów współpracuje ze śledzeniem kąta (przełącznik **ANGL** na pasku sterowania). Gdy polecenie zablokowało kursor na promieniu śledzenia kąta:

- Kursor pozostaje ograniczony do zablokowanego kierunku.
- Przyciąganie pinezek przełącza się na **przecięcia zablokowanego promienia z liniami odniesienia pinezek** (tylko przed początkiem promienia).

Odpowiada to na pytania typu *„gdzie kierunek 45° od mojego ostatniego punktu przecina wysokość środka tamtego okręgu?"* — zablokuj kąt, a kursor zaskoczy w punkcie przecięcia. Przyciąganie do promienia działa w poleceniach z blokadą kąta, takich jak Line, Polyline, Arc, Circle, Move, Copy, Area, Leader i ViewportCopy.

## Cykl życia pinezek

Pinezki służą bieżącej operacji, nie są trwałymi znacznikami. Wszystkie pinezki są czyszczone, gdy:

| Zdarzenie | Powód |
|-----------|-------|
| Uruchamia się **nowe polecenie** | Każda operacja zaczyna od czystego zestawu odniesień |
| Naciśnięto **Escape** | Standardowe zachowanie „anuluj wszystko" |
| Trwające polecenie **się kończy** | Jego odniesienia nie są już potrzebne |
| **Śledzenie przyciągania do obiektów** zostaje wyłączone | Wyłączenie funkcji usuwa jej stan |
| Przełączenie między **przestrzenią modelu a papieru** | Współrzędne pinezek dotyczą jednej przestrzeni |

W obrębie jednego polecenia możesz przypinać, rysować, przypinać ponownie i kontynuować — pinezki przeżywają każde kliknięcie polecenia wielopunktowego, takiego jak Polyline.

## Typowy przepływ pracy

Narysowanie linii zaczynającej się bezpośrednio pod środkiem okręgu:

1. Wpisz `line` (lub kliknij przycisk Line).
2. Najedź na **znacznik środka** okręgu na pół sekundy — zamienia się w zielony plus.
3. Przesuń kursor w dół: w pobliżu pionu okręgu kursor blokuje się na przerywanej linii odniesienia.
4. Kliknij — linia zaczyna się dokładnie na współrzędnej X okręgu.
5. Kontynuuj linię jak zwykle; pinezka pozostaje dostępna dla kolejnych punktów.

## Uwagi

- Najechanie na 500 ms działa na punktach przyciągania geometrii, takich jak punkty końcowe, środkowe i środki — także narysowanej w trakcie polecenia. Nie przypina przecięć, punktów stycznych, prostopadłych, najbliższych ani punktów siatki.
- Najechanie na już przypięty punkt nic nie robi; nie ma odpinania przez najechanie. Wyczyść pinezki klawiszem **Escape** lub wyłączając **Śledzenie przyciągania do obiektów**.
- Odległość przyciągania do linii odniesienia to te same 12 pikseli ekranu co przy zwykłym przyciąganiu punktowym, więc odczucie jest spójne na każdym poziomie powiększenia.
- Przypięte punkty są oznaczone zielonymi plusami. Gdy kursor spoczywa na jednym z nich, wokół plusa widać kwadrat przyciągania.
- Przy włączonym przyciąganiu **Przedłużenie** prosta linia kończąca się w przypiętym punkcie biegnie dalej za nim jako kropkowane przedłużenie, wzdłuż którego może iść kursor.
