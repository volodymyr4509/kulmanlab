---
title: "Polyline — Rita banor med flera segment som en enda entitet"
description: "Polyline-kommandot ritar valfritt antal sammankopplade raka eller bågsegment lagrade som en enda LWPOLYLINE-entitet. Växla Båge-läget med B för bågar med tangentiell fortsättning. Vertex- och segmentmittpunktsgrepp låter dig omforma valfri del av banan efter skapandet."
keywords: [CAD polyline-kommando, rita polyline CAD, bana med flera segment CAD, LWPOLYLINE DXF, omforma polyline, vertexgrepp CAD, offset polyline, kulmanlab]
group: shapes
order: 2
---

# Polyline

`Polylinje`-kommandot ritar en sammankopplad bana med valfritt antal raka eller bågsegment, alla lagrade som en enda `LWPOLYLINE`-entitet. Eftersom hela banan är ett objekt markerar en markering alla segment samtidigt — flytta, rotera eller skala hela formen i en enda operation. Detta är den viktigaste skillnaden från kedjade [Lines](../line/), där varje segment är en fristående entitet.

Polylinjer kan också vara **slutna**: [Rectangle](../rectangle/)-kommandot använder samma `LWPOLYLINE`-entitet med en close-flagga inställd.

## Rita en polyline

1. Skriv `Polylinje` i terminalen eller klicka på **Polyline**-knappen i verktygsfältet.
2. **Klicka på den första punkten**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på varje efterföljande punkt** — varje klick lägger till ett segment. Koordinatinmatning fungerar vid varje steg.
4. Tryck **Enter** eller **Space** för att avsluta (kräver minst 2 placerade punkter).

```
  ●──────●
  1st    2nd
          \
           \  segment 3 (in progress — cursor here)
            ●  ← click to add, Enter/Space to finish
```

Att trycka på **Escape** när som helst kasserar alla placerade punkter och avslutar kommandot.

## Stäng och Ångra

- **Ångra** (`Å`), från och med det första segmentet, tar tillbaka det senaste segmentet och fortsätter från vertexen före det.
- **Stäng** (`S`), från och med det andra segmentet, drar ett segment till tillbaka till den första vertexen och avslutar en sluten polylinje. I bågläget är det avslutande segmentet en båge tangentiell mot det föregående.

Bokstäverna följer gränssnittets språk.

## Rita ett bågsegment

Tryck på **B** när som helst efter den första vertexen för att växla bågläget — samma inline-alternativmönster som [Rotate](../rotate/)-kommandots Kopia-alternativ använder. Uppmaningen visar det aktuella läget som `[Båge=på]` / `[Båge=av]`; att trycka på **B** igen växlar tillbaka det, så raka och bågsegment kan blandas fritt i en polyline.

När bågläget är på är varje nytt segment en tangentiell fortsättningsbåge — den börjar tangentiellt till det som kom direkt före den (föregående linjesegments riktning, eller föregående bågens sluttangent); det allra första segmentet pekar som standard österut, eftersom det inte har något att vara tangentiellt till.

Växlar du tillbaka till `[Båge=av]` återupptas raka segment från där den senaste vertexen hamnade, och du kan växla igen för en ny båge — det finns ingen gräns för hur många gånger du byter inom en polyline.

## Koordinatinmatning

Istället för att klicka kan du skriva en exakt position för valfri vertex:

1. Skriv X-värdet.
2. Tryck `,` — terminalen visar `[X], [Y{cursor}]`.
3. Skriv Y-värdet.
4. Tryck **Enter** för att placera vertexen.

## Vinkellåsning och exakt segmentlängd

