---
title: LeaderAdd — Dodawanie ramienia z grotem do linii wielokierunkowej
description: Polecenie LeaderAdd dodaje nowe ramię z grotem do istniejącej linii wielokierunkowej. Nowe ramię dzieli dogleg, tekst i całe formatowanie wybranej linii prowadzącej. Dwa kliknięcia — zaznacz linię prowadzącą, umieść nowy grot.
keywords: [CAD dodawanie ramienia linii prowadzącej, polecenie leaderadd, dodaj strzałkę do linii prowadzącej, ramię linii wielokierunkowej, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

Polecenie `OdnośnikDodaj` dodaje nowe ramię z grotem do istniejącej linii wielokierunkowej. Nowe ramię wskazuje od istniejącego doglegs linii prowadzącej do nowego grota, który klikasz. Całe formatowanie — pozycja doglegs, tekst, typ grota i rozmiar — jest dziedziczone z wybranej linii prowadzącej.

## Dodawanie ramienia

1. Wpisz `OdnośnikDodaj` w terminalu lub kliknij przycisk **Dodaj ramię odnośnika** na pasku narzędzi.
2. **Kliknij istniejącą linię wielokierunkową**, aby ją zaznaczyć. Jeśli zaznaczona jest już dokładnie jedna linia wielokierunkowa, ten krok jest pomijany.
3. **Kliknij nowy grot strzałki** lub wpisz `X,Y` i naciśnij **Enter** dla dokładnej współrzędnej. Linia podglądu pokazuje od kursora do doglegs linii prowadzącej.

Ramię jest umieszczane, a polecenie pozostaje przy tym samym odnośniku, więc każde kolejne wskazanie dodaje mu następne ramię. Naciśnij **Enter** lub **Spację**, aby zakończyć po dodaniu co najmniej jednego ramienia, albo **Escape** w dowolnym momencie. Aby pracować z innym odnośnikiem, uruchom polecenie ponownie.

```
  Przed:                        Po:
  ◄── ramię 1                   ◄── ramię 1
       \                               \
        ●──── dogleg ──── tekst         ●──── dogleg ──── tekst
                                       /
                                  ramię 2 ──►  (nowy grot który kliknąłeś)
```

## Wprowadzanie współrzędnych grota

Zamiast klikać możesz wpisać dokładną pozycję:

1. Wpisz wartość X.
2. Naciśnij `,` — terminal potwierdza zablokowanie X.
3. Wpisz wartość Y.
4. Naciśnij **Enter**, aby umieścić.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.`, `-` | Zacznij wpisywać współrzędną X |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Enter` | Potwierdź wpisaną współrzędną i umieść ramię |
| `Enter` / `Spacja` | Zakończ (gdy nie jest aktywne żadne wejście) |
| `Escape` | Anuluj i zresetuj |

## Uwagi

- Można zaznaczać tylko elementy **Linia wielokierunkowa** — kliknięcie czegokolwiek innego tylko zapisuje w terminalu, że nie znaleziono linii odniesienia.
- Nowe ramię pochodzi z istniejącego doglegs; wybierasz tylko miejsce, gdzie trafia grot.
- Nie ma limitu liczby ramion, które może mieć linia wielokierunkowa.

## Powiązane polecenia

| Polecenie | Co robi |
|-----------|---------|
| [Leader](../leader/) | Tworzenie zupełnie nowej linii wielokierunkowej od zera |
| [LeaderRemove](../leader-remove/) | Usuwanie ramienia z linii wielokierunkowej mającej dwa lub więcej |
