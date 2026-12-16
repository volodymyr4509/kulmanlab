---
title: "Hide-kommandoen — skjul objektene du velger"
description: "Hide-kommandoen skjuler objektene du velger og lar alt annet være som det er, bare for denne økten — ingenting slettes, endres eller lagres."
keywords: [skjul objekter CAD, skjul entiteter, kulmanlab]
group: layer
order: 7
---

# Hide

Kommandoen `SkjulObjekter` skjuler **objektene du velger**, og lar alt annet være som det er. Ingenting slettes eller endres. Bruk [Unisolate](../unisolate/) for å vise dem igjen.

## Bruk

1. Skriv `SkjulObjekter`, eller velg **Skjul objekter** fra listen under isoleringstegnet på linjen.
2. Klikk på objektene som skal skjules, eller klikk to hjørner av en boks. Klikk på et valgt objekt igjen for å fjerne det fra listen.
3. Trykk **Enter** eller **Space**. De valgte objektene forsvinner, og terminalen sier hvor mange som ble skjult.

Hvis objekter allerede er markert når du starter, kjøres kommandoen på dem med en gang.

## Hva skjult betyr

Skjulte objekter tegnes ikke, velges ikke, markeres ikke, festes ikke til, skrives ikke ut og brukes ikke som skraveringsgrenser. [Fit](../fit/) og utskriftsvinduets tilpass alt-område utelater dem også.

## Bare denne økten

Skjuling lagres aldri. Å åpne en annen tegning, eller å åpne denne på nytt, viser alt, og [eksport](../export-manager/) tar med hvert objekt. Så lenge noe er skjult, lyser isoleringstegnet på linjen i aksentfargen.

---

*Relatert: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
