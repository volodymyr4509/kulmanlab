---
title: "Kommandot TextStyle — skapa och hantera namngivna textstilar"
description: "Skapa och hantera namngivna CAD-textstilar med teckensnitt, höjd, fet, kursiv, radavstånd, justering och textram. Ny text använder den aktuella stilen."
keywords: [textstil CAD, CAD teckensnittsstil, namngiven textstil, textstilshanterare, textram CAD, radavstånd CAD, textjustering CAD, textstil DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Kommandot `Textstil` öppnar en dialogruta med alla namngivna textstilar i ritningen. Skapa stilar, redigera deras standardformatering och välj vilken som är *aktuell*. Ny [Text](../text/) kopierar den aktuella stilens inställningar när den skapas.

## Öppna dialogrutan Textstil

- Skriv `Textstil` i terminalen, **eller**
- Klicka på panelrubriken **Anteckningar** för att öppna dess inställningar och sedan på knappen **Textstil**.

Dialogrutan öppnas som ett flytande fönster: alla stilar listade till vänster, den valdas egenskaper till höger.

## Stillistan

Varje rad visar stilens namn. En bock markerar den *aktuella* stilen — den som ny text använder.

| Markering | Betydelse |
|--------|---------|
| ✓ | Detta är den *aktuella* stilen — ny text kopierar dess standardformatering |

Klicka på en rad för att välja den för redigering; dubbelklicka för att välja **och** göra den aktuell i ett steg. Använd pennan bredvid namnet för att byta namn direkt. `Standard` kan inte byta namn.

## Redigera en stil

När en stil är vald visas dess egenskaper till höger:

| Fält | Vad det styr |
|-------|-------------------|
| Teckensnitt | Typsnittet, valt ur samma lista som [FontManager](../font-manager/) hanterar — ladda upp ett eget typsnitt där så visas det även här. |
| Höjd | Obligatorisk positiv texthöjd. Nya och äldre stilar med noll eller negativ höjd använder `1`; hanteraren godtar värden större än `0`. |
| Fet / Kursiv | Växla var och en för sig; exempelrutan ovanför uppdateras direkt. |
| Radavstånd | Multiplikator mellan textraderna. `1` ger normalt avstånd; större värden sprider raderna. |
| Horisontell justering | Standardjustering av stycken för ny text: Vänster, Mitten, Höger eller Marginaljusterad. |
| Ram | Ritar en rektangulär ram runt ny text som skapas med stilen. |

Förhandsvisningen ritar en testmening på två rader med samma renderare som text på ritytan. Teckensnitt, höjd, fet, kursiv, ram, radavstånd och horisontell justering uppdateras direkt; zoomavläsningen visar skalan som används för att passa in förhandsvisningen. Nya stilar har **Vänster** justering som standard.

Annotativa stilar importerade från DXF är för närvarande dolda eftersom annotativ skalning ännu inte renderas. Deras poster bevaras, men de kan inte väljas eller redigeras i dialogrutan.

Ett namn som är tomt, redan används av en annan stil eller innehåller ett tecken som en DXF-fil inte kan lagra (`` < > / \ " : ; ? * | , = ` ``) avvisas med ett fel i fältet, och **OK** förblir inaktiv tills alla stilnamn är giltiga.

## Skapa och ta bort stilar

- **Duplicera** kopierar den valda stilen — all standardformatering — under nästa lediga namn (`Style1`, `Style2`, …) och väljer den för redigering.
- **Ta bort** tar bort den valda stilen, men bara när den varken är `Standard` eller den aktuella; annars är knappen inaktiv.

## Ange aktuell stil

**Ange som aktuell** gör den valda stilen till den som ny text skapas med, och är inaktiv när stilen redan är aktuell. Samma byte kan göras utan att öppna dialogrutan: rullgardinsmenyn bredvid **Textstil** i panelen Anteckningars inställningar listar alla synliga stilar.

En stil är en *mall vid skapandet*. Teckensnitt, höjd, fet, kursiv, radavstånd, justering och ram kopieras till den nya textentiteten; entiteten förblir inte kopplad till stilen. Att senare redigera eller ta bort stilen ändrar inte befintlig text.

## Spara ändringar

Det finns ingen avbrytfunktion: ändringar sparas medan du arbetar — när du byter stil, duplicerar, tar bort, anger aktuell stil eller stänger dialogrutan. **OK**, knappen **✕**, ett klick på bakgrunden och `Escape` stänger den och behåller ändringarna. Ingenting sparas så länge något stilnamn är ogiltigt, så rätta det innan du stänger.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `↑` / `↓` | Flytta markeringen uppåt eller nedåt i stillistan |
| `Escape` | Stäng dialogrutan och behåll ändringarna |

## Relaterade kommandon

| Kommando | Vad det gör |
|---------|-------------|
| [Text](../text/) | Ritar en textetikett — hämtar teckensnitt, vikt och höjd från aktuell textstil |
| [FontManager](../font-manager/) | Bläddra, förhandsgranska och ladda upp egna typsnitt som stilens fält Teckensnitt väljer bland |
| [MatchProperties](../match-properties/) | Kopierar en textentitets höjd till andra — inte teckensnitt, fet eller kursiv |

## DXF-kompatibilitet

Namn, teckensnittsfiler, fet, kursiv och den annotativa flaggan hör till DXF:s textstilsposter och bevaras vid import och export. KulmanLab skriver STYLE-grupp `40` som `0` (variabel höjd) och lagrar stilens senast använda höjd i grupp `42`; det hindrar att en fast STYLE-höjd åsidosätter en måttstils egen texthöjd i andra CAD-program. Ram, radavstånd och horisontell justering är standardvärden per text i KulmanLab och inte fält i DXF:s STYLE-tabell, så de lagras inte på den namngivna stilen vid en tur och retur via DXF.
