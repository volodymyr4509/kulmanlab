---
title: "Kommandot Unisolate — visa allt som Isolate och Hide lagt undan"
description: "Kommandot Unisolate visar igen alla objekt som Isolate och Hide tagit bort ur sikte."
keywords: ["Unisolate CAD", "visa dolda objekt", "avsluta isolering", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

Kommandot `AvslutaIsolering` visar igen **alla objekt** som [Isolate](../isolate/) och [Hide](../hide/) tagit bort ur sikte. Det körs direkt, utan markering eller fråga, och terminalen anger hur många objekt som visas igen.

## Användning

Skriv `AvslutaIsolering`, eller välj **Avsluta objektisolering** i listan under isoleringstecknet i fältet. Alternativet är nedtonat när inget är dolt.

## Anmärkningar

- Att stänga ritningen ger samma resultat: döljningen varar bara under sessionen, så när en fil öppnas igen visas allt ändå.
- Det påverkar inte frysta lager. För dem, se [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Relaterat: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
