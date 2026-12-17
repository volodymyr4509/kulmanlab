---
title: Objectsnap volgen — Snappen langs referentielijnen van pins
description: Met objectsnap volgen pint u een snappunt vast door er een halve seconde overheen te hoveren, en volgt u vervolgens de cursor langs gestreepte horizontale en verticale referentielijnen door het vastgepinde punt — lijn nieuwe geometrie uit met bestaande punten, zonder constructielijnen.
keywords: [vector pins, objectsnap tracking, referentielijnen, uitlijning tracking, snap tracking CAD, constructielijnen, kulmanlab]
group: interface
order: 2
---

# Objectsnap volgen

**Objectsnap volgen** is een tekenhulpmiddel waarmee u nieuwe geometrie kunt uitlijnen met bestaande punten zonder constructielijnen te tekenen. Zweef een halve seconde boven een snappunt om het *vast te pinnen* — de pin projecteert vervolgens onzichtbare horizontale en verticale referentielijnen, en de cursor snapt hierop zodra hij in de buurt komt.

De functie wordt bediend met de knop **Objectsnap volgen** (`OTRACK`) in de besturingsbalk. Ze staat **standaard aan**, en de instelling blijft behouden tussen sessies. Ze staat ook onder **Volgen** in het venster [Tekeninstellingen](../../commands/object-snap-settings/).

## Een punt vastpinnen

1. Start een commando dat om een punt vraagt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/), enzovoort.
2. Beweeg de cursor over een snappunt van bestaande geometrie — een eindpunt-, middelpunt- of centrummarkering.
3. **Houd de cursor 500 ms stil.** Op de markering verschijnt een groen **plusteken** — het punt is nu vastgepind.
4. Herhaal dit om zoveel punten vast te pinnen als u nodig heeft. Elke pin blijft zijn referentielijnen projecteren.

Vastpinnen werkt ook buiten een commando: door over een **grip** van een geselecteerde entiteit te hoveren, wordt deze op dezelfde manier vastgepind. Tijdens een commando moet **Objectsnap** aan staan om te kunnen vastpinnen, want dat zet de cursor op snappunten.

## Volgen langs referentielijnen

Elk vastgepind punt projecteert twee onzichtbare referentielijnen — één **horizontale** en één **verticale** — door zijn exacte coördinaten. Terwijl u de cursor beweegt:

- Binnen **12 px** van de verticale lijn van een pin snapt de cursor erop: er wordt een gestreepte accentlijn getekend door de pin over de gehele weergave, en een **X-markering** toont de gesnapte positie. Uw X-coördinaat is nu *exact* de X van de pin.
- Hetzelfde geldt voor de horizontale lijn en de Y-coördinaat van de pin.
- Dichtbij één lijn van elke oriëntatie — zelfs van **twee verschillende pins** — snapt de cursor naar hun **snijpunt**, en beide gestreepte lijnen worden getoond. Dit plaatst een punt precies op (X van pin A, Y van pin B).

```
                    ┆ (gestreept, verticale lijn van pin ■)
                    ┆
   ■ pin A ┄┄┄┄┄┄┄┄ ✕ ← cursor gesnapt naar het snijpunt:
                    ┆    X van pin B, Y van pin A
                    ┆
                    ■ pin B
```

Gesnapte coördinaten worden rechtstreeks van de pin overgenomen, dus de uitlijning is exact — geen afronding of floating-point afwijking.

## Snapprioriteit

Geometrie-snaps — eindpunt, middelpunt, centrum, snijpunt, raakpunt en loodrecht — **hebben voorrang** op pin-referentielijnen. Als de cursor dichter bij een puntsnap is dan bij een referentielijn, wint de puntsnap. Pinvolging vult de gaten tussen geometrie en blokkeert nooit het snappen op de geometrie zelf.

## Combineren met hoekvergrendeling

Objectsnap volgen werkt samen met hoektracking (de schakelaar **ANGL** in de bedieningsbalk). Wanneer een commando de cursor heeft vergrendeld op een hoektracking-straal:

- De cursor blijft beperkt tot de vergrendelde richting.
- Het pin-snappen richt zich vervolgens op de **snijpunten van de vergrendelde straal met de pin-referentielijnen** (alleen vóór de oorsprong van de straal).

Dit beantwoordt vragen zoals *"waar kruist de richting van 45° vanaf mijn laatste punt de hoogte van het middelpunt van die cirkel?"* — vergrendel de hoek, en de cursor klikt vast in het snijpunt. Straal-snappen werkt in commando's met hoekvergrendeling, zoals Line, Polyline, Arc, Circle, Move, Copy, Area, Leader en ViewportCopy.

## Levenscyclus van pins

Pins zijn bedoeld voor de huidige bewerking, niet als permanente markeringen. Alle pins worden gewist wanneer:

| Gebeurtenis | Waarom |
|-------|-------|
| Een **nieuw commando** wordt gestart | Elke bewerking begint met een schone set referenties |
| Het lopende commando **eindigt** | De referenties zijn niet meer nodig |
| **Escape** wordt ingedrukt | Standaardgedrag om alles te annuleren |
| **Objectsnap volgen** wordt uitgeschakeld | Het uitschakelen van de functie verwijdert de status ervan |
| Wisselen tussen **model- en papierruimte** | Pin-coördinaten gelden voor slechts één ruimte |

Binnen één commando kunt u pinnen, tekenen, opnieuw pinnen en doorgaan — pins overleven elke klik van een meerpuntscommando zoals Polyline.

## Typische workflow

Teken een lijn die direct onder het middelpunt van een cirkel begint:

1. Typ `line` (of klik op de knop Line).
2. Hover een halve seconde over de **middelpuntmarkering** van de cirkel — deze wordt een groen plusteken.
3. Beweeg de cursor omlaag: in de buurt van de verticale lijn van de cirkel vergrendelt de cursor op de gestreepte referentielijn.
4. Klik — de lijn begint precies op de X-coördinaat van de cirkel.
5. Ga verder met de lijn zoals gebruikelijk; de pin blijft beschikbaar voor de volgende punten.

## Opmerkingen

- De hover van 500 ms werkt op de snappunten van geometrie, zoals eindpunten, middelpunten en centra — ook op punten die halverwege een commando zijn getekend. Snijpunt-, raakpunt-, loodrecht-, dichtstbijzijnde en rastersnaps worden niet vastgepind.
- Hoveren over een punt dat al is vastgepind heeft geen effect; er is geen manier om te ontpinnen door te hoveren. Wis pins met **Escape** of door **Objectsnap volgen** uit te schakelen.
- De snapafstand voor referentielijnen is dezelfde 12 schermpixels die worden gebruikt voor regulier puntsnappen, zodat het gevoel bij elk zoomniveau consistent is.
- Vastgepinde punten worden gemarkeerd met groene plustekens. Terwijl de cursor erop rust, verschijnt het snapvierkant rond het plusteken.
- Met de snap **Verlengde** aan loopt een rechte lijn die in een vastgepind punt eindigt daarachter door als gestippeld verlengde dat de cursor kan volgen.
