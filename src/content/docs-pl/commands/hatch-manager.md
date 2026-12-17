---
title: Polecenie Hatch Manager — Przeglądaj i przesyłaj wzory .pat
description: Polecenie Hatch Manager otwiera okno dialogowe do przeglądania wzorów hatch z podglądem próbki na żywo oraz do przesyłania własnych plików wzorów .pat. Przesłane wzory są zapisywane w przeglądarce i przesłaniają wbudowane wzory o tej samej nazwie.
keywords: [hatch manager, niestandardowy wzór hatch CAD, przesyłanie pliku pat, acad.pat, biblioteka wzorów hatch, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Polecenie `MenedżerKreskowań` otwiera okno dialogowe do przeglądania wzorów hatch z podglądem próbki na żywo oraz do przesyłania własnych plików wzorów `.pat` do użycia z [Hatch](../hatch/).

## Otwieranie Hatch Manager

Wpisz `MenedżerKreskowań` w terminalu lub kliknij **Menedżer kreskowań** na dole selektora wzorów. Jest to oddzielne od selektora wzorów, który otwiera się po kliknięciu chipa **Pattern** hatch — selektor wybiera wzór dla jednego hatch, Hatch Manager to miejsce, w którym dodajesz lub usuwasz pliki `.pat`.

## Grupy wzorów

| Grupa | Zawartość |
|-------|-----------|
| **User** | Wzory dodane z plików `.pat`, wypisane według nazwy (widoczne dopiero po dodaniu któregoś) |
| **Standard** | `SOLID` plus własna tabela wzorów tego rysunku — każdy nowy rysunek zaczyna się z tą samą wbudowaną biblioteką, tak samo jak jego warstwy i typy linii |

Kliknij dowolny wzór na liście (lub użyj `↑`/`↓`), aby zobaczyć jego podgląd po prawej stronie — próbka narysowana tym samym kodem, którym wypełniane jest płótno, więc jest to dokładnie to, co pokaże rysunek, wraz z nazwą, opisem i liczbą linii wzoru.

## Przesyłanie niestandardowego pliku wzoru

1. Kliknij **Dodaj plik .pat** w stopce okna dialogowego.
2. Wybierz plik `.pat` — standardowy format wzorów hatch. Pojedynczy plik często definiuje wiele nazwanych wzorów naraz; wszystkie pojawiają się jako osobne pozycje w grupie **User**, wypisane według nazwy. Sam plik nie jest zachowywany.
3. Wzory są zapisywane trwale w przeglądarce (IndexedDB) i automatycznie wczytywane ponownie przy następnym otwarciu KulmanLab CAD.

Przesłanie pliku definiującego wzór o tej samej nazwie co wbudowany **przesłania** domyślny — to obsługiwany sposób na uzyskanie oficjalnych definicji wzorów: prześlij prawdziwy `acad.pat`, a jego wersje ANSI31 i innych standardowych nazw przejmą miejsce własnych przybliżeń KulmanLab.

Jeśli rysunek odwołuje się do nazwy wzoru, której nie ma w Twojej bibliotece — zaimportowanej z DXF, który używał wzoru z `acad.pat`, którego nie przesłałeś — hatch nadal jest renderowany, używając `ANSI31` jako zastępstwa, zamiast wracać do płaskiego wypełnienia bez wzoru.

## Usuwanie wzoru

Kliknij **×** obok wzoru w grupie **User**, aby go usunąć. Każdy wzór usuwa się osobno. Hatch, który go używa, wraca do `ANSI31`, chyba że rysunek ma wbudowany wzór o tej samej nazwie. Wbudowanych wzorów **Standard** nie można usunąć.

## Skróty klawiszowe

| Klawisz | Działanie |
|---------|-----------|
| `↑` / `↓` | Przesuwa zaznaczenie w górę lub w dół listy wzorów |
| `Escape` | Zamyka Hatch Manager |

## Powiązane polecenia

- [Hatch](../hatch/) — wypełnia kliknięty obszar wzorem ostatnio wybranym w selektorze wzorów
- [Font Manager](../font-manager/) — ten sam wzór przesyłania/przeglądania, dla niestandardowych czcionek zamiast wzorów hatch
