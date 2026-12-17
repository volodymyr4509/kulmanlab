---
title: Hatch Manager-kommando — Bla gjennom og last opp .pat-mønstre
description: Hatch Manager-kommandoen åpner en dialog for å bla gjennom hatch-mønstre med en live swatch-forhåndsvisning, og for å laste opp dine egne .pat-mønsterfiler. Opplastede mønstre lagres i nettleseren og overskygger innebygde mønstre med samme navn.
keywords: [hatch manager, tilpasset hatch-mønster CAD, last opp pat-fil, acad.pat, hatch-mønsterbibliotek, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Kommandoen `Skraveringsbehandler` åpner en dialog for å bla gjennom hatch-mønstre med en live swatch-forhåndsvisning, og for å laste opp dine egne `.pat`-mønsterfiler til bruk med [Hatch](../hatch/).

## Åpne Hatch Manager

Skriv `Skraveringsbehandler` i terminalen, eller klikk **Skraveringsbehandler** nederst i mønstervelgeren. Dette er atskilt fra mønstervelgeren som åpnes når du klikker på **Pattern**-chipen til en hatch — velgeren velger et mønster for én hatch, Hatch Manager er der du legger til eller fjerner `.pat`-filer.

## Mønstergrupper

| Gruppe | Innhold |
|--------|---------|
| **User** | Mønstre du har lagt til fra `.pat`-filer, listet etter navn (vises først etter at du har lagt til ett) |
| **Standard** | `SOLID` pluss denne tegningens egen mønstertabell — hver ny tegning starter med det samme innebygde biblioteket, akkurat som lagene og linjetypene dens |

Klikk på et hvilket som helst mønster i listen (eller bruk `↑`/`↓`) for å forhåndsvise det til høyre — en swatch tegnet med samme kode som lerretet fylles med, så det er nøyaktig det tegningen vil vise, pluss navn, beskrivelse og linjeantall for mønsteret.

## Laste opp en tilpasset mønsterfil

1. Klikk på **Legg til .pat-fil** i bunnteksten på dialogen.
2. Velg en `.pat`-fil — det vanlige hatch-mønsterformatet. En enkelt fil definerer ofte mange navngitte mønstre samtidig; de vises alle som separate oppføringer i gruppen **User**, listet etter navn. Selve filen tas ikke vare på.
3. Mønstrene lagres permanent i nettleseren (IndexedDB) og lastes automatisk inn på nytt neste gang du åpner KulmanLab CAD.

Å laste opp en fil som definerer et mønster med samme navn som et innebygd, **overskygger** standarden — dette er den støttede måten å få autoritative mønsterdefinisjoner på: last opp en ekte `acad.pat`, og versjonene dens av ANSI31 og de andre standardnavnene overtar fra KulmanLabs egne tilnærminger.

Hvis en tegning refererer til et mønsternavn som ikke finnes i biblioteket ditt — importert fra en DXF som brukte et mønster fra en `acad.pat` du ikke har lastet opp — gjengis hatchen likevel, med `ANSI31` som erstatning, i stedet for å falle tilbake til en flat, mønsterløs fylling.

## Fjerne et mønster

Klikk på **×** ved siden av et mønster i **User**-gruppen for å fjerne det. Hvert mønster fjernes for seg. Enhver skravering som bruker det, faller tilbake til `ANSI31`, med mindre tegningen har et innebygd mønster med samme navn. Innebygde **Standard**-mønstre kan ikke fjernes.

## Tastaturreferanse

| Tast | Handling |
|------|----------|
| `↑` / `↓` | Flytt valget opp eller ned i mønsterlisten |
| `Escape` | Lukk Hatch Manager |

## Relaterte kommandoer

- [Hatch](../hatch/) — fyller et klikket område med mønsteret sist valgt i mønstervelgeren
- [Font Manager](../font-manager/) — samme opplastings-/blaingsmønster, for tilpassede skrifttyper i stedet for hatch-mønstre
