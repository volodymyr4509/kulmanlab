---
title: PageManager — Redigera pappersstorlek och skala för layout
description: PageManager-kommandot öppnar sidinställningspanelen för en layout, där du kan ändra pappersformat, orientering och ritningsenhetsskala.
keywords: [sidhanterare, layoutinställningar, pappersstorlek, ritningsskala, layoututrymme, kulmanlab]
group: layouts
order: 3
---

# PageManager

`Sidhanterare`-kommandot öppnar dialogrutan för sidinställningar för en layout, där du kan ändra pappersformatet, orienteringen och skalan mellan ritningsenheter och papper.

## Öppna Page Manager

- Skriv `Sidhanterare` i terminalen, **eller**
- Högerklicka på en layoutflik längst ner (eller på ritytan när du är på den layouten) och välj **Utskriftsformat**.

## Inställningar

| Inställning | Beskrivning |
|---------|-------------|
| **Layout** | Vilken layout inställningarna gäller |
| **Sidstorlek** | Standardarkstorlek (A4, A3, A2, Letter, etc.) |
| **Orientering** | Stående eller Liggande |
| **Skala** | Hur ritningsenheter mappas till papperet: välj i listan, eller skriv in en egen som så många mm eller tum = så många enheter |

Klicka **OK** eller tryck `Enter` för att tillämpa; **Avbryt**, `Escape` eller ett klick utanför fönstret stänger det utan ändringar.

Att ändra skalan skalar om alla befintliga visningsfönster i layouten proportionellt så att de ligger kvar på samma plats på arket. Att bara ändra sidstorleken lämnar visningsfönstren som de är.

## Anteckningar

- PageManager gäller endast för papperslayouter. Körs det från modellrymden öppnas det på den första layouten; välj en annan i raden **Layout**.
- Att växla mellan Model och ett layout avslutar kommandot som körs, på samma sätt som Escape, eftersom dess punkter hör till utrymmet där det startade.
- För att lägga till ett nytt layout, klicka på **+**-knappen i fliklisten längst ner.
- För att byta namn på eller ta bort ett layout, högerklicka på dess flik.
- För att ändra ordningen på layouter drar du en flik längs flikraden och släpper den där den ska sitta; Model står kvar först. Den nya ordningen sparas, kan ångras och skrivs till DXF.
