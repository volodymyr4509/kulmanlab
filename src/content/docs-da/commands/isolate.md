---
title: "Isolate-kommandoen — vis kun de objekter, du vælger"
description: "Kommandoen Isolate skjuler alt i det rum, du tegner i, undtagen de objekter, du vælger, kun for sessionen — intet slettes, ændres eller gemmes."
keywords: ["isolér objekter CAD", "skjul alt andet", "fokus på objekter", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Kommandoen `IsolerObjekter` skjuler alt i det rum, du tegner i, **undtagen de objekter, du vælger**, så du kan arbejde på én del af en travl tegning. Intet slettes eller ændres. Brug [Unisolate](../unisolate/) for at få det hele tilbage.

## Brug

1. Skriv `IsolerObjekter`, eller vælg **Isoler objekter** på listen under isoleringstegnet på linjen (et kvadrat, en cirkel og en trekant).
2. Klik på de objekter, der skal forblive vist, eller klik to hjørner af en boks. Klik på et valgt objekt igen for at tage det af listen.
3. Tryk **Enter** eller **Space**. Alt andet forsvinder.

Hvis objekter allerede er markeret, når du starter, kører kommandoen straks på dem. Er intet valgt, melder Enter, at ingen objekter er markeret.

## Hvad skjult betyder

Skjulte objekter tegnes ikke, kan ikke udpeges, markeres eller snappes til, udskrives ikke og bruges ikke som skraveringsgrænser. [Fit](../fit/) og udskriftsvinduets tilpas alt-område udelader dem også, så en isoleret del fylder visningen og siden.

## Kun for sessionen

Skjulning gemmes aldrig. Åbner du en anden tegning, eller denne igen, vises alt, og [eksport](../export-manager/) omfatter alle objekter. Så længe noget er skjult, lyser isoleringstegnet på linjen i accentfarven.

## Bemærkninger

- Det virker i det rum, du tegner i: Model eller det aktuelle layout.
- Vil du i stedet skjule de objekter, du vælger, så se [Hide](../hide/). Vil du arbejde med lag frem for objekter, så se [LayerIsolate](../layer-isolate/).

---

*Relateret: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
