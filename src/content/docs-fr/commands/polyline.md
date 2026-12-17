---
title: Polyline — Tracer un chemin multi-segments en une entité
description: La commande Polyline trace n'importe quel nombre de segments droits ou d'arc connectés, stockés comme une seule entité LWPOLYLINE. La touche A active le mode Arc. Les poignées de sommet et de milieu de segment permettent de remodeler toute partie du chemin après création.
keywords: [commande polyline CAO, tracer polyligne CAO, chemin multi-segments CAO, LWPOLYLINE DXF, remodeler polyligne, poignée sommet CAO, offset polyligne, kulmanlab]
group: shapes
order: 2
---

# Polyline

La commande `Polyligne` trace un chemin connecté de n'importe quel nombre de segments droits ou d'arc, tous stockés comme une seule entité `LWPOLYLINE`. Parce que tout le chemin est un seul objet, le sélectionner sélectionne chaque segment à la fois — déplacez, faites pivoter ou mettez à l'échelle toute la forme en une seule opération. C'est la distinction clé avec les [Lines](../line/) enchaînées, où chaque segment est une entité indépendante.

Les polylignes peuvent également être **fermées** : la commande [Rectangle](../rectangle/) utilise la même entité `LWPOLYLINE` avec un indicateur de fermeture défini.

## Tracer une polyligne

1. Tapez `Polyligne` dans le terminal ou cliquez sur le bouton **Polyline** de la barre d'outils.
2. **Cliquez sur le premier point**, ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
3. **Cliquez sur chaque point suivant** — chaque clic ajoute un segment. La saisie de coordonnées fonctionne à chaque étape.
4. Appuyez sur **Entrée** ou **Espace** pour terminer (nécessite au moins 2 points placés).

```
  ●──────●
  1er    2e
          \
           \  segment 3 (en cours — curseur ici)
            ●  ← cliquer pour ajouter, Entrée/Espace pour terminer
```

Appuyer sur **Échap** à tout moment abandonne tous les points placés et quitte la commande.

## Clore et Retour

- **Retour** (`R`), dès le premier segment, retire le dernier segment et reprend depuis le sommet précédent.
- **Clore** (`C`), dès le deuxième segment, ajoute un segment jusqu'au premier sommet et termine une polyligne fermée. En mode Arc, le segment de fermeture est un arc tangent au précédent.

Les lettres suivent la langue de l'interface.

## Tracer un segment d'arc

Appuyez sur **A** à tout moment après le premier sommet pour basculer le mode Arc — le même modèle d'option en ligne que l'option Copie de [Rotate](../rotate/) utilise. L'invite affiche l'état actuel sous la forme `[Arc=activé]` / `[Arc=désactivé]` ; appuyer à nouveau sur **A** le fait basculer en arrière, de sorte que les segments droits et d'arc peuvent être librement mélangés dans une polyligne.

