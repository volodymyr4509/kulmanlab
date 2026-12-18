---
title: Export Manager — Gem tegninger som DXF eller JSON på din computer eller i Google Drev
description: "Gem den aktuelle tegning som DXF eller JSON, på din computer eller i dit eget Google Drev, og sæt flueben ved de entitetstyper og typografier, der skal med. Begge indeholder geometri, tekst, mål, ledere, skraveringer, solider og blokreferencer samt lag og linjetyper."
keywords: [eksportér DXF, gem DXF i Google Drev, eksportér til Google Drev, eksportér CAD-fil, download DXF i browser, gem DXF online, eksportér JSON CAD, KulmanLab eksport, download CAD-fil, DXF-eksport, gem tegning som fil, DXF-download]
group: file
order: 6
---

# Export Manager

Kommandoen `Eksportstyring` gemmer den aktuelle tegning som **DXF** til kompatibilitet med andre CAD-værktøjer eller som **JSON** til fuldtro gemninger inde i KulmanLab CAD. Den går til din computer som en download eller til en KulmanLab-mappe i dit eget [Google Drev](#gem-i-google-drev). Én tjekliste bestemmer, hvad der kommer i filen.

## Sådan eksporterer du

1. Klik på værktøjslinjeknappen **Export** (downloadikon) i filpanelet, eller skriv `Eksportstyring` i terminalen.
2. Vinduet **Eksportstyring** åbner. Til venstre er kortene **Format** og **Gem i**; til højre, under **Vælg hvad der skal med**, er en liste over tegningens entitetstyper og en liste over dens typografier, hver række med et afkrydsningsfelt og et antal. En linje over dem lyder for eksempel *12 af 12 objekter*.
3. Vælg **DXF** eller **JSON** under **Format**, og tjek listen **Enheder** ved siden af.
4. Under **Gem i** vælger du **Denne computer** eller **Google Drev**.
5. Fjern fluebenet ved det, du vil udelade. Alt er sat til fra start.
6. Klik **Eksporter**. Vinduet lukker, når filen er hentet eller gemt i Drev.

Tryk på `Escape`, klik på **Annuller** eller ✕, eller klik uden for vinduet for at lukke det uden at eksportere. Vinduet har samme størrelse, uanset hvilket format eller hvilken destination du vælger. **Format** og **Gem i** huskes til næste gang; en førstegangsbesøgende starter med JSON og Google Drev.

## Vælg hvad der skal eksporteres

Listen **Objekt** har en række for hver type, tegningen faktisk indeholder, blandt:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Listen **Stil** har tre rækker: teksttypografier, ledelinjetypografier og måltypografier. Fjerner du fluebenet ved en, kommer kun dens indbyggede typografier, såsom `Standard`, med i filen.

- **Ét valg gælder begge formater.** Det, du fjerner fluebenet ved, udelades, uanset om formatet er **JSON** eller **DXF**.
- **Afkrydsningsfeltet i en listes overskrift** sætter eller fjerner flueben i hele listen.
- **Tallene er et øjebliksbillede.** De tages, når popuppen åbner. Luk og åbn igen for at forny dem.
- **Entity-listen dækker modelrummet.** Den tæller og filtrerer kun entiteter i modelrummet. Alt, der er tegnet på et layout eller inde i en blokdefinition, kommer med i filen, uanset hvad der er afkrydset.
- **Intet slettes.** Fluebenene former kun den eksporterede fil; selve tegningen røres ikke.

**Linear Dimensions** dækker lineære, tilpassede og fortsatte mål: én elementtype skabt af tre forskellige kommandoer. Radius, diameter og vinkel har hver sin række.

Det gør en skærefil ligetil. Fjern fluebenet ved Text, målrækkerne, Leaders og Hatches, og eksport som **DXF** efterlader kun skæregeometri i modelrummet — se [at forberede en DXF til laserskæring](/da/blog/prepare-dxf-for-laser-cutting/).

## Valg af format

Kontakten **Format** øverst i venstre kolonne vælger filtypen til den ene knap **Eksporter**.

| Format | Filtype | Bedst til | Begrænsninger |
|--------|---------|-----------|----------------|
| **JSON** *(indbygget)* | `.json` | At gemme arbejde til genåbning i KulmanLab CAD | Ikke kompatibel med andre CAD-værktøjer |
| **DXF** | `.dxf` | Deling med FreeCAD, LibreCAD osv. | Hvor meget der overlever, afhænger af modtagerprogrammet |

**Hvornår skal du bruge JSON:** når som helst du vil gemme en komplet kopi af dit arbejde. JSON er KulmanLabs indbyggede format og bevarer hver entitet præcist — inklusive mål, ledelinjer, hatches og alle lagdata.

**Hvornår skal du bruge DXF:** når du skal overdrage tegningen til nogen, der bruger et andet CAD-program. Den eksporterede fil bruger AC1032 DXF-format og kan åbnes i de fleste DXF-kompatible værktøjer.

## Gem i Google Drev

Vælg **Google Drev** under **Gem i** for at lægge filen i dit eget Drev i stedet for at downloade den. En note under valget siger, hvor den havner.

- **En KulmanLab-mappe.** Filen havner i en mappe med navnet KulmanLab i dit Drev. KulmanLab beder kun Google om adgang til filer, det selv gemmer (tilladelsen `drive.file`), så det kan ikke nå andet i dit Drev.
- **Gemmer du igen, opdateres filen.** Eksporterer du den samme tegning i det samme format igen, overskrives dens Drev-fil i stedet for at tilføje en kopi. En DXF og en JSON af samme tegning er to adskilte filer.
- **Login.** Første gang åbner Google et loginvindue og beder om den adgang. Derefter genbruger KulmanLab adgangen, så længe den varer, så du spørges sjældnere. Du kan til enhver tid fjerne dens adgang i din Google-kontos tilladelser.
- **Når det er færdigt.** Terminalen melder *Gemt i Google Drev* med filnavnet.

Hvis det mislykkes at gemme, vises en besked ved siden af **Eksporter**, og vinduet bliver åbent, så du kan prøve igen:

| Besked | Hvad du skal gøre |
|---|---|
| Adgang til Google Drev blev ikke tilladt | Du lukkede eller afviste Googles vindue. Eksportér igen, og tillad adgang. |
| Googles login-vindue blev blokeret | Tillad pop op-vinduer for dette websted, og prøv igen. |
| Kunne ikke gemme i Google Drev | Tjek din forbindelse, og prøv igen. |

Vælg **Denne computer** i stedet, så downloader browseren filen, normalt til mappen Overførsler, og hver eksport laver en ny fil.

:::note Ikke tilgængeligt overalt
Google kan ikke nås fra nogle lande. Dér er kortet **Gem i** skjult, og Eksportstyring kan kun downloade.
:::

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

## Enheder

Listen **Enheder** under **Format** angiver, hvilken enhed en DXF erklærer: **Millimeter** (standard), **Centimeter**, **Meter**, **Tommer**, **Fod** eller **Uden enhed**. Tallene skrives præcis som tegnet; kun den erklærede enhed ændres, og det er den, en laserskærer eller et andet CAD-værktøj læser for at dimensionere emnet. Den vises også for JSON, men kun en DXF skrives i en enhed.

Listen starter fra rækken **Enheder** i [Indstillinger](../options/) hver gang Eksportstyring åbnes; en enhed valgt her gælder kun for den eksport, og den næste starter igen fra Indstillinger.

## Navn på den eksporterede fil

Filen får navn efter den aktuelle tegningsfil (f.eks. `myplan.json`). Filtypen ændres for at matche det valgte format, uanset om den downloades eller gemmes i Drev. En tegning, der aldrig er blevet navngivet, eksporteres som `drawing.dxf` eller `drawing.json`.

## Forskel mellem Export Manager og Print Manager

| Funktion | Export Manager | Print Manager |
|----------|--------|-------|
| Output | Vektor-kildefil (.dxf / .json) | Rasterbillede (.png / .jpeg / .webp / .pdf) |
| Redigerbar i andre værktøjer | Ja (DXF) | Nej |
| Bevarer layers & linetypes | Ja | Nej (rendret fladt) |
| Fanger mål & ledelinjer | Ja | Ja |

Brug **Export Manager**, når du har brug for en redigerbar fil. Brug [Print Manager](../print-manager/), når du har brug for et visuelt øjebliksbillede.

## Relaterede kommandoer

- [Import](../import/) — åbn en DXF- eller JSON-fil, fra din computer eller Google Drev
- [Share](../share/) — lav et link, der åbner en kopi af tegningen
- [Print Manager](../print-manager/) — eksportér lærredet som et PNG-, JPEG-, WebP- eller PDF-billede
- [File Manager](../file-manager/) — gennemse tegninger gemt i browserlager
