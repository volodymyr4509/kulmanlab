---
title: Siatka i przyciąganie — Wyrównywanie rysunków do siatki
description: Przełączniki Siatka i Przyciąganie w KulmanLab CAD nakładają siatkę odniesienia na płótno i blokują ruch kursora do punktów siatki. Odstępy siatki dostosowują się automatycznie do bieżącego poziomu powiększenia, aby zawsze pokazywać okrągłe wartości modelu.
keywords: [siatka CAD, przyciąganie do siatki, odstępy siatki, narzędzia rysowania, kulmanlab, kropki siatki, przyciąganie ortogonalne]
group: interface
order: 1
---

# Siatka i przyciąganie

Dwa przyciski przełączania na pasku sterowania pozwalają nakładać siatkę odniesienia i blokować kursor do jej przecięć podczas rysowania.

| Przycisk | Co robi |
|----------|---------|
| **Siatka** (*Pokaż siatkę*) | Pokazuje siatkę linii na płótnie |
| **Przyciąganie** (*Przyciąganie do siatki*) | Blokuje kursor do najbliższego punktu siatki, gdy nie działa żadne przyciąganie do geometrii, i pokazuje te punkty jako kropki |

Oba przełączniki są niezależne: możesz pokazać siatkę bez przyciągania albo przyciągać przy wyłączonej siatce. Dopóki Przyciąganie jest włączone, jego kropki są widoczne w obu przypadkach.

## Włączanie siatki i przyciągania

Kliknij przycisk **Pokaż siatkę** lub **Przyciąganie do siatki** na pasku sterowania (przyciski to symbole; najedź, aby zobaczyć nazwę). Aktywny stan jest podświetlony. Ustawienia są zachowywane między sesjami. **Siatka** jest na początku włączona, a **Przyciąganie** wyłączone. Oba są też w grupie **Siatka** okna [Ustawienia rysowania](../../commands/object-snap-settings/), gdzie opisano również przyciąganie do obiektów — w tym przełącznik **Przyciąganie do obiektów**, **F3**.

Gdy **Przyciąganie** jest włączone, siatka automatycznie przełącza swój wyświetlacz z linii na **kropki** — kropki oznaczają dokładne punkty, do których będzie przyciągał się kursor.

## Adaptacyjne odstępy siatki

Odstępy siatki dostosowują się automatycznie podczas powiększania, aby linie siatki były zawsze w wygodnej odległości na ekranie (~40 px). Krok jest zawsze "ładną" liczbą — wielokrotnością 1, 2 lub 5 przy dowolnej potędze dziesięciu:

| Przykładowe powiększenie / skala modelu | Krok siatki |
|---------------------------|-----------|
| Pomniejszone (duży obszar) | 100, 500, 1000 ... |
| Średnie powiększenie | 10, 20, 50 ... |
| Powiększone (drobny szczegół) | 1, 2, 5 ... |
| Bardzo blisko | 0,1, 0,2, 0,5 ... |

Oznacza to, że każdy punkt przyciągania trafia na okrągłą współrzędną w przestrzeni modelu — nie akumulują się przesunięcia zmiennoprzecinkowe.

## Priorytet przyciągania

**Przyciąganie do rysunku ma zawsze pierwszeństwo przed siatką.** Kursor przyciąga do punktu siatki tylko wtedy, gdy nie jest blisko żadnego kandydata przyciągania geometrycznego (punkt końcowy, punkt środkowy, środek, przecięcie lub włączone przez ciebie przyciąganie do obiektów, np. do stycznej czy prostopadłej). Przyciąganie do siatki jest oznaczone plusem w kolorze akcentu, a przyciągania do rysunku są zielone.

Oznacza to, że możesz rysować z włączonym przyciąganiem do siatki i nadal precyzyjnie przyciągać do istniejącej geometrii, gdy kursor przejdzie wystarczająco blisko. Siatka jest rezerwą, nie nadpisaniem.

## Tryb układu

- **Przestrzeń modelu** — kropki lub linie wypełniają cały widoczny obszar płótna.
- **Przestrzeń układu (papieru)** — przy włączonym Przyciąganiu kropki pokrywają prostokąt papieru, rozmieszczone i przyciągane w jednostkach papieru. Gdy włączona jest tylko Siatka, sam papier nie ma siatki.
- **Rzutnie** — przy włączonej Siatce i wyłączonym Przyciąganiu każda rzutnia pokazuje linie siatki we współrzędnych modelu przy swojej skali.

## Typowy przepływ pracy

1. Włącz **Siatkę** i **Przyciąganie** przed rozpoczęciem rysunku wymagającego regularnych odstępów.
2. Powiększ do poziomu, gdzie krok siatki odpowiada żądanemu przyrostowi (np. powiększ, aż kropki są 10 jednostek od siebie).
3. Rysuj — kursor automatycznie przyciąga się do punktów siatki. Istniejąca geometria nadal przyciąga normalnie, gdy jesteś blisko niej.
4. Wyłącz **Przyciąganie** gdy potrzebujesz swobodnego ruchu kursora lub chcesz przyciągać tylko do geometrii.
