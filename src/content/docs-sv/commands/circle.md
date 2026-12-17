---
title: Circle-kommandot — Centrum, diameter, 2P och 3P
description: Circle-kommandot ritar en cirkel utifrån centrum och radie eller diameter, utifrån två ändar av en diameter, eller genom tre punkter. Grepp ändrar storleken genom att dra, och den bevaras genom DXF som CIRCLE-entitet.
keywords: [CAD cirkelkommando, rita cirkel CAD, radieinmatning cirkel, ändra storlek cirkelgrepp, CIRCLE DXF-entitet, dimradius cirkel, kulmanlab]
group: shapes
order: 4
---

# Circle

`Cirkel`-kommandot ritar en cirkel på ett av fyra sätt; centrum och radie är utgångsläget. Efter att centrum har klickats kan du ange radien antingen genom att klicka på en andra punkt på ritytan eller genom att skriva ett exakt tal — båda alternativen är aktiva samtidigt.

## Rita en cirkel

1. Skriv `Cirkel` i terminalen eller klicka på **Circle**-knappen i verktygsfältet.
2. **Klicka på centrumpunkten**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. Ange radien — antingen:
   - **Klicka på valfri punkt** på ritytan — avståndet från centrum blir radien, eller
   - **Skriv radien** och tryck **Enter** för ett exakt värde.

Cirkeln placeras omedelbart och kommandot avslutas.

```
  center ●
          \  radius line preview
           \
            ● ← click here, or type a number
```

Under radiefasen visar förhandsvisningen cirkeln vid aktuellt markörsavstånd och ritar även en radielinje från centrum till den aktuella punkten.

## Koordinatinmatning för centrum

Istället för att klicka kan du skriva centrumpositionen:

1. Skriv X-värdet.
2. Tryck på `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att placera centrum och gå vidare till radieinmatning.

## Skriven radieinmatning

Efter att centrum har placerats bygger inmatning omedelbart upp ett radievärde:

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.` | Lägg till siffra till radievärdet |
| `Backspace` | Ta bort det senast skrivna tecknet |
| `Enter` | Placera cirkeln med den skrivna radien |

Det ackumulerade värdet visas i terminalprompten (efter `Skriv radie eller [Diameter=av]:`). Förhandsvisningen uppdateras för att visa den skrivna radien medan markören styr riktningen på radielinjemarkören.

## Andra sätt att rita en cirkel

| Sätt | Så gör du | Välj sedan |
|---|---|---|
| Centrum, radie | standard | centrum, sedan radie |
| Centrum, diameter | tryck `D` vid radieuppmaningen | centrum, sedan diameter |
| 2 punkter | skriv `2P` vid första uppmaningen | de två ändarna av en diameter |
| 3 punkter | skriv `3P` vid första uppmaningen | tre punkter på cirkeln |

Du kan också välja sätt med pilen på knappen **Cirkel**, eller genom att hålla knappen intryckt. Kommandot startar på det sätt den senaste cirkeln ritades, tills sidan laddas om. Tre punkter på en linje ger ingen cirkel, så du kan välja den tredje på nytt. Alternativens bokstäver följer gränssnittets språk.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Starta X-koordinatinmatning (punktval), eller radiesiffra (radieuppmaningen; inget `-`) |
| `,` | Lås X och gå till Y-inmatning (centrumfasen) |
| `2P`, `3P` | Byt till 2-punkts- eller 3-punktssättet (första uppmaningen) |
| `D` | Ange diameter i stället för radie (radieuppmaningen) |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` / `Space` | Bekräfta inmatad koordinat eller radie |
| `Escape` | Avbryt och återställ |

## Redigera med grepp — ändra radiens storlek

En vald cirkel visar fem grepp:

| Grepp | Position | Vad det gör |
|------|----------|--------------|
| **Center** | Centrumpunkt | Flyttar hela cirkeln; radien förblir oförändrad |
| **Left** | Vänstraste punkten (centrum − radie) | Dra för att ange en ny radie = avstånd till centrum |
| **Right** | Högraste punkten (centrum + radie) | Dra för att ange en ny radie = avstånd till centrum |
| **Top** | Översta punkten | Dra för att ange en ny radie = avstånd till centrum |
| **Bottom** | Understa punkten | Dra för att ange en ny radie = avstånd till centrum |

Alla fyra kardinalgrepp beter sig identiskt — den nya radien blir avståndet från centrum till dragpositionen. Centrum förblir fast.

## Markera cirklar

| Metod | Beteende |
|--------|-----------|
| **Klick** | Markerar om klicket landar nära omkretsen |
| **Dra höger** (strikt) | Hela den avgränsande kvadraten (centrum ± radie) måste ligga inom rutan |
| **Dra vänster** (korsande) | Varje del av omkretsen som korsar eller berör rutans gräns markerar cirkeln |

## Kompatibla redigeringskommandon

| Kommando | Vad som händer med cirkeln |
|---------|---------------------------|
| [Move](../move/) | Flyttar centrum; radien oförändrad |
| [Copy](../copy/) | Skapar en identisk cirkel med ett nytt centrum |
| [Rotate](../rotate/) | Roterar centrum kring baspunkten; radien oförändrad |
| [Mirror](../mirror/) | Speglar centrum över spegelaxeln; radien oförändrad |
| [Scale](../scale/) | Skalar centrumpositionen och multiplicerar radien med skalfaktorn |
| [Offset](../offset/) | Skapar en koncentrisk cirkel med en större eller mindre radie |
| [Trim](../trim/) | Klipper bort en del av cirkeln mellan skärningar och lämnar en båge |
| [Fillet](../fillet/) | Förbinder cirkeln med ett annat objekt med en tangentbåge |
| [Delete](../delete/) | Tar bort cirkeln |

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
| Center X / Center Y | Koordinater för centrumpunkten |
| Radius | Cirkelns radie i ritningsenheter |

## Circle vs Arc — vilken ska du använda

| | Circle | Arc |
|---|--------|-----|
| Omfång | Fullständiga 360° | Delvis — definierad av start- och slutvinkel |
| Hur man ritar | Centrum + radie | Tre punkter på kurvan, eller [andra sätt](../arc/) |
| Skriven inmatning | Radie eller diameter | Vinkel, kordalängd, radie eller riktning, beroende på sätt |
| Storleksgrepp | 4 kardinalpunkter | Start- och slutpunkter (vinkel + radie) |
| Måttsättning | Radie: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Bäst för | Fullständiga hål, bultcirklar, runda former | Avfasningar, delvisa kurvor, bågformade vägar |

## DXF — CIRCLE-entitet

Cirklar sparas som `CIRCLE`-entiteter i DXF-filen. Centrumkoordinater, radie, färg, lager, linjetyp, linjetypsskala och linjetjocklek bevaras alla helt vid export och import. Alla DXF-kompatibla program läser dessa som vanliga cirklar.
