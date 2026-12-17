---
title: "Polecenie LeaderStyle — tworzenie i zarządzanie nazwanymi stylami linii odniesienia"
description: "Twórz i zarządzaj nazwanymi stylami linii odniesienia CAD: grot, rozmiar strzałki, odstęp półki, przyleganie tekstu, obrót, czcionka, wysokość, formatowanie i ramka."
keywords: [styl linii odniesienia CAD, styl multileader, MLEADERSTYLE, grot strzałki CAD, przyleganie tekstu, odstęp półki, styl linii odniesienia DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Polecenie `StylOdniesienia` otwiera okno do tworzenia, edytowania i wybierania nazwanych stylów linii odniesienia. Każdy nowy [Leader](../leader/) kopiuje w chwili utworzenia ustawienia linii i tekstu stylu *bieżącego*.

## Otwieranie okna stylu linii odniesienia

- Wpisz `StylOdniesienia` w terminalu **lub**
- Kliknij etykietę panelu **Opisy**, aby otworzyć jego ustawienia, a następnie przycisk **Styl linii odniesienia**.

Lista po lewej zawiera wszystkie widoczne style linii odniesienia. Znacznik wyboru wskazuje styl bieżący. Kliknij styl, aby go edytować; użyj ołówka obok nazwy, aby ją zmienić.

## Ustawienia linii odniesienia

| Pole | Za co odpowiada |
|---|---|
| Przyleganie tekstu | Gdzie półka styka się z etykietą: Góra, Środek, Dół lub Podkreślenie |
| Grot strzałki | Symbol na końcu każdego ramienia, wybierany z wizualnego wybieraka grotów |
| Rozmiar strzałki | Rozmiar grota w jednostkach rysunku |
| Odstęp półki | Odstęp między końcem półki a tekstem |
| Obrót tekstu | Obrót etykiety w stopniach; wyczyszczenie pola przywraca `0` |

## Ustawienia tekstu

| Pole | Za co odpowiada |
|---|---|
| Styl tekstu | Szybko wypełnia Czcionkę, Wysokość tekstu, Pogrubienie i Kursywę z nazwanego [stylu tekstu](../text-style/) |
| Czcionka | Krój pisma etykiety nowej linii odniesienia |
| Wysokość tekstu | Wysokość etykiety w jednostkach rysunku |
| Pogrubienie / Kursywa | Niezależne domyślne formatowanie |
| Tekst w ramce | Rysuje prostokątną ramkę wokół etykiety |

Styl tekstu to jednorazowe szybkie wypełnienie, a nie stałe powiązanie. Edycja skopiowanej wartości nie zmienia źródłowego stylu tekstu, a późniejsze zmiany tego stylu nie aktualizują stylu linii odniesienia.

Podgląd korzysta z tego samego mechanizmu rysowania multileadera co płótno i aktualizuje się natychmiast. Wartość powiększenia pokazuje skalę użytą, aby zmieścić całą strzałkę, półkę i tekst w podglądzie.

## Tworzenie, zmiana nazwy i usuwanie stylów

- **Duplikuj** kopiuje wybrany styl pod następną wolną nazwą (`Leader1`, `Leader2`, …).
- Aby zmienić nazwę, użyj ołówka w wierszu stylu. Nazwy `Standard` nie można zmienić.
- **Usuń** usuwa wybrany styl tylko wtedy, gdy nie jest ani `Standard`, ani stylem bieżącym.

Nazwy nie mogą być puste, muszą być unikalne nawet wśród ukrytych stylów i poprawne dla DXF. Nazwy zawierające `` < > / \ " : ; ? * | , = ` `` są odrzucane, a **OK** pozostaje nieaktywne, dopóki każdy widoczny styl nie ma poprawnej nazwy.

Style opisowe zaimportowane z DXF są obecnie ukryte, ponieważ skalowanie opisowe nie jest jeszcze rysowane. Ich rekordy pozostają w rysunku i są zachowywane.

## Ustawianie stylu bieżącego

**Ustaw bieżący** sprawia, że wybrany styl staje się domyślny dla kolejnych linii odniesienia. Lista rozwijana obok **Styl linii odniesienia** w ustawieniach panelu Opisy daje ten sam wybór bez otwierania okna.

Styl linii odniesienia jest kopiowany w chwili tworzenia. Istniejące linie odniesienia nie są z nim powiązane i nie zmieniają się, gdy styl jest edytowany, przemianowany lub usunięty.

## Zapisywanie zmian

Nie ma anulowania: zmiany są zapisywane na bieżąco — przy przełączaniu stylów, duplikowaniu, usuwaniu, ustawianiu stylu bieżącego lub zamykaniu okna. **OK**, przycisk **✕**, kliknięcie tła i `Escape` zamykają okno i zachowują zmiany. Dopóki któraś nazwa stylu jest niepoprawna, nic nie jest zapisywane, więc popraw ją przed zamknięciem.

| Klawisz | Akcja |
|---|---|
| `↑` / `↓` | Poruszanie się po liście stylów, gdy fokus nie jest w polu |
| `Escape` | Zamknij okno, zachowując zmiany |

## Zgodność z DXF

KulmanLab importuje i eksportuje rekordy `MLEADERSTYLE`. Nazwa, grot, rozmiar strzałki, odstęp półki, wysokość tekstu, przyleganie tekstu, ramka i flaga opisowa są zachowywane jako pola stylu nazwanego. Przy eksporcie grupa `342` wskazuje styl tekstu, którego czcionka, pogrubienie, kursywa i wysokość zgadzają się ze stylem linii odniesienia, a gdy żaden nie pasuje — `Standard`. To odwołanie DXF nie czyni szybkiego wypełniania w aplikacji stałym powiązaniem. Obrót tekstu nie jest przechowywany w rekordzie stylu. Jedno ustawienie Przyleganie tekstu jest zapisywane zarówno w lewym, jak i prawym polu przylegania, więc pozostaje poprawne, gdy linia odniesienia zmienia stronę.

## Powiązane polecenia

| Polecenie | Co robi |
|---|---|
| [Leader](../leader/) | Rysuje multileader w bieżącym stylu |
| [LeaderAdd](../leader-add/) | Dodaje ramię z grotem do istniejącej linii odniesienia |
| [LeaderRemove](../leader-remove/) | Usuwa ramię z linii odniesienia o wielu ramionach |
| [StylTekstu](../text-style/) | Dostarcza ustawienia tekstu przez selektor szybkiego wypełniania |
