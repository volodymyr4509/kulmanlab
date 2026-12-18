---
title: Export Manager — Lagre tegninger som DXF eller JSON på datamaskinen eller i Google Disk
description: "Lagre gjeldende tegning som DXF eller JSON, på datamaskinen din eller i din egen Google Disk, og huk av hvilke entitetstyper og stiler som skal med. Begge inneholder geometri, tekst, mål, ledere, skravurer, solider og blokkreferanser, samt lag og linjetyper."
keywords: [eksporter DXF, lagre DXF i Google Disk, eksporter til Google Drive, eksporter CAD-fil, last ned DXF nettleser, lagre DXF online, eksporter JSON CAD, KulmanLab eksport, last ned CAD-fil, DXF-eksport, lagre tegning som fil, DXF-nedlasting]
group: file
order: 6
---

# Export Manager

Kommandoen `Eksportbehandler` lagrer den gjeldende tegningen som **DXF** for kompatibilitet med andre CAD-verktøy eller som **JSON** for helt tro lagringer inne i KulmanLab CAD. Den havner på datamaskinen din som en nedlasting, eller i en KulmanLab-mappe i din egen [Google Disk](#lagre-i-google-disk). Én sjekkliste bestemmer hva som kommer med i filen.

## Slik eksporterer du

1. Klikk på verktøylinjeknappen **Export** (nedlastingsikon) i filpanelet, eller skriv `Eksportbehandler` i terminalen.
2. Vinduet **Eksportbehandler** åpnes. Til venstre ligger kortene **Format** og **Lagre i**; til høyre, under **Velg hva som skal med**, er en liste over tegningens entitetstyper og en liste over stilene, der hver rad har en avkryssingsboks og et antall. En linje over dem lyder for eksempel *12 av 12 objekter*.
3. Velg **DXF** eller **JSON** under **Format**, og sjekk listen **Enheter** ved siden av.
4. Velg **Denne datamaskinen** eller **Google Disk** under **Lagre i**.
5. Fjern haken ved det du vil utelate. Alt er avkrysset til å begynne med.
6. Klikk **Eksporter**. Vinduet lukkes når filen er lastet ned eller lagret i Disk.

Trykk `Escape`, klikk **Avbryt** eller ✕, eller klikk utenfor vinduet for å lukke det uten å eksportere. Vinduet beholder samme størrelse uansett hvilket format eller mål du velger. **Format** og **Lagre i** huskes til neste gang; en førstegangsbesøkende starter på JSON og Google Disk.

## Velge hva som eksporteres

Listen **Objekt** har en rad for hver type tegningen faktisk inneholder, blant:

Linje · Sirkel · Bue · Ellipse · Polylinje · Spline · Punkt · Tekst · MålRadius · MålDiameter · MålVinkel · MålLineært · Henvisning · Skravering · 2D-flate · Blokkreferanse

Listen **Stil** har tre rader: tekststiler, ledelinjestiler og målstiler. Fjerner du haken ved en av dem, blir bare de innebygde stilene, for eksempel `Standard`, med i filen.

- **Ett valg gjelder begge formatene.** Det du fjerner haken ved, utelates enten formatet er **JSON** eller **DXF**.
- **Avkryssingsboksen i overskriften til en liste** huker av eller fjerner haken for hele listen.
- **Tallene er et øyeblikksbilde.** De tas når vinduet åpnes. Lukk og åpne på nytt for å friske dem opp.
- **Entity-listen dekker modellområdet.** Den teller og filtrerer bare entiteter i modellområdet. Det som er tegnet på et oppsett eller inne i en blokkdefinisjon, havner i filen uansett hva som er krysset av.
- **Ingenting slettes.** Avkryssingen former bare den eksporterte filen; selve tegningen røres ikke.

**MålLineært** dekker lineære, justerte og fortsatte mål: én entitetstype laget av tre ulike kommandoer. Radius, diameter og vinkel har hver sin rad.

Dette gjør en skjærefil enkel. Fjern haken ved Tekst, målradene, Henvisning og Skravering, så etterlater eksport som **DXF** bare skjæregeometri i modellområdet — se [å forberede en DXF for laserskjæring](/no/blog/prepare-dxf-for-laser-cutting/).

## Velge et format

Bryteren **Format** øverst i venstre kolonne velger filtypen for den ene **Eksporter**-knappen.


| Format | Filtype | Best til | Begrensninger |
|--------|---------|----------|----------------|
| **JSON** *(innebygd)* | `.json` | Lagre arbeid for gjenåpning i KulmanLab CAD | Ikke kompatibel med andre CAD-verktøy |
| **DXF** | `.dxf` | Deling med FreeCAD, LibreCAD osv. | Hvor mye som overlever, avhenger av mottakerprogrammet |

**Når du bør bruke JSON:** når som helst du vil lagre en komplett kopi av arbeidet ditt. JSON er KulmanLabs innebygde format og bevarer hver entitet nøyaktig — inkludert mål, ledelinjer, hatcher og alle lagdata.

**Når du bør bruke DXF:** når du må overlevere tegningen til noen som bruker en annen CAD-applikasjon. Den eksporterte filen bruker AC1032 DXF-format og kan åpnes i de fleste DXF-kompatible verktøy.

## Lagre i Google Disk

Velg **Google Disk** under **Lagre i** for å legge filen i din egen Disk i stedet for å laste den ned. Et notat under valget sier hvor den havner.

- **En KulmanLab-mappe.** Filen legges i en mappe som heter KulmanLab i Disken din. KulmanLab ber Google bare om tilgang til filer det selv lagrer (tillatelsen `drive.file`), så det kan ikke nå noe annet i Disken din.
- **Å lagre på nytt oppdaterer filen.** Eksporterer du den samme tegningen i samme format igjen, overskrives filen i Disk i stedet for at det legges til en kopi. En DXF og en JSON av én tegning er to separate filer.
- **Pålogging.** Første gang åpner Google et påloggingsvindu som ber om den tilgangen. Etter det bruker KulmanLab tilgangen på nytt så lenge den varer, så du blir spurt sjeldnere. Du kan fjerne tilgangen når som helst i tillatelsene til Google-kontoen din.
- **Når det er ferdig.** Terminalen melder *Lagret i Google Disk* med filnavnet.

Hvis lagringen mislykkes, vises en melding ved siden av **Eksporter**, og vinduet blir åpent så du kan prøve igjen:

| Melding | Hva du bør gjøre |
|---|---|
| Tilgang til Google Disk ble ikke tillatt | Du lukket eller avslo Googles vindu. Eksporter igjen og tillat tilgang. |
| Påloggingsvinduet til Google ble blokkert | Tillat forgrunnsvinduer for dette nettstedet og prøv igjen. |
| Kunne ikke lagre i Google Disk | Sjekk tilkoblingen og prøv igjen. |

Velg **Denne datamaskinen** i stedet, så laster nettleseren ned filen, vanligvis til Nedlastinger-mappen, og hver eksport lager en ny fil.

:::note Ikke tilgjengelig overalt
Google kan ikke nås fra enkelte land. Der er kortet **Lagre i** skjult, og Export Manager laster bare ned.
:::

## Hva som eksporteres per format

### JSON-eksport

Alle entitetstyper er inkludert:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Mål (lineær, justert, fortsatt, radius, diameter, vinkel)
- Leaders (multi-ledelinjer)
- Hatches, inkludert mønster, skalering, vinkel og origo
- Layers og Linetypes
- Oppsett med visningsvinduene sine, og tekst-, henvisnings- og målstiler
- Solider og blokkreferanser, med blokkene de tegner

### DXF-eksport

Alle entitetstyper er inkludert:

- Lines, Circles, Arcs, Ellipses, Polylines (eksportert som `LWPOLYLINE`), Splines, Points
- Text, skrevet som `MTEXT` med formateringen for hver tekstdel — skrift, høyde, fet, kursiv, understreking, gjennomstreking
- Mål (lineær, justert, fortsatt, radius, diameter, vinkel), som vanlige `DIMENSION`-entiteter
- Leaders, som `MULTILEADER`
- Hatches, med mønster, skalering, vinkel og origo
- Layers og Linetypes
- Layouter med navn, papirstørrelse og fanerekkefølge, alt som er tegnet på hver, og visningsvinduene deres med målestokk og lås — så en layout kommer tilbake uendret når filen åpnes igjen
- Solider som `SOLID`, og blokkreferanser som `INSERT` med attributtverdiene sine; blokkene skrives som blokkdefinisjoner

Filen skrives som AC1032-DXF, så en tegning eksportert fra KulmanLab åpnes med påtegningene sine i behold i andre DXF-kyndige verktøy i stedet for å komme fram som ren geometri.

Hva hvert mottakerprogram så gjør med den, varierer fortsatt — DXF-støtten er ulik fra verktøy til verktøy, og et eldre kan overse elementer som et nyere leser. Må en tegning se lik ut overalt, fanger [Print Manager](../print-manager/) den heller som PDF eller bilde.

## Enheter

Listen **Enheter** under **Format** angir hvilken enhet en DXF oppgir: millimeter (standard), centimeter, meter, tommer, fot eller uten enhet. Tallene skrives nøyaktig som tegnet; bare den oppgitte enheten endres, og det er den en laserskjærer eller et annet CAD-verktøy leser for å dimensjonere delen. Den vises også for JSON, men bare en DXF skrives i en enhet.

Listen starter fra raden **Enheter** i [Alternativer](../options/) hver gang Eksportbehandler åpnes; en enhet valgt her gjelder bare den eksporten, og den neste starter fra Alternativer igjen.

## Navn på eksportert fil

Filen får navn etter gjeldende tegningsfil (f.eks. `myplan.json`). Filtypen endres for å matche det valgte formatet, enten den lastes ned eller lagres i Disk. En tegning som aldri har fått navn, eksporteres som `drawing.dxf` eller `drawing.json`.

## Forskjell mellom Export Manager og Print Manager

| Funksjon | Export Manager | Print Manager |
|----------|-----------------|-----------------|
| Utdata | Vektorkildefil (.dxf / .json) | Rasterbilde (.png / .jpeg / .webp / .pdf) |
| Redigerbar i andre verktøy | Ja (DXF) | Nei |
| Bevarer layers & linetypes | Ja | Nei (rendret flatt) |
| Fanger mål & ledelinjer | Ja | Ja |

Bruk **Export Manager** når du trenger en redigerbar fil. Bruk [Print Manager](../print-manager/) når du trenger et visuelt øyeblikksbilde.

## Relaterte kommandoer

- [Import](../import/) — åpne en DXF- eller JSON-fil, fra datamaskinen din eller Google Disk
- [Share](../share/) — lag en lenke som åpner en kopi av tegningen
- [Print Manager](../print-manager/) — eksporter lerretet som et PNG-, JPEG-, WebP- eller PDF-bilde
- [File Manager](../file-manager/) — bla gjennom tegninger lagret i nettleserlagring
