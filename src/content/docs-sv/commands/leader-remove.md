---
title: "LeaderRemove-kommandot — Ta bort en pilspetsarm från en multileader"
description: "LeaderRemove-kommandot tar bort en pilspetsarm från en multileader som har två eller fler. Håll muspekaren nära armen som ska tas bort — den närmaste armen markeras. Dogleg, text och återstående armar bevaras."
keywords: [CAD ta bort leader-arm, leaderremove-kommando, ta bort pil från leader, ta bort multileader-arm, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

`TaBortHänvisningsarm`-kommandot tar bort en pilspetsarm från en befintlig multileader. Textetiketten, dogleg-punkten och alla återstående armar bevaras — endast den valda armen tas bort. En multileader med endast en arm kan inte få sin arm borttagen.

## Ta bort en arm

1. Skriv `TaBortHänvisningsarm` i terminalen eller klicka på verktygsfältsknappen **Ta bort hänvisningsarm**.
2. **Klicka på en multileader** som har två eller fler armar (hoppas över om exakt en sådan leader redan är markerad). Om den klickade leadern bara har en arm visar terminalen ett felmeddelande och väntar på ett giltigt val.
3. **Flytta markören nära armen** du vill ta bort — den närmaste armen markeras med en indikator.
4. **Klicka** för att ta bort den armen.

Armen tas bort och kommandot stannar på samma hänvisning, så du kan ta bort fler av dess armar. Det avslutas av sig självt när en arm återstår; tryck **Enter**, **Space** eller **Escape** för att avsluta tidigare. Kör kommandot igen för att arbeta med en annan hänvisning.

```
  Före:                     Efter:
  ◄── arm 1                 ◄── arm 1
       \                          \
        ●──── dogleg ──── text     ●──── dogleg ──── text
       /
  arm 2 ──►  ← denna arm borttagen
```

## Hur den närmaste armen bestäms

Kommandot mäter avståndet från markören till varje arm — det raka segmentet från spetsen till dogleg-punkten. Armen med det minsta avståndet markeras vid spetsen och tas bort vid klick.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `Enter` / `Space` | Avsluta borttagning av armar |
| `Escape` | Avbryt och återställ |

## Anteckningar

- En leader med **endast en arm** är skyddad — du måste lägga till en arm först innan du kan ta bort någon.
- Dogleg-positionen och textinnehållet bevaras alltid oavsett vilken arm som tas bort.

## Relaterade kommandon

| Kommando | Vad det gör |
|---------|-------------|
| [Leader](../leader/) | Skapa en ny multileader från grunden |
| [LeaderAdd](../leader-add/) | Lägg till en arm på en befintlig multileader |
