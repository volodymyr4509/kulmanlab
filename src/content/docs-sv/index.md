---
title: KulmanLab CAD — Kommandoreferens
description: KulmanLab CAD kommandoreferens — fullständig guide till varje rit-, redigerings-, anteckningar-, lager-, mät- och filkommando i KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD-kommandon, gratis webbläsar-CAD, DXF-redigerare online, ritkommandon, kulmanlab-kommandon]
group: overview
order: 1
---

# KulmanLab CAD — Kommandoreferens

Välkommen till **KulmanLab CAD**-kommandoreferensen. [KulmanLab CAD](https://kulmanlab.com) är ett gratis webbläsarbaserat CAD-verktyg för att rita, redigera och exportera DXF-filer — ingen installation krävs. Använd sidopanelen för att bläddra bland alla tillgängliga kommandon grupperade efter panel.

## Former

| Kommando | Vad det gör |
|---------|-------------|
| [Line](./commands/line/) | Rita en rak linje mellan två punkter |
| [Polyline](./commands/polyline/) | Rita en öppen bana med flera segment |
| [Rectangle](./commands/rectangle/) | Rita en axeljusterad rektangel |
| [Polygon](./commands/polygon/) | Rita en regelbunden månghörning från centrum eller en kant |
| [Circle](./commands/circle/) | Rita en cirkel utifrån centrum och radie eller diameter, eller genom två eller tre punkter |
| [Arc](./commands/arc/) | Rita en båge genom tre punkter, eller utifrån start, centrum, slut, vinkel, längd, riktning eller radie |
| [Ellipse](./commands/ellipse/) | Rita en ellips med centrum och två axlar |
| [Hatch](./commands/hatch/) | Fyll området runt en klickad punkt med ett mönster |
| [Spline CV](./commands/spline-cv/) | Rita en spline genom att placera kontrollpunkter |
| [Spline Fit](./commands/spline-fit/) | Rita en spline som går genom klickade punkter |
| [Point](./commands/point/) | Placera punkter på klickade eller inskrivna positioner |
| [Point Divide](./commands/point-divide/) | Placera punkter som delar ett objekt i lika långa delar |
| [Point Interval](./commands/point-interval/) | Placera punkter med fast avstånd längs ett objekt |

## Redigera

| Kommando | Vad det gör |
|---------|-------------|
| [Move](./commands/move/) | Flytta markerade entiteter till en ny position |
| [Copy](./commands/copy/) | Kopiera markerade entiteter till en ny position |
| [Rotate](./commands/rotate/) | Rotera markerade entiteter runt en baspunkt |
| [Mirror](./commands/mirror/) | Spegla markerade entiteter över en linje |
| [Scale](./commands/scale/) | Skala markerade entiteter runt en baspunkt |
| [Align](./commands/align/) | Flytta, rotera och skala valfritt entiteter med punktpar |
| [Stretch](./commands/stretch/) | Flytta punkterna inom valfönstret och behåll resten på plats |
| [Delete](./commands/delete/) | Ta bort markerade entiteter från ritningen |
| [Trim](./commands/trim/) | Klipp en linje, båge, cirkel, ellips, polylinje eller spline vid skärningspunkterna |
| [Extend](./commands/extend/) | Förläng en linje, båge, ellips eller öppen polylinje till närmaste gräns |
| [Offset](./commands/offset/) | Skapa en parallell kopia av en entitet på ett givet avstånd |
| [Fillet](./commands/fillet/) | Runda ett hörn mellan två linjer, bågar, cirklar eller polylinjesegment med en tangentiell båge |
| [Chamfer](./commands/chamfer/) | Skär av ett rakt diagonalt hörn mellan två linjer eller polylinjer |
| [Explode](./commands/explode/) | Dela upp en polylinje i linjer och bågar, eller ett block i det det ritar |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopiera markeringen till systemets urklipp |
| [Clipboard Paste](./commands/clipboard-paste/) | Klistra in entiteter från systemets urklipp |
| [Undo](./commands/undo/) | Ångra den senaste åtgärden |
| [Redo](./commands/redo/) | Gör om den senast ångrade åtgärden |
| [Array Grid](./commands/array-grid/) | Upprepa entiteter i ett rektangulärt rutnät av rader och kolumner |
| [Array Polar](./commands/array-polar/) | Upprepa objekt runt en medelpunkt |

## Anteckningar

| Kommando | Vad det gör |
|---------|-------------|
| [Text](./commands/text/) | Placera en textetikett på ritytan |
| [Leader](./commands/leader/) | Rita en multileader-annotation med pilhuvud och text |
| [LeaderAdd](./commands/leader-add/) | Lägg till en extra arm till en befintlig multileader |
| [LeaderRemove](./commands/leader-remove/) | Ta bort en arm från en befintlig multileader |
| [Dimension Linear](./commands/dim-linear/) | Lägg till en horisontell eller vertikal måttsättning |
| [Dimension Aligned](./commands/dim-aligned/) | Lägg till en måttsättning som är justerad mot två punkter |
| [Dimension Continue](./commands/dim-continue/) | Kedja en ny måttsättning från den föregående |
| [Dimension Radius](./commands/dim-radius/) | Lägg till en radiemåttsättning på en cirkel eller båge |
| [Dimension Diameter](./commands/dim-diameter/) | Lägg till en diametermåttsättning på en cirkel eller båge |
| [Dimension Angular](./commands/dim-angular/) | Lägg till en vinkelmåttsättning på två linjer, en båge eller en cirkel |

## Lager

| Kommando | Vad det gör |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Lägg till lager och redigera för varje frysning, låsning, plot, färg, linjebredd och linjetyp |
| [LayerMakeCurrent](./commands/layer-make-current/) | Ställ in det aktuella lagret till samma lager som en klickad entitet |
| [LayerMatch](./commands/layer-match/) | Omtilldela markerade entiteter till lagret för en källentitet |
| [LayerIsolate](./commands/layer-isolate/) | Frys alla lager utom de för de markerade entiteterna |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Frys upp alla lager i ett steg |
| [Isolate](./commands/isolate/) | Dölj allt utom de objekt du väljer |
| [Hide](./commands/hide/) | Dölj de objekt du väljer |
| [Unisolate](./commands/unisolate/) | Visa allt som Isolate och Hide lagt undan |

## Layouter

| Kommando | Vad det gör |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Skapa ett viewport i ett papperslayout genom att klicka på två hörn |
| [ViewportCopy](./commands/viewport-copy/) | Duplicera ett viewport till en ny position |
| [PageManager](./commands/page-manager/) | Redigera pappersstorlek och skala för en layout |

## Block

| Kommando | Vad det gör |
|---------|-------------|
| [Block Create](./commands/block-create/) | Skapa ett block av objekt |
| [Block Insert](./commands/block-insert/) | Placera ett block valt bland förhandsvisningar av ritningens block |

## Navigera

| Kommando | Vad det gör |
|---------|-------------|
| [Pan](./commands/pan/) | Klicka och dra för att flytta viewporten |
| [Zoom In](./commands/zoom-in/) | Zooma in viewporten |
| [Zoom Out](./commands/zoom-out/) | Zooma ut viewporten |
| [Fit](./commands/fit/) | Anpassa alla entiteter till viewporten |
| [Object Snap Settings](./commands/object-snap-settings/) | Ritinställningar: objektfästen, spårning, rutnät och inmatning i ett fönster |
| [Alternativ](./commands/options/) | Tema, accentfärg, glöd vid hovring, språk och DXF-enhet |
| [Help](./commands/help/) | Kontaktadress och de tekniska uppgifter en felrapport behöver |

## Mät

| Kommando | Vad det gör |
|---------|-------------|
| [Measure](./commands/measure/) | Läs av avstånd, längder, vinklar och areor runt markören |
| [Distance](./commands/distance/) | Mät avståndet mellan två punkter |
| [Angle](./commands/angle/) | Mät vinkeln mellan tre punkter |
| [Area](./commands/area/) | Mät area och omkrets för en polygon |

## Stilar

| Kommando | Vad det gör |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Kopiera färg, lager och andra egenskaper från en entitet till andra |
| [Font Manager](./commands/font-manager/) | Bläddra bland, välj och ladda upp anpassade TTF-typsnitt |
| [FontAdd](./commands/font-add/) | Ladda upp ett anpassat TTF-typsnitt direkt från terminalen |
| [Hatch Manager](./commands/hatch-manager/) | Bläddra i hatch-mönsterbiblioteket och ladda upp .pat-filer |
| [HatchAdd](./commands/hatch-add/) | Ladda upp en .pat-mönsterfil från terminalen |
| [Textstil](./commands/text-style/) | Skapa och hantera namngivna textstilar för ny text |
| [Ledarstil](./commands/leader-style/) | Skapa och hantera namngivna multileaderstilar |
| [Måttstil](./commands/dimension-style/) | Skapa och hantera namngivna stilar för nya mått |

## Fil

| Kommando | Vad det gör |
|---------|-------------|
| [Import](./commands/import/) | Öppna en DXF- eller JSON-ritfil, från datorn eller Google Drive |
| [New File](./commands/new-file/) | Starta en ny tom ritning |
| [File Manager](./commands/file-manager/) | Bläddra bland, byt namn på eller ta bort ritningar sparade i webbläsaren |
| [Print Manager](./commands/print-manager/) | Exportera ett ritningsområde som en bild eller PDF |
| [Dela](./commands/share/) | Skapa en länk som öppnar en kopia av ritningen, via Google Drive |
| [Export Manager](./commands/export-manager/) | Spara ritningen som DXF eller JSON, på datorn eller i Google Drive |
| [WipeStorage](./commands/wipestorage/) | Rensa alla ritningar från webbläsarens lagring |

## Återställning

Om appen kraschar vid varje uppstart (till exempel efter att ha arbetat med extremt stora koordinater) kan du rensa all lokalt lagrad data genom att lägga till `?resetKulmanLocalStorage` i URL:en:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Detta raderar allt från webbläsarens lokala databas och öppnar exempelritningen som appen startar med. Parametern `?resetKulmanLocalStorage` tas automatiskt bort från URL:en. Använd detta som en sista utväg när [WipeStorage](./commands/wipestorage/) inte går att nå eftersom appen inte laddas alls.

## Så här fungerar kommandon

Varje kommando följer samma mönster:

1. **Aktivera** — klicka på verktygsfältsknappen eller skriv kommandonamnet i terminalen längst ner på skärmen.
2. **Följ uppmaningen** — terminalen visar vilken inmatning som förväntas härnäst.
3. **Avsluta eller avbryt** — de flesta kommandon avslutas automatiskt efter den sista inmatningen. Tryck på **Escape** när som helst för att avbryta.

Inskrivna kommandon tar också emot de vanliga korta aliasen, som `L` för Line, `C` för Circle, `TR` för Trim och `X` för Explode.

## Markera objekt

Flera redigeringskommandon (Move, Copy, Rotate, Mirror, Scale, Delete) delar samma markeringsbeteende:

- **Klicka** på en entitet för att markera eller avmarkera den.
- **Ruta åt höger** (klicka på en tom plats, flytta från vänster till höger och klicka igen) för strikt markering — endast entiteter helt innanför rutan markeras.
- **Ruta åt vänster** (höger till vänster) för korsande markering — varje entitet som skär rutan markeras.
- Tryck på **Enter** eller **Space** för att bekräfta markeringen och gå vidare till nästa steg.

När inget kommando körs kan du också markera med **lasso**: tryck på en tom plats och dra runt det du vill ha. Ritat medurs tar det bara med det som ligger helt inuti; moturs tar det även med det som det rör vid. Det är avstängt som standard: slå på det med knappen **Lasso** i kontrollfältet.
