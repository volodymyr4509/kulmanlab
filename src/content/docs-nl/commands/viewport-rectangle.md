---
title: ViewportRectangle-commando — Een viewport maken in een layout
description: Het ViewportRectangle-commando maakt een viewport in een papierlayout door twee tegenoverliggende hoeken te kiezen. De viewport toont de entiteiten uit de modelruimte op de standaardschaal van de layout.
keywords: [viewport rechthoek, viewport maken, layout viewport, papierruimte viewport, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Het `VensterRechthoek`-commando maakt een nieuwe viewport in de actieve papierlayout door twee tegenoverliggende hoeken te kiezen. Alleen beschikbaar in layoutruimte.

## Een viewport maken

1. Schakel over naar een papierlayout via het tabblad onderaan het scherm.
2. Typ `VensterRechthoek` in de terminal of klik op de knop **Nieuw venster** in het vensterspaneel links.
3. **Klik op de eerste hoek**, of typ `X,Y` en druk op **Enter** voor een exacte coördinaat.
4. **Klik op de tegenoverliggende hoek** — de viewport wordt onmiddellijk geplaatst. Coördinateninvoer werkt hier ook.

Het nieuwe venster toont de modelruimte gecentreerd op de oorsprong (0,0) op de standaardschaal van de lay-out. Gebruik met het venster geselecteerd het scrollwiel erbinnen om te zoomen, sleep met de middelste muisknop om het modelbeeld te verschuiven, of voer [Fit](../fit/) uit om het hele model erin te passen.

## Coördinateninvoer

Bij beide hoekstappen kunt u een exacte coördinaat typen:

1. Typ de X-waarde.
2. Druk op `,` — de terminal toont `[X], [Y{cursor}]`.
3. Typ de Y-waarde.
4. Druk op **Enter** om het punt te plaatsen.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-coördinaatinvoer |
| `,` | Vergrendel X en ga naar Y-invoer |
| `Enter` | Getypte coördinaat bevestigen |
| `Escape` | Annuleren |

## Een viewport bewerken

Klik na het plaatsen van een venster op de rand ervan om het te selecteren:

- **Klik op een rand- of hoekgrip**, beweeg en klik opnieuw om het formaat te wijzigen.
- **Klik op de middelste grip**, beweeg en klik opnieuw om het te verplaatsen.
- Druk op **Delete** of **Backspace** om het te verwijderen.
- Gebruik de **schaalkiezer** in de bedieningsbalk om een exacte schaal in te stellen (bijv. 1:50). Om een schaal in te voeren die niet in de lijst staat, typt u deze rechtstreeks in het invoerveld onderaan de vervolgkeuzelijst — dit accepteert verhoudingsformaat (`1:200`, `5:1`) of een gewoon decimaal getal (`0.005`); druk vervolgens op **Enter**.
- Gebruik de knop **Vensterschaal vergrendelen** in de besturingsbalk om onbedoelde wijzigingen te voorkomen: een vergrendeld venster kan niet worden vergroot of verkleind, verplaatst, gezoomd, verschoven of verwijderd.

## Opmerkingen

- ViewportRectangle is alleen beschikbaar wanneer een papierlayout-tabblad actief is. Als u het uitvoert in modelruimte, verschijnt een foutmelding en stopt het commando.
- Gebruik [ViewportCopy](../viewport-copy/) om een bestaande viewport te kopiëren.
