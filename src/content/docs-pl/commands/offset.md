---
title: Offset — Tworzenie równoległych kopii w stałej odległości
description: Polecenie Offset tworzy równoległą kopię Linii, Okręgu, Łuku, Elipsy, Polilinii lub Splajnu przy wpisanej odległości. Odległość jest wprowadzana raz i ponownie używana przy wielu odsunięciach. Kliknięcie strony określa, w którym kierunku pojawi się kopia.
keywords: [polecenie odsunięcia CAD, równoległa kopia CAD, odsunięcie linii CAD, odsunięcie okręgu CAD, odsunięcie polilinii CAD, odsunięcie współśrodkowe, kulmanlab]
group: edit
order: 11
---

# Offset

Polecenie `Odsuń` tworzy równoległą kopię elementu w stałej prostopadłej odległości albo przesuwa tam sam element. Wpisujesz odległość raz, następnie klikasz elementy i wybierasz stronę — polecenie pozostaje gotowe przy tej samej odległości, dzięki czemu możesz odsuwać wiele obiektów w jednej sesji.

Obsługiwane typy elementów: **Linia, Okrąg, Łuk, Elipsa, Polilinia** (w tym Prostokąty) oraz **Splajn**.

Monit o odległość pokazuje `[Kopia=włączony]`. Wpisz `K`, aby ją wyłączyć, a każde odsunięcie zastąpi wskazany obiekt zamiast dodawać nowy obok niego; przy następnym uruchomieniu Offset opcja jest znów włączona. Ostatnio użyta odległość jest już wpisana: naciśnij **Enter**, aby ją przyjąć, albo po prostu wpisz nową.

Odsunięcie splajnu jest rysowane jako nowy gładki splajn przez punkty w zadanej odległości od oryginału. Tam, gdzie krzywa zakręca zbyt ciasno dla tej odległości, pętle są wycinane, więc wynik może składać się z kilku części.

## Używanie odsunięcia

1. Wpisz `Odsuń` w terminalu lub kliknij przycisk **Odsunięcie** na pasku narzędzi.
2. **Wpisz odległość odsunięcia** i naciśnij **Enter** lub **Spację**.
3. **Kliknij element** do odsunięcia — jeśli element nie jest obsługiwanego typu, pojawia się komunikat o błędzie i możesz kliknąć inny element.
4. **Przesuń kursor** na stronę, gdzie powinna pojawić się kopia — podgląd na żywo podąża.
5. **Kliknij**, aby umieścić kopię odsunięcia.

Po każdym umieszczeniu polecenie powraca do kroku 3 przy **tej samej odległości**, gotowe do następnego odsunięcia. Naciśnij **Enter** lub **Spację** w stanie bezczynności, aby zakończyć polecenie, lub **Escape**, aby je anulować.

```
  Odległość: 10

  ─────────────────    ← oryginalna linia
  ─────────────────    ← kopia odsunięcia (10 jednostek poniżej)
```

## Zachowanie odsunięcia dla każdego elementu

| Element | Jak obliczane jest odsunięcie |
|---------|---------------------------|
| **Linia** | Równoległa linia przesunięta prostopadle do oryginalnego kierunku |
| **Okrąg** | Współśrodkowy okrąg; kliknięcie na zewnątrz → większy promień, wewnątrz → mniejszy promień |
| **Łuk** | Współśrodkowy łuk przy nowym promieniu; zachowany ten sam zakres kąta |
| **Elipsa** | Obie półosie zwiększone lub zmniejszone o tę samą odległość |
| **Polilinia** | Każdy segment odsunięty niezależnie; sąsiednie odśnięte segmenty są uciosywane na rogach. Tam, gdzie polilinia jest węższa niż odległość, wynik może powstać w kilku częściach albo wcale |
| **Splajn** | Krzywa biegnąca równolegle do oryginału w odległości odsunięcia |

Dla **Okręgu**, **Łuku** i **Elipsy**: jeśli odsunięcie do wewnątrz zmniejszyłoby jakikolwiek promień lub półoś do zera lub poniżej, odsunięcie nie jest stosowane.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `0`–`9`, `.` | Dodaj cyfrę do wartości odległości |
| `K` | Włącz lub wyłącz opcję Kopia (monit o odległość) |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` / `Spacja` (podczas wpisywania odległości) | Potwierdź wpisaną odległość i przejdź do wyboru elementu |
| `Enter` / `Spacja` (w stanie bezczynności, oczekując na kolejny element) | Zakończ polecenie Offset |
| `Escape` | Anuluj polecenie |

## Uwaga do przepływu pracy

Odległość pozostaje ustawiona, dopóki polecenie działa, i jest proponowana ponownie przy następnym uruchomieniu. Sprawia to, że odsuwanie wielu elementów przy tym samym rozstawie jest wydajne — wpisz odległość raz, następnie klikaj i wybieraj stronę dla każdego elementu po kolei.

## Odsunięcie a Kopiuj

| | Odsunięcie | Kopiuj |
|---|--------|------|
| Przemieszczenie | Prostopadłe do geometrii elementu | Dowolny wektor (baza → cel) |
| Obsługiwane elementy | Linia, Okrąg, Łuk, Elipsa, Polilinia, Splajn | Wszystkie typy elementów |
| Wprowadzanie odległości | Wpisane przed zaznaczeniem elementu | Wpisane lub kliknięte po zaznaczeniu |
| Najlepsze do | Równoległe linie, współśrodkowe okręgi, ścieżki wewnętrzne/zewnętrzne | Umieszczanie duplikatów w dowolnych pozycjach |
