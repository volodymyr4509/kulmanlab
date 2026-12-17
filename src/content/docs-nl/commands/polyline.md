---
title: Polyline Commando — Meerdere Segmenten als Eén Entiteit Tekenen
description: Het Polyline-commando tekent een willekeurig aantal verbonden rechte of boogsegmenten, opgeslagen als één LWPOLYLINE-entiteit. Hoekpunt- en segmentmiddelpuntgrips laten u elk deel van het pad na aanmaak hervormen. Met B schakelt u de boogmodus voor rakende boogsegmenten in. Ondersteunt offset, trim, extend, fillet en chamfer.
keywords: [CAD polyline commando, polylijn tekenen CAD, pad met meerdere segmenten CAD, LWPOLYLINE DXF, polylijn hervormen, hoekpunt grip CAD, polylijn offset, kulmanlab]
group: shapes
order: 2
---

# Polyline

Het `Polylijn`-commando tekent een verbonden pad van een willekeurig aantal rechte of boogsegmenten, allemaal opgeslagen als één `LWPOLYLINE`-entiteit. Omdat het hele pad één object is, selecteert u met één klik elk segment tegelijk — verplaats, draai of schaal de hele vorm in één bewerking. Dit is het belangrijkste verschil met aaneengeschakelde [Lines](../line/), waarbij elk segment een onafhankelijke entiteit is.

Polylijnen kunnen ook **gesloten** zijn: het [Rectangle](../rectangle/)-commando gebruikt dezelfde `LWPOLYLINE`-entiteit met een ingestelde sluitvlag.

## Een polylijn tekenen

1. Typ `Polylijn` in de terminal of klik op de **Polyline**-werkbalkknop.
2. **Klik op het eerste punt**, of typ `X,Y` en druk op **Enter** voor een exact coördinaat.
3. **Klik op elk volgend punt** — elke klik voegt een segment toe. Coördinaatinvoer werkt bij elke stap.
4. Druk op **Enter** of **Spatie** om te voltooien (vereist minstens 2 geplaatste punten).

```
  ●──────●
  1e     2e
          \
           \  segment 3 (bezig — cursor hier)
            ●  ← klik om toe te voegen, Enter/Spatie om te voltooien
```

Op elk moment op **Escape** drukken verwijdert alle geplaatste punten en sluit het commando af.

## Sluiten en ongedaan maken

- **Ongedaan maken** (`O`), vanaf het eerste segment, neemt het laatste segment terug en gaat verder vanaf het hoekpunt ervoor.
- **Sluiten** (`S`), vanaf het tweede segment, trekt nog een segment terug naar het eerste hoekpunt en voltooit een gesloten polylijn. In de boogmodus is het sluitsegment een boog die raakt aan het vorige.

De letters volgen de taal van de interface.

## Een boogsegment tekenen

Druk op **B** op elk moment na het eerste hoekpunt om de boogmodus te schakelen — hetzelfde inline-optiepatroon dat de optie `Kopie` van [Rotate](../rotate/) gebruikt. De prompt toont de huidige status als `[Boog=aan]` / `[Boog=uit]`; nogmaals op **B** drukken schakelt het terug, zodat u rechte en boogsegmenten vrij kunt mengen in één polylijn.

```
  ●──────●
  1e     2e  ← druk op B: [Boog=aan]
          ╲
           ╲   boogsegment (bezig)
            ●  ← klik om toe te voegen
```

Wanneer de boogmodus aan staat, is elk nieuw segment een **tangentieel vervolgboog** — het standaard booggedrag, zonder subopties voor middelpunt, radius of richting. De boog begint rakend aan wat er net voor kwam: aan de richting van het vorige segment als dat een lijn was, of aan het einde van de vorige boog als dat een boog was. Het allereerste segment van een polylijn (zonder eerder segment om aan te raken) wijst standaard naar het oosten.

Terugschakelen naar `[Boog=uit]` hervat rechte segmenten vanaf waar het laatste hoekpunt terechtkwam, en u kunt opnieuw schakelen voor nog een boog — er is geen limiet aan het aantal keren binnen één polylijn.

## Coördinaatinvoer

In plaats van te klikken, kunt u een exacte positie typen voor elk hoekpunt:

1. Typ de X-waarde.
2. Druk op `,` — de terminal toont `[X], [Y{cursor}]`.
3. Typ de Y-waarde.
4. Druk op **Enter** om het hoekpunt te plaatsen.

