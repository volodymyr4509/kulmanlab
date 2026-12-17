---
title: Text-commando — Plaats MTEXT-labels in KulmanLab CAD
description: Het Text-commando plaatst een meerregelig, rijk opgemaakt MTEXT-label. Klik een positie aan, typ in de pop-up editor en druk op Escape om te bevestigen. Dubbelklik op een bestaand label om de editor opnieuw te openen.
keywords: [CAD text commando, MTEXT, tekstlabel plaatsen CAD, tekstannotatie CAD, vet cursief CAD, meerregelige tekst CAD, kulmanlab]
group: markup
order: 0
---

# Text

Het `Tekst`-commando plaatst een meerregelig tekstlabel. Nadat u een positie op het canvas heeft aangeklikt, opent een pop-up-editor in **rijke** modus — u kunt inhoud typen, per teken vet/cursief/onderstrepen/doorhalen toepassen, lettertypen en hoogtes wijzigen en regeleinden invoegen. Druk op **Escape** om te bevestigen en de editor te sluiten.

Zie de pagina [Teksteditor](../../interface/text-editor/) voor de volledige editorreferentie, inclusief een vergelijking van de modi **rijk** en **eenvoudig**.

## Een tekstlabel plaatsen

1. Typ `Tekst` in de terminal of klik op de werkbalkknop **Tekst**.
2. **Klik de ankerpositie** aan op het canvas. Of typ `X,Y` en druk op **Enter** voor een exacte coördinaat.
3. De **teksteditor-pop-up** opent boven het nieuwe label. Typ uw inhoud.
4. Druk op **Escape** om het label te bevestigen en de editor te sluiten.

Nieuwe Tekst kopieert lettertype, hoogte, vet, cursief, regelafstand, horizontale uitlijning en kader van de huidige [TextStyle](../text-style/). De ingebouwde stijl `Standard` gebruikt een hoogte van **1 tekeneenheid** en links uitlijnen.

## Een bestaand label bewerken

**Dubbelklik** op een tekstlabel op het canvas om de editor voor dat label opnieuw te openen.

## Coördinaatinvoer voor het anker

In plaats van klikken kunt u een exacte positie typen:

1. Typ de X-waarde.
2. Druk op `,` — de terminal toont `[X], [Y{cursor}]`.
3. Typ de Y-waarde.
4. Druk op **Enter** om het anker te plaatsen en de editor te openen.

## Toetsenbordreferentie

**Ankerfase**

| Toets | Actie |
|---|---|
| `0`–`9`, `.`, `-` | Start de invoer van de X-coördinaat |
| `,` | Vergrendel X en ga naar Y-invoer |
| `Backspace` | Verwijder het laatst getypte teken |
| `Enter` | Bevestig de getypte coördinaat |

**Teksteditorfase** (zie [Teksteditor](../../interface/text-editor/) voor de volledige referentie)

| Toets | Actie |
|---|---|
| Elk afdrukbaar teken | Invoegen bij de cursor |
| `Backspace` / `Delete` | Verwijder aangrenzend teken of selectie |
| `Enter` | Voeg een regeleinde in |
| `←` / `→` | Verplaats de cursor |
| `Home` / `End` | Spring naar begin / einde van de harde regel |
| `Escape` | Bevestig en sluit de editor |

## Grip-bewerking — herpositioneren

Een geselecteerd tekstlabel toont een grip op het ankerpunt en grips op de linker- en rechterrand van het kader (een randgrip die met het anker zou samenvallen, wordt weggelaten):

| Grip | Positie | Wat het doet |
|---|---|---|
| **Anchor** | Het bevestigingspunt — linksboven bij nieuwe tekst | Sleep om het label te verplaatsen |
| **Linker- / rechterrand** | Midden van elke zijde van het kader | Sleep om de referentiebreedte voor regelterugloop in te stellen |

## Tekst selecteren

| Methode | Gedrag |
|---|---|
| **Klik** | Selecteert als de klik binnen het geroteerde begrenzingsvak van de tekst valt |
| **Slepen naar rechts** (strikt) | Alle vier hoeken van het begrenzingsvak moeten binnen het selectiegebied liggen |
| **Slepen naar links** (kruisend) | Elke overlap tussen het begrenzingsvak van de tekst en het selectiegebied selecteert het |

## Ondersteunde bewerkingscommando's

| Commando | Wat er met de tekst gebeurt |
|---|---|
| [Move](../move/) | Verplaatst het ankerpunt |
| [Copy](../copy/) | Maakt een identiek label op een nieuwe positie |
| [Rotate](../rotate/) | Roteert de ankerpositie en telt de hoek op bij Rotatie (graden) |
| [Mirror](../mirror/) | Spiegelt het ankerpunt over de spiegelas (de tekst wordt niet omgedraaid) |
| [Scale](../scale/) | Schaalt de ankerpositie en vermenigvuldigt de hoogte met de schaalfactor |
| [Delete](../delete/) | Verwijdert het label |

Tekst ondersteunt geen **Offset**, **Trim** of **Extend**.

## Eigenschappen

Wanneer een tekstlabel is geselecteerd, toont het eigenschappenpaneel:

**Algemeen**

| Eigenschap | Standaard | Betekenis |
|---|---|---|
| Kleur | 256 (ByLayer) | ACI-kleurindex |
| Laag | `0` | Laagtoewijzing |

**Geometrie**

| Eigenschap | Betekenis |
|---|---|
| Positie X / Positie Y | Coördinaten van het ankerpunt |
| Hoogte | Basisteksthoogte in tekeneenheden, bij het maken gekopieerd van de huidige TextStyle |
| Rotatie (graden) | Rotatie tegen de klok in, in graden |

**Eigenschappen**

| Eigenschap | Betekenis |
|---|---|
| Bevestigingspunt | Welk punt van het tekstkader op de positie ligt: Top Left … Bottom Right |
| Horizontale uitlijning | Links, Centreren, Rechts of Uitvullen binnen de referentiebreedte |
| Referentiebreedte | Breedte voor terugloop en alinea-uitlijning; `0` betekent geen expliciete breedte |
| Regelafstand | Vermenigvuldiger tussen tekstregels |
| Kader | Tekent een rechthoekig kader rond de tekst |

Tekst heeft geen eigenschappen Lijntype, Lijntypeschaal of lijndikte.

## DXF — MTEXT-entiteit

Tekstlabels worden in het DXF-bestand opgeslagen als **MTEXT**-entiteiten. Vet en cursief gebruiken inline lettertypecodes (`\f`), onderstrepen `\L`/`\l`, doorhalen `\K`/`\k`, subscript en superscript `\S`-stapels, en hoogten per teken `\H`. Referentiebreedte, regelafstand, alinea-uitlijning, rotatie en bevestiging blijven ook behouden. Een tekstkader wordt geëxporteerd met de MTEXT-kadervlag en een randschaal.

## Gerelateerde commando's

| Commando | Wat het doet |
|---|---|
| [TextStyle](../text-style/) | Stelt de opmaakstandaarden in die nieuw gemaakte Tekst kopieert |
| [FontManager](../font-manager/) | Beheert de lettertypen die beschikbaar zijn voor Tekst en TextStyle |
