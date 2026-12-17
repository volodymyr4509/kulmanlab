---
title: "Polecenie ObjectSnapSettings — ustawienia rysowania w jednym oknie"
description: "Polecenie ObjectSnapSettings otwiera okno Ustawienia rysowania — przyciąganie do obiektów, śledzenie kąta, śledzenie przyciągania do obiektów, siatkę, wpisywanie, lasso i wyświetlanie — każde ustawienie wyjaśnione obok listy małym rysunkiem."
keywords: ["ustawienia przyciągania do obiektów CAD", "przyciąganie do stycznej CAD", "przyciąganie do prostopadłej CAD", "ustawienia rysowania", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Polecenie `UstawieniaPrzyciągania` otwiera okno **Ustawienia rysowania**, w którym są ustawienia rysowania z paska sterowania. Każde ustawienie jest wyjaśnione obok listy, z małym rysunkiem narysowanym tak, jak rysuje go płótno. Otwórz je przyciskiem z kołem zębatym na pasku sterowania albo wpisz `UstawieniaPrzyciągania`. Zmiana ustawienia tutaj to to samo, co przełączenie jego przycisku na pasku, i widać ją od razu; **OK** zachowuje zmiany, a **Anuluj** lub zamknięcie okna przywraca poprzedni stan.

## Ustawienia

Okno ma cztery grupy. W grupie **Przyciąganie do obiektów** każde przyciąganie jest wcięte pod przełącznikiem **OSNAP** i blaknie, gdy ten jest wyłączony, zachowując swój znacznik wyboru, więc wraca takie, jakie było.

### Przyciąganie do obiektów

| Ustawienie | Co robi |
|---|---|
| `OSNAP` | Włącza lub wyłącza naraz całe przyciąganie do rysunku: punkty, przecięcia, styczne, prostopadłe, równoległe, przedłużenia i najbliższe punkty. Każde zachowuje własne ustawienie. Nie dotyczy to przyciągania do siatki, śledzenia przyciągania do obiektów ani śledzenia kąta. Przełącza się też klawiszem **F3**. Domyślnie włączone. |
| `INT` | Kursor przyciąga się tam, gdzie przecinają się dwie linie, łuki, okręgi lub inne kształty. Gdy kursor jest trzymany na kącie, przyciąga się też tam, gdzie ten kierunek przecina coś narysowanego. Domyślnie włączone. |
| `TANG` | Gdy linia jest rysowana od punktu, zbliż kursor do miejsca, w którym ledwie dotknęłaby okręgu, łuku, elipsy lub splajnu, a kursor się tam przyciągnie. Działa w Linii, Polilinii i innych poleceniach oraz przy przeciąganiu końca linii lub polilinii. Domyślnie wyłączone. |
| `PERP` | Podczas rysowania linii z punktu zbliż kursor do linii, łuku, okręgu, elipsy, splajnu lub polilinii, a przyciągnie się tam, gdzie nowa linia spotyka ją pod kątem prostym, oznaczonym zielonym kątem prostym. Działa w poleceniach Linia, Polilinia i innych, przy przeciąganiu końca linii lub polilinii oraz przez rzutnie układu. Domyślnie wyłączone. |
| `PAR` | Podczas rysowania linii z punktu zatrzymaj na chwilę kursor na prostej linii, aby oznaczyć ją plusem. Gdy nowa linia biegnie do niej równolegle, kursor jest trzymany na przerywanym promieniu z podpisanym kątem, a wpisana długość umieszcza punkt w tej odległości. Oznaczenia trwają do końca polecenia. Działa przy wyłączonym śledzeniu kąta. Domyślnie wyłączone. |
| `EXT` | Prosta linia lub prosty odcinek polilinii kończący się w punkcie, z którego polecenie rysuje, albo w przypiętym punkcie, biegnie dalej za ten koniec. Przy ruchu wzdłuż niej na zewnątrz kursor jest trzymany na kropkowanym przedłużeniu z podpisanym kątem i przyciąga się tam, gdzie spotyka ono coś narysowanego, gdzie spotykają się dwa przedłużenia i gdzie promień blokady kąta przecina któreś z nich. Długość wpisana, gdy kursor jest na przedłużeniu, umieszcza punkt w tej odległości za końcem linii. Domyślnie wyłączone. |
| `NEAR` | Tam, gdzie żadne inne przyciąganie nie jest blisko, kursor ląduje na najbliższym punkcie tego, co jest pod nim: linii, łuku, okręgu, elipsy, splajnu lub polilinii albo linii bloku, wymiaru lub linii odniesienia. Działa w każdym poleceniu i przy przeciąganiu uchwytu. Domyślnie wyłączone. |

Zamknięta polilinia przyciąga się także do środka obszaru, który obejmuje, z uwzględnieniem jej łuków, więc zaokrąglony kształt ma swój prawdziwy środek.

Te przyciągania rywalizują odległością: wygrywa to, które jest najbliżej kursora. Punkt prostopadły pod kursorem wygrywa z blokadą równoległości, chyba że wzdłuż promienia wpisywana jest długość.

### Śledzenie

| Ustawienie | Co robi |
|---|---|
| `ANGL` | Gdy kursor zbliży się do jednego z tych kątów od ostatniego punktu, blokuje się w tym kierunku, pokazanym jako przerywany promień. Gdy jest zablokowany, wpisz długość i naciśnij Enter, aby postawić punkt w tej odległości. Gdy w zasięgu jest kilka promieni — krok kąta, oznaczona linia, przedłużenie — wygrywa ten najbliższy kursora. |
| `OTRACK` | **Śledzenie przyciągania do obiektów.** Przytrzymaj chwilę kursor nad punktem przyciągania, aby go przypiąć; przypięty punkt jest oznaczony zielonym plusem. Przypięty punkt wysyła poziome i pionowe linie pomocnicze, a kursor przyciąga się do nich i do miejsc ich przecięcia. Ostatnio przypięty punkt może też służyć jako punkt początkowy: gdy kursor zablokuje się na kącie od niego, wpisz długość i naciśnij Enter, aby postawić punkt w tej odległości. |

### Siatka

| Ustawienie | Co robi |
|---|---|
| `GRID` | Pokazuje siatkę w tle. Jej odstęp zmienia się przy powiększaniu. Wyłączenie nie wyłącza przyciągania do siatki. |
| `SNAP` | Kursor przeskakuje do najbliższego punktu siatki, oznaczonego plusem w kolorze akcentu, więc wskazane punkty wypadają na okrągłych współrzędnych. Przyciąganie do obiektu blisko kursora nadal ma pierwszeństwo. Skok siatki zmienia się z powiększeniem. |

### Wprowadzanie i wyświetlanie

| Ustawienie | Co robi |
|---|---|
| `REL` | Wpisany punkt X,Y jest mierzony od ostatnio wskazanego punktu, jakby zaczynał się od @. Backspace usuwa @ dla punktu we współrzędnych rysunku. Po wyłączeniu wpisz @ samodzielnie dla przesunięcia. |
| `LASSO` | Naciśnij i przeciągnij na pustym miejscu, aby narysować swobodną pętlę wokół tego, co chcesz, zamiast prostokąta. Zaznaczone zostaje to, co pętla obejmie. |
| `LWT` | Rysuje linie z ich grubością, więc cięższe linie wyglądają na grubsze. Po wyłączeniu każda linia jest cienka, co może ułatwić czytanie gęstego rysunku. |

**ANGL** ma własny wiersz na krok: wybierz 10°, 20°, 30°, 45° lub 90° albo wybierz **Własny** i wpisz dowolny kąt od 1° do 180°.

## Na pasku sterowania

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` i `OTRACK` to przyciski na pasku, narysowane jako znaki, a nie słowa: szare, gdy wyłączone, w kolorze akcentu, gdy włączone. Najedź na przycisk, aby zobaczyć jego nazwę, a dla `ANGL` używany kąt. Etykiety w tym oknie nazywają te same przyciski. Na arkuszu z zaznaczoną rzutnią blokada i skala rzutni są na pasku pierwsze. Przyciągania do obiektów mieszczą się na liście za przyciskiem z kwadratem i małym uchwytem w rogu, przed przyciskiem izolacji obiektów i kołem zębatym; świeci się, gdy przyciąganie do obiektów jest włączone. Każdy wiersz listy pokazuje znacznik, którego używa dla niego płótno, jego nazwę i znacznik wyboru. Separator wyróżnia **Przyciąganie do obiektów**, a wiersze pod nim blakną, gdy jest wyłączone. Wiersz, który jest tylko odznaczony, nie blaknie; blakną tylko wiersze, których przełącznik nad nimi jest wyłączony. Naciśnij **F3** w dowolnej chwili, nawet w trakcie polecenia lub pisania, aby włączyć i wyłączyć przyciąganie do obiektów.

Domyślnie: przyciąganie do obiektów, przecięcie, wyświetlanie siatki, śledzenie przyciągania do obiektów i grubości linii są włączone; śledzenie kąta zaczyna od 45°. Przyciąganie do siatki, stycznej, prostopadłej, równoległej, przedłużenia, najbliższego punktu, wpisywanie względne i lasso są wyłączone. **Przywróć domyślne** przywraca wszystkim ustawieniom stan początkowy.

---

*Powiązane: [Śledzenie przyciągania do obiektów](../../interface/vector-pins/), [Śledzenie odległości](../../interface/distance-tracking/), [Siatka i przyciąganie](../../interface/grid-snap/), [Wprowadzanie współrzędnych](../../interface/coordinate-entry/)*
