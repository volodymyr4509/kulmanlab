---
title: "Stretch-kommandot — Flytta en del av en form och behåll resten på plats"
description: "Stretch-kommandot flyttar de punkter hos de valda objekten som ligger inom valfönstret och lämnar de övriga där de är, så att en linje, polylinje, rektangel, båge, spline eller skraffering ändrar form."
keywords: ["CAD stretch-kommando", "sträcka objekt CAD", "korsande fönster sträcka", "sträcka polylinjens hörn", "bredda rektangel CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Kommandot `Sträck` flyttar de punkter hos de valda objekten som ligger **inom fönstret du valde dem med**, och lämnar resten där de är. Använd det för att förlänga en del, bredda en rektangel eller förskjuta ena änden av en ritning utan att rita om den.

## Sträcka objekt

1. Skriv `Sträck` (eller bara `s`) i terminalen, eller välj **Stretch** i rullgardinsmenyn i panelen Edit.
2. **Välj med ett fönster draget åt vänster** (korsande val) runt de punkter du vill flytta. Du kan lägga till fler fönster; tryck **Enter** eller **Space** för att bekräfta.
3. **Klicka på basspunkten**, eller skriv `X,Y` och tryck **Enter**.
4. **Klicka på destinationen**. Punkterna inom fönstren förskjuts med avståndet från basspunkten till destinationen, och förhandsvisningen visar resultatet innan du klickar.

Ett objekt som ligger helt inom ett fönster flyttas i sin helhet, precis som med [Move](../move/). Detsamma gäller ett objekt som du väljer genom att klicka på det. För att ändra en form måste fönstret ta med några av dess punkter och lämna andra utanför.

## Välja först

Om du väljer objekt med ett fönster eller lasso och sedan kör `Sträck`, använder kommandot dessa områden och går direkt till basspunkten. Om valet innehåller något som inget fönster eller klick förklarar — efter Markera allt, eller efter en redigering — rensas valet och du ombeds välja på nytt.

## Vad som flyttas

| Objekt | Vad Stretch gör |
|--------|-----------------|
| [Line](../line/) | Flyttar varje ände som ligger innanför |
| [Polyline](../polyline/) och [Rectangle](../rectangle/) | Flyttar hörnpunkterna innanför; bågsegment behåller sin buktning (bulge), så ett segment mellan en flyttad och en oflyttad hörnpunkt ändrar form |
| [Arc](../arc/) och elliptiska bågar | Med ena änden innanför flyttas den änden och vinkeln som bågen sveper behålls; med båda innanför flyttas hela bågen. En elliptisk båge behåller dessutom axlarnas riktning och förhållande |
| Splines | Flyttar anpassningspunkterna innanför, eller kontrollpunkterna om splinen saknar anpassningspunkter |
| Solida fyllningar | Flyttar hörnen innanför |
| [Hatch](../hatch/) | Flyttar gränsens hörn innanför, eller följer formerna som sträcks tillsammans med den — se nedan |
| [Circle](../circle/) och hel [Ellipse](../ellipse/) | Flyttas i sin helhet när mittpunkten ligger innanför |
| [Text](../text/), [Point](../point/) och blockreferenser | Flyttas i sin helhet när deras insättningspunkt ligger innanför |
| [Linjära](../dim-linear/) och [inriktade](../dim-aligned/) mått | Flyttar de uppmätta punkterna innanför och visar det nya värdet. Måttlinjen flyttas när någon av dess ändar ligger innanför. Text som lämnas utanför fönstret behåller sin plats i förhållande till linjens mitt |
| [Radie-](../dim-radius/), [diameter-](../dim-diameter/) och [vinkelmått](../dim-angular/) | Flyttar var och en av sina definitionspunkter och texten som ligger innanför, och mäter om |
| [Hänvisningar](../leader/) | Flyttar pilspetsarna innanför. Texten och dess ansats flyttas tillsammans när någon av dem ligger innanför |

## Sträcka en skraffering tillsammans med dess former

Välj en skraffering tillsammans med de objekt som bildar dess gräns, så följer dess kanter dem:

- En kant som ligger på ett sträckt objekt följer det objektet. Två sådana kanter möts där deras objekt nu korsar varandra.
- En kant vars objekt ligger kvar böjs inte: hörnet flyttas längs den, så att en sida på en cirkel stannar på cirkeln.
- En kant som inte ligger på något sträckt objekt flyttas med sina egna hörn.

Mönstret flyttas bara när hela gränsen ligger inom fönstren.

Objekt på frysta eller låsta lager kan inte väljas och ändras därför inte.

## Riktning och avstånd

I destinationssteget låses riktningen till vinkelspårningssteget som ställs in med **ANGL**, precis som i [Move](../move/). Medan den är låst skriver du ett avstånd och trycker **Enter** för att sträcka exakt så långt.

## Snabbreferens tangentbord

| Tangent | Åtgärd |
|---------|--------|
| `Enter` / `Space` | Bekräftar valet |
| `0`–`9`, `.`, `-` | Skriver en X-koordinat, eller ett avstånd när riktningen är låst |
| `,` | Låser X och går vidare till Y-inmatning |
| `Backspace` | Tar bort senast skrivna tecken |
| `Enter` | Bekräftar den skrivna koordinaten eller avståndet |
| `Escape` | Avbryter |

Objekten förblir valda efter sträckningen. [Undo](../undo/) ångrar hela sträckningen.

---

*Relaterat: [Move](../move/) för att flytta hela objekt, [Scale](../scale/) för att ändra deras storlek och [Extend](../extend/) för att förlänga en linje fram till en gräns.*
