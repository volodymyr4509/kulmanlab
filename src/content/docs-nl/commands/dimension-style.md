---
title: "Opdracht Maatstijl — benoemde maatstijlen maken en beheren"
description: "Maak CAD-maatstijlen voor pijlen, hulplijnen, centrummarkeringen, tekst, precisie, uitlijning en DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# Maatstijl

Het `Maatstijl`-commando opent een dialoogvenster om benoemde maatstijlen te maken, te bewerken, te bekijken en te kiezen. Elke nieuwe lineaire, uitgelijnde, straal-, diameter- of hoekmaat kopieert bij het maken de *huidige* stijl. Bestaande maten zijn niet live aan de stijl gekoppeld.

## Het dialoogvenster Maatstijl openen

- Typ `Maatstijl` in de terminal, **of**
- Klik op het paneellabel **Annotatie** om de instellingen te openen en daarna op de knop **Maatstijl**.

De lijst links bevat elke zichtbare maatstijl. Een vinkje geeft de huidige stijl aan. Klik op een stijl om hem te bewerken; gebruik het potlood naast de naam om hem te hernoemen.

## Lijnen en pijlen

| Veld | Wat het regelt |
|---|---|
| Pijl 1 / Pijl 2 | De twee pijlpuntsymbolen. Ze zijn afzonderlijk te kiezen. |
| Pijlgrootte | Grootte van de pijlpunt in tekeneenheden. |
| Afstand hulplijnen | Ruimte tussen de gemeten geometrie en het begin van elke hulplijn. |
| Verlenging hulplijnen | Hoe ver elke hulplijn voorbij de maatlijn doorloopt. |
| Middelpuntmarkering / Grootte middelpuntmarkering | `Geen`, een centrale `Markering` of hart`Lijnen` voor straal- en diametermaten, plus de grootte. |

## Tekst

| Veld | Wat het regelt |
|---|---|
| Tekststijl | Eenmalig snel invullen van Lettertype, Teksthoogte, Vet, Cursief en Tekstkader vanuit een benoemde [TextStyle](../text-style/). |
| Lettertype / Teksthoogte | Lettertype en hoogte van het label voor nieuwe maten. |
| Vet / Cursief / Tekstkader | Opmaak van het label en een optioneel rechthoekig kader. |
| Tekstafstand | Ruimte tussen de maatlijn en het label. |
| Tekstuitlijning | Een van negen posities rond de maatlijn. |
| Tekst uitgelijnd | Draait het label mee met de maatlijn in plaats van het horizontaal te houden. |
| Eenheidsnotatie | Hoe lengtes worden geschreven: Scientific, Decimal, Engineering, Architectural, Fractional of System. |
| Precisie | Precisie van lineaire, uitgelijnde, straal- en diameterwaarden, gelezen zoals de lengtenotatie ze schrijft. |
| Hoekeenheidsnotatie | Hoe hoeken worden geschreven: Decimal Degrees, Deg/Min/Sec, Gradians of Radians. |
| Hoeknauwkeurigheid | Precisie van hoekwaarden, gelezen zoals de hoeknotatie ze schrijft. |

Tekststijl is snel invullen, geen live koppeling. Een gekopieerd veld wijzigen verandert de brontekststijl niet, en latere wijzigingen aan de tekststijl werken de maatstijl niet bij.

De preview gebruikt dezelfde renderers als het canvas. Schakel tussen lineaire, straal-, diameter- en hoekvoorbeelden om pijlen, middelpuntmarkeringen, tekstplaatsing, precisie en kaders te controleren voordat u opslaat.

## Stijlen maken, hernoemen en verwijderen

- **Dupliceren** kopieert de geselecteerde stijl onder de volgende vrije naam (`DimStyle1`, `DimStyle2`, …).
- Gebruik het potlood in de stijlrij om te hernoemen. `Standard` kan niet worden hernoemd.
- **Verwijderen** verwijdert de geselecteerde stijl alleen als het niet `Standard` en niet de huidige stijl is.

Namen mogen niet leeg zijn, moeten uniek zijn, ook ten opzichte van verborgen stijlen, en geldig voor DXF. Namen met `` < > / \ " : ; ? * | , = ` `` worden geweigerd, en **OK** blijft uitgeschakeld totdat elke zichtbare stijl een geldige naam heeft.

Annotatieve stijlen uit DXF zijn verborgen omdat annotatieve schaling nog niet wordt weergegeven. Hun records blijven in de tekening en worden bij export behouden.

## De huidige stijl instellen

**Als huidig instellen** maakt de geselecteerde stijl de standaard voor toekomstige maten. De keuzelijst naast **Maatstijl** in de instellingen van het paneel Annotatie biedt dezelfde keuze zonder het dialoogvenster te openen.

Een maatstijl wordt bij het maken gekopieerd. Bestaande maten veranderen niet wanneer de bronstijl wordt bewerkt, hernoemd of verwijderd. [Dimension Continue](../dim-continue/) neemt het grootste deel van zijn uiterlijk juist over van de basismaat.

## Wijzigingen opslaan

Er is geen annuleren: wijzigingen worden tijdens het werken opgeslagen — wanneer u van stijl wisselt, dupliceert, verwijdert, de huidige stijl instelt of het dialoogvenster sluit. **OK**, de knop **✕**, een klik op de achtergrond en `Escape` sluiten het allemaal en behouden de wijzigingen. Zolang een stijlnaam ongeldig is, wordt er niets opgeslagen, dus herstel die voor het sluiten.

## DXF-compatibiliteit

KulmanLab importeert en exporteert benoemde `DIMSTYLE`-tabelrecords, inclusief afzonderlijke pijlpunten, pijlgrootte, afstand en verlenging van hulplijnen, teksthoogte en -afstand, tekstbevestiging en -uitlijning, lineaire en hoekeenheidsnotatie en precisie, type en grootte van de middelpuntmarkering, kaders, tekststijlverwijzingen en de annotatieve vlag. Bij het importeren van een DXF gaan `DSTYLE`-overschrijvingen per object vóór de benoemde stijl. Lettertype, vet en cursief zijn geen `DIMSTYLE`-velden: ze komen alleen terug via een gekoppelde tekststijl anders dan `Standard` die ermee overeenkomt.

Bij export gebruiken gekoppelde `STYLE`-records een variabele hoogte (`40 = 0`) en bewaren ze de laatst gebruikte hoogte in groep `42`. Zo overschrijft een vaste tekststijlhoogte in andere CAD-toepassingen niet de eigen teksthoogte van de maatstijl.

## Gerelateerde commando's

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
