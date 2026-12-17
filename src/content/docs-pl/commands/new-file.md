---
title: New File — Tworzenie pustego rysunku w KulmanLab CAD
description: Polecenie New File czyści płótno i otwiera świeży pusty rysunek. Automatycznie generowana jest nazwa pliku ze znacznikiem czasu, która jest zapisywana w pamięci przeglądarki.
keywords: [nowy plik CAD, nowy rysunek, puste płótno CAD, tworzenie nowego rysunku online, nowy DXF, KulmanLab nowy plik, resetowanie płótna, czyszczenie rysunku]
group: file
order: 2
---

# New File

Polecenie **Nowy plik** czyści płótno i zaczyna świeży pusty rysunek. Unikalna nazwa pliku ze znacznikiem czasu jest generowana automatycznie.

## Jak utworzyć nowy plik

Kliknij przycisk **Nowy plik** na pasku narzędzi (ikona nowej strony) w panelu Plik. Płótno czyści się natychmiast — bez monitów ani okien dialogowych potwierdzenia.

## Co zawiera nowy plik

Świeżo utworzony plik zaczyna się od:

- **Brak elementów** na płótnie.
- **Jedna domyślna warstwa** o nazwie `0` z białym kolorem i typem linii `Ciągła`.
- **Jedna zakładka arkusza**, `layout1`, arkusz A4 z jedną rzutnią.
- **Wygenerowana nazwa pliku**, `kulman.dxf` — lub `kulman (2).dxf`, `kulman (3).dxf`, … jeśli ta nazwa jest już zajęta.

Bieżąca warstwa, kolor, typ linii, grubość linii i style wracają do ustawień domyślnych, niezależnie od tego, czego używał poprzedni rysunek.

Plik jest automatycznie zapisywany w pamięci przeglądarki, pojawia się w [File Manager](../file-manager/) i można [zmienić jego nazwę](../file-manager/#zmiana-nazwy-pliku) w dowolnym momencie.

## Poprzedni rysunek zostaje zachowany

Kliknięcie **Nowy plik** czyści płótno bez pytania, ale nic nie przepada: otwarty wcześniej rysunek jest już zapisany w pamięci przeglądarki i można go ponownie otworzyć z [File Manager](../file-manager/). Aby zachować kopię poza przeglądarką, [wyeksportuj](../export-manager/) go.

## Kiedy używać Nowego pliku a Importu

| Sytuacja | Zalecana akcja |
|-----------|-------------------|
| Rozpoczynanie rysunku od zera | **Nowy plik** |
| Otwieranie istniejącego pliku DXF lub JSON | [Import](../import/) |
| Kopiowanie rysunku do pracy nad wariantem | [Export Manager](../export-manager/) bieżący plik, następnie [Import](../import/) kopię |

## Powiązane polecenia

- [Import](../import/) — otwieranie istniejącego rysunku DXF lub JSON
- [Export Manager](../export-manager/) — pobieranie rysunku przed rozpoczęciem od nowa
- [File Manager](../file-manager/) — przywracanie poprzedniego rysunku z pamięci przeglądarki
