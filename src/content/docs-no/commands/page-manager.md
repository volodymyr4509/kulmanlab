---
title: PageManager-kommando — Rediger Papirstørrelse og Skala for Layout
description: PageManager-kommandoen åpner sideinnstillingspanelet for et layout, der du kan endre papirformat, orientering og tegneenhetsskala.
keywords: [page manager, layoutinnstillinger, papirstørrelse, tegneskala, layout-rom, kulmanlab]
group: layouts
order: 3
---

# PageManager

Kommandoen `Sidebehandler` åpner sideinnstillingsdialogen for et layout, slik at du kan endre papirformatet, orienteringen og skalaen mellom tegneenheter og papir.

## Åpne Page Manager

- Skriv `Sidebehandler` i terminalen, **eller**
- Høyreklikk en layout-fane nederst og velg **Page Manager**.

## Innstillinger

| Innstilling | Beskrivelse |
|---------|-------------|
| **Oppsett** | Hvilket layout innstillingene gjelder for |
| **Papirformat** | Standard arkstørrelse (A4, A3, A2, Letter osv.) |
| **Orientering** | Stående eller liggende |
| **Skala** | Hvordan tegneenheter tilordnes papiret: velg fra listen, eller skriv din egen som så mange mm eller tommer = så mange enheter |

Å endre papirstørrelsen eller skalaen skalerer alle eksisterende viewporter i layoutet proporsjonalt slik at posisjonene deres forblir korrekte.

## Merknader

- PageManager gjelder kun papirlayouter. Den er ikke tilgjengelig i modellrommet.
- Å bytte mellom Model og et layout avslutter kommandoen som kjører, slik Escape gjør, fordi punktene dens hører til rommet den startet i.
- For å legge til et nytt layout, klikk **+**-knappen i fanelinjen nederst.
- For å gi nytt navn til eller slette et layout, høyreklikk fanen.
- For å endre rekkefølgen på layouter drar du en fane langs fanelinjen og slipper den der den skal stå; Model forblir først. Den nye rekkefølgen lagres, kan angres og skrives til DXF.
