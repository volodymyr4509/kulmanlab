---
title: "ObjectSnapSettings-kommando — Ritinställningar i ett fönster"
description: "ObjectSnapSettings-kommandot öppnar fönstret Ritinställningar — objektfästen, vinkelspårning, objektsnäppspårning, rutnät, inskriven inmatning, lasso och visning — var och en förklarad bredvid listan med en liten teckning."
keywords: ["inställningar för objektfästning CAD", "tangentfästning CAD", "vinkelrät fästning CAD", "ritinställningar", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Kommandot `Fästinställningar` öppnar fönstret **Ritinställningar**, som samlar kontrollfältets ritinställningar. Varje inställning förklaras bredvid listan, med en liten teckning som är ritad så som arbetsytan ritar den. Öppna det med kugghjulsknappen i kontrollfältet, eller skriv `Fästinställningar`. Att ändra en inställning här är detsamma som att växla dess knapp i fältet, och syns direkt; **OK** behåller ändringarna, medan **Avbryt** eller att stänga fönstret återställer det som fanns.

## Inställningarna

Fönstret har fyra grupper. Under **Objektfäst** sitter varje fäste indraget under **OSNAP**-knappen och tonas ned medan den är av, men behåller sin bockmarkering, så det kommer tillbaka som det var.

### Objektfäst

| Inställning | Vad den gör |
|---|---|
| `OSNAP` | Slår på eller av all snäppning till ritningen på en gång: punkter, skärningar, tangenter, vinkelräta, parallella, förlängningar och närmaste punkter. Var och en behåller sin inställning. Snäpp till rutnät, objektsnäppspårning och vinkelspårning påverkas inte. Växlas också med **F3**. På som standard. |
| `INT` | Markören snäpper dit två linjer, bågar, cirklar eller andra former korsar varandra. När markören hålls på en vinkel snäpper den också dit den riktningen korsar något ritat. På som standard. |
| `TANG` | Medan en linje ritas från en punkt, för markören dit där den precis skulle nudda en cirkel, båge, ellips eller spline så fäster den där. Fungerar i Linje, Polylinje och andra kommandon och när änden på en linje eller polylinje dras. Av som standard. |
| `PERP` | Medan en linje ritas från en punkt, för markören nära en linje, båge, cirkel, ellips, spline eller polylinje så snäpper den dit den nya linjen möter den i rät vinkel, markerad med en grön rät vinkel. Fungerar i Linje, Polylinje och andra kommandon, när du drar i änden av en linje eller polylinje och genom layoutvyer. Av som standard. |
| `PAR` | Medan en linje ritas från en punkt, låt markören vila ett ögonblick på en rak linje för att markera den med ett plus. När den nya linjen sedan går parallellt med den hålls markören på en streckad stråle märkt med dess vinkel, och en inskriven längd placerar punkten så långt ut. Markeringarna finns kvar tills kommandot är klart. Fungerar med vinkelspårning av. Av som standard. |
| `EXT` | En rak linje, eller ett rakt polylinjesegment, som slutar i punkten kommandot ritar från eller i en fastnålad punkt fortsätter förbi den änden. Rör du dig utåt längs den hålls markören på den prickade förlängningen, märkt med dess vinkel, och snäpper dit den möter något ritat, dit två förlängningar möts och dit en vinkellåsnings stråle korsar en. En längd som skrivs medan du är på den placerar punkten så långt förbi linjens ände. Av som standard. |
| `NEAR` | Där inget annat fäste är nära landar markören på närmaste punkt av det som ligger under den: en linje, båge, cirkel, ellips, spline eller polylinje, eller linjerna i ett block, ett mått eller en hänvisning. Fungerar i alla kommandon och när du drar i ett handtag. Av som standard. |

En sluten polylinje snäpper också till mitten av ytan den omsluter, med bågarna medräknade, så att en rundad form får sitt sanna centrum.

Dessa fästen konkurrerar på avstånd: det som är närmast markören vinner. En vinkelrät punkt under markören vinner över en parallelllåsning, om inte en längd skrivs in längs strålen.

### Spårning

| Inställning | Vad den gör |
|---|---|
| `ANGL` | När markören kommer nära en av dessa vinklar från senaste punkten låses den i den riktningen, visad som en streckad stråle. Medan den är låst, skriv en längd och tryck Enter för att placera punkten så långt bort. När flera strålar är inom räckhåll — ett vinkelsteg, en markerad linje, en förlängning — vinner den som är närmast markören. |
| `OTRACK` | **Objektsnäppspårning.** Låt markören vila ett ögonblick på en fästpunkt för att nåla fast den, markerad med ett grönt plus. En fastnålad punkt skickar ut vågräta och lodräta hjälplinjer, och markören fäster mot dem och där de korsas. Den senast fastnålade punkten kan också vara startpunkt: när markören låses på en vinkel från den, skriv en längd och tryck Enter för att placera punkten så långt från den. |

### Rutnät

| Inställning | Vad den gör |
|---|---|
| `GRID` | Visar bakgrundsrutnätet. Avståndet ändras när du zoomar. Att stänga av det stoppar inte fästning mot rutnätet. |
| `SNAP` | Markören hoppar till närmaste rutnätspunkt, markerad med ett plus i accentfärg, så att punkterna du väljer hamnar på jämna koordinater. Fästning mot ett objekt nära markören går fortfarande före. Rutnätets steg följer zoomen. |

### Inmatning och visning

| Inställning | Vad den gör |
|---|---|
| `REL` | En inskriven X,Y-punkt mäts från den senast valda punkten, som om den började med @. Backsteg tar bort @ för en punkt i ritningens egna koordinater. Avstängt skriver du själv @ för en förskjutning. |
| `LASSO` | Tryck och dra på tom yta för att rita en fri slinga runt det du vill ha, i stället för en rektangel. Det slingan omfattar markeras. |
| `LWT` | Ritar linjer med sin linjetjocklek, så att tyngre linjer ser tjockare ut. Avstängt ritas varje linje tunt, vilket kan göra en tät ritning lättare att läsa. |

**ANGL** har en egen rad för steget: välj 10°, 20°, 30°, 45° eller 90°, eller välj **Anpassad** och skriv en valfri vinkel från 1° till 180°.

## I kontrollfältet

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` och `OTRACK` är knappar i fältet, ritade som tecken i stället för ord: grå när de är av, i accentfärgen när de är på. Håll muspekaren över en knapp för att se namnet, och för `ANGL` vinkeln som används. Etiketterna i det här fönstret namnger samma knappar. I en layout med ett visningsfönster markerat kommer fönstrets lås och skala först i fältet. Objektfästena finns i en lista bakom knappen med en kvadrat och ett litet handtag i hörnet, före objektisoleringsknappen och kugghjulet; den lyser medan objektfäste är på. Varje rad i listan visar märket arbetsytan använder för det, dess namn och en bock. En avdelare ställer **Objektfäst** för sig, och raderna under tonas ned medan det är av. En rad som bara är obockad tonas inte ned; bara rader vars brytare ovanför är av gör det. Tryck **F3** när som helst, även mitt i ett kommando eller medan du skriver, för att slå objektfäste på och av.

Standard: objektfäste, skärning, rutnätsvisning, objektsnäppspårning och linjetjocklekar är på; vinkelspårning börjar på 45°. Snäpp till rutnät, tangent, vinkelrät, parallell, förlängning, närmaste, relativ inmatning och lasso är av. **Återställ standard** återställer alla inställningar till startläget.

---

*Relaterat: [Objektsnäppspårning](../../interface/vector-pins/), [Avståndsspårning](../../interface/distance-tracking/), [Rutnät & Snap](../../interface/grid-snap/), [Koordinatinmatning](../../interface/coordinate-entry/)*
