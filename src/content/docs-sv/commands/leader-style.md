---
title: "Kommandot LeaderStyle — skapa och hantera namngivna ledarlinjestilar"
description: "Skapa och hantera namngivna CAD-ledarlinjestilar med pilspets, pilstorlek, avstånd till ansats, textfäste, rotation, teckensnitt, höjd, formatering och ram."
keywords: [ledarlinjestil CAD, multileader-stil, MLEADERSTYLE, CAD pilspets, textfäste, avstånd till ansats, DXF ledarlinjestil, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Kommandot `Ledarstil` öppnar en dialogruta för att skapa, redigera och välja namngivna ledarlinjestilar. Varje ny [Leader](../leader/) kopierar den *aktuella* stilens ledar- och textinställningar när den skapas.

## Öppna dialogrutan Ledarlinjestil

- Skriv `Ledarstil` i terminalen, **eller**
- Klicka på panelrubriken **Anteckningar** för att öppna dess inställningar och sedan på knappen **Ledarlinjestil**.

Listan till vänster innehåller alla synliga ledarlinjestilar. En bock markerar den aktuella stilen. Klicka på en stil för att redigera den; använd pennan bredvid namnet för att byta namn.

## Ledarlinjeinställningar

| Fält | Vad det styr |
|---|---|
| Textfäste | Var ansatsen möter etiketten: Överst, Mitten, Nederst eller Understrykning |
| Pilspets | Symbolen i varje arms spets, vald i den visuella pilspetsväljaren |
| Pilstorlek | Pilspetsens storlek i ritningsenheter |
| Avstånd till ansats | Utrymmet mellan ansatsens ände och texten |
| Textrotation | Etikettens rotation i grader; töms fältet återställs den till `0` |

## Textinställningar

| Fält | Vad det styr |
|---|---|
| Textstil | Snabbifyller Teckensnitt, Texthöjd, Fet och Kursiv från en namngiven [textstil](../text-style/) |
| Teckensnitt | Typsnitt för den nya ledarlinjens etikett |
| Texthöjd | Etikettens höjd i ritningsenheter |
| Fet / Kursiv | Oberoende standardformatering |
| Textram | Ritar en rektangulär ram runt etiketten |

Textstil är en engångs snabbifyllning, inte en levande koppling. Att ändra ett kopierat värde ändrar inte källtextstilen, och senare ändringar av den textstilen uppdaterar inte ledarlinjestilen.

Förhandsvisningen använder samma multileader-renderare som ritytan och uppdateras direkt. Zoomvärdet visar skalan som används för att få plats med hela pilen, ansatsen och texten i förhandsvisningen.

## Skapa, byta namn på och ta bort stilar

- **Duplicera** kopierar den valda stilen under nästa lediga namn (`Leader1`, `Leader2`, …).
- Använd pennan på stilraden för att byta namn. `Standard` kan inte byta namn.
- **Ta bort** tar bort den valda stilen endast när den varken är `Standard` eller den aktuella stilen.

Namn får inte vara tomma, måste vara unika även bland dolda stilar och giltiga för DXF. Namn som innehåller `` < > / \ " : ; ? * | , = ` `` avvisas, och **OK** förblir inaktiv tills alla synliga stilar har ett giltigt namn.

Annotativa stilar importerade från DXF är för närvarande dolda eftersom annotativ skalning ännu inte renderas. Deras poster finns kvar i ritningen och bevaras.

## Ange aktuell stil

**Ange som aktuell** gör den valda stilen till standard för kommande ledarlinjer. Rullgardinsmenyn bredvid **Ledarlinjestil** i panelen Anteckningars inställningar ger samma val utan att öppna dialogrutan.

En ledarlinjestil kopieras när ledarlinjen skapas. Befintliga ledarlinjer är inte kopplade till den och ändras inte när en stil redigeras, byter namn eller tas bort.

## Spara ändringar

Det finns ingen avbrytfunktion: ändringar sparas medan du arbetar — när du byter stil, duplicerar, tar bort, anger aktuell stil eller stänger dialogrutan. **OK**, knappen **✕**, ett klick på bakgrunden och `Escape` stänger den och behåller ändringarna. Ingenting sparas så länge något stilnamn är ogiltigt, så rätta det innan du stänger.

| Tangent | Åtgärd |
|---|---|
| `↑` / `↓` | Gå igenom stillistan när fokus inte är i ett inmatningsfält |
| `Escape` | Stäng dialogrutan och behåll ändringarna |

## DXF-kompatibilitet

KulmanLab importerar och exporterar `MLEADERSTYLE`-poster. Namn, pilspets, pilstorlek, avstånd till ansats, texthöjd, textfäste, ram och den annotativa flaggan går tur och retur som fält i den namngivna stilen. Vid export pekar grupp `342` på den textstil vars teckensnitt, fet, kursiv och höjd matchar ledarlinjestilen, med `Standard` som reserv när ingen matchar. Denna DXF-referens gör inte snabbifyllningen i appen till en levande koppling. Textrotationen lagras inte i stilposten. Den enda inställningen Textfäste skrivs till både vänster och höger fästfält, så den förblir riktig när en ledarlinje byter sida.

## Relaterade kommandon

| Kommando | Vad det gör |
|---|---|
| [Leader](../leader/) | Ritar en multileader med aktuell stil |
| [LeaderAdd](../leader-add/) | Lägger till en arm med pilspets på en befintlig ledarlinje |
| [LeaderRemove](../leader-remove/) | Tar bort en arm från en ledarlinje med flera armar |
| [Textstil](../text-style/) | Ger textinställningar via snabbifyllningsväljaren |
