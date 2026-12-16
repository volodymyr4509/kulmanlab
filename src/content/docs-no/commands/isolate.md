---
title: "Isolate-kommandoen — vis bare objektene du velger"
description: "Isolate-kommandoen skjuler alt i området du tegner i unntatt objektene du velger, bare for denne økten — ingenting slettes, endres eller lagres."
keywords: [isoler objekter CAD, skjul alt annet, fokuser på objekter, kulmanlab]
group: layer
order: 6
---

# Isolate

Kommandoen `IsolerObjekter` skjuler alt i området du tegner i **unntatt objektene du velger**, slik at du kan arbeide med én del av en travel tegning. Ingenting slettes eller endres. Bruk [Unisolate](../unisolate/) for å hente alt tilbake.

## Bruk

1. Skriv `IsolerObjekter`, eller velg **Isoler objekter** fra listen under isoleringstegnet på linjen (en firkant, en sirkel og en trekant).
2. Klikk på objektene som fortsatt skal vises, eller klikk to hjørner av en boks. Klikk på et valgt objekt igjen for å fjerne det fra listen.
3. Trykk **Enter** eller **Space**. Alt annet forsvinner.

Hvis objekter allerede er markert når du starter, kjøres kommandoen på dem med en gang. Er ingenting valgt, melder Enter at ingen objekter er markert.

## Hva skjult betyr

Skjulte objekter tegnes ikke, velges ikke, markeres ikke, festes ikke til, skrives ikke ut og brukes ikke som skraveringsgrenser. [Fit](../fit/) og utskriftsvinduets tilpass alt-område utelater dem også, slik at en isolert del fyller visningen og siden.

## Bare denne økten

Skjuling lagres aldri. Å åpne en annen tegning, eller å åpne denne på nytt, viser alt, og [eksport](../export-manager/) tar med hvert objekt. Så lenge noe er skjult, lyser isoleringstegnet på linjen i aksentfargen.

## Merknader

- Den virker på området du tegner i: Modell, eller gjeldende oppsett.
- For å skjule objektene du velger i stedet, se [Hide](../hide/). For å arbeide med lag i stedet for objekter, se [LayerIsolate](../layer-isolate/).

---

*Relatert: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
