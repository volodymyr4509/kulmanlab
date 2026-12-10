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
- Högerklicka på en layoutflik längst ner och välj **Page Manager**.

## Inställningar

| Inställning | Beskrivning |
|---------|-------------|
| **Layout** | Vilken layout inställningarna gäller |
| **Sidstorlek** | Standardarkstorlek (A4, A3, A2, Letter, etc.) |
| **Orientering** | Stående eller Liggande |
| **Skala** | Hur ritningsenheter mappas till papperet: välj i listan, eller skriv in en egen som så många mm eller tum = så många enheter |

Att ändra pappersstorleken eller skalan skalar om alla befintliga viewportar i layoutet proportionellt så att deras positioner förblir korrekta.

## Anteckningar

- PageManager gäller endast för papperslayouter. Det är inte tillgängligt i modellutrymme.
- Att växla mellan Model och ett layout avslutar kommandot som körs, på samma sätt som Escape, eftersom dess punkter hör till utrymmet där det startade.
- För att lägga till ett nytt layout, klicka på **+**-knappen i fliklisten längst ner.
- För att byta namn på eller ta bort ett layout, högerklicka på dess flik.
- För att ändra ordningen på layouter drar du en flik längs flikraden och släpper den där den ska sitta; Model står kvar först. Den nya ordningen sparas, kan ångras och skrivs till DXF.
