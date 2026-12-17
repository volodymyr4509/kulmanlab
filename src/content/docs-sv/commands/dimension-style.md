---
title: "Kommandot DimensionStyle — skapa och hantera namngivna måttstilar"
description: "Skapa och hantera namngivna CAD-måttstilar för pilar, hjälplinjer, centrummarkeringar, text, precision, justering och DXF DIMSTYLE-kompatibilitet."
keywords: [måttstil CAD, DIMSTYLE, CAD måtthanterare, måttpilar, måttprecision, centrummarkeringar, DXF-måttstil, kulmanlab]
group: style
order: 8
---

# DimensionStyle

Kommandot `Måttstil` öppnar en dialogruta för att skapa, redigera, förhandsgranska och välja namngivna måttstilar. Varje nytt linjärt, justerat, radie-, diameter- eller vinkelmått kopierar den *aktuella* stilen när det skapas. Befintliga mått är inte kopplade till stilen.

## Öppna dialogrutan Måttstil

- Skriv `Måttstil` i terminalen, **eller**
- Klicka på panelrubriken **Anteckningar** för att öppna dess inställningar och sedan på knappen **Måttstil**.

Listan till vänster innehåller alla synliga måttstilar. En bock markerar den aktuella stilen. Klicka på en stil för att redigera den; använd pennan bredvid namnet för att byta namn.

## Linjer och pilar

| Fält | Vad det styr |
|---|---|
| Pil 1 / Pil 2 | De två pilspetssymbolerna. De kan väljas oberoende av varandra. |
| Pilstorlek | Pilspetsens storlek i ritningsenheter. |
| Avstånd för hjälplinjer | Mellanrummet mellan den mätta geometrin och början av varje hjälplinje. |
| Förlängning av hjälplinjer | Hur långt varje hjälplinje fortsätter förbi måttlinjen. |
| Centrummarkering / Storlek på centrummarkering | `Ingen`, en central `Markering` eller centrum`Linjer` för radie- och diametermått, samt storleken. |

## Text

| Fält | Vad det styr |
|---|---|
| Textstil | Engångs snabbifyllning av Teckensnitt, Texthöjd, Fet, Kursiv och Textram från en namngiven [textstil](../text-style/). |
| Teckensnitt / Texthöjd | Typsnitt och etiketthöjd för nya mått. |
| Fet / Kursiv / Textram | Formatering av etiketten och en valfri rektangulär ram. |
| Textavstånd | Utrymmet mellan måttlinjen och etiketten. |
| Textjustering | Ett av nio lägen runt måttlinjen. |
| Text justerad | Vrider etiketten med måttlinjen i stället för att hålla den vågrät. |
| Enhetsformat | Hur längder skrivs: Vetenskaplig, Decimal, Teknisk, Arkitektonisk, Bråk eller System. |
| Precision | Precision för linjära, justerade, radie- och diametervärden, läst så som längdenhetsformatet skriver den. |
| Vinkelenhetsformat | Hur vinklar skrivs: Decimalgrader, Grader/minuter/sekunder, Gon eller Radianer. |
| Vinkelprecision | Precision för vinkelvärden, läst så som vinkelenhetsformatet skriver den. |

Textstil är en snabbifyllning, inte en levande koppling. Att ändra ett kopierat fält ändrar inte källtextstilen, och senare ändringar av textstilen uppdaterar inte måttstilen.

Förhandsvisningen använder samma renderare som ritytan. Växla mellan linjärt, radie-, diameter- och vinkelexempel för att kontrollera pilar, centrummarkeringar, textplacering, precision och ramar innan du sparar.

## Skapa, byta namn på och ta bort stilar

- **Duplicera** kopierar den valda stilen under nästa lediga namn (`DimStyle1`, `DimStyle2`, …).
- Använd pennan på stilraden för att byta namn. `Standard` kan inte byta namn.
- **Ta bort** tar bort den valda stilen endast när den varken är `Standard` eller den aktuella stilen.

Namn får inte vara tomma, måste vara unika även bland dolda stilar och giltiga för DXF. Namn som innehåller `` < > / \ " : ; ? * | , = ` `` avvisas, och **OK** förblir inaktiv tills alla synliga stilar har ett giltigt namn.

Annotativa stilar importerade från DXF är dolda eftersom annotativ skalning ännu inte renderas. Deras poster finns kvar i ritningen och bevaras vid export.

## Ange aktuell stil

**Ange som aktuell** gör den valda stilen till standard för kommande mått. Rullgardinsmenyn bredvid **Måttstil** i panelen Anteckningars inställningar ger samma val utan att öppna dialogrutan.

En måttstil kopieras när måttet skapas. Befintliga mått ändras inte när källstilen redigeras, byter namn eller tas bort. [Dimension Continue](../dim-continue/) kopierar i stället det mesta av utseendet från basmåttet.

## Spara ändringar

Det finns ingen avbrytfunktion: ändringar sparas medan du arbetar — när du byter stil, duplicerar, tar bort, anger aktuell stil eller stänger dialogrutan. **OK**, knappen **✕**, ett klick på bakgrunden och `Escape` stänger den och behåller ändringarna. Ingenting sparas så länge något stilnamn är ogiltigt, så rätta det innan du stänger.

## DXF-kompatibilitet

KulmanLab importerar och exporterar namngivna `DIMSTYLE`-tabellposter, inklusive separata pilspetsar, pilstorlek, avstånd och förlängning för hjälplinjer, texthöjd och textavstånd, textfäste och textjustering, format och precision för längd- och vinkelenheter, typ och storlek på centrummarkering, ramar, textstilsreferenser och den annotativa flaggan. `DSTYLE`-åsidosättningar per entitet har företräde framför den namngivna stilen när en DXF importeras. Teckensnitt, fet och kursiv är inte `DIMSTYLE`-fält: de kommer bara tillbaka via en refererad textstil, annan än `Standard`, som matchar dem.

Vid export använder refererade `STYLE`-poster variabel höjd (`40 = 0`) och behåller den senast använda höjden i grupp `42`. Det hindrar att en fast textstilshöjd åsidosätter måttstilens egen texthöjd i andra CAD-program.

## Relaterade kommandon

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [Textstil](../text-style/)