Lorsque le mode Arc est actif, chaque nouveau segment est un arc à continuation tangentielle — il commence tangent à ce qui précédait juste avant (la direction du segment de ligne précédent, ou la tangente de fin de l'arc précédent) ; le tout premier segment est orienté par défaut vers l'est, n'ayant rien auquel être tangent.

Revenir à `[Arc=désactivé]` reprend les segments droits depuis le dernier sommet, et vous pouvez rebasculer pour un autre arc — le nombre de bascules dans une même polyligne n'est pas limité.

## Saisie de coordonnées

Au lieu de cliquer, tapez une position exacte pour tout sommet :

1. Tapez la valeur X.
2. Appuyez sur `,` — le terminal affiche `[X], [Y{curseur}]`.
3. Tapez la valeur Y.
4. Appuyez sur **Entrée** pour placer le sommet.

## Verrouillage d'angle et longueur de segment exacte

La même logique de verrouillage d'angle que la commande [Line](../line/#verrouillage-dangle-et-saisie-de-longueur-exacte) s'applique entre deux points consécutifs. Quand verrouillé sur un axe :

| Touche | Action |
|--------|--------|
| `0`–`9`, `.` | Ajouter un chiffre à la longueur du segment |
| `-` | Longueur négative — inverse la direction le long de l'axe (premier caractère uniquement) |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Placer le point suivant à la distance saisie |

La longueur accumulée courante apparaît dans le terminal en temps réel. Cliquer pendant le verrouillage se projette sur l'axe pour que le nouveau sommet atterrisse exactement dessus.

## Référence clavier

| Touche | Action |
|--------|--------|
| `0`–`9`, `.`, `-` | Démarrer la saisie de coordonnée X, ou longueur de segment quand l'angle est verrouillé |
| `,` | Verrouiller X et passer à la saisie Y |
| `A` | Basculer le mode Arc pour le segment suivant (après le premier sommet, sans saisie en cours) |
| `R` | Retirer le dernier segment (dès le premier segment, sans saisie en cours) |
| `C` | Clore la polyligne et terminer (dès le deuxième segment, sans saisie en cours) |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Confirmer la coordonnée ou longueur saisie, ou terminer la polyligne si rien n'est saisi et ≥ 2 points existent |
| `Espace` | Terminer la polyligne (identique à Entrée quand aucune saisie n'est en cours) |
| `Échap` | Abandonner tous les points et quitter |

## Édition par poignées — sommets et milieux de segments

Une polyligne sélectionnée affiche deux types de poignées :

| Poignée | Position | Ce qu'elle fait |
|---------|----------|----------------|
| **Sommet** | À chaque point placé | Faites glisser pour repositionner ce sommet ; tous les segments connectés s'étirent pour suivre |
| **Milieu de segment** | Centre de chaque segment | Sur un segment droit, faites glisser pour translater **les deux** extrémités de ce segment ensemble, en conservant la longueur et l'angle du segment intact ; sur un segment d'arc, faites glisser pour le courber |

La poignée de milieu de segment permet de faire glisser un segment droit individuel latéralement sans changer sa longueur. Sur une [Line](../line/), la poignée de point médian active plutôt la commande Move pour l'entité entière.

Sur un **segment d'arc**, faire glisser l'un des sommets d'extrémité remodèle l'arc, en gardant son bulge (angle inclus) constant et en le réajustant par la nouvelle position. Faire glisser sa poignée de milieu courbe plutôt l'arc : les deux sommets d'extrémité restent en place et l'arc passe par le point glissé.

Il n'y a pas de poignée unique "déplacer toute la polyligne". Pour déplacer tout le chemin, utilisez la commande [Move](../move/).

## Sélectionner des polylignes

| Méthode | Comportement |
|---------|-------------|
| **Clic** | Sélectionne la polyligne si le clic atterrit à distance de test du clic d'un segment |
| **Glisser à droite** (strict) | Tout le tracé, arcs compris, doit être à l'intérieur du cadre |
| **Glisser à gauche** (croisement) | Tout segment qui croise la limite du cadre sélectionne toute la polyligne |

Parce qu'une polyligne est une seule entité, une sélection par croisement qui touche un segment sélectionne tous les segments.

## Commandes d'édition supportées

Les polylignes supportent toute transformation générale, ainsi que l'offset, le trim, l'extend, le fillet et le chamfer — les segments d'arc sont entièrement pris en charge par tous, sauf Chamfer, qui ne sélectionne que des segments **droits** (un segment d'arc ne peut pas être chanfreiné — utilisez [Fillet](../fillet/), ou raccourcissez-le d'abord) :

| Commande | Ce qui arrive à la polyligne |
|----------|------------------------------|
| [Move](../move/) | Translate tous les sommets du même déplacement |
| [Copy](../copy/) | Crée une polyligne identique à une nouvelle position |
| [Rotate](../rotate/) | Fait pivoter tous les sommets autour du point de base choisi |
| [Mirror](../mirror/) | Symétrise tous les sommets par rapport à l'axe de symétrie |
| [Scale](../scale/) | Met à l'échelle tous les sommets uniformément depuis le point de base |
| [Offset](../offset/) | Crée une polyligne parallèle à une distance perpendiculaire fixe |
| [Trim](../trim/) | Supprime la portion entre deux intersections, segments droits ou d'arc indifféremment |
| [Extend](../extend/) | Prolonge le premier ou dernier segment jusqu'à la limite suivante |
| [Fillet](../fillet/) | Arrondit un coin entre deux segments **adjacents**, droits ou d'arc, avec un arc tangent intégré à la polyligne comme nouveau segment de bulge |
| [Chamfer](../chamfer/) | Biseaute un coin entre deux segments droits adjacents |
| [Explode](../explode/) | Décompose la polyligne en entités ligne et arc indépendantes, une par segment |
| [Delete](../delete/) | Supprime la polyligne du dessin |

Filleter un segment de polyligne contre autre chose que son propre segment voisin ne reste pas une simple modification sur place — voir [Fillet](../fillet/) pour le résultat (fusion en une seule nouvelle polyligne, reliée par l'arc de congé).

## Propriétés

Quand une polyligne est sélectionnée, le panneau des propriétés affiche :

**Général**

| Propriété | Par défaut | Signification |
|-----------|-----------|---------------|
| Color | 256 (ByLayer) | Index de couleur ACI |
| Layer | `0` | Attribution de calque |
| Linetype | ByLayer | Motif de type de ligne nommé |
| Linetype Scale | 1 | Facteur d'échelle sur le motif de type de ligne |
| Épaisseur de ligne | ByLayer | Épaisseur du trait à l'écran et à l'impression |

**Géométrie**

| Propriété | Signification |
|-----------|---------------|
| Closed | Si le dernier sommet se connecte au premier |
| Vertices | Liste de coordonnées de tous les sommets |

## Polyline vs Line — quand utiliser laquelle

| | Polyline | Line |
|---|---------|------|
| Nombre d'entités | Un `LWPOLYLINE` pour tout le chemin | Un `LINE` par segment |
| Forme fermée | Oui (indicateur de fermeture) | Non |
| Segments d'arc | Oui, par segment via le bouton `Arc` | Non — un segment courbe nécessite une entité [Arc](../arc/) distincte |
| Trim / Extend | Oui | Oui — segment par segment |
| Poignée de milieu de segment | Translate le segment entier | Active Move pour l'entité |
| Idéal pour | Contours, silhouettes, formes à garder entières | Lignes de construction, géométrie à retailler |

## DXF — entité LWPOLYLINE

Les polylignes sont enregistrées comme entités `LWPOLYLINE` dans le fichier DXF. Toutes les propriétés — coordonnées des sommets, indicateur de fermeture, couleur, calque, type de ligne, échelle de type de ligne et épaisseur de ligne —  font l'aller-retour sans perte. Les rectangles dessinés avec la commande [Rectangle](../rectangle/) sont également enregistrés comme `LWPOLYLINE` (fermé, quatre sommets) et sont indiscernables au niveau DXF.

Chaque sommet porte aussi un **bulge** (code de groupe DXF 42) — 0 pour un segment droit vers le sommet suivant, ou la valeur signée (tangente du quart de l'angle) pour un segment courbe (positif en sens antihoraire, négatif en sens horaire). Les bulges font l'aller-retour sans perte : une polyligne avec arcs importée du DXF d'une autre application s'affiche, se sélectionne, s'édite par poignées, s'ajuste, se prolonge et se hachure exactement comme une polyligne tracée ici avec l'option Arc.

Les entités `LWPOLYLINE` de toute application compatible DXF (LibreCAD, FreeCAD, etc.) sont relues comme des polylignes entièrement éditables dans l'éditeur.
