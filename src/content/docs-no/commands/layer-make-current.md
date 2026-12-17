---
title: LayerMakeCurrent — Sett en Entitets Lag som Gjeldende
description: LayerMakeCurrent-kommandoen setter gjeldende tegnelag til å samsvare med laget til en klikket entitet.
keywords: [lag gjeldende, sett gjeldende lag CAD, kulmanlab lagadministrasjon]
group: layer
order: 2
---

# LayerMakeCurrent

Kommandoen `LagGjørGjeldende` setter **gjeldende tegnelag** til uansett hvilket lag den klikkede entiteten tilhører. Nye entiteter tegnes deretter automatisk på det laget.

## Bruk

1. Skriv `LagGjørGjeldende` i terminalen eller klikk på knappen **Gjør lag gjeldende** (ikon med lagstabel med hake) i Layer-panelet.
2. **Klikk en hvilken som helst entitet** på lerretet.
3. Gjeldende lag oppdateres til å samsvare med den entitetens lag. Kommandoen avsluttes umiddelbart.

Hvis du allerede har markert objekter og alle ligger på ett lag, gjør kommandoen det laget gjeldende med en gang, uten klikk.

## Oppførselsdetaljer

- Hvis du klikker på et tomt lerret (ingen entitet treffes), viser terminalen `Fant ikke noe objekt`, og kommandoen forblir aktiv slik at du kan prøve igjen.
- Kun gjeldende lag-innstillingen endres — ingen entiteter endres.
- Det oppdaterte laget gjenspeiles i lagvelgeren i verktøylinjen.
