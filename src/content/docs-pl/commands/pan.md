---
title: Pan — Nawigacja widokiem przez kliknięcie i przeciągnięcie
description: Polecenie Pan wchodzi w tryb stałego przeciągania-przewijania. Kliknij i przeciągnij w dowolnym miejscu na płótnie, aby przesunąć widok bez zmiany poziomu powiększenia. Przeciągnięcie środkowym przyciskiem myszy działa w dowolnym momencie bez aktywowania Panoramowania.
keywords: [panoramowanie widoku CAD, polecenie pan, przeciąganie nawigacji, przewijanie płótna CAD, nawigacja widokiem, kulmanlab]
group: navigate
order: 1
---

# Pan

Polecenie `Przesuwanie` wchodzi w tryb stałego przeciągania-przewijania — kliknij i przeciągnij w dowolnym miejscu na płótnie, aby przesunąć widok. Poziom powiększenia nie zmienia się. Tryb panoramowania pozostaje aktywny dopóki nie naciśniesz `Escape`, dzięki czemu możesz przeciągać wielokrotnie w jednej aktywacji.

## Panoramowanie widoku

1. Wpisz `Przesuwanie` w terminalu lub kliknij przycisk **Panoramuj** na pasku narzędzi.
2. **Kliknij i przeciągnij** w dowolnym miejscu na płótnie, aby przesunąć widok.
3. Zwolnij i przeciągnij ponownie tyle razy ile potrzebujesz.
4. Naciśnij `Escape`, aby wyjść z trybu panoramowania.

## Przeciągnięcie środkowym przyciskiem myszy — panoramowanie bez aktywowania polecenia

Najszybszy sposób panoramowania: **przytrzymaj środkowy przycisk myszy i przeciągnij** w dowolnym momencie, nawet gdy inne polecenie jest aktywne. Nie potrzeba aktywować polecenia. Zwolnienie środkowego przycisku powraca do poprzedniego stanu.

Na arkuszu przeciągnięcie środkowym przyciskiem rozpoczęte wewnątrz zaznaczonej, niezablokowanej rzutni przesuwa model w tej rzutni, a nie kartę.

## Krawędź przestrzeni rysunku

Widok nie może wyjść poza 10 000 000 000 (10¹⁰) jednostek rysunkowych od początku układu w żadnym kierunku. Panoramowanie lub powiększanie przy tej krawędzi zatrzymuje widok i pokazuje czerwoną linię wzdłuż strony, na którą naciskano; znika ona dwie sekundy po ostatnim nacisku.

Panoramowanie kończy się tam, gdzie puścisz przycisk myszy, nawet nad terminalem lub poza oknem przeglądarki.

## Panoramuj a sterowanie powiększeniem

| Akcja | Efekt | Wymaga trybu Panoramuj? |
|--------|--------|-------------------|
| Przeciągnięcie lewym przyciskiem (tryb Panoramuj) | Przesuwa widok | Tak |
| Przeciągnięcie środkowym przyciskiem | Przesuwa widok | Nie — działa zawsze |
| Kółko myszy | Powiększa w kierunku kursora | Nie — działa zawsze |
| Dwukrotne kliknięcie środkowym przyciskiem | Dopasowuje wszystkie elementy | Nie — działa zawsze |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Skok powiększenia 1,5× | Nie |
| [Fit](../fit/) | Dopasowuje wszystkie elementy w widoku | Nie |

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Escape` | Wyjdź z trybu panoramowania |

## Wskazówki

- Użyj kółka myszy, aby powiększyć na docelowy obszar, a następnie panoramuj, aby precyzyjnie dostroić pozycję.
- **Dwukrotne kliknięcie środkowym przyciskiem myszy** natychmiast wyzwala [Fit](../fit/) — najszybszy sposób na resetowanie utraconego widoku.
- Jeśli jesteś w środku polecenia (np. umieszczasz punkt końcowy linii), przeciągnij środkowym przyciskiem, aby panoramować bez anulowania polecenia.
