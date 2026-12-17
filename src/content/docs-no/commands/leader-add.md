---
title: LeaderAdd-kommando — Legg til en Pilspissarm på en Multileader
description: LeaderAdd-kommandoen legger til en ny pilspissarm på en eksisterende multileader. Den nye armen deler dogleg, tekst og all styling med den valgte lederen. To klikk — velg lederen, plasser den nye spissen.
keywords: [CAD legg til lederarm, leaderadd-kommando, legg til pil på leder, multileader-arm, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

Kommandoen `HenvisningLeggTil` legger til en ny pilspissarm på en eksisterende multileader. Den nye armen peker fra lederens eksisterende dogleg til en ny pilspiss du klikker. All styling — dogleg-posisjon, tekst, pilspisstype og størrelse — arves fra den valgte lederen.

## Legge til en arm

1. Skriv `HenvisningLeggTil` i terminalen eller klikk på **Legg til henvisningsarm**-knappen i verktøylinjen.
2. **Klikk en eksisterende multileader** for å velge den. Hvis nøyaktig én multileader allerede er markert, hoppes dette trinnet over.
3. **Klikk den nye pilspissen**, eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat. En forhåndsvisningslinje vises fra markøren til lederens dogleg.

Armen plasseres og kommandoen blir stående på samme leder, så hvert nye klikk legger til enda en arm på den. Trykk **Enter** eller **Space** for å avslutte når minst én arm er lagt til, eller **Escape** når som helst. For å jobbe med en annen leder kjører du kommandoen på nytt.

```
  Før:                            Etter:
  ◄── arm 1                      ◄── arm 1
       \                               \
        ●──── dogleg ──── tekst          ●──── dogleg ──── tekst
                                       /
                                  arm 2 ──►  (ny spiss du klikket)
```

## Koordinatinntasting for spissen

I stedet for å klikke kan du skrive inn en eksakt posisjon:

1. Skriv X-verdien.
2. Trykk `,` — terminalen bekrefter at X er låst.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Begynn å skrive X-koordinat |
| `,` | Lås X og gå til Y-inntasting |
| `Enter` | Bekreft inntastet koordinat og plasser armen |
| `Enter` / `Space` | Avslutt (når ingen inntasting pågår) |
| `Escape` | Avbryt og tilbakestill |

## Merknader

- Kun **Multileader**-entiteter kan markeres — å klikke noe annet logger bare at ingen henvisning ble funnet.
- Den nye armen starter ved den eksisterende doglegen; du velger kun hvor pilspissen skal gå.
- Det er ingen grense for hvor mange armer en multileader kan ha.

## Relaterte kommandoer

| Kommando | Hva den gjør |
|---------|-------------|
| [Leader](../leader/) | Opprett en helt ny multileader fra bunnen av |
| [LeaderRemove](../leader-remove/) | Fjern en arm fra en multileader som har to eller flere |
