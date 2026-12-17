---
title: Rectangle-kommandot — Rita axelparallella rektanglar
description: Rectangle-kommandot skapar en axelparallell rektangel från två motstående hörn. Resultatet är en sluten LWPOLYLINE med fyra hörnpunkter — identisk med vilken annan polylinje som helst när den väl är placerad, så varje redigeringskommando för polylinjer fungerar på den.
keywords: [CAD rektangelkommando, rita rektangel CAD, axelparallell rektangel, sluten polylinje CAD, LWPOLYLINE DXF, redigera rektangelgrepp, kulmanlab]
group: shapes
order: 3
---

# Rectangle

`Rektangel`-kommandot ritar en axelparallell rektangel definierad av två klick i motstående hörn. Resultatet sparas som en **sluten `LWPOLYLINE`** med fyra hörnpunkter — en i varje hörn. Det finns ingen egen entitetstyp för rektanglar: efter skapandet beter sig formen precis som vilken annan [Polyline](../polyline/) som helst, och varje polylinjeredigering gäller för den.

## Rita en rektangel

1. Skriv `Rektangel` i terminalen eller klicka på **Rectangle**-knappen i verktygsfältet.
2. **Klicka på det första hörnet**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på det motstående hörnet** — rektangeln placeras omedelbart och kommandot avslutas. Koordinatinmatning fungerar även här. Eller tryck på `D` istället för att skriva in en exakt bredd och höjd — se [Måttinmatning](#måttinmatning) nedan.

```
  ● (first click)────────────┐
  |                          |
  |   live preview follows   |
  |   cursor after step 2    |
  └──────────────────────────● (second click)
```

De två klicken kan vara vilket par som helst av diagonalt motstående hörn — övre vänster + nedre höger, eller nedre vänster + övre höger, osv. Ordningen spelar ingen roll.

## Koordinatinmatning

Vid vilket hörnsteg som helst kan du skriva en exakt position:

1. Skriv X-värdet.
2. Tryck på `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att placera hörnet.

## Måttinmatning

Istället för att klicka på ett andra hörn, tryck på `D` direkt efter det första hörnet för att växla till inskriven bredd-×-höjd-inmatning:

1. **Skriv in bredden** och tryck på **Enter**.
2. **Skriv in höjden** och tryck på **Enter** — uppmaningen ber dig nu välja en riktning för rektangeln.
3. **Flytta markören** runt det första hörnet — rektangeln förhandsvisas live i den kvadrant (uppe till vänster, uppe till höger, nere till vänster, nere till höger) som markören för tillfället befinner sig över.
4. **Klicka** för att placera den i den riktningen.

Tryck på `D` vid riktningsvalssteget för att stänga av måttinmatningen och gå tillbaka till att välja motsatt hörn; tryck på `D` igen för att skriva in bredd och höjd på nytt, förifyllda med det du just skrev.

Bredden och höjden kommer ihåg från den senaste rektangeln du mått­satte: vid båda uppmaningarna visas det tidigare värdet förifyllt och redo att bekräftas med **Enter**, eller så kan du bara börja skriva för att ersätta det med ett nytt tal.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Starta X-koordinatinmatning, eller (i måttinmatningsläge) bredd-/höjdfältet |
| `,` | Lås X och gå till Y-inmatning |
| `D` | Efter det första hörnet: slå på måttinmatning; tryck igen för att stänga av den |
| `Enter` / `Space` | Bekräfta inmatad koordinat, bredd eller höjd |
| `Escape` | Avbryt |

Sidorna är alltid horisontella och vertikala — det finns ingen vinkellåsning för rectangle-kommandot.

## Redigera med grepp — omforma efter skapandet

En vald rektangel visar grepp vid varje hörnpunkt och vid mittpunkten på varje sida:

| Grepp | Position | Vad det gör |
|------|----------|--------------|
| **Hörn** | Var och en av de 4 hörnpunkterna | Dra för att flytta den hörnpunkten; de två angränsande sidorna sträcks ut för att följa med — det motstående hörnet förblir fast |
| **Sidmittpunkt** | Mitten av var och en av de 4 sidorna | Dra för att flytta båda ändpunkterna på den sidan tillsammans, samtidigt som sidans längd och vinkel bevaras |

Att dra ett hörngrepp gör rektangeln till en icke-rektangulär fyrhörning. För att ändra storlek på en rektangel och behålla den rektangulär, dra en sidas mittpunkt rakt utåt, eller använd [Stretch](../stretch/).

## Markera rektanglar

Eftersom rektangeln är en polylinje fungerar markering på samma sätt:

| Metod | Beteende |
|--------|-----------|
| **Klick** | Markerar om klicket landar på någon av de fyra sidorna |
| **Dra höger** (strikt) | Alla fyra hörnpunkter måste ligga inom markeringsrutan |
| **Dra vänster** (korsande) | Varje sida som korsar rutans gräns markerar hela rektangeln |

## Kompatibla redigeringskommandon

Alla polylinjeredigeringskommandon gäller. En rektangel är en sluten polylinje, så [Trim](../trim/) kan klippa den men [Extend](../extend/) har ingen ände att förlänga:

| Kommando | Vad som händer med rektangeln |
|---------|-------------------------------|
| [Move](../move/) | Flyttar alla fyra hörnpunkter med samma förskjutning |
| [Copy](../copy/) | Skapar en identisk rektangel på en ny position |
| [Rotate](../rotate/) | Roterar alla fyra hörnpunkter kring den valda baspunkten |
| [Mirror](../mirror/) | Speglar alla fyra hörnpunkter över spegelaxeln |
| [Scale](../scale/) | Skalar alla fyra hörnpunkter enhetligt från baspunkten |
| [Offset](../offset/) | Skapar en parallell (inre eller yttre) rektangel på ett fast avstånd |
| [Trim](../trim/) | Tar bort en sträcka mellan två skärningspunkter och lämnar en öppen polylinje |
| [Fillet](../fillet/) | Rundar ett hörn med en tangentbåge |
| [Chamfer](../chamfer/) | Fasar ett hörn |
| [Explode](../explode/) | Delar upp rektangeln i fyra separata linjer |
| [Delete](../delete/) | Tar bort rektangeln från ritningen |

## Egenskaper

När en rektangel är vald visar egenskapspanelen samma fält som för vilken polylinje som helst:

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
| Closed | `true` för en nyritad rektangel |
| Vertices | Koordinater för alla fyra hörn |

## Rectangle vs Polyline vs Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Hur man ritar | 2 klick (hörn) | Klicka på varje hörnpunkt | Klicka på varje ändpunkt |
| Entitetstyp | Sluten `LWPOLYLINE` | Öppen eller sluten `LWPOLYLINE` | `LINE` per segment |
| Sidor alltid ortogonala | Ja (vid skapandet) | Nej | Nej |
| Trim / Extend | Endast Trim | Trim; Extend när den är öppen | Ja |
| Bäst för | Boxar, ramar, rektangulära ytor | Godtyckliga konturer och vägar | Enskilda segment, konstruktionslinjer |

## DXF — LWPOLYLINE-entitet

Rektanglar sparas som slutna `LWPOLYLINE`-entiteter med fyra hörnpunkter. Alla egenskaper — hörnkoordinater, färg, lager, linjetyp, linjetypsskala och linjetjocklek — bevaras helt vid export och import.

Det finns ingen egen `RECTANGLE`-typ i DXF. När en fil öppnas igen visas formen som en sluten fyrpunktspolylinje snarare än en rektangel. Alla DXF-visare eller redigerare som stöder `LWPOLYLINE` (LibreCAD, FreeCAD, osv.) visar den korrekt.