Samma vinkellåsningslogik som [Line](../line/#vinkellåsning-och-exakt-längdinmatning)-kommandot gäller mellan två efterföljande punkter. När låst till en axel:

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.` | Lägg till siffra till segmentlängden |
| `-` | Negativ längd — vänder riktningen längs axeln (endast första tecknet) |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` | Placera nästa punkt på det skrivna avståndet |

Den aktuella ackumulerade längden visas i terminalens uppmaning i realtid. Att klicka medan låst projicerar på axeln så den nya vertexen hamnar exakt på den.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Starta inmatning av X-koordinat, eller segmentlängd när vinkellåst |
| `,` | Lås X och flytta till Y-inmatning |
| `B` | Växla bågläge för nästa segment (efter första vertexen, utan pågående inmatning) |
| `Å` | Ångra senaste segmentet (från och med det första segmentet, utan pågående inmatning) |
| `S` | Stäng polylinjen och avsluta (från och med det andra segmentet, utan pågående inmatning) |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` | Bekräfta skriven koordinat eller längd, eller avsluta polylinjen om inget är skrivet och ≥ 2 punkter finns |
| `Space` | Avsluta polylinjen (samma som Enter när ingen inmatning pågår) |
| `Escape` | Kassera alla punkter och avsluta |

## Grippredigering — vertexer och segmentmittpunkter

En markerad polyline visar två typer av grepp:

| Grepp | Position | Vad det gör |
|------|----------|--------------|
| **Vertex** | Vid varje placerad punkt | Dra för att omplacera den vertexen; alla anslutna segment sträcks för att följa med |
| **Segmentmittpunkt** | Mitten av varje segment | På ett rakt segment, dra för att förflytta **båda** slutpunkterna tillsammans, med segmentets längd och vinkel bevarade; på ett bågsegment, dra för att böja det |

Segmentmittpunktsgreppet låter dig glida ett enskilt rakt segment i sidled utan att ändra dess längd. På en [Line](../line/) aktiverar mittpunktsgreppet istället Move-kommandot för hela entiteten.

På ett **bågsegment** omformar en dragning av endera ändvertexen bågen, med dess bulge (mittpunktsvinkel) konstant och anpassad genom den nya positionen. En dragning av mittpunktsgreppet böjer bågen: båda ändvertexerna ligger kvar och bågen går genom den dragna punkten.

Det finns inget enda "flytta hela polylinjen"-grepp. Använd [Move](../move/)-kommandot för att flytta hela banan.

## Markera polylinjer

| Metod | Beteende |
|--------|-----------|
| **Klicka** | Markerar polylinjen om klicket hamnar inom träffavståndet för något segment |
| **Dra åt höger** (strikt) | Hela banan, bågar inräknade, måste hamna innanför rutan |
| **Dra åt vänster** (korsande) | Varje segment som korsar rutans gräns markerar hela polylinjen |

Eftersom en polyline är en enda entitet markerar en korsande markering som berör något segment alla segment.

## Kommandon som stöds för redigering

Polylinjer stöder varje allmän transformation, plus offset, trim, extend, fillet och chamfer — bågsegment stöds fullt ut av alla dessa utom Chamfer, som bara väljer ett **rakt** segment (ett bågsegment kan inte fasas — använd [Fillet](../fillet/) i stället, eller klipp bort det först):

| Kommando | Vad som händer med polylinjen |
|---------|------------------------------|
| [Move](../move/) | Förflyttar alla vertexer med samma förskjutning |
| [Copy](../copy/) | Skapar en identisk polyline på en ny position |
| [Rotate](../rotate/) | Roterar alla vertexer runt den valda baspunkten |
| [Mirror](../mirror/) | Speglar alla vertexer över spegelaxeln |
| [Scale](../scale/) | Skalar alla vertexer enhetligt från baspunkten |
| [Offset](../offset/) | Skapar en parallell polyline på ett fast vinkelrätt avstånd — bågsegment förskjuts till en ny radie, precis som en fristående [Arc](../arc/) |
| [Trim](../trim/) | Tar bort delen mellan två skärningspunkter, raka och bågsegment lika |
| [Extend](../extend/) | Förlänger det första eller sista segmentet till nästa gräns — ett avslutande bågsegment växer längs sin egen cirkel |
| [Fillet](../fillet/) | Rundar ett hörn mellan två **intilliggande** segment, raka eller bågar, med en tangentiell båge som infogas i polylinjen som ett nytt bulge-segment |
| [Chamfer](../chamfer/) | Fasar endast ett hörn mellan två **intilliggande raka** segment; ett bågsegment i det hörnet hoppas över vid valet |
| [Explode](../explode/) | Delar upp polylinjen i fristående linje- och bågentiteter, en per segment |
| [Delete](../delete/) | Tar bort polylinjen från ritningen |

Att filleta ett polylinjesegment mot något annat än sitt eget grannsegment förblir inte en enkel redigering på plats — se [Fillet](../fillet/) för resultatet (sammanslagning till en enda ny polylinje, sammanlänkad av fillet-bågen).

## Egenskaper

När en polyline är markerad visar egenskapspanelen:

**Allmänt**

| Egenskap | Standard | Betydelse |
|----------|---------|---------|
| Color | 256 (ByLayer) | ACI-färgindex |
| Layer | `0` | Lagertilldelning |
| Linetype | ByLayer | Namngivet linjetypsmönster |
| Linetype Scale | 1 | Skalfaktor på linjetypsmönstret |
| Linjetjocklek | ByLayer | Streckets bredd på skärmen och i utskrift |

**Geometri**

| Egenskap | Betydelse |
|----------|---------|
| Closed | Om den sista vertexen ansluter tillbaka till den första |
| Vertices | Koordinatlista för alla vertexer |

## Polyline vs Line — vilken ska du använda

| | Polyline | Line |
|---|---------|------|
| Antal entiteter | En `LWPOLYLINE` för hela banan | En `LINE` per segment |
| Sluten form | Ja (close-flagga) | Nej |
| Bågsegment | Ja, per segment via `Båge`-växeln | Nej — ett böjt segment behöver en separat [Arc](../arc/)-entitet |
| Trim / Extend | Ja | Ja — segment för segment |
| Segmentmittpunktsgrepp | Förflyttar hela segmentet | Aktiverar Move för entiteten |
| Bäst för | Omrids, konturer, former du behåller hela | Konstruktionslinjer, geometri du kommer klippa |

## DXF — LWPOLYLINE-entitet

Polylinjer sparas som `LWPOLYLINE`-entiteter i DXF-filen. Alla egenskaper — vertexkoordinater, close-flagga, färg, lager, linjetyp, linjetypsskala och linjetjocklek — genomgår en tur-och-retur utan förlust. Rektanglar ritade med [Rectangle](../rectangle/)-kommandot sparas också som `LWPOLYLINE` (sluten, fyra vertexer) och går inte att skilja åt på DXF-nivå.

Varje vertex bär också en **bulge** (DXF-gruppkod 42) — 0 för ett rakt segment till nästa vertex, eller det teckenbehäftade värdet tangens av en fjärdedel av vinkeln för ett böjt (positivt går moturs, negativt medurs). Bulge-värden bevaras förlustfritt, så en polylinje med bågsegment importerad från ett annat CAD-programs DXF renderas, markeras, grippredigeras, klipps, förlängs och skrafferas precis som en som ritats här med Båge-alternativet.

`LWPOLYLINE`-entiteter från vilken DXF-kompatibel applikation som helst (LibreCAD, FreeCAD, etc.) läses tillbaka som fullt redigerbara polylinjer i editorn.
