---
title: Opdracht Tekststijl — Tekststijlen beheren
description: Maak CAD-tekststijlen met lettertype, hoogte, vet, cursief, regelafstand, uitlijning en kader.
keywords: [tekststijl CAD, lettertype CAD, tekstkader, tekstuitlijning, DXF-stijl, kulmanlab]
group: style
order: 6
---

# TextStyle

Het `Tekststijl`-commando opent een dialoogvenster met alle benoemde tekststijlen in de tekening. Maak stijlen, bewerk hun opmaakstandaarden en kies welke *huidig* is. Nieuwe [Tekst](../text/) kopieert bij het maken de instellingen van de huidige stijl.

## Het dialoogvenster Tekststijl openen

- Typ `Tekststijl` in de terminal, **of**
- Klik op het paneellabel **Annotatie** om de instellingen te openen en daarna op de knop **Tekststijl**.

Het dialoogvenster opent als zwevend venster: links alle stijlen, rechts de eigenschappen van de geselecteerde stijl.

## De stijllijst

Elke rij toont de naam van de stijl. Een vinkje geeft de *huidige* stijl aan — de stijl die nieuwe Tekst gebruikt.

| Markering | Betekenis |
|--------|---------|
| ✓ | Dit is de *huidige* stijl — nieuwe Tekst kopieert de opmaakstandaarden |

Klik op een rij om die te bewerken; dubbelklik om te selecteren **en** in één stap huidig te maken. Gebruik het potlood naast een stijlnaam om hem te hernoemen. `Standard` kan niet worden hernoemd.

## Een stijl bewerken

Met een stijl geselecteerd staan de eigenschappen rechts:

| Veld | Wat het regelt |
|-------|-------------------|
| Lettertype | Het lettertype, gekozen uit dezelfde lijst die [FontManager](../font-manager/) beheert — upload daar een eigen lettertype en het verschijnt ook hier. |
| Hoogte | Een verplichte positieve teksthoogte. Nieuwe en oude stijlen met een hoogte van nul of negatief gebruiken `1`; het beheer accepteert waarden groter dan `0`. |
| Vet / Cursief | Schakel elk afzonderlijk; het voorbeeld hierboven werkt meteen bij. |
| Regelafstand | Vermenigvuldiger tussen tekstregels. `1` is normaal; grotere waarden zetten de regels verder uit elkaar. |
| Horizontale uitlijning | Standaarduitlijning van alinea's voor nieuwe Tekst: Links, Centreren, Rechts of Uitvullen. |
| Kader | Tekent een rechthoekig kader rond nieuwe Tekst die met deze stijl wordt gemaakt. |

De preview tekent een pangram van twee regels met dezelfde renderer als Tekst op het canvas. Lettertype, hoogte, vet, cursief, kader, regelafstand en horizontale uitlijning werken allemaal meteen bij; de zoomaanduiding toont de schaal waarmee de preview past. Nieuwe stijlen staan standaard op **Links**.

Annotatieve stijlen uit DXF zijn momenteel verborgen omdat annotatieve schaling nog niet wordt weergegeven. Hun records blijven behouden, maar ze kunnen niet in dit dialoogvenster worden geselecteerd of bewerkt.

Een naam die leeg is, al door een andere stijl wordt gebruikt, of een teken bevat dat een DXF-bestand niet kan bevatten (`` < > / \ " : ; ? * | , = ` ``), wordt met een foutmelding geweigerd, en **OK** blijft uitgeschakeld totdat elke stijlnaam geldig is.

## Stijlen maken en verwijderen

- **Dupliceren** kopieert de geselecteerde stijl — alle opmaakstandaarden — onder de volgende vrije naam (`Style1`, `Style2`, …) en selecteert hem om te bewerken.
- **Verwijderen** verwijdert de geselecteerde stijl, maar alleen als het niet `Standard` en niet de huidige stijl is; anders is de knop uitgeschakeld.

## De huidige stijl instellen

**Als huidig instellen** maakt de geselecteerde stijl de stijl waarmee nieuwe Tekst wordt gemaakt, en is uitgeschakeld als die stijl al huidig is. Dezelfde wissel kan zonder het dialoogvenster: de keuzelijst naast **Tekststijl** in de instellingen van het paneel Annotatie toont elke zichtbare stijl.

Een stijl is een *sjabloon op het moment van maken*. Lettertype, hoogte, vet, cursief, regelafstand, uitlijning en kader worden naar de nieuwe Tekst gekopieerd; het object blijft niet live aan de stijl gekoppeld. De stijl later bewerken of verwijderen verandert bestaande Tekst niet.

## Wijzigingen opslaan

Er is geen annuleren: wijzigingen worden tijdens het werken opgeslagen — wanneer u van stijl wisselt, dupliceert, verwijdert, de huidige stijl instelt of het dialoogvenster sluit. **OK**, de knop **✕**, een klik op de achtergrond en `Escape` sluiten het allemaal en behouden de wijzigingen. Zolang een stijlnaam ongeldig is, wordt er niets opgeslagen, dus herstel die voor het sluiten.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `↑` / `↓` | Selectie omhoog of omlaag in de stijllijst |
| `Escape` | Sluit het dialoogvenster en behoudt de wijzigingen |

## Gerelateerde commando's

| Commando | Wat het doet |
|---------|-------------|
| [Text](../text/) | Tekent een tekstlabel — neemt lettertype, gewicht en hoogte van de huidige tekststijl |
| [FontManager](../font-manager/) | De eigen lettertypen bekijken en uploaden waaruit het veld Lettertype van een tekststijl kiest |
| [MatchProperties](../match-properties/) | Kopieert de hoogte van een tekstobject naar andere — niet het lettertype, vet of cursief |

## DXF-compatibiliteit

Naam, lettertypebestanden, vet, cursief en de annotatieve vlag horen bij DXF-tekststijlrecords en blijven bij import en export behouden. KulmanLab schrijft STYLE-groep `40` als `0` (variabele hoogte) en bewaart de laatst gebruikte hoogte van de stijl in groep `42`; zo overschrijft een vaste STYLE-hoogte in andere CAD-toepassingen niet de eigen teksthoogte van een maatstijl. Kader, regelafstand en horizontale uitlijning zijn in KulmanLab standaarden per Tekst en geen velden van de DXF STYLE-tabel, dus ze worden bij een DXF-rondgang niet op de benoemde stijl opgeslagen.
