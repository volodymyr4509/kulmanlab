---
title: "Příkaz Hide — skryje objekty, které vyberete"
description: "Příkaz Hide skryje objekty, které vyberete, a vše ostatní ponechá, jak je, jen pro tuto relaci — nic se nesmaže, nezmění ani neuloží."
keywords: ["skrytí objektů CAD", "skrýt entity", "kulmanlab"]
group: layer
order: 7
---

# Hide

Příkaz `Hide` skryje **objekty, které vyberete**, a vše ostatní ponechá, jak je. Nic se nesmaže ani nezmění. Znovu je zobrazíte příkazem [Unisolate](../unisolate/).

## Použití

1. Napište `Hide`, nebo zvolte **Skrýt objekty** v seznamu pod značkou izolace na liště.
2. Klikněte na objekty, které chcete skrýt, nebo klikněte na dva rohy rámečku. Dalším kliknutím na vybraný objekt jej ze seznamu odeberete.
3. Stiskněte **Enter** nebo **Space**. Vybrané objekty zmizí a terminál oznámí, kolik jich bylo skryto.

Jsou-li při spuštění už nějaké objekty vybrané, příkaz se na nich provede hned.

## Co znamená skryté

Skryté objekty se nekreslí, nedají se ukázat ani vybrat, nepřichytává se k nim, netisknou se a neslouží jako hranice šrafování. Vynechává je i [Fit](../fit/) a oblast „vše“ v tiskovém okně.

## Jen pro tuto relaci

Skrytí se nikdy neukládá. Otevřením jiného výkresu nebo opětovným otevřením tohoto se zobrazí vše a [export](../export-manager/) obsahuje všechny objekty. Dokud je něco skryté, značka izolace na liště svítí barvou zvýraznění.

---

*Související: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