## Hoekvergrendeling en exacte segmentlengte

Dezelfde hoekvergrendelingslogica als bij het [Line](../line/#hoekvergrendeling-en-exacte-lengte-invoer)-commando geldt tussen elke twee opeenvolgende punten. Bij vergrendeling op een as:

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.` | Cijfer toevoegen aan de segmentlengte |
| `-` | Negatieve lengte — keert richting om langs de as (alleen als eerste teken) |
| `Backspace` | Laatst getypte teken verwijderen |
| `Enter` | Volgend punt plaatsen op de getypte afstand |

De opgebouwde lengte wordt live weergegeven in de terminalprompt. Klikken tijdens vergrendeling projecteert op de as, zodat het nieuwe hoekpunt er exact op landt.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.`, `-` | X-coördinaatinvoer starten, of segmentlengte bij hoekvergrendeling |
| `,` | X vergrendelen en doorgaan naar Y-invoer |
| `B` | Boogmodus schakelen voor het volgende segment (na het eerste hoekpunt, zonder lopende invoer) |
| `O` | Het laatste segment ongedaan maken (vanaf het eerste segment, zonder lopende invoer) |
| `S` | De polylijn sluiten en voltooien (vanaf het tweede segment, zonder lopende invoer) |
| `Backspace` | Laatst getypte teken verwijderen |
| `Enter` | Getypt coördinaat of lengte bevestigen, of de polylijn voltooien als er niets is getypt en ≥ 2 punten bestaan |
| `Spatie` | Polylijn voltooien (hetzelfde als Enter zonder lopende invoer) |
| `Escape` | Alle punten verwijderen en afsluiten |

## Grip-bewerking — hoekpunten en segmentmiddelpunten

Een geselecteerde polylijn toont twee soorten grips:

| Grip | Positie | Wat het doet |
|------|----------|--------------|
| **Hoekpunt** | Op elk geplaatst punt | Sleep om dat hoekpunt te herpositioneren; alle verbonden segmenten rekken mee |
| **Segmentmiddelpunt** | Midden van elk segment | Bij een recht segment: sleep om **beide** eindpunten samen te verplaatsen, met behoud van lengte en hoek; bij een boogsegment: sleep om het te buigen |

Met de segmentmiddelpuntgrip schuift u een afzonderlijk recht segment zijwaarts zonder de lengte te wijzigen. Bij een [Line](../line/) activeert de middelpuntgrip in plaats daarvan het Move-commando voor de hele entiteit.

Bij een **boogsegment** vervormt het slepen van een eindhoekpunt de boog, waarbij de bulge (ingesloten hoek) constant blijft en de boog opnieuw door de nieuwe positie wordt gepast. Het slepen van de middelpuntgrip buigt de boog juist: beide eindhoekpunten blijven staan en de boog gaat door het gesleepte punt.

Er is geen enkele grip om "de hele polylijn te verplaatsen". Gebruik het [Move](../move/)-commando om het hele pad te verplaatsen.

## Polylijnen selecteren

| Methode | Gedrag |
|--------|-----------|
| **Klikken** | Selecteert de polylijn als de klik binnen de hit-testafstand van een segment valt |
| **Slepen naar rechts** (strikt) | Het hele pad, bogen inbegrepen, moet binnen het vak vallen |
| **Slepen naar links** (kruisend) | Elk segment dat de vakrand kruist, selecteert de hele polylijn |

Omdat een polylijn één entiteit is, selecteert een kruisende selectie die een willekeurig segment raakt alle segmenten.

## Ondersteunde bewerkingscommando's

Polylijnen ondersteunen elke algemene transformatie, plus offset, trim, extend, fillet en chamfer — boogsegmenten worden door al deze volledig ondersteund, behalve door Chamfer, dat alleen een **recht** segment kiest (een boogsegment kan niet worden afgeschuind — gebruik in plaats daarvan [Fillet](../fillet/), of snijd het eerst terug):

| Commando | Wat er gebeurt met de polylijn |
|---------|------------------------------|
| [Move](../move/) | Verplaatst alle hoekpunten met dezelfde verschuiving |
| [Copy](../copy/) | Maakt een identieke polylijn op een nieuwe positie |
| [Rotate](../rotate/) | Draait alle hoekpunten rond het gekozen basispunt |
| [Mirror](../mirror/) | Spiegelt alle hoekpunten over de spiegelas |
| [Scale](../scale/) | Schaalt alle hoekpunten uniform vanaf het basispunt |
| [Offset](../offset/) | Maakt een parallelle polylijn op een vaste loodrechte afstand — boogsegmenten krijgen een nieuwe radius, net als een zelfstandige [Arc](../arc/) |
| [Trim](../trim/) | Verwijdert het deel tussen twee snijpunten, bij rechte en boogsegmenten gelijk |
| [Extend](../extend/) | Verlengt het eerste of laatste segment tot de volgende rand — een boogvormig eindsegment groeit langs zijn eigen cirkel |
| [Fillet](../fillet/) | Rondt een hoek af tussen twee **aangrenzende** segmenten, recht of boog, met een raakboog die als nieuw bulge-segment in de polylijn wordt ingevoegd |
| [Chamfer](../chamfer/) | Schuint alleen een hoek af tussen twee **aangrenzende rechte** segmenten; een boogsegment op die hoek wordt bij het kiezen overgeslagen |
| [Explode](../explode/) | Splitst de polylijn op in zelfstandige lijn- en boogentiteiten, één per segment |
| [Delete](../delete/) | Verwijdert de polylijn uit de tekening |

Een polylijnsegment filleten tegen iets anders dan zijn eigen buursegment blijft geen eenvoudige bewerking ter plekke — zie [Fillet](../fillet/) voor het resultaat (samenvoeging tot één nieuwe polylijn, verbonden door de fillet-boog).

## Eigenschappen

Wanneer een polylijn is geselecteerd, toont het eigenschappenpaneel:

**Algemeen**

| Eigenschap | Standaard | Betekenis |
|----------|---------|---------|
| Kleur | 256 (ByLayer) | ACI-kleurindex |
| Laag | `0` | Laagtoewijzing |
| Lijntype | ByLayer | Benoemd lijntypepatroon |
| Lijntypeschaal | 1 | Schaalfactor op het lijntypepatroon |
| Lineweight | ByLayer | Lijndikte op het scherm en in de afdruk |

**Geometrie**

| Eigenschap | Betekenis |
|----------|---------|
| Gesloten | Of het laatste hoekpunt terug verbindt met het eerste |
| Hoekpunten | Coördinatenlijst van alle hoekpunten |

## Polyline versus Line — wanneer welke gebruiken

| | Polyline | Line |
|---|---------|------|
| Aantal entiteiten | Eén `LWPOLYLINE` voor het hele pad | Eén `LINE` per segment |
| Gesloten vorm | Ja (sluitvlag) | Nee |
| Boogsegmenten | Ja, per segment via de `Boog`-schakelaar | Nee — een gebogen segment heeft een aparte [Arc](../arc/)-entiteit nodig |
| Trim / Extend | Ja | Ja — segment voor segment |
| Segmentmiddelpuntgrip | Verplaatst het hele segment | Activeert Move voor de entiteit |
| Ideaal voor | Omtrekken, contouren, vormen die u heel houdt | Constructielijnen, geometrie die u gaat bijsnijden |

## DXF — LWPOLYLINE-entiteit

Polylijnen worden opgeslagen als `LWPOLYLINE`-entiteiten in het DXF-bestand. Alle eigenschappen — hoekpuntcoördinaten, sluitvlag, kleur, laag, lijntype, lijntypeschaal en lijndikte — blijven zonder verlies behouden bij de roundtrip. Rechthoeken getekend met het [Rectangle](../rectangle/)-commando worden ook opgeslagen als `LWPOLYLINE` (gesloten, vier hoekpunten) en zijn op DXF-niveau niet te onderscheiden.

Elk hoekpunt draagt ook een **bulge** (DXF-groepscode 42) — 0 voor een recht segment naar het volgende hoekpunt, of de getekende bulgewaarde (tangens van een kwart van de hoek) voor een gebogen segment (positief draait tegen de klok in, negatief met de klok mee). Bulges doorlopen de roundtrip zonder verlies, dus een uit een andere CAD-toepassing geïmporteerde polylijn met boogsegmenten wordt precies zo weergegeven, geselecteerd, met grips bewerkt, getrimd, verlengd en gearceerd als een hier met de boogoptie getekende.

`LWPOLYLINE`-entiteiten uit elke DXF-compatibele toepassing (LibreCAD, FreeCAD, enz.) worden bij het inlezen volledig bewerkbare polylijnen in de editor.
