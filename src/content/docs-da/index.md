---
title: KulmanLab CAD — Kommandoreference
description: KulmanLab CAD kommandoreference — komplet guide til hver tegne-, rediger-, påskrift-, lag-, mål- og filkommando i KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD-kommandoer, gratis browser-CAD, DXF-editor online, tegnekommandoer, kulmanlab-kommandoer]
group: overview
order: 1
---

# KulmanLab CAD — Kommandoreference

Velkommen til **KulmanLab CAD**s kommandoreference. [KulmanLab CAD](https://kulmanlab.com) er et gratis browserbaseret CAD-værktøj til at tegne, redigere og eksportere DXF-filer — ingen installation nødvendig. Brug sidepanelet til at gennemse alle tilgængelige kommandoer grupperet efter panel.

## Former

| Kommando | Hvad den gør |
|---------|-------------|
| [Line](./commands/line/) | Tegn en lige linje mellem to punkter |
| [Polyline](./commands/polyline/) | Tegn en åben bane med flere segmenter |
| [Rectangle](./commands/rectangle/) | Tegn et akse-justeret rektangel |
| [Polygon](./commands/polygon/) | Tegn en regulær polygon fra centrum eller en kant |
| [Circle](./commands/circle/) | Tegn en cirkel ud fra centrum og radius eller diameter, eller gennem to eller tre punkter |
| [Arc](./commands/arc/) | Tegn en bue gennem tre punkter, eller ud fra start, centrum, slut, vinkel, længde, retning eller radius |
| [Ellipse](./commands/ellipse/) | Tegn en ellipse med centrum og to akser |
| [Hatch](./commands/hatch/) | Udfyld området omkring et klikket punkt med et mønster |
| [Spline CV](./commands/spline-cv/) | Tegn en spline ved at placere kontrolpunkter |
| [Spline Fit](./commands/spline-fit/) | Tegn en spline der går gennem klikkede punkter |
| [Point](./commands/point/) | Placér punkter ved klikkede eller indtastede positioner |
| [Point Divide](./commands/point-divide/) | Placér punkter, der deler et objekt i lige store længder |
| [Point Interval](./commands/point-interval/) | Placér punkter med fast afstand langs et objekt |

## Rediger

| Kommando | Hvad den gør |
|---------|-------------|
| [Move](./commands/move/) | Flyt markerede entiteter til en ny position |
| [Copy](./commands/copy/) | Kopiér markerede entiteter til en ny position |
| [Rotate](./commands/rotate/) | Rotér markerede entiteter omkring et basispunkt |
| [Mirror](./commands/mirror/) | Spejlvend markerede entiteter over en linje |
| [Scale](./commands/scale/) | Skalér markerede entiteter omkring et basispunkt |
| [Align](./commands/align/) | Flyt, rotér og eventuelt skalér entiteter ved hjælp af punktpar |
| [Stretch](./commands/stretch/) | Flyt punkterne inden for markeringsvinduet, og behold resten på plads |
| [Array Grid](./commands/array-grid/) | Lav et gitter af kopier fra markerede entiteter |
| [Array Polar](./commands/array-polar/) | Gentag objekter rundt om et centrum |
| [Delete](./commands/delete/) | Fjern markerede entiteter fra tegningen |
| [Trim](./commands/trim/) | Trim en linje, bue, cirkel, ellipse, polylinje eller spline ved skæringspunkterne |
| [Extend](./commands/extend/) | Forlæng en linje, bue, ellipse eller åben polylinje til nærmeste grænse |
| [Offset](./commands/offset/) | Lav en parallel kopi af en entitet i en given afstand |
| [Fillet](./commands/fillet/) | Afrund et hjørne mellem to linjer, buer, cirkler eller polylinjesegmenter med en tangentbue |
| [Chamfer](./commands/chamfer/) | Skær et lige diagonalt hjørne mellem to linjer eller polylinjer |
| [Explode](./commands/explode/) | Del en polylinje op i linjer og buer, eller en blok i det, den tegner |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopiér markeringen til systemets udklipsholder |
| [Clipboard Paste](./commands/clipboard-paste/) | Indsæt entiteter fra systemets udklipsholder |
| [Undo](./commands/undo/) | Fortryd seneste handling |
| [Redo](./commands/redo/) | Gentag seneste fortrudte handling |

## Påskrift

| Kommando | Hvad den gør |
|---------|-------------|
| [Text](./commands/text/) | Placér en tekstetiket på lærredet |
| [Leader](./commands/leader/) | Tegn en multileader-annotation med pilespids og tekst |
| [LeaderAdd](./commands/leader-add/) | Tilføj en ekstra arm på en eksisterende multileader |
| [LeaderRemove](./commands/leader-remove/) | Fjern en arm fra en eksisterende multileader |
| [Dimension Linear](./commands/dim-linear/) | Tilføj et horisontalt eller vertikalt mål |
| [Dimension Aligned](./commands/dim-aligned/) | Tilføj et mål justeret mod to punkter |
| [Dimension Continue](./commands/dim-continue/) | Kæd et nyt mål fra det forrige |
| [Dimension Radius](./commands/dim-radius/) | Tilføj et radiusmål på en cirkel eller bue |
| [Dimension Diameter](./commands/dim-diameter/) | Tilføj et diametermål på en cirkel eller bue |
| [Dimension Angular](./commands/dim-angular/) | Tilføj et vinkelmål på to linjer, en bue eller en cirkel |

## Lag

| Kommando | Hvad den gør |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Tilføj lag og redigér for hvert frysning, låsning, plot, farve, tykkelse og linjetype |
| [LayerMakeCurrent](./commands/layer-make-current/) | Sæt aktuelt lag til at matche en klikket entitets lag |
| [LayerMatch](./commands/layer-match/) | Tildel markerede entiteter på ny til laget for en kildeentitet |
| [LayerIsolate](./commands/layer-isolate/) | Frys alle lag undtagen de markerede entiteters |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Fjern frysning af alle lag i ét trin |
| [Isolate](./commands/isolate/) | Skjul alt undtagen de objekter, du vælger |
| [Hide](./commands/hide/) | Skjul de objekter, du vælger |
| [Unisolate](./commands/unisolate/) | Vis alt det, Isolate og Hide har gemt væk |

## Layouts

| Kommando | Hvad den gør |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Opret en viewport i et papirlayout ved at klikke to hjørner |
| [ViewportCopy](./commands/viewport-copy/) | Duplikér en viewport til en ny position |
| [PageManager](./commands/page-manager/) | Rediger papirstørrelse og skala for et layout |

## Blokke

| Kommando | Hvad den gør |
|---------|-------------|
| [Block Create](./commands/block-create/) | Lav en blok af objekter |
| [Block Insert](./commands/block-insert/) | Placér en blok valgt blandt forhåndsvisninger af tegningens blokke |

## Navigér

| Kommando | Hvad den gør |
|---------|-------------|
| [Pan](./commands/pan/) | Klik og træk for at flytte viewporten |
| [Zoom In](./commands/zoom-in/) | Zoom ind på viewporten |
| [Zoom Out](./commands/zoom-out/) | Zoom ud på viewporten |
| [Fit](./commands/fit/) | Tilpas alle entiteter til viewporten |
| [Object Snap Settings](./commands/object-snap-settings/) | Tegneindstillinger: objektsnap, sporing, gitter og input i ét vindue |
| [Options](./commands/options/) | Tema, accentfarve, glød ved hover, sprog og DXF-enhed |
| [Help](./commands/help/) | Kontaktadresse og de tekniske oplysninger, en fejlrapport kræver |

## Mål

| Kommando | Hvad den gør |
|---------|-------------|
| [Measure](./commands/measure/) | Aflæs afstande, længder, vinkler og arealer omkring markøren |
| [Distance](./commands/distance/) | Mål afstanden mellem to punkter |
| [Angle](./commands/angle/) | Mål vinklen mellem tre punkter |
| [Area](./commands/area/) | Mål arealet og omkredsen af en polygon |

## Typografier

| Kommando | Hvad den gør |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Kopiér farve, lag og andre egenskaber fra én entitet til andre |
| [Font Manager](./commands/font-manager/) | Gennemse, vælg og upload egne TTF-skrifttyper |
| [FontAdd](./commands/font-add/) | Upload en brugerdefineret TTF-skrifttype direkte fra terminalen |
| [Hatch Manager](./commands/hatch-manager/) | Gennemse hatch-mønsterbiblioteket, og upload .pat-filer |
| [HatchAdd](./commands/hatch-add/) | Upload en .pat-mønsterfil fra terminalen |
| [Tekststil](./commands/text-style/) | Opret og administrer navngivne teksttypografier til ny tekst |
| [Ledelinjestil](./commands/leader-style/) | Opret og administrer navngivne multileader-typografier |
| [Målstil](./commands/dimension-style/) | Opret og administrer navngivne typografier til nye mål |

## Fil

| Kommando | Hvad den gør |
|---------|-------------|
| [Import](./commands/import/) | Åbn en DXF- eller JSON-tegnefil, fra din computer eller Google Drev |
| [New File](./commands/new-file/) | Start en ny, tom tegning |
| [File Manager](./commands/file-manager/) | Gennemse, omdøb eller slet tegninger gemt i din browser |
| [Print Manager](./commands/print-manager/) | Eksportér et tegningsområde som et billede eller PDF |
| [Share](./commands/share/) | Lav et link, der åbner en kopi af tegningen, via Google Drev |
| [Export Manager](./commands/export-manager/) | Gem tegningen som DXF eller JSON, på din computer eller i Google Drev |
| [WipeStorage](./commands/wipestorage/) | Fjern alle tegninger fra browserlagring |

## Gendannelse

Hvis appen går ned ved hver opstart (for eksempel efter at have arbejdet med ekstremt store koordinater), kan du fjerne alle lokalt gemte data ved at tilføje `?resetKulmanLocalStorage` til URL'en:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Dette sletter alt fra browserens lokale database og åbner eksempeltegningen, som appen starter med. Parameteren `?resetKulmanLocalStorage` fjerner sig selv fra URL'en automatisk. Brug dette som en sidste udvej, når [WipeStorage](./commands/wipestorage/) er utilgængelig, fordi appen slet ikke indlæser.

## Sådan fungerer kommandoer

Hver kommando følger samme mønster:

1. **Aktivér** — klik på værktøjslinjeknappen eller skriv kommandonavnet i terminalen nederst på skærmen.
2. **Følg prompten** — terminalen viser hvilken input der forventes næste.
3. **Fuldfør eller annullér** — de fleste kommandoer fuldføres automatisk efter sidste input. Tryk **Escape** når som helst for at annullere.

Indtastede kommandoer accepterer også de gængse korte aliasser, som `L` for Line, `C` for Circle, `TR` for Trim og `X` for Explode.

## Vælge objekter

Flere redigeringskommandoer (Move, Copy, Rotate, Mirror, Scale, Delete) deler samme markeringsadfærd:

- **Klik** på en entitet for at vælge eller fravælge den.
- **Boks mod højre** (klik på et tomt sted, flyt fra venstre mod højre og klik igen) for streng markering — kun entiteter helt inde i boksen bliver valgt.
- **Boks mod venstre** (højre til venstre) for krydsningsmarkering — enhver entitet der krydser boksen bliver valgt.
- Tryk **Enter** eller **Space** for at bekræfte markeringen og gå videre til næste trin.

Når ingen kommando kører, kan du også vælge med **lasso**: tryk på et tomt sted og træk rundt om det, du vil have. Tegnet med uret tager den kun det, der ligger helt indenfor; mod uret tager den også det, den rører. Den er slået fra som standard: slå den til med knappen **Lasso** i kontrollinjen.
