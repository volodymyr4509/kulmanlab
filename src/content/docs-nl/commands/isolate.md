---
title: "Isolate-commando — toon alleen de objecten die u kiest"
description: "Het Isolate-commando verbergt alles in de ruimte waarin u tekent behalve de objecten die u kiest, alleen voor deze sessie — er wordt niets verwijderd, gewijzigd of opgeslagen."
keywords: [objecten isoleren CAD, al het andere verbergen, focus op objecten, kulmanlab]
group: layer
order: 6
---

# Isolate

Het `ObjectenIsoleren`-commando verbergt alles in de ruimte waarin u tekent **behalve de objecten die u kiest**, zodat u aan één deel van een drukke tekening kunt werken. Er wordt niets verwijderd of gewijzigd. Gebruik [Unisolate](../unisolate/) om alles terug te halen.

## Gebruik

1. Typ `ObjectenIsoleren`, of kies **Objecten isoleren** in de lijst onder het isolatieteken op de balk (een vierkant, een cirkel en een driehoek).
2. Klik op de objecten die zichtbaar moeten blijven, of klik op twee hoeken van een kader. Klik nogmaals op een gekozen object om het uit de lijst te halen.
3. Druk op **Enter** of **Space**. Al het andere verdwijnt.

Als er bij het starten al objecten geselecteerd zijn, wordt het commando er meteen op uitgevoerd. Is er niets gekozen, dan meldt Enter dat er geen objecten geselecteerd zijn.

## Wat verborgen betekent

Verborgen objecten worden niet getekend, gekozen, geselecteerd, als snappunt gebruikt, afgedrukt of als arceringsgrens gebruikt. [Fit](../fit/) en het alles-passend-gebied van het afdrukvenster laten ze ook weg, zodat een geïsoleerd deel het beeld en de pagina vult.

## Alleen deze sessie

Verbergen wordt nooit opgeslagen. Een andere tekening openen, of deze opnieuw openen, toont alles, en de [export](../export-manager/) bevat elk object. Zolang er iets verborgen is, licht het isolatieteken op de balk op in de accentkleur.

## Opmerkingen

- Het werkt op de ruimte waarin u tekent: Model, of de huidige lay-out.
- Zie [Hide](../hide/) om juist de gekozen objecten te verbergen. Zie [LayerIsolate](../layer-isolate/) om met lagen in plaats van objecten te werken.

---

*Gerelateerd: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
