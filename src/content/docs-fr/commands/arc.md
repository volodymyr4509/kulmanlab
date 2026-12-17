---
title: Commande Arc — Tracer des arcs à trois points dans KulmanLab CAD
description: La commande Arc trace un arc circulaire à travers trois points, ou de neuf autres façons à partir de son début, centre, fin, angle, longueur, direction ou rayon. Les poignées de début et de fin permettent de faire glisser les extrémités vers un nouvel angle et rayon. Aller-retour DXF complet en tant qu'entités ARC.
keywords: [commande arc CAO, arc trois points CAO, arc cercle circonscrit, tracer arc CAO, entité ARC DXF, édition poignée arc, kulmanlab]
group: shapes
order: 5
---

# Arc

Par défaut, la commande `Arc` trace un arc circulaire à travers trois points que vous cliquez. Cet arc est calculé comme le cercle circonscrit unique passant par les trois points — pas besoin de spécifier un centre ou un rayon directement. L'arc va du premier clic au troisième, en passant par le deuxième.

## Tracer un arc

1. Tapez `Arc` dans le terminal ou cliquez sur le bouton **Arc** de la barre d'outils.
2. **Cliquez sur le premier point** — une extrémité de l'arc. Ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
3. **Cliquez sur le deuxième point** — un point par lequel l'arc doit passer (contrôle la courbure et la direction). La saisie de coordonnées fonctionne également ici.
4. **Cliquez sur le troisième point** — l'autre extrémité de l'arc. L'arc est placé et la commande se termine. La saisie de coordonnées fonctionne également ici.

```
           ● (2e clic — point médian sur la courbe)
          / \
         /   \
        ●     ●
      1er      3e
```

Un aperçu de ligne relie les deux premiers clics pendant que vous positionnez le troisième. À partir du deuxième clic, un aperçu d'arc en direct suit le curseur.

> **Points colinéaires** : si les trois points sont sur une droite, l'arc ne peut pas être calculé aucune entité n'est placée et la commande se termine. Relancez `Arc` avec un deuxième point hors de la droite.

## Autres façons de tracer un arc

La flèche du bouton **Arc** (ou un appui prolongé sur le bouton) liste toutes les façons, chacune avec son icône : 3 points ; Début, centre, fin / angle / longueur ; Début, fin, angle / direction / rayon ; et Centre, début, fin / angle / longueur. En choisir une démarre un arc de cette façon, et le bouton l'affiche ensuite. La commande démarre de la façon dont le dernier arc a été tracé, jusqu'au rechargement de la page.

Trois points est le mode par défaut. À certaines invites, le terminal propose des options entre crochets, comme `[Centre=désactivé]` — tapez la lettre de l’option pour l’activer (`[Centre=activé]`), puis de nouveau pour la désactiver. Combinées, elles permettent de tracer l’arc de six autres façons :

| Méthode | Activer | Dernière étape |
|---|---|---|
| Début, centre, fin | `C` | point final |
| Début, centre, angle | `C`, `A` | angle |
| Début, centre, longueur | `C`, `L` | longueur de corde |
| Début, fin, angle | `F` | angle |
| Début, fin, direction | `F`, `D` | direction de la tangente |
| Début, fin, rayon | `F`, `R` | rayon |

- À la dernière étape de chaque méthode sauf Début, centre, fin, tapez un nombre puis appuyez sur **Entrée** ou **Espace**, ou déplacez le curseur et cliquez — le curseur est lu comme ce nombre (une direction pour un angle ou une direction de tangente, une distance pour une longueur de corde ou un rayon).
- Un angle positif va dans le sens antihoraire depuis le début, un angle négatif dans le sens horaire. Un angle de 0° ou des tours complets ne donnent pas d’arc et le terminal le signale.
- Une longueur de corde ou un rayon positif prend le plus court chemin, un négatif le plus long. Une corde plus longue que le diamètre ou un rayon inférieur à la moitié de la corde est refusé et le terminal indique la limite.
- Début, centre, fin n’utilise que la direction du point final depuis le centre : l’arc va dans le sens antihoraire du début jusqu’à l’endroit où cette direction rencontre le cercle. La direction de la tangente est le cap, en degrés depuis l’axe X, avec lequel l’arc quitte son début.
- Pour choisir le centre avant le point de départ, tapez `C` à la toute première invite.
- Les lettres des options suivent la langue de l’interface ; celles indiquées ici sont les lettres françaises.

## Saisie de coordonnées

À chacune des trois étapes, vous pouvez taper une position exacte au lieu de cliquer :

1. Tapez la valeur X.
2. Appuyez sur `,` — le terminal affiche `[X], [Y{cursor}]`.
3. Tapez la valeur Y.
4. Appuyez sur **Entrée** pour placer le point.

## Référence clavier

