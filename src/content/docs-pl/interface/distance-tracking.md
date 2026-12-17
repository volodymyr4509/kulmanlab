---
title: "Śledzenie odległości — wpisz dokładną długość od przypiętego punktu"
description: "Gdy śledzenie przyciągania do obiektów jest włączone, ostatnio przypięty punkt może być kotwicą, od której mierzy śledzenie kątowe, więc możesz wpisać dokładną długość i postawić punkt w precyzyjnej odległości i pod kątem od istniejącego punktu — także pierwszy punkt kształtu."
keywords: [śledzenie odległości CAD, wpisanie dokładnej odległości CAD, śledzenie przyciągania do obiektów, śledzenie odległości od pinezek, śledzenie biegunowe CAD, dokładna długość, bezpośrednie wprowadzanie odległości, kulmanlab]
group: interface
order: 3
---

# Śledzenie odległości

**Śledzenie odległości** pozwala postawić punkt przez wpisanie dokładnej długości zamiast klikania. Nie ma własnego przycisku: jest częścią [śledzenia przyciągania do obiektów](../vector-pins/), które jest **domyślnie włączone**, a ustawienie jest zachowywane między sesjami.

To, co dodaje, jest wąskie, ale przydatne: **ostatnio przypięty punkt** działa jak kotwica, od której mierzy śledzenie kątowe. Bez niego polecenie może mierzyć tylko od punktu, który samo już zebrało — więc *pierwszy* punkt kształtu nie ma od czego mierzyć.

## Dwa przełączniki działają razem

| Przełącznik | Rola |
|--------|------|
| **Śledzenie przyciągania do obiektów** (`OTRACK`) | Dostarcza punkt odniesienia. Najedź na punkt przyciągania na 500 ms, aby go przypiąć — zobacz [Śledzenie przyciągania do obiektów](../vector-pins/). |
| **ANGL** | Dostarcza kąt. Długość możesz wpisać, gdy kursor jest zablokowany na kącie, więc ustaw ANGL na krok (10°, 20°, 30°, 45°, 90° lub własny), a nie na Off. |

Przy ANGL ustawionym na **Off** nie ma kroku kąta, na którym można się zablokować, a więc też zablokowanego kierunku, wzdłuż którego można mierzyć długość od pinezki.

## Stawianie punktu w dokładnej odległości

1. Włącz **Śledzenie przyciągania do obiektów** i ustaw **ANGL** na krok kąta.
2. Uruchom polecenie, które prosi o punkt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) itd.
3. **Przypnij punkt odniesienia**: najedź na istniejący punkt przyciągania, aż pojawi się na nim zielony plus.
4. Odsuń kursor od pinezki mniej więcej pod żądanym kątem. Gdy zbliży się do któregoś kroku ANGL, kierunek **się zablokuje** — od pinezki pojawi się wskaźnik śledzenia.
5. **Wpisz długość** i naciśnij **Enter** lub **Space**. Punkt zostanie postawiony dokładnie w tej odległości od pinezki, wzdłuż zablokowanego kąta.

Komunikat w terminalu mówi, kiedy można pisać. Przy blokadzie brzmi:

```
Wskaż punkt początkowy lub wpisz długość:
```

a wpisywana wartość pojawia się po nim.

## Dlaczego pierwszy punkt ma znaczenie

To przypadek, który inaczej byłby niemożliwy. Załóżmy, że linia ma się zaczynać dokładnie 250 jednostek na prawo od istniejącego narożnika:

1. Uruchom [Line](../../commands/line/).
2. Przypnij istniejący narożnik.
3. Przesuwaj w prawo, aż kierunek zablokuje się na 0°.
4. Wpisz `250` i naciśnij **Enter**.

Linia zaczyna się teraz w punkcie oddalonym o 250 jednostek od narożnika, bez geometrii konstrukcyjnej i bez liczenia. Bez pinezki polecenie Line nie zebrało jeszcze żadnego punktu, więc nie ma *od czego* mierzyć wpisanej długości — można by tylko kliknąć w przybliżeniu albo narysować linię konstrukcyjną i później ją usunąć.

Dla **drugiego i kolejnych** punktów polecenie ma już własną kotwicę (poprzedni punkt) i to ona jest używana najpierw. Pinezka jest brana pod uwagę jako alternatywa tylko wtedy, gdy własna kotwica nie jest zablokowana, więc przypięcie czegoś nie przejmuje istniejącej blokady.

## Pisanie zamraża blokadę

Gdy zaczniesz wpisywać cyfry, kotwica przestaje się zmieniać. Punkt zablokowany w chwili wpisania pierwszej cyfry pozostaje kotwicą do zatwierdzenia lub wyczyszczenia pola — poruszenie myszą w trakcie wpisywania nie przełączy po cichu pomiaru na inną pinezkę ani na własny punkt polecenia.

## Skróty klawiaturowe

| Klawisz | Akcja |
|-----|--------|
| `0`–`9`, `.` | Dopisz do długości |
| `-` | Długość ujemna — odwraca kierunek wzdłuż zablokowanego kąta (tylko pierwszy znak) |
| `Backspace` | Usuń ostatni znak |
| `Enter` / `Spacja` | Postaw punkt w wpisanej odległości |
| `Escape` | Anuluj polecenie; blokada i wpisana wartość są czyszczone |

Wpisywanie długości jest opcjonalne. Przy zablokowanym kierunku nadal możesz kliknąć, a punkt zostanie zrzutowany na zablokowany kąt.

## Gdzie działa

Śledzenie odległości jest dostępne w większości poleceń, które proszą o wskazanie punktów, między innymi:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) i [ViewportCopy](../../commands/viewport-copy/).

## Zobacz też

- [Śledzenie przyciągania do obiektów](../vector-pins/) — przypinanie punktów i śledzenie wzdłuż ich linii odniesienia
- [Siatka i przyciąganie](../grid-snap/) — pozostałe pomoce precyzji na pasku sterowania
- [Distance](../../commands/distance/) — mierzenie istniejącej odległości zamiast wpisywania nowej
