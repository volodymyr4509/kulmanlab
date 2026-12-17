---
title: "Avståndsspårning — skriv en exakt längd från en fastnålad punkt"
description: "Med objektsnäppspårning på kan den senast fastnålade punkten vara ankaret som vinkelspårningen mäter från, så att du kan skriva en exakt längd och placera en punkt på ett precist avstånd och i en precis vinkel från en befintlig punkt — även formens första punkt."
keywords: [avståndsspårning CAD, skriva exakt avstånd CAD, objektsnäppspårning, avståndsspårning från nålar, polär spårning CAD, exakt längdinmatning, direkt avståndsinmatning, kulmanlab]
group: interface
order: 3
---

# Avståndsspårning

**Avståndsspårning** låter dig placera en punkt genom att skriva en exakt längd i stället för att klicka. Den har ingen egen knapp: den är en del av [objektsnäppspårningen](../vector-pins/), som är **på som standard**, med inställningen bevarad mellan sessioner.

Det den tillför är snävt men användbart: den **senast fastnålade punkten** fungerar som ankare som vinkelspårningen mäter från. Utan den kan ett kommando bara mäta från en punkt det redan själv samlat in — vilket betyder att formens *första* punkt inte har något alls att mäta från.

## De två knapparna samverkar

| Knapp | Roll |
|--------|------|
| **Objektsnäppspårning** (`OTRACK`) | Ger referenspunkten. Håll markören över en fästpunkt i 500 ms för att nåla fast den — se [Objektsnäppspårning](../vector-pins/). |
| **ANGL** | Ger vinkeln. Du kan skriva en längd när markören är vinkellåst, så ställ ANGL på ett steg (10°, 20°, 30°, 45°, 90° eller eget) och inte på Off. |

Med ANGL på **Off** finns inget vinkelsteg att låsa på, och därmed ingen låst riktning att mäta en längd längs från nålen.

## Placera en punkt på exakt avstånd

1. Slå på **Objektsnäppspårning** och ställ **ANGL** på ett vinkelsteg.
2. Starta ett kommando som ber om en punkt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) och så vidare.
3. **Nåla fast en referenspunkt**: håll markören över en befintlig fästpunkt tills ett grönt plus visas på den.
4. Flytta markören bort från nålen ungefär i den vinkel du vill ha. När den kommer nära ett av ANGL-stegen **låses** riktningen — en spårningsindikator visas från nålen.
5. **Skriv längden** och tryck **Enter** eller **Space**. Punkten placeras exakt så långt från nålen, längs den låsta vinkeln.

Terminalens fråga talar om när du kan skriva. Vid låsning står det:

```
Välj startpunkt eller skriv längd:
```

och värdet du skriver visas efter det.

## Varför den första punkten spelar roll

Det här är fallet som annars vore omöjligt. Tänk dig att en linje ska börja exakt 250 enheter till höger om ett befintligt hörn:

1. Starta [Line](../../commands/line/).
2. Nåla fast det befintliga hörnet.
3. Flytta åt höger tills riktningen låses på 0°.
4. Skriv `250` och tryck **Enter**.

Linjen börjar nu i en punkt 250 enheter från hörnet, utan hjälpgeometri och utan räknande. Utan nålen har kommandot Line inte samlat in några punkter än, så det finns inget att mäta en skriven längd *från* — du kunde bara klicka ungefär, eller rita en hjälplinje och ta bort den efteråt.

För den **andra punkten och senare** har kommandot redan sitt eget ankare (föregående punkt), och det används först. Nålen rådfrågas som alternativ bara när ditt eget ankare inte är låst, så att nåla något tar inte över en låsning du redan har.

## Att skriva fryser låsningen

När du börjar skriva siffror slutar ankaret att ändras. Den punkt som var låst när första siffran kom förblir ankaret tills du bekräftar eller tömmer fältet — att flytta musen mitt i inmatningen byter inte tyst mätningen till en annan nål eller till kommandots egen punkt.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.` | Lägg till i längden |
| `-` | Negativ längd — vänder riktningen längs den låsta vinkeln (endast första tecknet) |
| `Backspace` | Ta bort det sista tecknet |
| `Enter` / `Space` | Placera punkten på den skrivna längden |
| `Escape` | Avbryt kommandot; låsningen och det skrivna värdet rensas |

Att skriva en längd är valfritt. Med riktningen låst kan du fortfarande klicka, och punkten projiceras på den låsta vinkeln.

## Var det fungerar

Avståndsspårning finns i de flesta kommandon som ber dig välja punkter, bland annat:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) och [ViewportCopy](../../commands/viewport-copy/).

## Se även

- [Objektsnäppspårning](../vector-pins/) — nåla punkter och spåra längs deras referenslinjer
- [Rutnät och Snap](../grid-snap/) — de övriga precisionshjälpmedlen i kontrollfältet
- [Distance](../../commands/distance/) — mäta ett befintligt avstånd i stället för att skriva ett nytt
