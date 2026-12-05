---
title: "Příkaz Stretch — posuňte část tvaru a zbytek nechte na místě"
description: "Příkaz Stretch posune ty body vybraných objektů, které leží uvnitř výběrového okna, a ostatní ponechá, takže úsečka, polylinie, obdélník, oblouk, spline nebo šrafa změní tvar."
keywords: ["CAD příkaz protažení", "protažení objektů CAD", "protínající okno protažení", "protažení vrcholů polylinie", "rozšíření obdélníku CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Příkaz `Protáhnout` posune ty body vybraných objektů, které leží **uvnitř okna, jímž jste je vybrali**, a zbytek ponechá na místě. Použijte ho k prodloužení části, rozšíření obdélníku nebo posunutí jednoho konce výkresu bez překreslování.

## Protahování objektů

1. Napište `Protáhnout` (nebo jen `s`) do terminálu, nebo zvolte **Stretch** v rozbalovací nabídce panelu Edit.
2. **Vyberte oknem taženým doleva** (protínající výběr) kolem bodů, které chcete posunout. Můžete přidat další okna; potvrďte klávesou **Enter** nebo **Space**.
3. **Klikněte na základní bod**, nebo napište `X,Y` a stiskněte **Enter**.
4. **Klikněte na cíl**. Body uvnitř oken se posunou o vzdálenost od základního bodu k cíli a náhled ukazuje výsledek ještě před kliknutím.

Objekt, který leží celý uvnitř okna, se posune jako celek, stejně jako při [Move](../move/). Totéž platí pro objekt vybraný kliknutím. Chcete-li změnit tvar, musí okno zabrat některé jeho body a jiné nechat venku.

## Nejdřív výběr

Pokud vyberete objekty oknem nebo lasem a potom spustíte `Protáhnout`, příkaz tyto oblasti použije a přejde rovnou k základnímu bodu. Pokud výběr obsahuje něco, co nevysvětluje žádné okno ani kliknutí — po Select All nebo po úpravě — výběr se zruší a budete vyzváni k novému výběru.

## Co se posune

| Objekt | Co Stretch udělá |
|--------|-------------------|
| [Line](../line/) | Posune každý konec, který je uvnitř |
| [Polyline](../polyline/) a [Rectangle](../rectangle/) | Posune vrcholy uvnitř; obloukové segmenty si zachovají vyklenutí, takže segment mezi posunutým a neposunutým vrcholem změní tvar |
| [Arc](../arc/) a eliptické oblouky | Je-li uvnitř jeden konec, posune ho a zachová úhel, o který se oblouk otáčí; jsou-li uvnitř oba, posune celý oblouk. Eliptický oblouk si zachová i směr a poměr svých os |
| Spline | Posune proložené body uvnitř, nebo řídicí body, pokud spline žádné proložené body nemá |
| Plné výplně | Posune rohy uvnitř |
| [Hatch](../hatch/) | Posune rohy hranice uvnitř, nebo sleduje tvary protahované spolu s ní — viz níže |
| [Circle](../circle/) a celá [Ellipse](../ellipse/) | Posunou se celé, když je uvnitř střed |
| [Text](../text/), [Point](../point/) a reference bloků | Posunou se celé, když je uvnitř vkládací bod |
| [Lineární](../dim-linear/) a [šikmé](../dim-aligned/) kóty | Posunou měřené body uvnitř a ukážou novou hodnotu. Kótovací čára se posune, když je uvnitř jeden z jejích konců. Text ponechaný mimo okno si drží místo vůči středu čáry |
| Kóty [poloměru](../dim-radius/), [průměru](../dim-diameter/) a [úhlu](../dim-angular/) | Posunou každý ze svých definičních bodů a text, pokud jsou uvnitř, a znovu změří |
| [Leaders](../leader/) | Posune hroty šipek uvnitř. Text a jeho praporek se posouvají společně, když je uvnitř kterýkoli z nich |

## Protažení šrafy spolu s jejími tvary

Vyberte šrafu společně s objekty, které tvoří její hranici, a její hrany je budou sledovat:

- Hrana ležící na protahovaném objektu tento objekt sleduje. Dvě takové hrany se setkají tam, kde se jejich objekty nyní protínají.
- Hrana, jejíž objekt zůstal na místě, se neohýbá: roh se posune po něm, takže strana na kružnici zůstane na kružnici.
- Hrana, která neleží na žádném protahovaném objektu, se posune podle svých vlastních rohů.

Vzor se posune jen tehdy, když je uvnitř oken celá hranice.

Objekty na zmrazených nebo uzamčených hladinách nelze vybrat, takže se nezmění.

## Směr a vzdálenost

V kroku cíle se směr zamkne na krok sledování úhlu nastavený přes **ANGL**, stejně jako u [Move](../move/). Dokud je zamčený, napište vzdálenost a stiskněte **Enter**, čímž protáhnete přesně o tolik.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `Enter` / `Space` | Potvrdí výběr |
| `0`–`9`, `.`, `-` | Zadání souřadnice X, nebo vzdálenosti při zamčeném směru |
| `,` | Zamkne X a přejde na zadávání Y |
| `Backspace` | Smaže poslední zadaný znak |
| `Enter` | Potvrdí napsanou souřadnici nebo vzdálenost |
| `Escape` | Zruší |

Po protažení zůstanou objekty vybrané. [Undo](../undo/) vrátí celé protažení zpět.

---

*Související: [Move](../move/) pro přesun celých objektů, [Scale](../scale/) pro změnu velikosti a [Extend](../extend/) pro prodloužení úsečky k hranici.*
