---
title: Match Properties — Kopiowanie właściwości elementów
description: Polecenie KopiujWłaściwości kopiuje kolor, warstwę i inne współdzielone właściwości z elementu źródłowego na jeden lub więcej elementów docelowych. Dopasowuje właściwości w taki sam sposób, jak narzędzia CAD na komputerze stacjonarnym.
keywords: [dopasuj właściwości CAD, kopiowanie właściwości elementu, MATCHPROP, dopasowanie warstwy koloru, przenoszenie właściwości, kulmanlab dopasuj właściwości, malowanie właściwościami, kopiowanie warstwy CAD]
group: style
order: 1
---

# Match Properties

Polecenie `KopiujWłaściwości` kopiuje **właściwości wizualne i warstwy** z elementu źródłowego na jeden lub więcej elementów docelowych. Przenoszone są tylko właściwości wspólne dla typów elementów źródłowego i docelowego — geometria nigdy nie jest zmieniana.

## Jak aktywować

Kliknij przycisk **Match Properties** na pasku narzędzi (ikona wałka malarskiego) w panelu Obrys lub wpisz `KopiujWłaściwości` w terminalu.

## Przepływ pracy

**Aktywuj najpierw, następnie wybierz źródło:**

1. Wpisz `KopiujWłaściwości` lub kliknij przycisk paska narzędzi bez wstępnego zaznaczenia.
2. **Kliknij element źródłowy** — ten, którego właściwości chcesz skopiować.
3. **Kliknij każdy element docelowy**, aby zastosować właściwości źródłowe. Możesz klikać wiele elementów jeden po drugim.
4. Aby jednocześnie zastosować do grupy, **kliknij dwa narożniki ramki zaznaczenia** wokół elementów docelowych.
5. Naciśnij **Enter** lub **Escape**, aby zakończyć.

**Wstępne zaznaczenie źródła, następnie aktywuj:**

1. Kliknij pojedynczy element, aby go zaznaczyć.
2. Aktywuj `KopiujWłaściwości`. Zaznaczony element jest automatycznie używany jako źródło.
3. Kliknij elementy docelowe lub zaznacz przeciąganiem, następnie **Enter** lub **Escape**, aby zakończyć.

## Jakie właściwości są kopiowane

To, co zostanie skopiowane, zależy od tego, co łączy źródło i cel:

| Właściwość | Kopiowana między |
|------------|------------------|
| **Kolor**, **Warstwa** | Dowolnymi dwoma elementami |
| **Grubość linii**, **Typ linii**, **Skala typu linii** | Dowolnymi dwoma spośród: linii, polilinii, okręgów, łuków, elips, splajnów, wymiarów, odnośników — nie muszą być tego samego typu |

Gdy źródło i cel są tego samego rodzaju (np. oba to wymiary), kopiowane są też właściwości specyficzne dla typu — wysokość tekstu, rozmiar strzałki, ustawienia linii przedłużenia i podobne albo wzór, skala i kąt kreskowania.

Geometria (współrzędne, promień, długość itp.) nigdy nie jest dotknięta.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Enter` / `Spacja` | Zakończ polecenie (po wskazaniu źródła) |
| `Escape` | Zakończ stosowanie (jeśli źródło jest ustawione) lub anuluj |

## Szczegóły zachowania

- Sam element źródłowy nigdy nie jest modyfikowany.
- Każde kliknięcie lub zaznaczenie obszarowe natychmiast stosuje właściwości źródłowe — nie ma kroku potwierdzenia.
- Zaznaczenie obszarowe postępuje zgodnie ze standardowymi regułami: przeciągnij **w prawo** dla zaznaczenia ścisłego (w pełni zawartego), przeciągnij **w lewo** dla zaznaczenia przecinającego (dowolne przecięcie).
- Kliknięcie elementu źródłowego jako celu jest ignorowane.
- Dla elementów z tekstem nigdy nie jest kopiowany sam tekst, czcionka, pogrubienie ani kursywa. **Tekst** i **Linie wielokierunkowe** przyjmują wysokość tekstu źródła (fragmenty z własną wysokością są odpowiednio skalowane); **Wymiary** kopiują ją razem z pozostałymi właściwościami, ale nie niestandardowe nadpisanie tekstu.

## Powiązane polecenia

- [LayerMatch](../layer-match/) — przenoszenie zaznaczonych elementów na tę samą warstwę co źródło (tylko właściwość warstwy)
- [LayerMakeCurrent](../layer-make-current/) — ustawianie bieżącej warstwy rysunkowej z klikniętego elementu
