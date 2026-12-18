---
title: "Share — Wyślij link otwierający kopię rysunku przez Dysk Google"
description: "Okno Udostępnij zapisuje rysunek na Twoim Dysku Google i tworzy link. Każdy, kto go ma, otwiera własną kopię w KulmanLab bez logowania, a Twój rysunek się nie zmienia."
keywords: [udostępnianie rysunku CAD, link do pliku DXF, udostępnij rysunek online, Dysk Google CAD udostępnianie, wyślij link do pliku CAD, udostępnianie KulmanLab, podgląd rysunku CAD z linku, udostępnianie linkiem]
group: file
order: 5
---

# Udostępnij

Polecenie `Udostępnij` tworzy link do bieżącego rysunku. Włącz **Udostępnianie linkiem**, a KulmanLab zapisze rysunek na Twoim Dysku Google i poda link; każdy, kto go otworzy, dostaje **własną kopię** w swojej przeglądarce, bez logowania. Nic, co zmieni, nie trafia do Twojego rysunku.

## Jak udostępnić rysunek

1. Kliknij **Udostępnij przez Dysk Google** w prawym górnym rogu ekranu albo wpisz `Udostępnij` w terminalu. Otwiera się okno **Udostępnij**.
2. Włącz **Udostępnianie linkiem**. Za pierwszym razem Google otwiera okno logowania z prośbą o dostęp do plików, które KulmanLab zapisuje na Twoim Dysku.
3. KulmanLab zapisuje rysunek i pokazuje link. Kliknij **Kopiuj** i wyślij go osobie, która ma zobaczyć rysunek.

Zamknij okno przyciskiem ✕, kliknięciem poza nim albo klawiszem `Escape`. Link działa dalej po zamknięciu okna.

## Co pokazuje okno

- **Rysunek.** Nazwa jego pliku wraz z liczbą **Obiekty**, **Warstwy** i **Arkusze** oraz **Rozmiar**, żebyś widział, co jest udostępniane.
- **Udostępnianie linkiem.** Przełącznik. Wyłączony: rysunek nie jest udostępniony. Włączony: każdy, kto ma link, może otworzyć kopię.
- **Krótkie wyjaśnienie.** Rysunek zapisuje się jako plik w folderze KulmanLab na Twoim Dysku Google, a KulmanLab widzi tylko pliki, które sam tam zapisał. Link otwiera się w KulmanLab bez logowania, każdy dostaje własną kopię, a wyłączenie udostępniania lub usunięcie pliku sprawia, że link przestaje otwierać rysunek.
- **Stan synchronizacji i link**, gdy udostępnianie jest włączone (poniżej).

## Aktualność linku

Link otwiera rysunek **w stanie z ostatniej synchronizacji**, a nie w obecnym. Gdy udostępnianie jest włączone, okno pokazuje *Zsynchronizowano z Dyskiem Google* wraz z godziną i porównuje plik z rysunkiem według zawartości:

| Komunikat | Znaczenie |
|---|---|
| Link otwiera rysunek w obecnej postaci. | Od ostatniej synchronizacji nic się nie zmieniło. |
| Rysunek zmienił się od tego czasu. Zsynchronizuj, aby udostępnić zmiany. | Edytowałeś go. Przycisk **Synchronizuj teraz** zostaje wyróżniony. |

Kliknij **Synchronizuj teraz**, aby ponownie zapisać rysunek w tym samym pliku na Dysku. Sam link nigdy się nie zmienia.

Plik to JSON rysunku, ten sam, który [Export Manager](../export-manager/) zapisuje na Dysku, gdy eksportujesz ten rysunek jako JSON, więc eksport tam także aktualizuje to, co otwiera link.

## Co widzi druga osoba

Otwarcie linku ładuje KulmanLab, odczytuje plik z Dysku i zachowuje go jako **nowy rysunek we własnej przeglądarce**. Terminal informuje: *Otwarto udostępniony Ci rysunek <plik>: to Twoja własna kopia w tej przeglądarce, a oryginał się nie zmienia.* Pasek adresu wraca do własnego adresu aplikacji, a rysunek trafia do jej [File Manager](../file-manager/) jak każdy inny.

Link wklejony w karcie, w której KulmanLab jest już otwarty, także otwiera tam rysunek. Jeśli link wyłączono lub plik usunięto, pojawia się ostrzeżenie *Udostępnionego rysunku nie można już otworzyć*, a otwiera się jej ostatni rysunek jak zwykle. Gdy zawiedzie połączenie, ostrzeżenie każe je sprawdzić i otworzyć link ponownie.

## Zatrzymanie udostępniania

Wyłącz **Udostępnianie linkiem** albo usuń plik ze swojego Dysku Google. Link przestaje otwierać rysunek. Kopie, które ktoś już zrobił, zostają jego.

## Gdy udostępnianie się nie udaje

| Komunikat | Co zrobić |
|---|---|
| Google nie zezwolił na publiczny link do tego pliku | Konta służbowe i szkolne Google często blokują udostępnianie poza organizacją. Użyj konta prywatnego albo [wyeksportuj](../export-manager/) plik i wyślij go. |
| Nie zezwolono na dostęp do Dysk Google | Zamknąłeś okno Google lub odmówiłeś. Włącz przełącznik ponownie i zezwól na dostęp. |
| Okno logowania Google zostało zablokowane | Zezwól na wyskakujące okna dla tej witryny i spróbuj ponownie. |

## Warto wiedzieć

- Plik na Dysku ma ustawienie **każdy, kto ma link, może wyświetlać**. Udostępniaj link tylko osobom, które mają zobaczyć rysunek.
- Udostępnianie wymaga Google. W krajach, w których Google jest nieosiągalny, przycisk Udostępnij i polecenie `Udostępnij` nie są pokazywane.

## Powiązane polecenia

- [Export Manager](../export-manager/) — zapisz DXF lub JSON na komputerze albo Dysku Google
- [Import](../import/) — otwórz rysunek z komputera lub Dysku Google
- [File Manager](../file-manager/) — rysunki zapisane w przeglądarce, w tym otwarte udostępnione kopie
