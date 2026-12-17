---
title: "LeaderRemove Commando — Verwijder een Pijlarm van een Multileader"
description: "Het LeaderRemove-commando verwijdert één pijlarm van een multileader die er twee of meer heeft. Beweeg de cursor naar de te verwijderen arm — de dichtstbijzijnde arm wordt gemarkeerd. De knik, tekst en overige armen blijven behouden."
keywords: [CAD leader arm verwijderen, leaderremove commando, pijl verwijderen van leader, multileader arm verwijderen, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Het `VerwijsarmVerwijderen`-commando verwijdert één pijlarm van een bestaande multileader. Het tekstlabel, de knik en alle overige armen blijven behouden — alleen de geselecteerde arm wordt verwijderd. Van een multileader met slechts één arm kan de arm niet worden verwijderd.

## Een arm verwijderen

1. Typ `VerwijsarmVerwijderen` in de terminal of klik op de werkbalkknop **Verwijsarm verwijderen**.
2. **Klik op een multileader** die twee of meer armen heeft (overgeslagen als er al precies één zo'n leader is geselecteerd). Als de aangeklikte leader slechts één arm heeft, toont de terminal een foutmelding en wacht op een geldige selectie.
3. **Beweeg de cursor naar de arm** die u wilt verwijderen — de dichtstbijzijnde arm wordt gemarkeerd met een marker.
4. **Klik** om die arm te verwijderen.

De arm wordt verwijderd en het commando blijft bij dezelfde leader, zodat u meer armen ervan kunt verwijderen. Het eindigt vanzelf wanneer er één arm over is; druk op **Enter**, **Spatie** of **Escape** om eerder te voltooien. Voer het commando opnieuw uit om aan een andere leader te werken.

```
  Voor:                     Na:
  ◄── arm 1                 ◄── arm 1
       \                          \
        ●──── knik ──── tekst     ●──── knik ──── tekst
       /
  arm 2 ──►  ← deze arm verwijderd
```

## Hoe de dichtstbijzijnde arm wordt bepaald

Het commando meet de afstand van de cursor tot elke arm — het rechte segment van de punt tot de knik. De arm met de kleinste afstand wordt bij zijn punt gemarkeerd en wordt bij een klik verwijderd.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `Enter` / `Spatie` | Verwijderen van armen voltooien |
| `Escape` | Annuleren en resetten |

## Opmerkingen

- Een leader met **slechts één arm** is beschermd — u moet eerst een arm toevoegen voordat u er een kunt verwijderen.
- De positie van de knik en de tekstinhoud blijven altijd behouden, ongeacht welke arm wordt verwijderd.

## Gerelateerde commando's

| Commando | Wat het doet |
|---------|-------------|
| [Leader](../leader/) | Maak een nieuwe multileader vanaf nul |
| [LeaderAdd](../leader-add/) | Voeg een arm toe aan een bestaande multileader |
