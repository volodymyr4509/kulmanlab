---
title: "Commande ObjectSnapSettings — Les paramètres de dessin dans une seule fenêtre"
description: "La commande ObjectSnapSettings ouvre la fenêtre Paramètres de dessin — accrochages aux objets, repérage angulaire, repérage par accrochage aux objets, grille, saisie, lasso et affichage —, chacun expliqué à côté de la liste par un petit dessin."
keywords: ["réglages d’accrochage aux objets CAO", "accrochage tangent CAO", "accrochage perpendiculaire CAO", "paramètres de dessin", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

La commande `ParamètresAccrochage` ouvre la fenêtre **Paramètres de dessin**, qui réunit les réglages de dessin de la barre de contrôle. Chaque réglage est expliqué à côté de la liste, avec un petit dessin tracé comme le trace le canevas. Ouvrez-la avec le bouton en forme d’engrenage de la barre de contrôle, ou tapez `ParamètresAccrochage`. Modifier un réglage ici revient à basculer son bouton dans la barre, et prend effet aussitôt ; **OK** conserve les changements, tandis que **Annuler** ou la fermeture de la fenêtre rétablit ce qu'il y avait.

## Les réglages

La fenêtre compte quatre groupes. Sous **Accrochages aux objets**, chaque accrochage est en retrait sous l’interrupteur **OSNAP** et s’estompe tant que celui-ci est désactivé, en gardant sa coche pour revenir tel qu’il était.

### Accrochages aux objets

| Réglage | Ce qu’il fait |
|---|---|
| `OSNAP` | Active ou désactive d’un coup tous les accrochages au dessin : points, intersections, tangentes, perpendiculaires, parallèles, prolongements et points les plus proches. Chacun garde son propre réglage. L’accrochage à la grille, le repérage par accrochage aux objets et le repérage angulaire ne sont pas concernés. Basculé aussi avec **F3**. Activé par défaut. |
| `INT` | Le curseur s’accroche là où deux lignes, arcs, cercles ou autres formes se croisent. Tant que le curseur est tenu sur un angle, il s’accroche aussi là où cette direction croise quelque chose de dessiné. Activé par défaut. |
| `TANG` | Pendant qu’une ligne part d’un point, approchez le curseur de l’endroit où elle toucherait tout juste un cercle, un arc, une ellipse ou une spline : il s’y accroche. Fonctionne dans Ligne, Polyligne et d’autres commandes, et en déplaçant l’extrémité d’une ligne ou d’une polyligne. Désactivé par défaut. |
| `PERP` | Pendant qu’une ligne part d’un point, approchez le curseur d’une ligne, d’un arc, d’un cercle, d’une ellipse, d’une spline ou d’une polyligne : il s’accroche là où la nouvelle ligne la rencontre à angle droit, ce que marque un angle droit vert. Fonctionne dans Ligne, Polyligne et d’autres commandes, en déplaçant l’extrémité d’une ligne ou d’une polyligne, et à travers les fenêtres de présentation. Désactivé par défaut. |
| `PAR` | Pendant qu’une ligne part d’un point, laissez un instant le curseur sur une ligne droite pour la marquer d’un plus. Ensuite, quand la nouvelle ligne lui est parallèle, le curseur est tenu sur un rayon en pointillé indiquant son angle, et une longueur saisie place le point à cette distance. Les marques durent jusqu’à la fin de la commande. Fonctionne avec le repérage angulaire désactivé. Désactivé par défaut. |
| `EXT` | Une ligne droite, ou un segment droit de polyligne, qui se termine au point d’où la commande dessine ou à un point épinglé se prolonge au-delà de cette extrémité. En avançant le long de ce prolongement, le curseur y est tenu, en pointillé avec l’indication de son angle, et s’accroche là où il rencontre ce qui est dessiné, là où deux prolongements se croisent et là où le rayon d’un verrouillage d’angle en croise un. Une longueur saisie à ce moment place le point à cette distance au-delà de l’extrémité de la ligne. Désactivé par défaut. |
| `NEAR` | Quand aucun autre accrochage n’est proche, le curseur se place sur le point le plus proche de ce qui se trouve dessous : ligne, arc, cercle, ellipse, spline ou polyligne, ou les traits d’un bloc, d’une cote ou d’une ligne de repère. Fonctionne dans toutes les commandes et en déplaçant une poignée. Désactivé par défaut. |

Une polyligne fermée s’accroche aussi au milieu de la surface qu’elle délimite, ses arcs étant pris en compte pour qu’une forme arrondie ait son vrai centre.

Ces accrochages se font concurrence selon la distance : le plus proche du curseur l’emporte. Un point perpendiculaire sous le curseur l’emporte sur un verrouillage parallèle, sauf si une longueur est saisie le long du rayon.

### Repérage

| Réglage | Ce qu’il fait |
|---|---|
| `ANGL` | Quand le curseur approche d’un de ces angles depuis le dernier point, il se verrouille dans cette direction, montrée par un rayon pointillé. Tant qu’il est verrouillé, tapez une longueur et appuyez sur Entrée pour placer le point à cette distance. Quand plusieurs rayons sont à portée — un pas d’angle, une ligne marquée, un prolongement —, le plus proche du curseur l’emporte. |
| `OTRACK` | **Repérage par accrochage aux objets.** Laissez le curseur un instant sur un point d’accrochage pour l’épingler, ce que marque un plus vert. Un point épinglé émet des lignes guides horizontales et verticales ; le curseur s’y accroche ainsi qu’à leurs croisements. Le dernier point épinglé peut aussi servir de point de départ : quand le curseur se verrouille sur un angle depuis celui-ci, tapez une longueur et appuyez sur Entrée pour placer le point à cette distance. |

### Grille

| Réglage | Ce qu’il fait |
|---|---|
| `GRID` | Affiche la grille de fond. Son pas change avec le zoom. La désactiver n’arrête pas l’accrochage à la grille. |
| `SNAP` | Le curseur saute au point de grille le plus proche, marqué d’un plus de couleur d’accent, pour que les points choisis tombent sur des coordonnées rondes. Un accrochage à un objet proche du curseur reste prioritaire. Le pas de la grille suit le zoom. |

### Saisie et affichage

| Réglage | Ce qu’il fait |
|---|---|
| `REL` | Un point X,Y saisi se mesure depuis le dernier point choisi, comme s’il commençait par @. Retour arrière retire le @ pour un point dans les coordonnées du dessin. Désactivé, tapez vous-même @ pour un décalage. |
| `LASSO` | Appuyez et faites glisser sur un espace vide pour tracer une boucle libre autour de ce que vous voulez, au lieu d’un rectangle. Ce que la boucle englobe est sélectionné. |
| `LWT` | Dessine les lignes à leur épaisseur, pour que les lignes plus lourdes paraissent plus épaisses. Désactivé, chaque ligne est dessinée fine, ce qui peut rendre un dessin dense plus lisible. |

**ANGL** a sa propre ligne pour le pas : choisissez 10°, 20°, 30°, 45° ou 90°, ou choisissez **Personnalisé** et tapez n’importe quel angle de 1° à 180°.

## Dans la barre de contrôle

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` et `OTRACK` sont des boutons de la barre, dessinés comme des signes plutôt que des mots : gris tant qu’ils sont désactivés, de la couleur d’accent tant qu’ils sont activés. Survolez-en un pour voir son nom et, pour `ANGL`, l’angle utilisé. Les étiquettes de cette fenêtre désignent les mêmes boutons. Dans une présentation avec une fenêtre sélectionnée, le verrou et l’échelle de la fenêtre viennent en premier sur la barre. Les accrochages aux objets se trouvent dans une liste derrière le bouton portant un carré et une petite poignée à son coin, avant le bouton d’isolement des objets et l’engrenage ; il est allumé tant que l’accrochage aux objets est activé. Chaque ligne de la liste montre le repère que le canevas utilise pour lui, son nom et une coche. Un séparateur isole **Accrochage aux objets**, et les lignes en dessous s’estompent tant qu’il est désactivé. Une ligne simplement décochée ne s’estompe pas ; seules s’estompent les lignes dont l’interrupteur situé au-dessus est désactivé. Appuyez sur **F3** à tout moment, même en pleine commande ou pendant une saisie, pour activer ou désactiver l’accrochage aux objets.

Par défaut : l’accrochage aux objets, l’intersection, l’affichage de la grille, le repérage par accrochage aux objets et les épaisseurs de ligne sont activés ; le repérage angulaire démarre à 45°. L’accrochage à la grille, la tangente, la perpendiculaire, le parallèle, le prolongement, le plus proche, la saisie relative et le lasso sont désactivés. **Rétablir les valeurs par défaut** remet tous les réglages dans leur état initial.

---

*Voir aussi : [Repérage par accrochage aux objets](../../interface/vector-pins/), [Suivi de distance](../../interface/distance-tracking/), [Grille et Accrochage](../../interface/grid-snap/), [Saisie de coordonnées](../../interface/coordinate-entry/)*
