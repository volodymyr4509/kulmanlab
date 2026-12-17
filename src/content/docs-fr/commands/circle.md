---
title: Commande Circle — Centre, diamètre, 2 et 3 points
description: La commande Circle trace un cercle à partir de son centre et de son rayon ou diamètre, des deux extrémités d'un diamètre, ou par trois points. Les poignées le redimensionnent par glissement, et il fait l'aller-retour DXF en tant qu'entité CIRCLE.
keywords: [commande circle CAO, tracer cercle CAO, saisie rayon cercle, redimensionner cercle poignée, entité CIRCLE DXF, dimradius cercle, kulmanlab]
group: shapes
order: 4
---

# Circle

La commande `Cercle` trace un cercle de l'une de quatre façons ; centre et rayon est celle de départ. Après avoir cliqué sur le centre, vous pouvez définir le rayon soit en cliquant sur un deuxième point du canevas, soit en tapant un nombre exact — les deux options sont disponibles simultanément.

## Tracer un cercle

1. Tapez `Cercle` dans le terminal ou cliquez sur le bouton **Circle** de la barre d'outils.
2. **Cliquez sur le point central**, ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
3. Définissez le rayon — soit :
   - **Cliquez sur n'importe quel point** du canevas — la distance depuis le centre devient le rayon, ou
   - **Tapez le rayon** et appuyez sur **Entrée** pour une valeur exacte.

Le cercle est placé immédiatement et la commande se termine.

```
  centre ●
          \  aperçu ligne de rayon
           \
            ● ← cliquez ici, ou tapez un nombre
```

Pendant la phase de rayon, l'aperçu en direct montre le cercle à la distance actuelle du curseur et trace également une ligne de rayon du centre au point actuel.

## Saisie de coordonnées du centre

Au lieu de cliquer, vous pouvez taper la position du centre :

1. Tapez la valeur X.
2. Appuyez sur `,` — le terminal affiche `[X], [Y{curseur}]`.
3. Tapez la valeur Y.
4. Appuyez sur **Entrée** pour placer le centre et passer à la saisie du rayon.

## Saisie de rayon

Après avoir placé le centre, taper immédiatement accumule une valeur de rayon :

| Touche | Action |
|--------|--------|
| `0`–`9`, `.` | Ajouter un chiffre à la valeur du rayon |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Placer le cercle au rayon saisi |

La valeur accumulée s'affiche dans l'invite du terminal (après `Saisissez le rayon ou [Diamètre=désactivé] :`). L'aperçu se met à jour pour montrer le rayon saisi, tandis que le curseur commande la direction du repère de la ligne de rayon.

## Autres façons de tracer un cercle

| Façon | Comment | Puis cliquez |
|---|---|---|
| Centre, rayon | par défaut | centre, puis rayon |
| Centre, diamètre | appuyez sur `D` à l'invite du rayon | centre, puis diamètre |
| 2 points | tapez `2P` à la première invite | les deux extrémités d'un diamètre |
| 3 points | tapez `3P` à la première invite | trois points du cercle |

Vous pouvez aussi choisir la façon avec la flèche du bouton **Circle**, ou par un appui prolongé sur le bouton. La commande démarre de la façon dont le dernier cercle a été tracé, jusqu'au rechargement de la page. Trois points alignés ne font pas de cercle : vous pouvez alors choisir à nouveau le troisième. Les lettres des options suivent la langue de l'interface.

## Référence clavier

| Touche | Action |
|--------|--------|
| `0`–`9`, `.`, `-` | Démarrer la saisie de coordonnée X (désignation de points), ou chiffre de rayon (invite de rayon ; sans `-`) |
| `,` | Verrouiller X et passer à la saisie Y (phase centre) |
| `2P`, `3P` | Passer au tracé par 2 ou 3 points (première invite) |
| `D` | Donner un diamètre au lieu d'un rayon (invite du rayon) |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` / `Espace` | Confirmer la coordonnée ou le rayon saisi |
| `Échap` | Annuler et réinitialiser |

