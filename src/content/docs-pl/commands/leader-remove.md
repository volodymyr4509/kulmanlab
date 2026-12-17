---
title: "LeaderRemove — Usuwanie ramienia z grotem z linii wielokierunkowej"
description: "Polecenie LeaderRemove usuwa jedno ramię z grotem z linii wielokierunkowej mającej dwa lub więcej. Najedź kursorem blisko ramienia do usunięcia — najbliższe ramię jest podświetlane. Dogleg, tekst i pozostałe ramiona są zachowywane."
keywords: [CAD usuwanie ramienia linii prowadzącej, polecenie leaderremove, usuń strzałkę z linii prowadzącej, usuwanie ramienia linii wielokierunkowej, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Polecenie `OdnośnikUsuń` usuwa jedno ramię z grotem z istniejącej linii wielokierunkowej. Etykieta tekstowa, dogleg i wszystkie pozostałe ramiona są zachowywane — usuwane jest tylko zaznaczone ramię. Linia wielokierunkowa z tylko jednym ramieniem nie może mieć usuniętego ramienia.

## Usuwanie ramienia

1. Wpisz `OdnośnikUsuń` w terminalu lub kliknij przycisk **Usuń ramię odnośnika** na pasku narzędzi.
2. **Kliknij linię wielokierunkową** mającą dwa lub więcej ramion (krok pomijany, jeśli zaznaczona jest już dokładnie jedna taka linia). Jeśli kliknięta linia prowadząca ma tylko jedno ramię, terminal pokazuje błąd i czeka na prawidłowe zaznaczenie.
3. **Przesuń kursor blisko ramienia**, które chcesz usunąć — najbliższe ramię jest podświetlane znacznikiem.
4. **Kliknij**, aby usunąć to ramię.

Ramię zostaje usunięte, a polecenie pozostaje przy tym samym odnośniku, więc można usuwać kolejne jego ramiona. Kończy się samo, gdy zostanie jedno ramię; naciśnij **Enter**, **Spację** lub **Escape**, aby zakończyć wcześniej. Aby pracować z innym odnośnikiem, uruchom polecenie ponownie.

```
  Przed:                    Po:
  ◄── ramię 1               ◄── ramię 1
       \                          \
        ●──── dogleg ──── tekst    ●──── dogleg ──── tekst
       /
  ramię 2 ──►  ← to ramię usunięte
```

## Jak jest określane najbliższe ramię

Polecenie mierzy odległość od kursora do każdego ramienia — prostego odcinka od jego grotu do doglega. Ramię z najmniejszą odległością jest oznaczane przy grocie i zostanie usunięte po kliknięciu.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Enter` / `Spacja` | Zakończ usuwanie ramion |
| `Escape` | Anuluj i zresetuj |

## Uwagi

- Linia prowadząca z **tylko jednym ramieniem** jest chroniona — musisz najpierw dodać ramię przed usunięciem.
- Pozycja doglegs i treść tekstu są zawsze zachowywane niezależnie od tego, które ramię jest usuwane.

## Powiązane polecenia

| Polecenie | Co robi |
|-----------|---------|
| [Leader](../leader/) | Tworzenie nowej linii wielokierunkowej od zera |
| [LeaderAdd](../leader-add/) | Dodawanie ramienia do istniejącej linii wielokierunkowej |
