---
title: "LeaderRemove-kommando — Fjern en Pilespidsarm fra en Multileader"
description: "LeaderRemove-kommandoen fjerner én pilespidsarm fra en multileader der har to eller flere. Hold markøren nær armen du vil fjerne — den nærmeste arm fremhæves. Doglegen, teksten og de resterende arme bevares."
keywords: [CAD fjern lederarm, leaderremove-kommando, fjern pil fra leder, slet multileader-arm, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Kommandoen `HenvisningFjern` fjerner én pilespidsarm fra en eksisterende multileader. Tekstetiketten, doglegen og alle resterende arme bevares — kun den valgte arm slettes. En multileader med kun én arm kan ikke få sin arm fjernet.

## Fjerne en arm

1. Skriv `HenvisningFjern` i terminalen eller klik på knappen **Fjern henvisningsarm** i værktøjslinjen.
2. **Klik en multileader**, der har to eller flere arme (springes over, hvis præcis én sådan leder allerede er markeret). Hvis den klikkede leder kun har én arm, viser terminalen en fejl og venter på en gyldig markering.
3. **Flyt markøren nær den arm**, du vil fjerne — den nærmeste arm fremhæves med en markør.
4. **Klik** for at fjerne den arm.

Armen fjernes, og kommandoen bliver på samme henvisning, så du kan fjerne flere af dens arme. Den slutter selv, når der er én arm tilbage; tryk **Enter**, **Space** eller **Escape** for at afslutte før. For at arbejde på en anden henvisning skal du køre kommandoen igen.

```
  Før:                      Efter:
  ◄── arm 1                 ◄── arm 1
       \                          \
        ●──── dogleg ──── tekst     ●──── dogleg ──── tekst
       /
  arm 2 ──►  ← denne arm fjernet
```

## Hvordan den nærmeste arm bestemmes

Kommandoen måler afstanden fra markøren til hver arm — det lige segment fra dens spids til doglegen. Armen med den mindste afstand markeres ved spidsen og vil blive fjernet ved klik.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `Enter` / `Space` | Afslut fjernelse af arme |
| `Escape` | Annullér og nulstil |

## Bemærkninger

- En leder med **kun én arm** er beskyttet — du skal tilføje en arm først, før du kan fjerne én.
- Dogleg-positionen og tekstindholdet bevares altid uanset hvilken arm der fjernes.

## Relaterede kommandoer

| Kommando | Hvad den gør |
|---------|-------------|
| [Leader](../leader/) | Opret en ny multileader fra bunden |
| [LeaderAdd](../leader-add/) | Tilføj en arm på en eksisterende multileader |
