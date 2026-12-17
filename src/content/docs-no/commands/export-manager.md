---
title: Export Manager — Last ned tegninger som DXF eller JSON
description: "Last ned gjeldende tegning som DXF eller JSON, og huk av hvilke entitetstyper og stiler som skal med. Begge inneholder geometri, tekst, mål, ledere, skravurer, solider og blokkreferanser, samt lag og linjetyper."
keywords: [eksporter DXF, eksporter CAD-fil, last ned DXF nettleser, lagre DXF online, eksporter JSON CAD, KulmanLab eksport, last ned CAD-fil, DXF-eksport, lagre tegning som fil, DXF-nedlasting]
group: file
order: 6
---

# Export Manager

Kommandoen `Eksportbehandler` laster den gjeldende tegningen ned til filsystemet ditt, som **DXF** for kompatibilitet med andre CAD-verktøy eller som **JSON** for helt tro lagringer inne i KulmanLab CAD. Én sjekkliste bestemmer hva som kommer med i filen.

## Slik eksporterer du

1. Klikk på verktøylinjeknappen **Export** (nedlastingsikon) i filpanelet, eller skriv `Eksportbehandler` i terminalen.
2. Popup-vinduet **Export Manager** åpnes med en liste over tegningens entitetstyper og en liste over stilene, der hver rad har en avkryssingsboks og et antall.
3. Fjern haken ved det du vil utelate. Alt er avkrysset til å begynne med.
4. Klikk **Eksporter JSON** eller **Eksporter DXF**. Filen lastes ned til standardmappen din, og vinduet lukkes.

Trykk `Escape` for å lukke popup-vinduet uten å eksportere.

## Velge hva som eksporteres

Listen **Objekt** har en rad for hver type tegningen faktisk inneholder, blant:

Linje · Sirkel · Bue · Ellipse · Polylinje · Spline · Punkt · Tekst · MålRadius · MålDiameter · MålVinkel · MålLineært · Henvisning · Skravering · 2D-flate · Blokkreferanse

Listen **Stil** har tre rader: tekststiler, ledelinjestiler og målstiler. Fjerner du haken ved en av dem, blir bare de innebygde stilene, for eksempel `Standard`, med i filen.

- **Ett valg gjelder begge formatene.** Det du fjerner haken ved, utelates enten du klikker **Eksporter JSON** eller **Eksporter DXF**.
- **Avkryssingsboksen i overskriften til en liste** huker av eller fjerner haken for hele listen.
- **Tallene er et øyeblikksbilde.** De tas når vinduet åpnes. Lukk og åpne på nytt for å friske dem opp.
- **Entity-listen dekker modellområdet.** Den teller og filtrerer bare entiteter i modellområdet. Det som er tegnet på et oppsett eller inne i en blokkdefinisjon, havner i filen uansett hva som er krysset av.
- **Ingenting slettes.** Avkryssingen former bare den eksporterte filen; selve tegningen røres ikke.

**MålLineært** dekker lineære, justerte og fortsatte mål: én entitetstype laget av tre ulike kommandoer. Radius, diameter og vinkel har hver sin rad.

Dette gjør en skjærefil enkel. Fjern haken ved Tekst, målradene, Henvisning og Skravering, så etterlater **Eksporter DXF** bare skjæregeometri i modellområdet — se [å forberede en DXF for laserskjæring](/no/blog/prepare-dxf-for-laser-cutting/).

## Velge et format

| Format | Filtype | Best til | Begrensninger |
|--------|---------|----------|----------------|
| **JSON** *(innebygd)* | `.json` | Lagre arbeid for gjenåpning i KulmanLab CAD | Ikke kompatibel med andre CAD-verktøy |
| **DXF** | `.dxf` | Deling med FreeCAD, LibreCAD osv. | Hvor mye som overlever, avhenger av mottakerprogrammet |

**Når du bør bruke JSON:** når som helst du vil lagre en komplett kopi av arbeidet ditt. JSON er KulmanLabs innebygde format og bevarer hver entitet nøyaktig — inkludert mål, ledelinjer, hatcher og alle lagdata.

**Når du bør bruke DXF:** når du må overlevere tegningen til noen som bruker en annen CAD-applikasjon. Den eksporterte filen bruker AC1032 DXF-format og kan åpnes i de fleste DXF-kompatible verktøy.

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

## DXF-enheter

Listen **DXF-enheter** under de to listene angir hvilken enhet filen oppgir: Millimeter (standard), Centimeter, Meter, Tommer, Fot eller Uten enhet. Tallene skrives nøyaktig som tegnet; bare den oppgitte enheten endres, og det er den en laserskjærer eller et annet CAD-verktøy leser for å dimensjonere delen. Listen starter fra raden **Enheter** i [Alternativer](../options/) hver gang Eksportbehandler åpnes; en enhet valgt her gjelder bare den eksporten, og den neste starter fra Alternativer igjen.

## Navn på eksportert fil

Den nedlastede filen får navn etter gjeldende tegningsfil (f.eks. `myplan.json`). Filtypen endres for å matche det valgte formatet. En tegning som aldri har fått navn, eksporteres som `drawing.dxf` eller `drawing.json`.

## Forskjell mellom Export Manager og Print Manager

| Funksjon | Export Manager | Print Manager |
|----------|-----------------|-----------------|
| Utdata | Vektorkildefil (.dxf / .json) | Rasterbilde (.png / .jpeg / .webp / .pdf) |
| Redigerbar i andre verktøy | Ja (DXF) | Nei |
| Bevarer layers & linetypes | Ja | Nei (rendret flatt) |
| Fanger mål & ledelinjer | Ja | Ja |

Bruk **Export Manager** når du trenger en redigerbar fil. Bruk [Print Manager](../print-manager/) når du trenger et visuelt øyeblikksbilde.

## Relaterte kommandoer

- [Import](../import/) — åpne en DXF- eller JSON-fil
- [Print Manager](../print-manager/) — eksporter lerretet som et PNG-, JPEG-, WebP- eller PDF-bilde
- [File Manager](../file-manager/) — bla gjennom tegninger lagret i nettleserlagring
