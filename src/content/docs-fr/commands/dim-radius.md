---
title: Dimension Radius — Annoter les Rayons des Arcs et Cercles
description: La commande Dimension Radius place une cote radiale avec préfixe R sur un arc ou un cercle. Cliquez sur l'entité, puis déplacez le curseur pour orienter la ligne de cote du centre vers la circonférence. Export complet en DXF comme entités DIMENSION de type rayon.
keywords: [cote rayon CAO, dimradius, annoter rayon cercle, cote rayon arc, cote préfixe R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

La commande `CoteRayon` (alias `dra`) place une cote de rayon sur un arc ou un cercle. La pointe de flèche se pose sur la circonférence dans la direction du curseur depuis le centre, et une ligne de repère radiale la relie à l'étiquette, à l'intérieur ou à l'extérieur du cercle. L'étiquette indique `R<valeur>`. Pour coter un diamètre complet, utilisez [Dimension Diameter](../dim-diameter/).

## Anatomie d'une cote de rayon

```
  ● (centre)
   \
    \  R5.00
     \
      ●────── texte (côté curseur)
   (point de l'arc)
```

- **Ligne de cote** — une ligne de repère dans la direction radiale, de la pointe de flèche sur l'arc jusqu'au curseur, avec un court segment horizontal portant l'étiquette.
- **Étiquette** — `R` suivi de la valeur du rayon.

## Placer une cote de rayon

1. Tapez `CoteRayon` (ou `dra`) dans le terminal ou cliquez sur **Dimension Radius** dans la barre d'outils.
2. **Cliquez sur un arc ou un cercle** pour le sélectionner.
3. **Déplacez le curseur** pour orienter la ligne de cote — le point de l'arc suit la direction du curseur depuis le centre.
4. **Cliquez** pour placer la cote.

Seules les entités **Arc** et **Circle** peuvent être sélectionnées. Cliquer sur tout autre type d'entité ne fait rien.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Échap` | Annuler |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mesure | Rayon (centre au bord) | Diamètre (bord à bord en passant par le centre) |
| Ligne de cote | Ligne de repère radiale de l'arc à l'étiquette | À travers le cercle par le centre, ou une ligne de repère partant de l'arc quand l'étiquette est à l'extérieur |
| Préfixe de l'étiquette | `R` | `⌀` |
| Pointes de flèche | Une (sur le point de l'arc) | Deux avec l'étiquette à l'intérieur, une avec l'étiquette à l'extérieur |
| Idéal pour | Annoter un côté d'un élément courbe | Annoter les dimensions circulaires complètes |

## Modifier le libellé — simple mode

**Double-cliquez** sur une cote de rayon placée pour ouvrir l'éditeur de texte en **simple** mode. L'éditeur est prérempli avec la valeur rendue actuelle (p. ex. `R5.00`) pour que vous puissiez positionner le curseur et la modifier directement.

| Feature | Comportement |
|---------|-------------|
| Bold / Italic / Font / Height | S'applique à l'**intégralité** du libellé à la fois |
| Formatage par caractère | Non pris en charge |
| `Enter` | Valide la valeur et ferme l'éditeur |
| Multiligne | Non pris en charge |

Voir [Éditeur de texte — simple mode](../../interface/text-editor/#simple-mode) pour la référence complète.

## DXF — entité DIMENSION de type rayon

Les cotes de rayon sont sauvegardées comme entités `DIMENSION` avec géométrie de type rayon, stockant les coordonnées du centre, la position du point de l'arc et la valeur du rayon mesuré. Toutes les propriétés sont exportées sans perte.


## Format d’unités et précision

La propriété **Unit Format** de la fenêtre des propriétés choisit comment la mesure est écrite : Scientific, Decimal (par défaut), Engineering, Architectural, Fractional ou System, qui suit le style numérique de votre système. **Precision** présente ses choix comme le format choisi les écrit — par exemple des fractions de pouce pour Architectural et Fractional. Le format d’unités propre à un DXF est lu, et les nouvelles cotes prennent les deux réglages du [DimensionStyle](../dimension-style/) courant. Les fractions s’écrivent sur une seule ligne, non empilées.

## Style de cote

Les nouvelles cotes copient le [style de cote](../dimension-style/) courant, notamment flèches, lignes d’attache, texte, précision, alignement, écart et cadre. Les valeurs sont copiées à la création ; les modifications ultérieures du style ne changent pas les cotes existantes.
