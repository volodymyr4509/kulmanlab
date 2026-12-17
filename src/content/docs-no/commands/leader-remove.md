---
title: "LeaderRemove-kommando — Fjern en Pilspissarm fra en Multileader"
description: "LeaderRemove-kommandoen fjerner én pilspissarm fra en multileader som har to eller flere. Hold markøren nær armen du vil fjerne — den nærmeste armen uthevet. Doglegen, teksten og de resterende armene bevares."
keywords: [CAD fjern lederarm, leaderremove-kommando, fjern pil fra leder, slett multileader-arm, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Kommandoen `HenvisningFjern` fjerner én pilspissarm fra en eksisterende multileader. Tekstetiketten, doglegen og alle gjenværende armer bevares — kun den valgte armen slettes. En multileader med kun én arm kan ikke få armen sin fjernet.

## Fjerne en arm

1. Skriv `HenvisningFjern` i terminalen eller klikk på **Fjern henvisningsarm**-knappen i verktøylinjen.
2. **Klikk en multileader** som har to eller flere armer (hoppes over hvis nøyaktig én slik henvisning allerede er markert). Hvis den klikkede lederen kun har én arm, viser terminalen en feilmelding og venter på en gyldig markering.
3. **Flytt markøren nær armen** du vil fjerne — den nærmeste armen uthevet med en markør.
4. **Klikk** for å fjerne den armen.

Armen fjernes og kommandoen blir stående på samme leder, så du kan fjerne flere av armene. Den avsluttes av seg selv når én arm er igjen; trykk **Enter**, **Space** eller **Escape** for å avslutte tidligere. For å jobbe med en annen leder kjører du kommandoen på nytt.

```
  Før:                      Etter:
  ◄── arm 1                 ◄── arm 1
       \                          \
        ●──── dogleg ──── tekst     ●──── dogleg ──── tekst
       /
  arm 2 ──►  ← denne armen fjernet
```

## Hvordan den nærmeste armen avgjøres

Kommandoen måler avstanden fra markøren til hver arm — det rette segmentet fra spissen til doglegen. Armen med minst avstand merkes ved spissen og fjernes ved klikk.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Avslutt fjerning av armer |
| `Escape` | Avbryt og tilbakestill |

## Merknader

- En leder med **kun én arm** er beskyttet — du må legge til en arm først før du kan fjerne én.
- Dogleg-posisjonen og tekstinnholdet bevares alltid uansett hvilken arm som fjernes.

## Relaterte kommandoer

| Kommando | Hva den gjør |
|---------|-------------|
| [Leader](../leader/) | Opprett en ny multileader fra bunnen av |
| [LeaderAdd](../leader-add/) | Legg til en arm på en eksisterende multileader |
