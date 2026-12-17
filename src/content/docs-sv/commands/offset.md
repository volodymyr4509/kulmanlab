---
title: Offset-kommandot — Skapa parallella kopior på ett fast avstånd
description: Offset-kommandot skapar en parallell kopia av en Line, Circle, Arc, Ellipse, Polyline eller Spline på ett inskrivet avstånd. Avståndet anges en gång och återanvänds för flera offset. Ett klick på önskad sida avgör i vilken riktning kopian visas.
keywords: [CAD offset-kommando, parallell kopia CAD, offset linje CAD, offset cirkel CAD, offset polyline CAD, koncentrisk offset, kulmanlab]
group: edit
order: 11
---

# Offset

`Förskjut`-kommandot skapar en parallell kopia av en entitet på ett fast vinkelrätt avstånd, eller flyttar entiteten dit. Du skriver in avståndet en gång, klickar sedan på entiteter och väljer en sida — kommandot förblir redo med samma avstånd så att du kan offseta flera objekt under en session.

Entitetstyper som stöds: **Line, Circle, Arc, Ellipse, Polyline** (inklusive rektanglar) och **Spline**.

Avståndsuppmaningen visar `[Kopia=på]`. Skriv `K` för att slå av det, så tar varje offset platsen för objektet du väljer i stället för att läggas till bredvid; det är på igen nästa gång du startar Offset. Det senast använda avståndet är ifyllt: tryck **Enter** för att behålla det, eller skriv bara ett nytt.

En splines offset ritas som en ny mjuk spline genom punkter på det inställda avståndet från originalet. Där kurvan böjer för snävt för det avståndet skärs slingor bort, så resultatet kan bli flera delar.

## Använda offset

1. Skriv `Förskjut` i terminalen eller klicka på **Offset**-knappen i verktygsfältet.
2. **Skriv in offsetavståndet** och tryck på **Enter** eller **Space**.
3. **Klicka på en entitet** att offseta — om entiteten inte är en typ som stöds visas ett felmeddelande och du kan klicka på en annan entitet.
4. **Flytta markören** till den sida där kopian ska visas — en live-förhandsgranskning följer med.
5. **Klicka** för att placera offset-kopian.

Efter varje placering återgår kommandot till steg 3 med **samma avstånd**, redo för nästa offset. Tryck på **Enter** eller **Space** medan kommandot väntar på nästa entitet för att avsluta det, eller **Escape** för att avbryta det.

```
  Distance: 10

  ─────────────────    ← original line
  ─────────────────    ← offset copy (10 units below)
```

## Offset-beteende per entitet

| Entitet | Hur offseten beräknas |
|--------|---------------------------|
| **Line** | Parallell linje förskjuten vinkelrätt mot den ursprungliga riktningen |
| **Circle** | Koncentrisk cirkel; klicka utanför → större radie, innanför → mindre radie |
| **Arc** | Koncentrisk båge med ny radie; samma vinkelspann bevaras |
| **Ellipse** | Båda halvaxlarna ökas eller minskas med samma avstånd |
| **Polyline** | Varje segment offsetas oberoende; angränsande offsetsegment gerade i hörnen. Där polylinjen är smalare än avståndet kan resultatet komma ut i flera delar, eller inte alls |
| **Spline** | En kurva som löper parallellt med originalet på offsetavståndet |

För **Circle**, **Arc** och **Ellipse**: om en inåtriktad offset skulle reducera en radie eller halvaxel till noll eller lägre, tillämpas inte offseten.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.` | Lägg till siffra till avståndsvärdet |
| `K` | Slå Kopia på eller av (avståndsuppmaningen) |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` / `Space` (vid inmatning av avstånd) | Bekräfta det inskrivna avståndet och gå vidare till entitetsval |
| `Enter` / `Space` (i vila, väntande på nästa entitet) | Avsluta Offset-kommandot |
| `Escape` | Avbryt kommandot |

## Om arbetsflödet

Avståndet förblir inställt medan kommandot körs och erbjuds igen nästa gång du startar det. Detta gör det effektivt att offseta många entiteter med samma avstånd — skriv in avståndet en gång, klicka sedan och välj sida för varje entitet i tur och ordning.

## Offset jämfört med Copy

| | Offset | Copy |
|---|--------|------|
| Förskjutning | Vinkelrätt mot entitetens geometri | Godtycklig vektor (bas → destination) |
| Entiteter som stöds | Line, Circle, Arc, Ellipse, Polyline, Spline | Alla entitetstyper |
| Avståndsinmatning | Skrivs innan entiteten väljs | Skrivs eller klickas efter valet |
| Bäst för | Parallella linjer, koncentriska cirklar, in-/utåtgående banor | Placera dubbletter på godtyckliga positioner |