## Édition par poignées — redimensionner le rayon

Un cercle sélectionné expose cinq poignées :

| Poignée | Position | Ce qu'elle fait |
|---------|----------|----------------|
| **Centre** | Point central | Déplace tout le cercle ; le rayon ne change pas |
| **Gauche** | Point le plus à gauche (centre − rayon) | Faites glisser pour définir un nouveau rayon = distance au centre |
| **Droite** | Point le plus à droite (centre + rayon) | Faites glisser pour définir un nouveau rayon = distance au centre |
| **Haut** | Point le plus haut | Faites glisser pour définir un nouveau rayon = distance au centre |
| **Bas** | Point le plus bas | Faites glisser pour définir un nouveau rayon = distance au centre |

Les quatre poignées cardinales se comportent de manière identique — le nouveau rayon est égal à la distance du centre à la position de glissement. Le centre reste fixe.

## Sélectionner des cercles

| Méthode | Comportement |
|---------|-------------|
| **Clic** | Sélectionne si le clic tombe près de la circonférence |
| **Glisser à droite** (strict) | Le carré englobant complet (centre ± rayon) doit être dans le cadre |
| **Glisser à gauche** (croisé) | Toute partie de la circonférence qui croise ou touche la limite du cadre sélectionne le cercle |

## Commandes d'édition supportées

| Commande | Ce qui arrive au cercle |
|----------|------------------------|
| [Move](../move/) | Translate le centre ; rayon inchangé |
| [Copy](../copy/) | Crée un cercle identique à un nouveau centre |
| [Rotate](../rotate/) | Fait pivoter le centre autour du point de base ; rayon inchangé |
| [Mirror](../mirror/) | Symétrise le centre par rapport à l'axe de symétrie ; rayon inchangé |
| [Scale](../scale/) | Met à l'échelle la position du centre et multiplie le rayon par le facteur d'échelle |
| [Offset](../offset/) | Crée un cercle concentrique à un rayon plus grand ou plus petit |
| [Ajuster](../trim/) | Coupe une partie du cercle entre des intersections, en laissant un arc |
| [Raccord](../fillet/) | Relie le cercle à un autre objet par un arc tangent |
| [Delete](../delete/) | Supprime le cercle |

## Propriétés

**Général**

| Propriété | Défaut | Signification |
|-----------|--------|---------------|
| Couleur | 256 (ByLayer) | Index couleur ACI |
| Calque | `0` | Affectation de calque |
| Type de ligne | ByLayer | Motif de type de ligne nommé |
| Échelle type de ligne | 1 | Facteur d'échelle du motif |
| Épaisseur de ligne | ByLayer | Épaisseur du trait à l'écran et à l'impression |

**Géométrie**

| Propriété | Signification |
|-----------|---------------|
| Centre X / Centre Y | Coordonnées du point central |
| Rayon | Rayon du cercle en unités de dessin |

## Circle vs Arc — quand utiliser lequel

| | Circle | Arc |
|---|--------|-----|
| Étendue | 360° complet | Partiel — défini par angle de début et de fin |
| Comment tracer | Centre + rayon | Trois points sur la courbe, ou [d'autres façons](../arc/) |
| Saisie | Rayon ou diamètre | Angle, longueur de corde, rayon ou direction, selon la façon |
| Poignée de redimensionnement | 4 points cardinaux | Points de début et de fin (angle + rayon) |
| Cotation | Rayon : [Dim Radius](../dim-radius/) · Diamètre : [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Idéal pour | Trous complets, cercles de boulons, éléments ronds | Congés, courbes partielles, chemins arqués |

## DXF — entité CIRCLE

Les cercles sont enregistrés comme entités `CIRCLE` dans le fichier DXF. Les coordonnées du centre, le rayon, la couleur, le calque, le type de ligne, l'échelle de type de ligne et l'épaisseur de ligne font tous l'aller-retour sans perte.
