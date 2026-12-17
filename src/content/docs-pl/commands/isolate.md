---
title: "Polecenie Isolate — pokaż tylko wskazane obiekty"
description: "Polecenie Isolate ukrywa wszystko w przestrzeni, w której rysujesz, oprócz wskazanych obiektów, tylko na czas sesji — nic nie jest usuwane, zmieniane ani zapisywane."
keywords: ["izolowanie obiektów CAD", "ukryj wszystko inne", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Polecenie `IzolujObiekty` ukrywa w przestrzeni, w której rysujesz, wszystko **oprócz wskazanych obiektów**, dzięki czemu możesz pracować nad jedną częścią zatłoczonego rysunku. Nic nie jest usuwane ani zmieniane. Użyj [Unisolate](../unisolate/), aby przywrócić wszystko.

## Użycie

1. Wpisz `IzolujObiekty` lub wybierz **Izoluj obiekty** z listy pod symbolem izolacji na pasku (kwadrat, koło i trójkąt).
2. Kliknij obiekty, które mają pozostać widoczne, lub kliknij dwa narożniki ramki. Kliknij wskazany obiekt ponownie, aby usunąć go z listy.
3. Naciśnij **Enter** lub **Space**. Cała reszta znika.

Jeśli w chwili uruchomienia obiekty są już zaznaczone, polecenie od razu na nich działa. Gdy nic nie wskazano, Enter informuje, że nie zaznaczono żadnych obiektów.

## Co oznacza „ukryty”

Ukryte obiekty nie są rysowane, wybierane, zaznaczane, nie działa na nich przyciąganie, nie są drukowane ani używane jako granice kreskowania. [Fit](../fit/) i obszar „dopasuj wszystko” w oknie druku również je pomijają, więc wyizolowana część wypełnia widok i stronę.

## Tylko na czas sesji

Ukrycie nigdy nie jest zapisywane. Otwarcie innego rysunku lub ponowne otwarcie tego pokazuje wszystko, a [eksport](../export-manager/) obejmuje każdy obiekt. Dopóki coś jest ukryte, symbol izolacji na pasku świeci kolorem akcentu.

## Uwagi

- Działa w przestrzeni, w której rysujesz: modelu lub bieżącym arkuszu.
- Aby zamiast tego ukryć wskazane obiekty, zobacz [Hide](../hide/). Aby pracować z warstwami, a nie obiektami, zobacz [LayerIsolate](../layer-isolate/).

---

*Powiązane: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
