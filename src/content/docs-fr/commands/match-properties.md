---
title: Match Properties — Copier les propriétés d'entités
description: La commande MatchProperties copie la couleur, le calque et d'autres propriétés partagées d'une entité source vers une ou plusieurs entités cibles. Correspond aux propriétés de la même façon que les outils CAO de bureau.
keywords: [correspondre propriétés CAO, copier propriétés entité, MATCHPROP, correspondre calque et couleur, transférer propriétés, match properties kulmanlab, peindre propriétés, copier calque CAO]
group: style
order: 1
---

# Match Properties

La commande `CopierPropriétés` copie les **propriétés visuelles et de calque** d'une entité source vers une ou plusieurs entités cibles. Seules les propriétés partagées entre les types d'entité source et cible sont transférées — la géométrie n'est jamais modifiée.

## Comment l'activer

Cliquez sur le bouton **Match Properties** dans la barre d'outils (icône rouleau de peinture) dans le panneau Contour, ou tapez `CopierPropriétés` dans le terminal.

## Flux de travail

**Activer d'abord, puis sélectionner la source :**

1. Tapez `CopierPropriétés` ou cliquez sur le bouton de la barre d'outils sans rien de pré-sélectionné.
2. **Cliquez sur l'entité source** — celle dont vous souhaitez copier les propriétés.
3. **Cliquez sur chaque entité cible** pour appliquer les propriétés de la source. Vous pouvez cliquer sur plusieurs entités une par une.
4. Pour appliquer à un groupe à la fois, **cliquez sur deux coins d'un cadre de sélection** autour des cibles.
5. Appuyez sur **Entrée** ou **Échap** pour terminer.

**Pré-sélectionner la source puis activer :**

1. Cliquez sur une seule entité pour la sélectionner.
2. Activez `CopierPropriétés`. L'entité sélectionnée est automatiquement utilisée comme source.
3. Cliquez sur les entités cibles ou faites glisser pour sélectionner, puis **Entrée** ou **Échap** pour terminer.

## Quelles propriétés sont copiées

Ce qui est copié dépend de ce que la source et la cible ont en commun :

| Propriété | Copiée entre |
|-----------|--------------|
| **Couleur**, **Calque** | Deux entités quelconques |
| **Épaisseur de ligne**, **Type de ligne**, **Échelle type de ligne** | Deux quelconques parmi : lignes, polylignes, cercles, arcs, ellipses, splines, cotes, repères — pas forcément du même type |

Quand la source et la cible sont du même genre (deux cotes, par exemple), leurs propriétés propres au type sont aussi copiées — hauteur du texte, taille de flèche, réglages des lignes d'attache, etc., ou le motif, l'échelle et l'angle d'une hachure.

La géométrie (coordonnées, rayon, longueur, etc.) n'est jamais affectée.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Entrée` / `Espace` | Terminer la commande (une fois la source choisie) |
| `Échap` | Terminer l'application (si la source est définie) ou annuler |

## Détails de comportement

- L'entité source n'est jamais modifiée.
- Chaque clic ou glisser applique les propriétés de la source immédiatement — il n'y a pas d'étape de confirmation.
- La sélection par zone suit les règles standard : glissez vers la **droite** pour une sélection stricte (totalement encadré), glissez vers la **gauche** pour une sélection croisée (toute intersection).
- Cliquer sur l'entité source en tant que cible est ignoré.
- Pour les entités avec du texte, le texte lui-même, sa police, le gras et l'italique ne sont jamais copiés. **Texte** et **Multirepères** reprennent la hauteur de texte de la source (les passages ayant leur propre hauteur sont mis à l'échelle en conséquence) ; les **Cotes** la copient avec leurs autres propriétés, mais pas un texte personnalisé.

## Commandes associées

- [LayerMatch](../layer-match/) — déplacer les entités sélectionnées vers le même calque qu'une source (propriété de calque uniquement)
- [LayerMakeCurrent](../layer-make-current/) — définir le calque de dessin courant depuis une entité sur laquelle on clique
