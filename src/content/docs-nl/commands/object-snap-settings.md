---
title: "ObjectSnapSettings-opdracht — Tekeninstellingen in één venster"
description: "De opdracht ObjectSnapSettings opent het venster Tekeninstellingen — objectsnaps, hoekvolging, objectsnap volgen, raster, getypte invoer, lasso en weergave — elk naast de lijst uitgelegd met een kleine tekening."
keywords: ["objectsnap-instellingen CAD", "raaklijnsnap CAD", "loodrechte snap CAD", "tekeninstellingen", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

De opdracht `Objectsnapinstellingen` opent het venster **Tekeninstellingen** met de tekeninstellingen van de besturingsbalk. Elke instelling wordt naast de lijst uitgelegd, met een kleine tekening, getekend zoals het canvas hem tekent. Open het met de tandwielknop in de besturingsbalk of typ `Objectsnapinstellingen`. Een instelling hier wijzigen is hetzelfde als de knop ervan in de balk omzetten. De wijziging is meteen zichtbaar; **OK** behoudt de wijzigingen, terwijl **Annuleren** of het venster sluiten herstelt wat er was.

## De instellingen

Het venster heeft vier groepen. Onder **Objectsnaps** staat elke snap ingesprongen onder de schakelaar **OSNAP** en wordt gedimd zolang die uit staat; het vinkje blijft behouden, zodat alles terugkomt zoals het was.

### Objectsnaps

| Instelling | Wat het doet |
|---|---|
| `OSNAP` | Zet alle snaps naar de tekening tegelijk aan of uit: punten, snijpunten, raaklijnen, loodlijnen, parallellen, verlengden en dichtstbijzijnde punten. Elk houdt zijn eigen instelling. Rastersnap, objectsnap volgen en hoekvolging blijven ongemoeid. Ook te schakelen met **F3**. Standaard aan. |
| `INT` | De cursor snapt naar waar twee lijnen, bogen, cirkels of andere vormen elkaar kruisen. Terwijl de cursor op een hoek wordt vastgehouden, snapt hij ook naar waar die richting iets getekends kruist. Standaard aan. |
| `TANG` | Terwijl een lijn vanaf een punt wordt getekend, breng je de cursor naar waar die net een cirkel, boog, ellips of spline raakt en hij snapt daar. Werkt in Lijn, Polylijn en andere opdrachten, en bij het slepen van het eind van een lijn of polylijn. Standaard uit. |
| `PERP` | Terwijl een lijn vanuit een punt wordt getekend, breng je de cursor bij een lijn, boog, cirkel, ellips, spline of polylijn en hij snapt naar waar de nieuwe lijn die loodrecht ontmoet, gemarkeerd met een groene rechte hoek. Werkt in Lijn, Polylijn en andere opdrachten, bij het slepen van het eind van een lijn of polylijn, en door layoutviewports heen. Standaard uit. |
| `PAR` | Terwijl een lijn vanuit een punt wordt getekend, laat je de cursor even op een rechte lijn rusten om die met een plusteken te markeren. Loopt de nieuwe lijn er daarna parallel aan, dan wordt de cursor op een gestippelde straal gehouden met de hoek als label en plaatst een getypte lengte het punt zo ver weg. Markeringen blijven tot de opdracht eindigt. Werkt ook met hoekvolging uit. Standaard uit. |
| `EXT` | Een rechte lijn, of een recht polylijnsegment, die eindigt in het punt van waaruit de opdracht tekent of in een vastgepind punt, loopt door voorbij dat eind. Beweeg je er langs naar buiten, dan wordt de cursor op het gestippelde verlengde gehouden, met de hoek als label, en snapt hij naar waar het iets getekends ontmoet, waar twee verlengden elkaar ontmoeten en waar de straal van een hoekvergrendeling er een kruist. Een getypte lengte terwijl je erop zit plaatst het punt zo ver voorbij het eind van de lijn. Standaard uit. |
| `NEAR` | Waar geen andere snap in de buurt is, landt de cursor op het dichtstbijzijnde punt van alles wat eronder ligt: een lijn, boog, cirkel, ellips, spline of polylijn, of de lijnen van een blok, maatlijn of leader. Werkt in elke opdracht en bij het slepen van een greep. Standaard uit. |

Een gesloten polylijn snapt ook naar het midden van het gebied dat ze omsluit, met de bogen meegewogen, zodat een afgeronde vorm zijn echte middelpunt krijgt.

Deze snaps strijden op afstand: de snap die het dichtst bij de cursor ligt, wint. Een loodrecht punt onder de cursor wint van een parallelvergrendeling, tenzij er langs de straal een lengte wordt getypt.

### Volgen

| Instelling | Wat het doet |
|---|---|
| `ANGL` | Komt de cursor dicht bij een van deze hoeken vanaf het laatste punt, dan vergrendelt hij in die richting, getoond als een gestippelde straal. Typ terwijl hij vergrendeld is een lengte en druk op Enter om het punt op die afstand te zetten. Zijn er meerdere stralen binnen bereik — een hoekstap, een gemarkeerde lijn, een verlengde — dan wint die het dichtst bij de cursor. |
| `OTRACK` | **Objectsnap volgen.** Laat de cursor even op een snappunt rusten om het vast te pinnen, gemarkeerd met een groen plusteken. Een vastgepind punt geeft horizontale en verticale hulplijnen; de cursor snapt erop en op hun kruispunten. Het laatst vastgepinde punt kan ook als beginpunt dienen: vergrendelt de cursor op een hoek vanaf dat punt, typ dan een lengte en druk op Enter om het punt op die afstand te zetten. |

### Raster

| Instelling | Wat het doet |
|---|---|
| `GRID` | Toont het achtergrondraster. De afstand verandert bij het zoomen. Uitzetten stopt het snappen op het raster niet. |
| `SNAP` | De cursor springt naar het dichtstbijzijnde rasterpunt, gemarkeerd met een plusteken in accentkleur, zodat gekozen punten op ronde coördinaten vallen. Een objectsnap bij de cursor gaat nog steeds voor. De rasterafstand volgt de zoom. |

### Invoer en weergave

| Instelling | Wat het doet |
|---|---|
| `REL` | Een getypt X,Y-punt wordt gemeten vanaf het laatst gekozen punt, alsof het met @ begint. Backspace haalt de @ weg voor een punt in de coördinaten van de tekening. Uit: typ zelf @ voor een verschuiving. |
| `LASSO` | Druk en sleep op lege ruimte om een vrije lus te tekenen rond wat je wilt, in plaats van een rechthoek. Wat de lus omvat wordt geselecteerd. |
| `LWT` | Tekent lijnen met hun lijndikte, zodat zwaardere lijnen dikker lijken. Uit wordt elke lijn dun getekend, wat een drukke tekening leesbaarder kan maken. |

**ANGL** heeft een eigen rij voor de stap: kies 10°, 20°, 30°, 45° of 90°, of kies **Aangepast** en typ een willekeurige hoek van 1° tot 180°.

## In de besturingsbalk

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` en `OTRACK` zijn knoppen op de balk, getekend als tekens in plaats van woorden: grijs als ze uit staan, in de accentkleur als ze aan staan. Houd de muis boven een knop om de naam te zien, en bij `ANGL` de hoek die wordt gebruikt. De labels in dit venster noemen dezelfde knoppen. In een lay-out met een geselecteerd venster staan de vergrendeling en schaal van dat venster vooraan op de balk. De objectsnaps zitten in een lijst achter de knop met een vierkant en een kleine greep in de hoek, vóór de knop voor objectisolatie en het tandwiel; hij licht op zolang objectsnap aan staat. Elke rij van de lijst toont de markering die het canvas ervoor gebruikt, de naam en een vinkje. Een scheidingslijn zet **Objectsnap** apart en de rijen eronder worden gedimd als hij uit staat. Een rij die alleen niet is aangevinkt, wordt niet gedimd; alleen rijen waarvan de schakelaar erboven uit staat worden dat wel. Druk op **F3** op elk moment, ook midden in een opdracht of tijdens het typen, om objectsnap aan en uit te zetten.

Standaard staan objectsnap, snijpunt, rasterweergave, objectsnap volgen en lijndiktes aan; hoekvolging begint op 45°. Rastersnap, raaklijn, loodrecht, parallel, verlengde, dichtstbijzijnde, relatieve invoer en de lasso staan uit. **Standaard herstellen** zet elke instelling terug naar de beginstand.

---

*Gerelateerd: [Objectsnap volgen](../../interface/vector-pins/), [Afstandsvolging](../../interface/distance-tracking/), [Raster & Snap](../../interface/grid-snap/), [Coördinaatinvoer](../../interface/coordinate-entry/)*