| Touche | Action |
|--------|--------|
| `0`–`9`, `.`, `-` | Démarrer la saisie de coordonnée X, ou taper le nombre à une dernière étape qui en attend un |
| `,` | Verrouiller X et passer à la saisie Y |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` / `Espace` | Confirmer la coordonnée ou le nombre saisi |
| `C` `F` `A` `L` `D` `R` | Activer ou désactiver une option : `C` Centre, `F` Fin, `A` Angle, `L` Longueur, `D` Direction, `R` Rayon |
| `Échap` | Abandonner tous les points placés et quitter |

## Édition par poignées — ajuster les extrémités et le rayon

Un arc sélectionné expose trois poignées :

| Poignée | Position | Ce qu'elle fait |
|---------|----------|----------------|
| **Centre** | Centre géométrique du cercle circonscrit | Déplace tout l'arc ; rayon et angles inchangés |
| **Début** | Extrémité à l'angle de début | Faites glisser pour définir un nouvel angle de début et un nouveau rayon |
| **Fin** | Extrémité à l'angle de fin | Faites glisser pour définir un nouvel angle de fin et un nouveau rayon |

Faire glisser une poignée de début ou de fin la repositionne à l'emplacement de glissement et recalcule l'angle et le rayon depuis cette nouvelle position par rapport au centre. Le centre et l'angle de l'extrémité opposée ne changent pas ; celle-ci se rapproche ou s'éloigne donc du centre avec le nouveau rayon.

## Sélectionner des arcs

| Méthode | Comportement |
|---------|-------------|
| **Clic** | Sélectionne si le clic tombe près de la courbe de l'arc (pas la corde) |
| **Glisser vers la droite** (strict) | Les points échantillonnés le long de l'arc doivent tous se trouver dans la zone |
| **Glisser vers la gauche** (croisement) | Toute partie de l'arc qui tombe dans la zone ou la croise le sélectionne |

## Commandes d'édition supportées

| Commande | Ce qui arrive à l'arc |
|----------|-----------------------|
| [Move](../move/) | Translate le centre ; rayon et angles inchangés |
| [Copy](../copy/) | Crée un arc identique à une nouvelle position |
| [Rotate](../rotate/) | Fait pivoter le centre et décale les angles de début/fin du montant de rotation |
| [Mirror](../mirror/) | Symétrise le centre et inverse les angles de début/fin par rapport à l'axe de symétrie |
| [Scale](../scale/) | Met à l'échelle la position du centre et multiplie le rayon par le facteur d'échelle |
| [Offset](../offset/) | Crée un arc concentrique à un rayon plus grand ou plus petit, même étendue angulaire |
| [Ajuster](../trim/) | Coupe une partie de l'arc aux intersections |
| [Prolonger](../extend/) | Allonge une extrémité le long de son cercle jusqu'à une limite |
| [Raccord](../fillet/) | Relie l'arc à un autre objet par un arc tangent |
| [Delete](../delete/) | Supprime l'arc |

## Propriétés

**Général**

| Propriété | Défaut | Signification |
|-----------|--------|---------------|
| Couleur | 256 (ByLayer) | Index couleur ACI |
| Calque | `0` | Affectation de calque |
| Type de ligne | ByLayer | Motif de type de ligne nommé |
| Échelle type de ligne | 1 | Facteur d'échelle du motif de type de ligne |
| Épaisseur de ligne | ByLayer | Épaisseur du trait à l'écran et à l'impression |

**Géométrie**

| Propriété | Signification |
|-----------|---------------|
| Centre X / Centre Y | Centre du cercle circonscrit |
| Rayon | Rayon du cercle circonscrit |
| Angle de début | Angle en degrés où l'arc commence (mesuré depuis l'axe X positif) |
| Angle de fin | Angle en degrés où l'arc se termine |

## Arc vs Cercle — quand utiliser lequel

| | Arc | Cercle |
|---|-----|--------|
| Étendue | Partielle — du premier au troisième clic | 360° complet |
| Méthode de saisie | Trois points sur la courbe | Centre + rayon (clic ou saisie) |
| Saisie typée | X,Y pour les points ; angle, longueur de corde, rayon ou direction selon la façon | Rayon ou diamètre |
| Redimensionner après placement | Faire glisser les poignées début/fin | Faire glisser n'importe quelle poignée cardinale |
| Idéal pour | Congés, coins arrondis, chemins en arc | Trous complets, caractéristiques rondes |

## DXF — entité ARC

Les arcs sont enregistrés comme entités `ARC` dans le fichier DXF, stockant les coordonnées du centre, le rayon, l'angle de début et l'angle de fin. Toutes les propriétés — notamment la couleur, le calque, le type de ligne, l'échelle de type de ligne et l'épaisseur de ligne —  font l'aller-retour sans perte. Toute application compatible DXF (LibreCAD, FreeCAD, etc.) lit ces arcs comme des arcs standard.
