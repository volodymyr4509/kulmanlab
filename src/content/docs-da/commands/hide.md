---
title: "Hide-kommandoen — skjul de objekter, du vælger"
description: "Kommandoen Hide skjuler de objekter, du vælger, og lader alt andet være, kun for sessionen — intet slettes, ændres eller gemmes."
keywords: ["skjul objekter CAD", "skjul entiteter", "kulmanlab"]
group: layer
order: 7
---

# Hide

Kommandoen `SkjulObjekter` skjuler **de objekter, du vælger**, og lader alt andet være. Intet slettes eller ændres. Brug [Unisolate](../unisolate/) for at vise dem igen.

## Brug

1. Skriv `SkjulObjekter`, eller vælg **Skjul objekter** på listen under isoleringstegnet på linjen.
2. Klik på de objekter, der skal skjules, eller klik to hjørner af en boks. Klik på et valgt objekt igen for at tage det af listen.
3. Tryk **Enter** eller **Space**. De valgte objekter forsvinder, og terminalen fortæller, hvor mange der blev skjult.

Hvis objekter allerede er markeret, når du starter, kører kommandoen straks på dem.

## Hvad skjult betyder

Skjulte objekter tegnes ikke, kan ikke udpeges, markeres eller snappes til, udskrives ikke og bruges ikke som skraveringsgrænser. [Fit](../fit/) og udskriftsvinduets tilpas alt-område udelader dem også.

## Kun for sessionen

Skjulning gemmes aldrig. Åbner du en anden tegning, eller denne igen, vises alt, og [eksport](../export-manager/) omfatter alle objekter. Så længe noget er skjult, lyser isoleringstegnet på linjen i accentfarven.

---

*Relateret: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
