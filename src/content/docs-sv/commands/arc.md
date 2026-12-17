---
title: Arc-kommandot — Rita trepunktsbågar med circumcircle-metoden
description: Arc-kommandot ritar en cirkelbåge genom tre punkter, eller på nio andra sätt utifrån start, centrum, slut, vinkel, längd, riktning eller radie. Start- och slutgrepp låter dig dra bågens ändpunkter till en ny vinkel och radie efter placering. Fullständig DXF-rundtur som ARC-entiteter.
keywords: [CAD bågkommando, trepunktsbåge CAD, circumcircle-båge, rita båge CAD, ARC DXF-entitet, redigera båggrepp, kulmanlab]
group: shapes
order: 5
---

# Arc

Som standard ritar `Båge`-kommandot en cirkelbåge genom tre punkter du klickar på. Den bågen beräknas som den unika circumcirkeln som går genom alla tre punkterna — inget behov av att ange centrum eller radie direkt. Bågen går från det första klicket till det tredje klicket, via det andra.

## Rita en båge

1. Skriv `Båge` i terminalen eller klicka på **Arc**-knappen i verktygsfältet.
2. **Klicka på den första punkten** — en ände av bågen. Eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på den andra punkten** — en punkt som bågen måste passera genom (styr krökning och riktning). Koordinatinmatning fungerar även här.
4. **Klicka på den tredje punkten** — den andra änden av bågen. Bågen placeras och kommandot avslutas. Koordinatinmatning fungerar även här.

```
           ● (2nd click — midpoint on the curve)
          / \
         /   \
        ●     ●
     1st       3rd
```

En linjeförhandsvisning ansluter de två första klicken medan du positionerar det tredje. Från det andra klicket och framåt följer en levande bågförhandsvisning markören.

> **Kolinjära punkter**: om alla tre punkter ligger på en rät linje kan bågen inte beräknas, ingen entitet placeras och kommandot avslutas. Kör `arc` igen med den andra punkten utanför linjen.

## Andra sätt att rita en båge

Pilen på knappen **Båge** (eller att hålla knappen intryckt) listar alla sätt, med en ikon för vart och ett: 3 punkter; Start, centrum, slut / vinkel / längd; Start, slut, vinkel / riktning / radie; och Centrum, start, slut / vinkel / längd. Väljer du ett startas en båge på det sättet, och knappen visar det sedan. Kommandot startar på det sätt den senaste bågen ritades, tills sidan laddas om.

Tre punkter är standard. Vid vissa uppmaningar visar terminalen alternativ inom hakparenteser, som `[Centrum=av]` — skriv alternativets bokstav för att slå på det (`[Centrum=på]`) och igen för att slå av det. Kombinerade ritar de bågen på sex sätt till:

| Metod | Slå på | Sista steget |
|---|---|---|
| Start, Center, End | `C` | slutpunkt |
| Start, Center, Angle | `C`, `V` | vinkel |
| Start, Center, Length | `C`, `L` | kordalängd |
| Start, End, Angle | `S` | vinkel |
| Start, End, Direction | `S`, `R` | tangentriktning |
| Start, End, Radius | `S`, `A` | radie |

- I sista steget i varje metod utom Start, Center, End skriver du ett tal och trycker **Enter** eller **Space**, eller flyttar markören och klickar — markören läses som talet (en riktning för en vinkel eller tangentriktning, ett avstånd för en kordalängd eller radie).
- En positiv vinkel går moturs från starten, en negativ medurs. En vinkel på 0° eller hela varv ger ingen båge, och terminalen säger till.
- En positiv kordalängd eller radie tar den korta vägen, en negativ den långa. En korda längre än diametern eller en radie under halva kordan avvisas, och terminalen anger gränsen.
- Start, Center, End använder bara slutpunktens riktning från medelpunkten: bågen går moturs från starten till där riktningen möter cirkeln. Tangentriktningen är kursen, i grader från X-axeln, som bågen lämnar sin start med.
- För att välja medelpunkten före startpunkten skriver du `C` vid allra första uppmaningen.
- Alternativens bokstäver följer gränssnittets språk.

## Koordinatinmatning

Vid vilket som helst av de tre stegen kan du skriva en exakt position istället för att klicka:

