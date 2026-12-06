---
title: "Polecenie Zoom In — Powiększanie widoku o 1,5× na krok"
description: "Polecenie Zoom In mnoży bieżący poziom powiększenia o 1,5× i natychmiast kończy się, wyśrodkowane na środku widoku. Powiększa do 10 000×. Użyj kółka myszy, aby powiększyć w kierunku kursora."
keywords: [CAD powiększ, powiększenie widoku, polecenie powiększenia CAD, krok powiększenia 1,5x, kulmanlab]
group: navigate
order: 2
---

# Zoom In

Polecenie `Powiększ` mnoży bieżący poziom powiększenia o **1,5×** i natychmiast kończy się, wyśrodkowane na środku widoku. Powiększa w kierunku środka ekranu, a nie kursora, znacznie większym krokiem niż jedno kliknięcie kółkiem myszy.

## Powiększanie

Kliknij przycisk **Powiększ** na pasku narzędzi lub wpisz `Powiększ` w terminalu. Powiększenie jest stosowane natychmiast i polecenie kończy się — żadne kliknięcie na płótnie nie jest wymagane.

## Jak działa krok 1,5×

| Bieżące powiększenie | Po jednym Powiększ |
|---------------------|------------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6 667× | 10 000× (ograniczone) |

Poziom powiększenia jest zawsze wyświetlany w **prawym dolnym rogu** płótna obok etykiety `zoom`. Górny limit to **10 000×**; dalsze kroki nic nie robią, a wartość powiększenia zmienia kolor na czerwony, dopóki powiększenie nie oddali się od limitu.

## Powiększenie przez pasek narzędzi a kółko myszy

| | Przycisk Powiększ | Kółko myszy |
|---|--------------|-------------|
| Środek powiększenia | Środek widoku | Pozycja kursora |
| Rozmiar kroku | 1,5× na kliknięcie | ~1,03× na krok dla typowej myszy |
| Wymagana aktywacja | Nie | Nie — działa zawsze |
| Najlepsze do | Gruba nawigacja | Precyzyjne powiększenie skierowane na kursor |

## Skróty klawiaturowe

Dla tego polecenia nie ma skrótów klawiaturowych. Zamiast tego użyj kółka myszy — działa w dowolnym momencie bez aktywowania żadnego polecenia.

## Powiązane polecenia widoku

| Polecenie | Co robi |
|-----------|---------|
| [Zoom Out](../zoom-out/) | Dzieli powiększenie o 1,5× na krok |
| [Fit](../fit/) | Resetuje powiększenie, aby pokazać wszystkie elementy |
| [Pan](../pan/) | Przesuwa widok bez powiększania |
