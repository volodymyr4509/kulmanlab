---
title: "Polecenie Hide — ukryj wskazane obiekty"
description: "Polecenie Hide ukrywa wskazane obiekty i zostawia resztę bez zmian, tylko na czas sesji — nic nie jest usuwane, zmieniane ani zapisywane."
keywords: ["ukrywanie obiektów CAD", "ukryj elementy", "kulmanlab"]
group: layer
order: 7
---

# Hide

Polecenie `UkryjObiekty` ukrywa **wskazane obiekty**, zostawiając resztę bez zmian. Nic nie jest usuwane ani zmieniane. Użyj [Unisolate](../unisolate/), aby pokazać je ponownie.

## Użycie

1. Wpisz `UkryjObiekty` lub wybierz **Ukryj obiekty** z listy pod symbolem izolacji na pasku.
2. Kliknij obiekty do ukrycia lub kliknij dwa narożniki ramki. Kliknij wskazany obiekt ponownie, aby usunąć go z listy.
3. Naciśnij **Enter** lub **Space**. Wskazane obiekty znikają, a terminal podaje, ile ich ukryto.

Jeśli w chwili uruchomienia obiekty są już zaznaczone, polecenie od razu na nich działa.

## Co oznacza „ukryty”

Ukryte obiekty nie są rysowane, wybierane, zaznaczane, nie działa na nich przyciąganie, nie są drukowane ani używane jako granice kreskowania. [Fit](../fit/) i obszar „dopasuj wszystko” w oknie druku również je pomijają.

## Tylko na czas sesji

Ukrycie nigdy nie jest zapisywane. Otwarcie innego rysunku lub ponowne otwarcie tego pokazuje wszystko, a [eksport](../export-manager/) obejmuje każdy obiekt. Dopóki coś jest ukryte, symbol izolacji na pasku świeci kolorem akcentu.

---

*Powiązane: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
