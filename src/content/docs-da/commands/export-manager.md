---
title: Export Manager — Download tegninger som DXF eller JSON
description: "Download den aktuelle tegning som DXF eller JSON, og sæt flueben ved de entitetstyper og typografier, der skal med. Begge indeholder geometri, tekst, mål, ledere, skraveringer, solider og blokreferencer samt lag og linjetyper."
keywords: [eksportér DXF, eksportér CAD-fil, download DXF i browser, gem DXF online, eksportér JSON CAD, KulmanLab eksport, download CAD-fil, DXF-eksport, gem tegning som fil, DXF-download]
group: file
order: 6
---

# Export Manager

Kommandoen `Eksportstyring` henter den aktuelle tegning ned på dit filsystem som **DXF** til kompatibilitet med andre CAD-værktøjer eller som **JSON** til fuldtro gemninger inde i KulmanLab CAD. Én tjekliste bestemmer, hvad der kommer i filen.

## Sådan eksporterer du

1. Klik på værktøjslinjeknappen **Export** (downloadikon) i filpanelet, eller skriv `Eksportstyring` i terminalen.
2. Popuppen **Eksportstyring** åbner med en liste over tegningens entitetstyper og en liste over dens typografier, hver række med et afkrydsningsfelt og et antal.
3. Fjern fluebenet ved det, du vil udelade. Alt er sat til fra start.
4. Klik **Eksporter JSON** eller **Eksporter DXF**. Filen hentes til din standardmappe, og popuppen lukker.

Tryk på `Escape` for at lukke popup'en uden at eksportere.

## Vælg hvad der skal eksporteres

Listen **Objekt** har en række for hver type, tegningen faktisk indeholder, blandt:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Listen **Stil** har tre rækker: teksttypografier, ledelinjetypografier og måltypografier. Fjerner du fluebenet ved en, kommer kun dens indbyggede typografier, såsom `Standard`, med i filen.

- **Ét valg gælder begge formater.** Det, du fjerner fluebenet ved, udelades, uanset om du klikker **Eksporter JSON** eller **Eksporter DXF**.
- **Afkrydsningsfeltet i en listes overskrift** sætter eller fjerner flueben i hele listen.
- **Tallene er et øjebliksbillede.** De tages, når popuppen åbner. Luk og åbn igen for at forny dem.
- **Entity-listen dækker modelrummet.** Den tæller og filtrerer kun entiteter i modelrummet. Alt, der er tegnet på et layout eller inde i en blokdefinition, kommer med i filen, uanset hvad der er afkrydset.
- **Intet slettes.** Fluebenene former kun den eksporterede fil; selve tegningen røres ikke.

**Linear Dimensions** dækker lineære, tilpassede og fortsatte mål: én elementtype skabt af tre forskellige kommandoer. Radius, diameter og vinkel har hver sin række.

Det gør en skærefil ligetil. Fjern fluebenet ved Text, målrækkerne, Leaders og Hatches, og **Eksporter DXF** efterlader kun skæregeometri i modelrummet — se [at forberede en DXF til laserskæring](/da/blog/prepare-dxf-for-laser-cutting/).

## Valg af format

| Format | Filtype | Bedst til | Begrænsninger |
|--------|---------|-----------|----------------|
| **JSON** *(indbygget)* | `.json` | At gemme arbejde til genåbning i KulmanLab CAD | Ikke kompatibel med andre CAD-værktøjer |
| **DXF** | `.dxf` | Deling med FreeCAD, LibreCAD osv. | Hvor meget der overlever, afhænger af modtagerprogrammet |

**Hvornår skal du bruge JSON:** når som helst du vil gemme en komplet kopi af dit arbejde. JSON er KulmanLabs indbyggede format og bevarer hver entitet præcist — inklusive mål, ledelinjer, hatches og alle lagdata.

**Hvornår skal du bruge DXF:** når du skal overdrage tegningen til nogen, der bruger et andet CAD-program. Den eksporterede fil bruger AC1032 DXF-format og kan åbnes i de fleste DXF-kompatible værktøjer.

## Hvad der eksporteres pr. format

### JSON-eksport

Alle entitetstyper er inkluderet:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Mål (lineær, justeret, fortsat, radius, diameter, vinkel)
- Leaders (multiledelinjer)
- Hatches, inklusive deres mønster, skalering, vinkel og origin
- Layers og Linetypes
- Layouts med deres visningsvinduer samt tekst-, ledelinje- og målstile
- Solider og blokreferencer, med de blokke de tegner

### DXF-eksport

Alle entitetstyper er inkluderet:

- Lines, Circles, Arcs, Ellipses, Polylines (eksporteret som `LWPOLYLINE`), Splines, Points
- Text
- Mål (lineær, justeret, fortsat, radius, diameter, vinkel)
- Leaders (multiledelinjer)
- Hatches, inklusive deres mønster, skalering, vinkel og origin
- Layers og Linetypes
- Layouts med navne, papirstørrelse og fanerækkefølge, alt hvad der er tegnet på hvert, og deres viewports med skala og lås — så et layout kommer helt tilbage, når filen åbnes igen
- Solider som `SOLID`, og blokreferencer som `INSERT` med deres attributværdier; deres blokke skrives som blokdefinitioner

Filen skrives som AC1032 DXF, så en tegning eksporteret fra KulmanLab åbner med sine påtegninger i behold i andre DXF-kyndige værktøjer i stedet for at ankomme som ren geometri.

Hvad hvert modtagende program så gør med den, varierer stadig — DXF-understøttelse er forskellig fra værktøj til værktøj, og et ældre kan ignorere elementer, som et nyere læser. Skal en tegning se identisk ud alle steder, fanger [Print Manager](../print-manager/) den i stedet som PDF eller billede.

## DXF-enheder

Listen **DXF-enheder** under listerne angiver, hvilken enhed filen erklærer: **Millimeter** (standard), **Centimeter**, **Meter**, **Tommer**, **Fod** eller **Uden enhed**. Tallene skrives præcis som tegnet; kun den erklærede enhed ændres, og det er den, en laserskærer eller et andet CAD-værktøj læser for at dimensionere emnet. Listen starter fra rækken **Enheder** i [Indstillinger](../options/) hver gang Eksportstyring åbnes; en enhed valgt her gælder kun for den eksport, og den næste starter igen fra Indstillinger.

## Navn på den eksporterede fil

Den downloadede fil får navn efter den aktuelle tegningsfil (f.eks. `myplan.json`). Filtypen ændres for at matche det valgte format. En tegning, der aldrig er blevet navngivet, eksporteres som `drawing.dxf` eller `drawing.json`.

## Forskel mellem Export Manager og Print Manager

| Funktion | Export Manager | Print Manager |
|----------|--------|-------|
| Output | Vektor-kildefil (.dxf / .json) | Rasterbillede (.png / .jpeg / .webp / .pdf) |
| Redigerbar i andre værktøjer | Ja (DXF) | Nej |
| Bevarer layers & linetypes | Ja | Nej (rendret fladt) |
| Fanger mål & ledelinjer | Ja | Ja |

Brug **Export Manager**, når du har brug for en redigerbar fil. Brug [Print Manager](../print-manager/), når du har brug for et visuelt øjebliksbillede.

## Relaterede kommandoer

- [Import](../import/) — åbn en DXF- eller JSON-fil
- [Print Manager](../print-manager/) — eksportér lærredet som et PNG-, JPEG-, WebP- eller PDF-billede
- [File Manager](../file-manager/) — gennemse tegninger gemt i browserlager
