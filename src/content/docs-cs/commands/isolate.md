---
title: "Příkaz Isolate — zobrazí jen objekty, které vyberete"
description: "Příkaz Isolate skryje v prostoru, ve kterém kreslíte, vše kromě objektů, které vyberete, a to jen pro tuto relaci — nic se nesmaže, nezmění ani neuloží."
keywords: ["izolace objektů CAD", "skrýt vše ostatní", "soustředění na objekty", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Příkaz `Isolate` skryje v prostoru, ve kterém kreslíte, vše **kromě objektů, které vyberete**, takže můžete pracovat na jedné části zaplněného výkresu. Nic se nesmaže ani nezmění. Vše vrátíte příkazem [Unisolate](../unisolate/).

## Použití

1. Napište `Isolate`, nebo zvolte **Izolovat objekty** v seznamu pod značkou izolace na liště (čtverec, kruh a trojúhelník).
2. Klikněte na objekty, které mají zůstat zobrazené, nebo klikněte na dva rohy rámečku. Dalším kliknutím na vybraný objekt jej ze seznamu odeberete.
3. Stiskněte **Enter** nebo **Space**. Všechno ostatní zmizí.

Jsou-li při spuštění už nějaké objekty vybrané, příkaz se na nich provede hned. Není-li vybráno nic, Enter oznámí, že nejsou vybrány žádné objekty.

## Co znamená skryté

Skryté objekty se nekreslí, nedají se ukázat ani vybrat, nepřichytává se k nim, netisknou se a neslouží jako hranice šrafování. Vynechává je i [Fit](../fit/) a oblast „vše“ v tiskovém okně, takže izolovaná část vyplní pohled i stránku.

## Jen pro tuto relaci

Skrytí se nikdy neukládá. Otevřením jiného výkresu nebo opětovným otevřením tohoto se zobrazí vše a [export](../export-manager/) obsahuje všechny objekty. Dokud je něco skryté, značka izolace na liště svítí barvou zvýraznění.

## Poznámky

- Funguje v prostoru, ve kterém kreslíte: Model nebo aktuální rozvržení.
- Chcete-li místo toho skrýt vybrané objekty, viz [Hide](../hide/). Pro práci s hladinami místo objektů viz [LayerIsolate](../layer-isolate/).

---

*Související: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
