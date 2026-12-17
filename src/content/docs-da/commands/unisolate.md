---
title: "Unisolate-kommandoen — vis alt, Isolate og Hide har gemt væk"
description: "Kommandoen Unisolate viser igen alle objekter, som Isolate og Hide har taget ud af syne."
keywords: ["unisolate CAD", "vis skjulte objekter", "afslut isolering", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

Kommandoen `AfslutIsolering` viser igen **alle objekter**, som [Isolate](../isolate/) og [Hide](../hide/) har taget ud af syne. Den kører straks, uden markering eller prompt, og terminalen fortæller, hvor mange objekter der blev vist igen.

## Brug

Skriv `AfslutIsolering`, eller vælg **Afslut objektisolering** på listen under isoleringstegnet på linjen. Punktet er nedtonet, mens intet er skjult.

## Bemærkninger

- At lukke tegningen gør det samme: skjulning gælder kun sessionen, så en genåbning af filen viser alligevel alt.
- Frosne lag berøres ikke. Se [LayerUnfreezeAll](../layer-unfreeze-all/) for dem.

---

*Relateret: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