1. Skriv X-värdet.
2. Tryck på `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att placera punkten.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Starta X-koordinatinmatning, eller skriv talet i ett sista steg som tar emot ett |
| `,` | Lås X och gå till Y-inmatning |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` / `Space` | Bekräfta inmatad koordinat eller inmatat tal |
| `C` `S` `V` `L` `R` `A` | Slå på eller av ett alternativ: `C` Centrum, `S` Slut, `V` Vinkel, `L` Längd, `R` Riktning, `A` Radie |
| `Escape` | Kasta alla placerade punkter och avsluta |

## Redigera med grepp — justera ändpunkter och radie

En vald båge visar tre grepp:

| Grepp | Position | Vad det gör |
|------|----------|--------------|
| **Center** | Geometriskt centrum för circumcirkeln | Flyttar hela bågen; radie och vinklar oförändrade |
| **Start** | Ändpunkten vid startvinkeln | Dra för att ange en ny startvinkel och radie |
| **End** | Ändpunkten vid slutvinkeln | Dra för att ange en ny slutvinkel och radie |

Att dra ett start- eller slutgrepp flyttar det till dragpositionen och räknar om både vinkeln och radien från den nya positionen i förhållande till centrum. Centrum och den motstående ändens vinkel är oförändrade, så den motstående ändpunkten flyttas inåt eller utåt med den nya radien.

## Markera bågar

| Metod | Beteende |
|--------|-----------|
| **Klick** | Markerar om klicket landar nära bågkurvan (inte kordan) |
| **Dra höger** (strikt) | Samplingspunkter fördelade längs bågen måste alla ligga inom rutan |
| **Dra vänster** (korsande) | Varje del av bågen som faller inom eller korsar rutan markerar den |

## Kompatibla redigeringskommandon

| Kommando | Vad som händer med bågen |
|---------|------------------------|
| [Move](../move/) | Flyttar centrum; radie och vinklar oförändrade |
| [Copy](../copy/) | Skapar en identisk båge på en ny position |
| [Rotate](../rotate/) | Roterar centrum och förskjuter start-/slutvinklar med rotationsvärdet |
| [Mirror](../mirror/) | Speglar centrum och inverterar start-/slutvinklar över spegelaxeln |
| [Scale](../scale/) | Skalar centrumpositionen och multiplicerar radien med skalfaktorn |
| [Offset](../offset/) | Skapar en koncentrisk båge med en större eller mindre radie, samma vinkelspann |
| [Trim](../trim/) | Klipper bort en del av bågen vid skärningar |
| [Extend](../extend/) | Förlänger en ände längs dess cirkel till en gräns |
| [Fillet](../fillet/) | Förbinder bågen med ett annat objekt med en tangentbåge |
| [Delete](../delete/) | Tar bort bågen |

## Egenskaper

**Allmänt**

| Egenskap | Standard | Betydelse |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI-färgindex |
| Layer | `0` | Lagertilldelning |
| Linetype | ByLayer | Namngivet linjetypsmönster |
| Linetype Scale | 1 | Skalfaktor för linjetypsmönstret |
| Linjetjocklek | ByLayer | Streckets bredd på skärmen och i utskrift |

**Geometri**

| Egenskap | Betydelse |
|----------|---------|
| Center X / Center Y | Centrum för circumcirkeln |
| Radius | Circumcirkelns radie |
| Start Angle | Vinkel i grader där bågen börjar (mätt från den positiva X-axeln) |
| End Angle | Vinkel i grader där bågen slutar |

## Arc vs Circle — vilken ska du använda

| | Arc | Circle |
|---|-----|--------|
| Omfång | Delvis — första till tredje klicket | Fullständiga 360° |
| Inmatningsmetod | Tre punkter på kurvan | Centrum + radie (klick eller skriven) |
| Skriven inmatning | X,Y för punkter; vinkel, kordalängd, radie eller riktning på vissa sätt | Radie eller diameter |
| Ändra storlek efter placering | Dra start-/slutgrepp | Dra valfritt kardinalgrepp |
| Bäst för | Avfasningar, rundade hörn, bågformade vägar | Fullständiga hål, runda former |

## DXF — ARC-entitet

Bågar sparas som `ARC`-entiteter i DXF-filen, med lagring av centrumkoordinater, radie, startvinkel och slutvinkel. Alla egenskaper — inklusive färg, lager, linjetyp, linjetypsskala och linjetjocklek — bevaras helt vid export och import. Alla DXF-kompatibla program (LibreCAD, FreeCAD, osv.) läser dessa som vanliga bågar.
