---
title: Opdracht Aanwijsstijl — Aanwijslijnstijlen beheren
description: Maak CAD-aanwijsstijlen met pijlpunt, tekstbevestiging, afstand, rotatie, lettertype, hoogte en tekstkader.
keywords: [aanwijsstijl CAD, multileader-stijl, MLEADERSTYLE, pijlpunt CAD, tekstbevestiging, DXF-stijl, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Het `Aanwijsstijl`-commando opent een dialoogvenster om benoemde aanwijsstijlen te maken, te bewerken en te kiezen. Elke nieuwe [Verwijslijn](../leader/) kopieert bij het maken de aanwijs- en tekstinstellingen van de *huidige* stijl.

## Het dialoogvenster Aanwijslijnstijl openen

- Typ `Aanwijsstijl` in de terminal, **of**
- Klik op het paneellabel **Annotatie** om de instellingen te openen en daarna op de knop **Aanwijslijnstijl**.

De lijst links bevat elke zichtbare stijl. Een vinkje geeft de huidige stijl aan. Klik op een stijl om hem te bewerken; gebruik het potlood naast de naam om hem te hernoemen.

## Instellingen van de verwijslijn

| Veld | Wat het regelt |
|---|---|
| Tekstbevestiging | Waar de aanlanding het label raakt: Boven, Midden, Onder of Onderstreept |
| Pijlpunt | Het symbool aan elk armuiteinde, gekozen uit de visuele kiezer |
| Pijlgrootte | De grootte van de pijlpunt in tekeneenheden |
| Afstand aanlanding | Ruimte tussen het eindpunt van de aanlanding en de tekst |
| Tekstrotatie | Labelrotatie in graden; het veld leegmaken zet deze terug op `0` |

## Tekstinstellingen

| Veld | Wat het regelt |
|---|---|
| Tekststijl | Vult Lettertype, Teksthoogte, Vet en Cursief snel in vanuit een benoemde [TextStyle](../text-style/) |
| Lettertype | Lettertype van het label van de nieuwe verwijslijn |
| Teksthoogte | Labelhoogte in tekeneenheden |
| Vet / Cursief | Onafhankelijke standaardopmaak |
| Tekstkader | Tekent een rechthoekig kader rond het label |

Tekststijl is eenmalig snel invullen, geen live koppeling. Een gekopieerde waarde bewerken verandert de brontekststijl niet, en latere wijzigingen aan die tekststijl werken de aanwijsstijl niet bij.

De preview gebruikt dezelfde multileader-renderer als het canvas en werkt meteen bij. De zoomwaarde toont de schaal waarmee pijl, aanlanding en tekst volledig in de preview passen.

## Stijlen maken, hernoemen en verwijderen

- **Dupliceren** kopieert de geselecteerde stijl onder de volgende vrije naam (`Leader1`, `Leader2`, …).
- Gebruik het potlood in de stijlrij om te hernoemen. `Standard` kan niet worden hernoemd.
- **Verwijderen** verwijdert de geselecteerde stijl alleen als het niet `Standard` en niet de huidige stijl is.

Namen mogen niet leeg zijn, moeten uniek zijn, ook ten opzichte van verborgen stijlen, en geldig voor DXF. Namen met `` < > / \ " : ; ? * | , = ` `` worden geweigerd, en **OK** blijft uitgeschakeld totdat elke zichtbare stijl een geldige naam heeft.

Annotatieve stijlen uit DXF zijn momenteel verborgen omdat annotatieve schaling nog niet wordt weergegeven. Hun records blijven in de tekening en worden behouden.

## De huidige stijl instellen

**Als huidig instellen** maakt de geselecteerde stijl de standaard voor toekomstige verwijslijnen. De keuzelijst naast **Aanwijslijnstijl** in de instellingen van het paneel Annotatie biedt dezelfde keuze zonder het dialoogvenster te openen.

Een aanwijsstijl wordt bij het maken gekopieerd. Bestaande verwijslijnen zijn niet live gekoppeld en veranderen niet wanneer een stijl wordt bewerkt, hernoemd of verwijderd.

## Wijzigingen opslaan

Er is geen annuleren: wijzigingen worden tijdens het werken opgeslagen — wanneer u van stijl wisselt, dupliceert, verwijdert, de huidige stijl instelt of het dialoogvenster sluit. **OK**, de knop **✕**, een klik op de achtergrond en `Escape` sluiten het allemaal en behouden de wijzigingen. Zolang een stijlnaam ongeldig is, wordt er niets opgeslagen, dus herstel die voor het sluiten.

| Toets | Actie |
|---|---|
| `↑` / `↓` | Door de stijllijst bewegen wanneer de focus niet in een invoerveld staat |
| `Escape` | Sluit het dialoogvenster en behoudt de wijzigingen |

## DXF-compatibiliteit

KulmanLab importeert en exporteert `MLEADERSTYLE`-records. Naam, pijlpunt, pijlgrootte, afstand aanlanding, teksthoogte, tekstbevestiging, kader en de annotatieve vlag blijven als velden van de benoemde stijl behouden. Bij export verwijst groep `342` naar de TextStyle waarvan lettertype, vet, cursief en hoogte overeenkomen met de LeaderStyle, met `Standard` als geen stijl past. Deze DXF-verwijzing maakt van het snel invullen in de app geen live koppeling. Tekstrotatie wordt niet in het stijlrecord opgeslagen. De ene instelling Tekstbevestiging wordt naar zowel het linker- als het rechterbevestigingsveld geschreven, zodat ze juist blijft wanneer een verwijslijn van kant wisselt.

## Gerelateerde commando's

| Commando | Wat het doet |
|---|---|
| [Leader](../leader/) | Tekent een multileader met de huidige aanwijsstijl |
| [LeaderAdd](../leader-add/) | Voegt een pijlarm toe aan een bestaande verwijslijn |
| [LeaderRemove](../leader-remove/) | Verwijdert een arm van een verwijslijn met meerdere armen |
| [TextStyle](../text-style/) | Levert tekstinstellingen via de snelinvulkeuze |
