---
title: PageManager-kommando — Rediger Papirstørrelse og Skala for Layout
description: PageManager-kommandoen åbner sideindstillingspanelet for et layout, hvor du kan ændre papirformat, orientering og tegneenhedsskala.
keywords: [page manager, layoutindstillinger, papirstørrelse, tegneskala, layout-rum, kulmanlab]
group: layouts
order: 3
---

# PageManager

Kommandoen `Sidestyring` åbner sideindstillingsdialogen for et layout, så du kan ændre papirformatet, orienteringen og skalaen mellem tegneenheder og papir.

## Åbne Page Manager

- Skriv `Sidestyring` i terminalen, **eller**
- Højreklik en layout-fane forneden (eller lærredet, mens du er på det layout) og vælg **Sideopsætning**.

## Indstillinger

| Indstilling | Beskrivelse |
|---------|-------------|
| **Layout** | Hvilket layout indstillingerne gælder for |
| **Sidestørrelse** | Standard arkstørrelse (A4, A3, A2, Letter osv.) |
| **Orientation** | Stående eller liggende |
| **Scale** | Hvordan tegneenheder afbildes på papiret: vælg fra listen, eller skriv din egen som så mange mm eller tommer = så mange enheder |

Klik **OK** eller tryk `Enter` for at anvende; **Annuller**, `Escape` eller et klik uden for vinduet lukker det uden ændringer.

Ændring af skalaen skalerer alle eksisterende visningsvinduer i layoutet proportionalt, så de bliver på samme sted på arket. Ændres kun sidestørrelsen, forbliver visningsvinduerne, som de er.

## Bemærkninger

- PageManager gælder kun papirlayouts. Kører du den fra modelrummet, åbner den på det første layout; vælg et andet i rækken **Layout**.
- Skift mellem Model og et layout afslutter den kommando, der kører, som Escape gør, fordi dens punkter hører til det rum, den startede i.
- For at tilføje et nyt layout, klik **+**-knappen i fanelinjen forneden.
- For at omdøbe eller slette et layout, højreklik dets fane.
- For at ændre rækkefølgen af layouts trækker du en fane langs fanebjælken og slipper den, hvor den skal sidde; Model forbliver først. Den nye rækkefølge gemmes, kan fortrydes og skrives til DXF.
