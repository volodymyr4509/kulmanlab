---
title: LeaderAdd-kommando — Tilføj en Pilespidsarm på en Multileader
description: LeaderAdd-kommandoen tilføjer en ny pilespidsarm på en eksisterende multileader. Den nye arm deler dogleg, tekst og al styling med den valgte leder. To klik — vælg lederen, placér den nye spids.
keywords: [CAD tilføj lederarm, leaderadd-kommando, tilføj pil til leder, multileader-arm, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

Kommandoen `HenvisningTilføj` tilføjer en ny pilespidsarm på en eksisterende multileader. Den nye arm peger fra lederens eksisterende dogleg til en ny pilespids, du klikker. Al styling — dogleg-position, tekst, pilespidstype og størrelse — arves fra den valgte leder.

## Tilføje en arm

1. Skriv `HenvisningTilføj` i terminalen eller klik på knappen **Tilføj henvisningsarm** i værktøjslinjen.
2. **Klik en eksisterende multileader** for at vælge den. Hvis præcis én multileader allerede er markeret, springes dette trin over.
3. **Klik den nye pilespids**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat. En forhåndsvisningslinje vises fra markøren til lederens dogleg.

Armen placeres, og kommandoen bliver på samme henvisning, så hvert nyt klik tilføjer endnu en arm til den. Tryk **Enter** eller **Space** for at afslutte, når mindst én arm er tilføjet, eller **Escape** når som helst. For at arbejde på en anden henvisning skal du køre kommandoen igen.

```
  Før:                            Efter:
  ◄── arm 1                      ◄── arm 1
       \                               \
        ●──── dogleg ──── tekst          ●──── dogleg ──── tekst
                                       /
                                  arm 2 ──►  (ny spids du klikkede)
```

## Koordinatindtastning for spidsen

I stedet for at klikke kan du indtaste en eksakt position:

1. Skriv X-værdien.
2. Tryk `,` — terminalen bekræfter, at X er låst.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Begynd at skrive X-koordinat |
| `,` | Lås X og gå til Y-indtastning |
| `Enter` | Bekræft indtastet koordinat og placér armen |
| `Enter` / `Space` | Afslut (når ingen indtastning er i gang) |
| `Escape` | Annullér og nulstil |

## Bemærkninger

- Kun **Multileader**-entiteter kan markeres — klik på noget andet logger blot, at der ikke blev fundet nogen henvisning.
- Den nye arm udgår fra den eksisterende dogleg; du vælger kun, hvor pilespidsen skal gå.
- Der er ingen grænse for, hvor mange arme en multileader kan have.

## Relaterede kommandoer

| Kommando | Hvad den gør |
|---------|-------------|
| [Leader](../leader/) | Opret en helt ny multileader fra bunden |
| [LeaderRemove](../leader-remove/) | Fjern en arm fra en multileader der har to eller flere |
