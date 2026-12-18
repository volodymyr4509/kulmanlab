---
title: KulmanLab CAD — Kommandoreferanse
description: KulmanLab CAD kommandoreferanse — komplett guide til hver tegne-, rediger-, merknader-, lag-, mål- og filkommando i KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD-kommandoer, gratis nettleser-CAD, DXF-editor på nett, tegnekommandoer, kulmanlab-kommandoer]
group: overview
order: 1
---

# KulmanLab CAD — Kommandoreferanse

Velkommen til **KulmanLab CAD**s kommandoreferanse. [KulmanLab CAD](https://kulmanlab.com) er et gratis nettleserbasert CAD-verktøy for å tegne, redigere og eksportere DXF-filer — ingen installasjon nødvendig. Bruk sidepanelet til å bla gjennom alle tilgjengelige kommandoer gruppert etter panel.

## Former

| Kommando | Hva den gjør |
|---------|-------------|
| [Line](./commands/line/) | Tegn en rett linje mellom to punkter |
| [Polyline](./commands/polyline/) | Tegn en åpen bane med flere segmenter |
| [Rectangle](./commands/rectangle/) | Tegn et aksejustert rektangel |
| [Polygon](./commands/polygon/) | Tegn en regulær mangekant fra sentrum eller en kant |
| [Circle](./commands/circle/) | Tegn en sirkel fra senter og radius eller diameter, eller gjennom to eller tre punkter |
| [Arc](./commands/arc/) | Tegn en bue gjennom tre punkter, eller fra start, sentrum, slutt, vinkel, lengde, retning eller radius |
| [Ellipse](./commands/ellipse/) | Tegn en ellipse med senter og to akser |
| [Hatch](./commands/hatch/) | Fyll området rundt et klikket punkt med et mønster |
| [Spline CV](./commands/spline-cv/) | Tegn en spline ved å plassere kontrollpunkter |
| [Spline Fit](./commands/spline-fit/) | Tegn en spline som går gjennom klikkede punkter |
| [Point](./commands/point/) | Plasser punkter på klikkede eller innskrevne posisjoner |
| [Point Divide](./commands/point-divide/) | Plasser punkter som deler et objekt i like lengder |
| [Point Interval](./commands/point-interval/) | Plasser punkter med fast avstand langs et objekt |

## Rediger

| Kommando | Hva den gjør |
|---------|-------------|
| [Move](./commands/move/) | Flytt markerte entiteter til en ny posisjon |
| [Copy](./commands/copy/) | Kopier markerte entiteter til en ny posisjon |
| [Rotate](./commands/rotate/) | Roter markerte entiteter rundt et basispunkt |
| [Mirror](./commands/mirror/) | Speilvend markerte entiteter over en linje |
| [Scale](./commands/scale/) | Skaler markerte entiteter rundt et basispunkt |
| [Align](./commands/align/) | Flytt, roter og eventuelt skaler entiteter ved hjelp av punktpar |
| [Stretch](./commands/stretch/) | Flytt punktene innenfor markeringsvinduet og la resten stå |
| [Delete](./commands/delete/) | Fjern markerte entiteter fra tegningen |
| [Trim](./commands/trim/) | Trim en linje, bue, sirkel, ellipse, polylinje eller spline ved skjæringspunktene |
| [Extend](./commands/extend/) | Forleng en linje, bue, ellipse eller åpen polylinje til nærmeste grense |
| [Offset](./commands/offset/) | Lag en parallell kopi av en entitet i en gitt avstand |
| [Fillet](./commands/fillet/) | Avrund et hjørne mellom to linjer, buer, sirkler eller polylinjesegmenter med en tangentbue |
| [Chamfer](./commands/chamfer/) | Skjær et rett diagonalt hjørne mellom to linjer eller polylinjer |
| [Explode](./commands/explode/) | Del opp en polylinje i linjer og buer, eller en blokk i det den tegner |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopier markeringen til systemets utklippstavle |
| [Clipboard Paste](./commands/clipboard-paste/) | Lim inn entiteter fra systemets utklippstavle |
| [Undo](./commands/undo/) | Angre siste handling |
| [Redo](./commands/redo/) | Gjenta siste angrede handling |
| [Array Grid](./commands/array-grid/) | Lag et rutenett av kopier fra markerte entiteter |
| [Array Polar](./commands/array-polar/) | Gjenta objekter rundt et sentrum |

## Merknader

| Kommando | Hva den gjør |
|---------|-------------|
| [Text](./commands/text/) | Plasser en tekstetikett på lerretet |
| [Leader](./commands/leader/) | Tegn en multileader-annotasjon med pilspiss og tekst |
| [LeaderAdd](./commands/leader-add/) | Legg til en ekstra arm på en eksisterende multileader |
| [LeaderRemove](./commands/leader-remove/) | Fjern en arm fra en eksisterende multileader |
| [Dimension Linear](./commands/dim-linear/) | Legg til et horisontalt eller vertikalt mål |
| [Dimension Aligned](./commands/dim-aligned/) | Legg til et mål justert mot to punkter |
| [Dimension Continue](./commands/dim-continue/) | Kjed et nytt mål fra det forrige |
| [Dimension Radius](./commands/dim-radius/) | Legg til et radiusmål på en sirkel eller bue |
| [Dimension Diameter](./commands/dim-diameter/) | Legg til et diametermål på en sirkel eller bue |
| [Dimension Angular](./commands/dim-angular/) | Legg til et vinkelmål på to linjer, en bue eller en sirkel |

## Lag

| Kommando | Hva den gjør |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Legg til lag og rediger for hvert frysing, låsing, plot, farge, linjetykkelse og linetype |
| [LayerMakeCurrent](./commands/layer-make-current/) | Sett gjeldende lag til å samsvare med en klikket entitets lag |
| [LayerMatch](./commands/layer-match/) | Tildel markerte entiteter på nytt til laget for en kildeentitet |
| [LayerIsolate](./commands/layer-isolate/) | Frys alle lag unntatt de markerte entitetenes |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Fjern frysing av alle lag i ett steg |
| [Isolate](./commands/isolate/) | Skjul alt unntatt objektene du velger |
| [Hide](./commands/hide/) | Skjul objektene du velger |
| [Unisolate](./commands/unisolate/) | Vis alt som Isolate og Hide har lagt bort |

## Layouter

| Kommando | Hva den gjør |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Opprett en viewport i et papirlayout ved å klikke to hjørner |
| [ViewportCopy](./commands/viewport-copy/) | Dupliser en viewport til en ny posisjon |
| [PageManager](./commands/page-manager/) | Rediger papirstørrelse og skala for et layout |

## Blokker

| Kommando | Hva den gjør |
|---------|-------------|
| [Block Create](./commands/block-create/) | Lag en blokk av objekter |
| [Block Insert](./commands/block-insert/) | Plasser en blokk valgt blant forhåndsvisninger av tegningens blokker |

## Naviger

| Kommando | Hva den gjør |
|---------|-------------|
| [Pan](./commands/pan/) | Klikk og dra for å flytte viewporten |
| [Zoom In](./commands/zoom-in/) | Zoom inn viewporten |
| [Zoom Out](./commands/zoom-out/) | Zoom ut viewporten |
| [Fit](./commands/fit/) | Tilpass alle entiteter til viewporten |
| [Object Snap Settings](./commands/object-snap-settings/) | Tegneinnstillinger: objektfest, sporing, rutenett og inndata i ett vindu |
| [Alternativer](./commands/options/) | Tema, aksentfarge, glød ved peking, språk og DXF-enhet |
| [Help](./commands/help/) | Kontaktadresse og de tekniske detaljene en feilrapport trenger |

## Mål

| Kommando | Hva den gjør |
|---------|-------------|
| [Measure](./commands/measure/) | Les av avstander, lengder, vinkler og arealer rundt markøren |
| [Distance](./commands/distance/) | Mål avstanden mellom to punkter |
| [Angle](./commands/angle/) | Mål vinkelen mellom tre punkter |
| [Area](./commands/area/) | Mål arealet og omkretsen av en polygon |

## Stiler

| Kommando | Hva den gjør |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Kopier farge, lag og andre egenskaper fra én entitet til andre |
| [Font Manager](./commands/font-manager/) | Bla gjennom, velg og last opp egne TTF-skrifttyper |
| [FontAdd](./commands/font-add/) | Last opp en egendefinert TTF-skrift direkte fra terminalen |
| [Hatch Manager](./commands/hatch-manager/) | Bla gjennom hatch-mønsterbiblioteket og last opp .pat-filer |
| [HatchAdd](./commands/hatch-add/) | Last opp en .pat-mønsterfil fra terminalen |
| [Tekststil](./commands/text-style/) | Opprett og administrer navngitte tekststiler for ny tekst |
| [Ledelinjestil](./commands/leader-style/) | Opprett og administrer navngitte multilederstiler |
| [Målstil](./commands/dimension-style/) | Opprett og administrer navngitte stiler for nye mål |

## Fil

| Kommando | Hva den gjør |
|---------|-------------|
| [Import](./commands/import/) | Åpne en DXF- eller JSON-tegnefil, fra datamaskinen din eller Google Disk |
| [New File](./commands/new-file/) | Start en ny, tom tegning |
| [File Manager](./commands/file-manager/) | Bla gjennom, omdøp eller slett tegninger lagret i nettleseren din |
| [Print Manager](./commands/print-manager/) | Eksporter et tegningsområde som et bilde eller PDF |
| [Share](./commands/share/) | Lag en lenke som åpner en kopi av tegningen, via Google Disk |
| [Export Manager](./commands/export-manager/) | Lagre tegningen som DXF eller JSON, på datamaskinen din eller i Google Disk |
| [WipeStorage](./commands/wipestorage/) | Fjern alle tegninger fra nettleserlagring |

## Gjenoppretting

Hvis appen krasjer ved hver oppstart (for eksempel etter å ha jobbet med ekstremt store koordinater), kan du fjerne all lokalt lagret data ved å legge til `?resetKulmanLocalStorage` i URL-en:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Dette sletter alt fra nettleserens lokale database og åpner eksempeltegningen appen starter med. Parameteren `?resetKulmanLocalStorage` fjerner seg selv fra URL-en automatisk. Bruk dette som en siste utvei når [WipeStorage](./commands/wipestorage/) er utilgjengelig fordi appen ikke laster i det hele tatt.

## Slik fungerer kommandoer

Hver kommando følger samme mønster:

1. **Aktiver** — klikk på verktøylinjeknappen eller skriv kommandonavnet i terminalen nederst på skjermen.
2. **Følg ledeteksten** — terminalen viser hvilken input som forventes neste.
3. **Fullfør eller avbryt** — de fleste kommandoer fullføres automatisk etter siste input. Trykk **Escape** når som helst for å avbryte.

Inntastede kommandoer godtar også de vanlige korte aliasene, som `L` for Line, `C` for Circle, `TR` for Trim og `X` for Explode.

## Velge objekter

Flere redigeringskommandoer (Move, Copy, Rotate, Mirror, Scale, Delete) deler samme markeringsatferd:

- **Klikk** på en entitet for å velge eller fjerne valget.
- **Boks til høyre** (klikk på et tomt sted, flytt fra venstre til høyre og klikk igjen) for streng markering — bare entiteter helt inni boksen blir valgt.
- **Boks til venstre** (høyre til venstre) for krysningsmarkering — enhver entitet som krysser boksen blir valgt.
- Trykk **Enter** eller **Space** for å bekrefte markeringen og gå videre til neste steg.

Når ingen kommando kjører, kan du også velge med **lasso**: trykk på et tomt sted og dra rundt det du vil ha. Tegnet med klokken tar det bare med det som ligger helt inni; mot klokken tar det også med det det berører. Det er av som standard: slå det på med bryteren **Lasso** i kontrollinjen.
