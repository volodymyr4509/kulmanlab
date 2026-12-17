---
title: Ellipse — Rita roterade ellipser via centrum och två axlar
description: Ellipse-kommandot ritar en ellips i tre klick — centrum, första axelns ändpunkt (valfri riktning), sedan andra axelns längd. De två axlarna är alltid vinkelräta mot varandra. Varje halvaxel har sitt eget grepp för oberoende storleksändring efter placering. Fullständig DXF-rundtur som ELLIPSE-entiteter.
keywords: [CAD ellipskommando, rita ellips CAD, roterad ellips CAD, ellipsaxlar, ELLIPSE DXF-entitet, redigera ellipsgrepp, axelförhållande, kulmanlab]
group: shapes
order: 6
---

# Ellipse

`Ellips`-kommandot ritar en ellips med tre klick: en centrumpunkt, ändpunkten på den första halvaxeln i valfri vinkel, och längden på den andra halvaxeln. Vilken som helst av dem kan vara längst. De två axlarna är alltid vinkelräta mot varandra — den andra axelns riktning härleds automatiskt från den första.

## Rita en ellips

1. Skriv `Ellips` i terminalen eller klicka på **Ellipse**-knappen i verktygsfältet.
2. **Klicka på centrumpunkten**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på den första axelns ändpunkt** — anger både riktning och längd för den första halvaxeln. Koordinatinmatning fungerar även här.
4. **Ange den andra axelns längd** — klicka (längden är markörens avstånd från centrum) eller skriv en längd.

```
               ● ← first axis endpoint (step 3)
              /
  center ●  /  ← first axis (any angle)
            |
            ● ← cursor here sets second axis length (step 4)
```

Ellipsen placeras efter steg 4 och kommandot avslutas.

## Axelinmatning — klick, koordinat eller skriven längd

**Centrum (steg 2):** klicka eller skriv `X,Y` för en exakt position.

**Första axelns ändpunkt (steg 3):** klicka, eller skriv `X,Y` för en exakt koordinat. Vinkellåsning snäpper också till vinkelspårningssteget (45° som standard) — medan låst kan du skriva en längd och trycka **Enter** för att placera ändpunkten på exakt det avståndet.

**Andra axeln (steg 4):** skriven längd är alltid tillgänglig — ingen vinkellåsning krävs. Riktningen är redan fixerad vinkelrätt mot den första axeln; inmatning anger endast längden.

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.` | Lägg till siffra till axellängden (andra axelns fas) |
| `Backspace` | Ta bort det senast skrivna tecknet |
| `Enter` / `Space` | Placera axelns ändpunkt på den skrivna längden |

## Koordinatinmatning (centrum och första axelns ändpunkt)

1. Skriv X-värdet.
2. Tryck på `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att bekräfta.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Starta X-koordinatinmatning (centrum-/första axelns fas), eller axellängd vid vinkellåsning |
| `,` | Lås X och gå till Y-inmatning |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` / `Space` | Bekräfta inmatad koordinat eller längd |
| `Escape` | Avbryt och återställ |

## Redigera med grepp — oberoende axelstorlek

En vald hel ellips visar fem grepp:

| Grepp | Antal | Vad det gör |
|------|-------|--------------|
| **Center** | 1 | Flyttar hela ellipsen; båda axlarna oförändrade |
| **Första axelns ändpunkter** | 2 (motstående ändar av den första axeln) | Dra för att ändra den första halvaxeln; den andra behåller sin längd |
| **Andra axelns ändpunkter** | 2 (motstående ändar av den andra axeln) | Dra för att ändra den andra halvaxeln; den första är oförändrad |

De två axlarna är oberoende — du kan omforma ellipsen utan att köra kommandot på nytt. En elliptisk båge (från [Trim](../trim/) eller en importerad DXF) har även ett grepp på var och en av sina två ändar, som flyttar den änden längs ellipsen.

## Markera ellipser

| Metod | Beteende |
|--------|-----------|
| **Klick** | Markerar om klicket landar nära ellipsens kontur |
| **Dra höger** (strikt) | Ellipsens axelparallella avgränsningsruta måste rymmas helt inom markeringsrutan |
| **Dra vänster** (korsande) | Varje del av ellipsens kontur som korsar markeringsrutans gräns markerar den |

## Kompatibla redigeringskommandon

| Kommando | Vad som händer med ellipsen |
|---------|-----------------------------|
| [Move](../move/) | Flyttar centrum; båda axlarna oförändrade |
| [Copy](../copy/) | Skapar en identisk ellips med ett nytt centrum |
| [Rotate](../rotate/) | Roterar centrumpositionen och storaxelvektorn med samma vinkel |
| [Mirror](../mirror/) | Speglar centrum och räknar om storaxelns riktning över spegelaxeln |
| [Scale](../scale/) | Skalar centrumpositionen och multiplicerar båda halvaxellängderna med faktorn |
| [Offset](../offset/) | Skapar en koncentrisk ellips förskjuten utåt eller inåt med ett fast avstånd |
| [Trim](../trim/) | Klipper bort en del av ellipsen mellan skärningar och lämnar en elliptisk båge |
| [Extend](../extend/) | Förlänger en ände av en elliptisk båge till en gräns |
| [Delete](../delete/) | Tar bort ellipsen |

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
| Center X / Center Y | Ellipsens centrum |
| Major Axis X / Major Axis Y | Vektor från centrum till den första axelns ändpunkt (kodar både riktning och längd) |
| Axis Ratio | Den andra halvaxeln delad med den första; över 1 när den andra är längst |
| Start Angle / End Angle | Parametriska vinklar i grader; båda är 0°/360° för en fullständig ellips |

## Ellipse vs Circle — vilken ska du använda

| | Ellipse | Circle |
|---|---------|--------|
| Axlar | Två oberoende halvaxlar i valfri vinkel | En radie, symmetrisk |
| Rotation | Kan placeras i valfri vinkel | Ingen rotation |
| Skriven inmatning | Längd per axel | Endast radie |
| Storleksändring med grepp | Stor- och lillaxel oberoende av varandra | Alla fyra kardinalpunkter lika |
| Bäst för | Sneda vyer, ovala former, perspektivhål | Symmetriska runda former |

## DXF — ELLIPSE-entitet

Ellipser sparas som `ELLIPSE`-entiteter i DXF-filen. Formatet lagrar centrumpunkten, den fullständiga storaxelvektorn (riktning + längd) och axelförhållandet. Om den andra axeln är längst skrivs den som storaxel, vilket DXF kräver. Rotation, form och alla stilegenskaper bevaras helt vid export och import. En cirkel lagras **inte** som en degenererad ellips — de två entitetstyperna förblir åtskilda i DXF-modellen.
