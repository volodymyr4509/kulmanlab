---
title: "Polecenie Stretch — przesuń część kształtu, a resztę zostaw na miejscu"
description: "Polecenie Stretch przesuwa te punkty zaznaczonych obiektów, które leżą wewnątrz okna zaznaczenia, a pozostałe zostawia, dzięki czemu linia, polilinia, prostokąt, łuk, splajn lub kreskowanie zmienia kształt."
keywords: ["CAD polecenie rozciągania", "rozciąganie obiektów CAD", "rozciąganie oknem przecinającym", "rozciąganie wierzchołków polilinii", "poszerzanie prostokąta CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Polecenie `Rozciągnij` przesuwa te punkty zaznaczonych obiektów, które leżą **wewnątrz okna, którym je zaznaczono**, a resztę zostawia na miejscu. Użyj go, aby wydłużyć część, poszerzyć prostokąt lub przesunąć jeden koniec rysunku bez rysowania go od nowa.

## Rozciąganie obiektów

1. Wpisz `Rozciągnij` (lub po prostu `s`) w terminalu albo wybierz **Stretch** z rozwijanego menu panelu Edit.
2. **Zaznacz oknem przeciąganym w lewo** (zaznaczenie przecinające) wokół punktów, które chcesz przesunąć. Można dodać kolejne okna; naciśnij **Enter** lub **Spację**, aby potwierdzić.
3. **Kliknij punkt bazowy** albo wpisz `X,Y` i naciśnij **Enter**.
4. **Kliknij cel**. Punkty wewnątrz okien przesuwają się o odległość od punktu bazowego do celu, a podgląd pokazuje wynik przed kliknięciem.

Obiekt leżący w całości wewnątrz okna przesuwa się w całości, jak przy [Move](../move/). Tak samo obiekt zaznaczony kliknięciem. Aby zmienić kształt, okno musi objąć część jego punktów, a inne zostawić na zewnątrz.

## Najpierw zaznaczenie

Jeśli zaznaczysz obiekty oknem lub lassem, a potem uruchomisz `Rozciągnij`, polecenie użyje tych obszarów i przejdzie od razu do punktu bazowego. Jeśli zaznaczenie zawiera coś, czego nie tłumaczy żadne okno ani kliknięcie — po Select All lub po edycji — zostaje wyczyszczone i trzeba wybrać ponownie.

## Co się przesuwa

| Obiekt | Co robi Stretch |
|--------|-------------------|
| [Line](../line/) | Przesuwa każdy koniec leżący wewnątrz |
| [Polyline](../polyline/) i [Rectangle](../rectangle/) | Przesuwa wierzchołki wewnątrz; segmenty łukowe zachowują wybrzuszenie, więc segment między przesuniętym a nieprzesuniętym wierzchołkiem zmienia kształt |
| [Arc](../arc/) i łuki eliptyczne | Gdy wewnątrz jest jeden koniec, przesuwa go i zachowuje kąt, o jaki łuk się obraca; gdy oba, przesuwa cały łuk. Łuk eliptyczny zachowuje też kierunek i proporcję swoich osi |
| Splajny | Przesuwa punkty dopasowania leżące wewnątrz albo punkty kontrolne, jeśli splajn nie ma punktów dopasowania |
| Wypełnienia pełne | Przesuwa narożniki wewnątrz |
| [Hatch](../hatch/) | Przesuwa narożniki granicy leżące wewnątrz albo podąża za kształtami rozciąganymi razem z nim — patrz niżej |
| [Circle](../circle/) i pełna [Ellipse](../ellipse/) | Przesuwają się w całości, gdy środek jest wewnątrz |
| [Text](../text/), [Point](../point/) i odniesienia do bloków | Przesuwają się w całości, gdy punkt wstawienia jest wewnątrz |
| Wymiary [liniowe](../dim-linear/) i [dopasowane](../dim-aligned/) | Przesuwają mierzone punkty leżące wewnątrz i pokazują nową wartość. Linia wymiarowa przesuwa się, gdy jeden z jej końców jest wewnątrz. Tekst pozostawiony poza oknem zachowuje położenie względem środka linii |
| Wymiary [promienia](../dim-radius/), [średnicy](../dim-diameter/) i [kątowe](../dim-angular/) | Przesuwają każdy ze swoich punktów definiujących oraz tekst, jeśli są wewnątrz, i mierzą ponownie |
| [Leaders](../leader/) | Przesuwa groty strzałek leżące wewnątrz. Tekst i jego półka przesuwają się razem, gdy którekolwiek z nich jest wewnątrz |

## Rozciąganie kreskowania wraz z kształtami

Zaznacz kreskowanie razem z obiektami tworzącymi jego granicę, a jego krawędzie podążą za nimi:

- Krawędź leżąca na rozciąganym obiekcie podąża za nim. Dwie takie krawędzie spotykają się tam, gdzie ich obiekty teraz się przecinają.
- Krawędź, której obiekt został na miejscu, nie jest wyginana: narożnik przesuwa się wzdłuż niego, więc bok na okręgu zostaje na okręgu.
- Krawędź nieleżąca na żadnym rozciąganym obiekcie przesuwa się zgodnie z własnymi narożnikami.

Wzór przesuwa się tylko wtedy, gdy cała granica jest wewnątrz okien.

Obiektów na zamrożonych lub zablokowanych warstwach nie można zaznaczyć, więc nie ulegają zmianie.

## Kierunek i odległość

Na etapie celu kierunek blokuje się na kroku śledzenia kąta ustawionym przez **ANGL**, jak w [Move](../move/). Gdy jest zablokowany, wpisz odległość i naciśnij **Enter**, aby rozciągnąć dokładnie o tyle.

## Skróty klawiaturowe

| Klawisz | Akcja |
|---------|-------|
| `Enter` / `Spacja` | Potwierdź zaznaczenie |
| `0`–`9`, `.`, `-` | Wpisz współrzędną X albo odległość, gdy kierunek jest zablokowany |
| `,` | Zablokuj X i przejdź do wprowadzania Y |
| `Backspace` | Usuń ostatnio wpisany znak |
| `Enter` | Potwierdź wpisaną współrzędną lub odległość |
| `Escape` | Anuluj |

Po rozciągnięciu obiekty pozostają zaznaczone. [Undo](../undo/) cofa całe rozciągnięcie.

---

*Powiązane: [Move](../move/) do przesuwania całych obiektów, [Scale](../scale/) do zmiany ich rozmiaru oraz [Extend](../extend/) do wydłużania linii do granicy.*
