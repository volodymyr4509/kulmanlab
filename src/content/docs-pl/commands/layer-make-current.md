---
title: LayerMakeCurrent — Ustawianie warstwy elementu jako bieżącej
description: Polecenie LayerMakeCurrent ustawia bieżącą warstwę rysunkową na warstwę klikniętego elementu.
keywords: [ustaw bieżącą warstwę, ustaw bieżącą warstwę CAD, zarządzanie warstwami kulmanlab]
group: layer
order: 2
---

# LayerMakeCurrent

Polecenie `WarstwaUstawBieżącą` ustawia **bieżącą warstwę rysunkową** na warstwę, do której należy kliknięty element. Nowe elementy będą następnie rysowane automatycznie na tej warstwie.

## Użytkowanie

1. Wpisz `WarstwaUstawBieżącą` w terminalu lub kliknij przycisk **Ustaw warstwę jako bieżącą** (ikona stosu warstw z ptaszkiem) w panelu warstw.
2. **Kliknij dowolny element** na płótnie.
3. Bieżąca warstwa jest aktualizowana, aby odpowiadać warstwie tego elementu. Polecenie kończy się natychmiast.

Jeśli masz już zaznaczone obiekty i wszystkie leżą na jednej warstwie, uruchomienie polecenia od razu ustawia tę warstwę jako bieżącą, bez klikania.

## Szczegóły zachowania

- Jeśli klikniesz na pustym płótnie (bez trafionego elementu), terminal pokazuje `Nie znaleziono obiektu` i polecenie pozostaje aktywne, abyś mógł spróbować ponownie.
- Zmieniane jest tylko ustawienie bieżącej warstwy — żadne elementy nie są modyfikowane.
- Zaktualizowana warstwa jest odzwierciedlona w selektorze warstw na pasku narzędzi.
