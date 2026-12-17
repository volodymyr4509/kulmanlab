---
title: "Kommandot Isolate — visa bara de objekt du väljer"
description: "Kommandot Isolate döljer allt i det utrymme du ritar i utom de objekt du väljer, bara under sessionen — ingenting tas bort, ändras eller sparas."
keywords: ["isolera objekt CAD", "dölj allt annat", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Kommandot `IsoleraObjekt` döljer allt i det utrymme du ritar i **utom de objekt du väljer**, så att du kan arbeta med en del av en fullsatt ritning. Ingenting tas bort eller ändras. Använd [Unisolate](../unisolate/) för att få tillbaka allt.

## Användning

1. Skriv `IsoleraObjekt`, eller välj **Isolera objekt** i listan under isoleringstecknet i fältet (en kvadrat, en cirkel och en triangel).
2. Klicka på de objekt som ska fortsätta visas, eller klicka på två hörn av en ruta. Klicka på ett valt objekt igen för att ta bort det från listan.
3. Tryck **Enter** eller **Space**. Allt annat försvinner.

Om objekt redan är markerade när du startar körs kommandot direkt på dem. Utan något valt meddelar Enter att inga objekt är markerade.

## Vad dolt innebär

Dolda objekt ritas inte, kan inte väljas, markeras eller fästas mot, skrivs inte ut och används inte som skrafferingsgränser. [Fit](../fit/) och utskriftsfönstrets anpassa-allt-område utelämnar dem också, så en isolerad del fyller vyn och sidan.

## Bara under sessionen

Döljningen sparas aldrig. Att öppna en annan ritning, eller öppna den här igen, visar allt, och [export](../export-manager/) tar med alla objekt. Så länge något är dolt lyser isoleringstecknet i fältet i accentfärgen.

## Anmärkningar

- Kommandot verkar i det utrymme du ritar i: Modell eller aktuell layout.
- För att i stället dölja de objekt du väljer, se [Hide](../hide/). För att arbeta med lager i stället för objekt, se [LayerIsolate](../layer-isolate/).

---

*Relaterat: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
