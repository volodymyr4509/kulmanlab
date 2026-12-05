---
title: "Stretch Commando — Een Deel van een Vorm Verplaatsen en de Rest op Zijn Plaats Houden"
description: "Het Stretch-commando verplaatst de punten van de geselecteerde objecten die binnen het selectievenster liggen en laat de andere waar ze zijn, zodat een lijn, polylijn, rechthoek, boog, spline of arcering van vorm verandert."
keywords: ["CAD stretch commando", "objecten rekken CAD", "kruisend venster rekken", "polylijn hoekpunten rekken", "rechthoek verbreden CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Het `Rekken`-commando verplaatst de punten van de geselecteerde objecten die **binnen het venster liggen waarmee u ze hebt geselecteerd**, en laat de rest waar die is. Gebruik het om een onderdeel te verlengen, een rechthoek te verbreden of één uiteinde van een tekening te verschuiven zonder opnieuw te tekenen.

## Objecten rekken

1. Typ `Rekken` (of alleen `s`) in de terminal, of kies **Stretch** in het uitklapmenu van het Edit-paneel.
2. **Selecteer met een naar links gesleept venster** (kruisende selectie) rond de punten die u wilt verplaatsen. U kunt meer vensters toevoegen; druk op **Enter** of **Spatie** om te bevestigen.
3. **Klik op het basispunt**, of typ `X,Y` en druk op **Enter**.
4. **Klik op de bestemming**. De punten binnen de vensters verschuiven over de afstand van het basispunt naar de bestemming, en de preview toont het resultaat voordat u klikt.

Een object dat volledig binnen een venster ligt, verplaatst als geheel, zoals met [Move](../move/). Dat geldt ook voor een object dat u door klikken selecteert. Om een vorm te veranderen, moet het venster enkele van de punten meenemen en andere erbuiten laten.

## Eerst selecteren

Als u objecten met een venster of lasso selecteert en daarna `Rekken` uitvoert, gebruikt het commando die gebieden en gaat het direct naar het basispunt. Bevat de selectie iets dat door geen venster of klik wordt verklaard — na Alles selecteren, of na een bewerking —, dan wordt de selectie gewist en wordt u gevraagd opnieuw te kiezen.

## Wat er verplaatst

| Object | Wat Stretch doet |
|--------|------------------|
| [Line](../line/) | Verplaatst elk uiteinde dat binnen ligt |
| [Polyline](../polyline/) en [Rectangle](../rectangle/) | Verplaatst de hoekpunten die binnen liggen; boogsegmenten behouden hun welving (bulge), zodat een segment tussen een verplaatst en een niet verplaatst hoekpunt van vorm verandert |
| [Arc](../arc/) en elliptische bogen | Met één uiteinde binnen wordt dat uiteinde verplaatst en blijft de hoek die de boog doorloopt behouden; met beide binnen wordt de hele boog verplaatst. Een elliptische boog behoudt ook de richting en verhouding van zijn assen |
| Splines | Verplaatst de fitpunten die binnen liggen, of de controlepunten als de spline geen fitpunten heeft |
| Massieve vullingen | Verplaatst de hoeken die binnen liggen |
| [Hatch](../hatch/) | Verplaatst de hoeken van de omtrek die binnen liggen, of volgt de vormen die samen ermee worden gerekt — zie hieronder |
| [Circle](../circle/) en volledige [Ellipse](../ellipse/) | Verplaatsen als geheel wanneer het middelpunt binnen ligt |
| [Text](../text/), [Point](../point/) en blokreferenties | Verplaatsen als geheel wanneer hun invoegpunt binnen ligt |
| [Lineaire](../dim-linear/) en [uitgelijnde](../dim-aligned/) maten | Verplaatsen de gemeten punten die binnen liggen en tonen de nieuwe waarde. De maatlijn verplaatst wanneer een van haar uiteinden binnen ligt. Tekst die buiten het venster blijft, behoudt zijn plaats ten opzichte van het midden van de lijn |
| [Radius-](../dim-radius/), [diameter-](../dim-diameter/) en [hoekmaten](../dim-angular/) | Verplaatsen elk van hun definitiepunten en de tekst die binnen liggen, en meten opnieuw |
| [Verwijslijnen](../leader/) | Verplaatsen de pijlpunten die binnen liggen. De tekst en de bijbehorende aanlanding verplaatsen samen wanneer een van beide binnen ligt |

## Een arcering samen met haar vormen rekken

Selecteer een arcering samen met de objecten die haar omtrek vormen, en haar randen volgen ze:

- Een rand die op een gerekt object ligt, volgt dat object. Twee zulke randen komen samen waar hun objecten elkaar nu kruisen.
- Een rand waarvan het object op zijn plaats bleef, wordt niet verbogen: de hoek verschuift erlangs, zodat een zijde op een cirkel op de cirkel blijft.
- Een rand die op geen enkel gerekt object ligt, verplaatst via zijn eigen hoeken.

Het patroon verplaatst alleen wanneer de hele omtrek binnen de vensters ligt.

Objecten op bevroren of vergrendelde lagen kunnen niet worden geselecteerd en worden dus niet gewijzigd.

## Richting en afstand

Bij de bestemmingsstap vergrendelt de richting op de hoekvolgstap die met **ANGL** is ingesteld, zoals bij [Move](../move/). Zolang ze vergrendeld is, typt u een afstand en drukt u op **Enter** om exact zo ver te rekken.

## Toetsenbordreferentie

| Toets | Actie |
|-------|-------|
| `Enter` / `Spatie` | De selectie bevestigen |
| `0`–`9`, `.`, `-` | Een X-coördinaat typen, of een afstand wanneer de richting vergrendeld is |
| `,` | X vergrendelen en doorgaan naar Y-invoer |
| `Backspace` | Laatst getypte teken verwijderen |
| `Enter` | De getypte coördinaat of afstand bevestigen |
| `Escape` | Annuleren |

De objecten blijven na het rekken geselecteerd. [Undo](../undo/) maakt de hele rekbewerking ongedaan.

---

*Gerelateerd: [Move](../move/) om hele objecten te verplaatsen, [Scale](../scale/) om hun grootte te wijzigen en [Extend](../extend/) om een lijn tot aan een grens te verlengen.*
