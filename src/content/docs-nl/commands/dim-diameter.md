---
title: "Dimension Diameter — Volledige Diameters Annoteren"
description: "Het Dimension Diameter-commando plaatst een diametermaatvoering (met het diametersymbool als voorvoegsel) over een boog of cirkel door het middelpunt. Beweeg de cursor om de maatlijn naar elke hoek te draaien. Volledige DXF-roundtrip als DIMENSION-diameterentiteiten."
keywords: [CAD diametermaatvoering, dimdiameter, cirkeldiameter annoteren, boogdiametermaatvoering, diametersymbool CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Het `DimensionDiameter`-commando (alias `ddi`) plaatst een diametermaatvoering op een boog of cirkel. Met de cursor binnen de cirkel overspant de maatlijn de volledige diameter — door het middelpunt tussen twee diametraal tegenover elkaar liggende boogpunten. Met de cursor erbuiten wordt het een verwijslijn van het nabije boogpunt naar het label. Het label luidt `⌀<waarde>`. Om alleen de straal van middelpunt tot één rand te annoteren, gebruikt u [Dimension Radius](../dim-radius/).

## Anatomie van een diametermaatvoering

```
  ●──────────── ⌀10.00 ─────────────●
  (ver boogpunt)              (nabij boogpunt / tekstzijde)
```

- **Maatlijn** — met het label binnen overspant hij de volledige diameter met pijlpunten op beide boogpunten; met het label buiten is het een verwijslijn met één pijlpunt op het nabije boogpunt.
- **Nabij boogpunt** — het omtrekpunt aan de cursorzijde (waar het tekstlabel staat).
- **Ver boogpunt** — het diametraal tegenoverliggende punt.
- **Label** — `⌀` gevolgd door de diameterwaarde.

## Een diametermaatvoering plaatsen

1. Typ `DimensionDiameter` (of `ddi`) in de terminal of klik op de **Dimension Diameter**-werkbalkknop.
2. **Klik op een boog of cirkel** om deze te selecteren.
3. **Beweeg de cursor** om de maatlijn naar de gewenste hoek te draaien.
4. **Klik** om de maatvoering te plaatsen.

Alleen **Arc**- en **Circle**-entiteiten kunnen worden geselecteerd.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `Escape` | Annuleren |

## Dimension Diameter versus Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Meet | Volledige diameter (2 × straal) | Straal (middelpunt naar rand) |
| Maatlijn | Rand → rand door middelpunt, of een verwijslijn vanaf de boog als het label buiten staat | Radiale verwijslijn van de boog naar het label |
| Labelvoorvoegsel | `⌀` | `R` |
| Pijlpunten | Twee met het label binnen, één met het label buiten | Eén (op boogpunt) |
| Ideaal voor | Volledige cirkelvormige gat- of asmaatvoering | Eén kant van een gebogen element annoteren |

## Het label bewerken — simple-modus

**Dubbelklik** op een geplaatste diametermaatvoering om de tekstverwerker in **simple**-modus te openen. De editor wordt vooraf gevuld met de huidige gerenderde waarde (bijv. `⌀10.00`), zodat u de cursor kunt positioneren en deze direct kunt bewerken.

| Functie | Gedrag |
|---------|-----------|
| Vet / Cursief / Lettertype / Hoogte | Geldt meteen voor het **hele** label |
| Opmaak per teken | Niet ondersteund |
| `Enter` | Bevestigt de waarde en sluit de editor |
| Meerdere regels | Niet ondersteund |

Zie [Tekstverwerker — simple-modus](../../interface/text-editor/#simple-mode) voor de volledige referentie.

## DXF — DIMENSION-diameterentiteit

Diametermaatvoeringen worden opgeslagen als `DIMENSION`-entiteiten met diameter-type geometrie, waarbij zowel de boogpuntposities als de gemeten diameterwaarde (2 × straal) worden opgeslagen. Alle eigenschappen blijven zonder verlies behouden bij de roundtrip.


## Eenheidnotatie en nauwkeurigheid

De eigenschap **Unit Format** in het eigenschappenvenster kiest hoe de maat wordt geschreven: Scientific, Decimal (standaard), Engineering, Architectural, Fractional of System, dat de getalnotatie van uw systeem volgt. **Precision** toont zijn keuzes zoals het gekozen formaat ze schrijft — bijvoorbeeld breuken van een inch bij Architectural en Fractional. Het eigen eenhedenformaat van een DXF wordt ingelezen, en nieuwe maatvoeringen nemen beide instellingen over van de huidige [DimensionStyle](../dimension-style/). Breuken worden op één regel geschreven, niet gestapeld.

## Maatstijl

Nieuwe maten kopiëren de huidige [maatstijl](../dimension-style/) met pijlen, hulplijnen, tekst, precisie, uitlijning, tussenruimte en kader. De waarden worden bij het maken gekopieerd; latere stijlwijzigingen veranderen bestaande maten niet.
