---
title: "Dimension Diameter — Annoter les Diamètres de Cercles et Arcs"
description: "La commande Dimension Diameter place une cote de diamètre (avec le symbole de diamètre en préfixe) à travers un arc ou un cercle en passant par le centre. Déplacez le curseur pour faire pivoter la ligne de cote à tout angle. Export complet en DXF comme entités DIMENSION de type diamètre."
keywords: [cote diamètre CAO, dimdiameter, annoter diamètre cercle, cote diamètre arc, symbole diamètre CAO, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

La commande `CoteDiamètre` (alias `ddi`) place une cote de diamètre sur un arc ou un cercle. Quand le curseur est à l'intérieur du cercle, la ligne de cote couvre le diamètre complet — passant par le centre entre deux points diamétralement opposés de l'arc. Quand il est à l'extérieur, elle devient une ligne de repère allant du point proche de l'arc à l'étiquette. L'étiquette indique `⌀<valeur>`. Pour annoter seulement le rayon du centre au bord, utilisez [Dimension Radius](../dim-radius/).

## Anatomie d'une cote de diamètre

```
  ●──────────── ⌀10.00 ─────────────●
  (point de l'arc éloigné)              (point de l'arc proche / côté texte)
```

- **Ligne de cote** — avec l'étiquette à l'intérieur, couvre le diamètre complet avec des pointes de flèche aux deux points de l'arc ; avec l'étiquette à l'extérieur, une ligne de repère avec une seule pointe de flèche au point proche de l'arc.
- **Point de l'arc proche** — le point de la circonférence du côté du curseur (où l'étiquette de texte est placée).
- **Point de l'arc éloigné** — le point diamétralement opposé.
- **Étiquette** — `⌀` suivi de la valeur du diamètre.

## Placer une cote de diamètre

1. Tapez `CoteDiamètre` (ou `ddi`) dans le terminal ou cliquez sur **Dimension Diameter** dans la barre d'outils.
2. **Cliquez sur un arc ou un cercle** pour le sélectionner.
3. **Déplacez le curseur** pour faire pivoter la ligne de cote à l'angle souhaité.
4. **Cliquez** pour placer la cote.

Seules les entités **Arc** et **Circle** peuvent être sélectionnées.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Échap` | Annuler |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mesure | Diamètre complet (2 × rayon) | Rayon (centre au bord) |
| Ligne de cote | Bord → bord en passant par le centre, ou une ligne de repère partant de l'arc quand l'étiquette est à l'extérieur | Ligne de repère radiale de l'arc à l'étiquette |
| Préfixe de l'étiquette | `⌀` | `R` |
| Pointes de flèche | Deux avec l'étiquette à l'intérieur, une avec l'étiquette à l'extérieur | Une (sur le point de l'arc) |
| Idéal pour | Dimensions de trous ou axes circulaires complets | Annoter un côté d'un élément courbe |

## Modifier le libellé — simple mode

**Double-cliquez** sur une cote de diamètre placée pour ouvrir l'éditeur de texte en **simple** mode. L'éditeur est prérempli avec la valeur rendue actuelle (p. ex. `⌀10.00`) pour que vous puissiez positionner le curseur et la modifier directement.

| Feature | Comportement |
|---------|-------------|
| Bold / Italic / Font / Height | S'applique à l'**intégralité** du libellé à la fois |
| Formatage par caractère | Non pris en charge |
| `Enter` | Valide la valeur et ferme l'éditeur |
| Multiligne | Non pris en charge |

Voir [Éditeur de texte — simple mode](../../interface/text-editor/#simple-mode) pour la référence complète.

## DXF — entité DIMENSION de type diamètre

Les cotes de diamètre sont sauvegardées comme entités `DIMENSION` avec géométrie de type diamètre, stockant les deux positions des points de l'arc et la valeur du diamètre mesuré (2 × rayon). Toutes les propriétés sont exportées sans perte.


## Format d’unités et précision

La propriété **Unit Format** de la fenêtre des propriétés choisit comment la mesure est écrite : Scientific, Decimal (par défaut), Engineering, Architectural, Fractional ou System, qui suit le style numérique de votre système. **Precision** présente ses choix comme le format choisi les écrit — par exemple des fractions de pouce pour Architectural et Fractional. Le format d’unités propre à un DXF est lu, et les nouvelles cotes prennent les deux réglages du [DimensionStyle](../dimension-style/) courant. Les fractions s’écrivent sur une seule ligne, non empilées.

## Style de cote

Les nouvelles cotes copient le [style de cote](../dimension-style/) courant, notamment flèches, lignes d’attache, texte, précision, alignement, écart et cadre. Les valeurs sont copiées à la création ; les modifications ultérieures du style ne changent pas les cotes existantes.
