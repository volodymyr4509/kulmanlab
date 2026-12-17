---
title: "Kommandot Hide — dölj de objekt du väljer"
description: "Kommandot Hide döljer de objekt du väljer och lämnar allt annat som det är, bara under sessionen — ingenting tas bort, ändras eller sparas."
keywords: ["dölja objekt CAD", "dölj entiteter", "kulmanlab"]
group: layer
order: 7
---

# Hide

Kommandot `DöljObjekt` döljer de **objekt du väljer** och lämnar allt annat som det är. Ingenting tas bort eller ändras. Använd [Unisolate](../unisolate/) för att visa dem igen.

## Användning

1. Skriv `DöljObjekt`, eller välj **Dölj objekt** i listan under isoleringstecknet i fältet.
2. Klicka på objekten som ska döljas, eller klicka på två hörn av en ruta. Klicka på ett valt objekt igen för att ta bort det från listan.
3. Tryck **Enter** eller **Space**. De valda objekten försvinner, och terminalen anger hur många som dolts.

Om objekt redan är markerade när du startar körs kommandot direkt på dem.

## Vad dolt innebär

Dolda objekt ritas inte, kan inte väljas, markeras eller fästas mot, skrivs inte ut och används inte som skrafferingsgränser. [Fit](../fit/) och utskriftsfönstrets anpassa-allt-område utelämnar dem också.

## Bara under sessionen

Döljningen sparas aldrig. Att öppna en annan ritning, eller öppna den här igen, visar allt, och [export](../export-manager/) tar med alla objekt. Så länge något är dolt lyser isoleringstecknet i fältet i accentfärgen.

---

*Relaterat: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
