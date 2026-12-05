---
title: "Commande Stretch — Déplacer une partie d’une forme et garder le reste en place"
description: "La commande Stretch déplace les points des objets sélectionnés qui se trouvent dans la fenêtre de sélection et laisse les autres à leur place, de sorte qu’une ligne, une polyligne, un rectangle, un arc, une spline ou des hachures changent de forme."
keywords: ["commande stretch CAO", "étirer des objets CAO", "fenêtre de capture étirer", "étirer sommets polyligne", "élargir un rectangle CAO", "kulmanlab"]
group: edit
order: 7
---

# Stretch

La commande `Étirer` déplace les points des objets sélectionnés qui se trouvent **dans la fenêtre avec laquelle vous les avez sélectionnés**, et laisse le reste où il est. Utilisez-la pour allonger une pièce, élargir un rectangle ou décaler une extrémité d’un dessin sans le redessiner.

## Étirer des objets

1. Tapez `Étirer` (ou simplement `s`) dans le terminal, ou choisissez **Stretch** dans le menu déroulant du panneau Edit.
2. **Sélectionnez avec une fenêtre tirée vers la gauche** (sélection par capture) autour des points à déplacer. Vous pouvez ajouter d’autres fenêtres ; appuyez sur **Entrée** ou **Espace** pour confirmer.
3. **Cliquez sur le point de base**, ou tapez `X,Y` et appuyez sur **Entrée**.
4. **Cliquez sur la destination**. Les points situés dans les fenêtres se déplacent de la distance entre le point de base et la destination, et l’aperçu montre le résultat avant que vous cliquiez.

Un objet situé entièrement dans une fenêtre se déplace d’un seul bloc, comme avec [Move](../move/). Il en va de même d’un objet sélectionné en cliquant dessus. Pour modifier une forme, la fenêtre doit prendre certains de ses points et en laisser d’autres à l’extérieur.

## Sélectionner d’abord

Si vous sélectionnez des objets avec une fenêtre ou un lasso puis lancez `Étirer`, la commande utilise ces zones et passe directement au point de base. Si la sélection contient quelque chose qu’aucune fenêtre ni aucun clic n’explique — après Tout sélectionner, ou après une modification —, la sélection est effacée et il vous est demandé de choisir à nouveau.

## Ce qui se déplace

| Objet | Ce que fait Stretch |
|-------|---------------------|
| [Line](../line/) | Déplace chaque extrémité située à l’intérieur |
| [Polyline](../polyline/) et [Rectangle](../rectangle/) | Déplace les sommets situés à l’intérieur ; les segments d’arc conservent leur courbure (bulge), si bien qu’un segment entre un sommet déplacé et un sommet immobile change de forme |
| [Arc](../arc/) et arcs elliptiques | Avec une extrémité à l’intérieur, déplace cette extrémité et conserve l’angle balayé par l’arc ; avec les deux à l’intérieur, déplace l’arc entier. Un arc elliptique conserve aussi la direction et le rapport de ses axes |
| Splines | Déplace les points de lissage situés à l’intérieur, ou les points de contrôle si la spline n’a pas de points de lissage |
| Remplissages pleins | Déplace les coins situés à l’intérieur |
| [Hatch](../hatch/) | Déplace les coins du contour situés à l’intérieur, ou suit les formes étirées avec lui — voir ci-dessous |
| [Circle](../circle/) et [Ellipse](../ellipse/) complète | Se déplacent en entier quand le centre est à l’intérieur |
| [Text](../text/), [Point](../point/) et références de bloc | Se déplacent en entier quand leur point d’insertion est à l’intérieur |
| Cotes [linéaires](../dim-linear/) et [alignées](../dim-aligned/) | Déplacent les points mesurés situés à l’intérieur et affichent la nouvelle valeur. La ligne de cote se déplace quand l’une de ses extrémités est à l’intérieur. Un texte resté hors de la fenêtre garde sa place par rapport au milieu de la ligne |
| Cotes de [rayon](../dim-radius/), de [diamètre](../dim-diameter/) et [angulaires](../dim-angular/) | Déplacent chacun de leurs points de définition et le texte situés à l’intérieur, puis mesurent à nouveau |
| [Repères](../leader/) | Déplacent les pointes de flèche situées à l’intérieur. Le texte et son palier se déplacent ensemble quand l’un des deux est à l’intérieur |

## Étirer des hachures avec leurs formes

Sélectionnez des hachures avec les objets qui forment leur contour, et leurs arêtes les suivent :

- Une arête posée sur un objet étiré suit cet objet. Deux arêtes de ce type se rejoignent là où leurs objets se croisent désormais.
- Une arête dont l’objet est resté en place n’est pas déformée : le coin se déplace le long de celle-ci, de sorte qu’un côté posé sur un cercle reste sur le cercle.
- Une arête qui ne repose sur aucun objet étiré se déplace selon ses propres coins.

Le motif ne se déplace que lorsque tout le contour est à l’intérieur des fenêtres.

Les objets situés sur des calques gelés ou verrouillés ne peuvent pas être sélectionnés ; ils ne sont donc pas modifiés.

## Direction et distance

À l’étape de la destination, la direction se verrouille sur le pas de repérage angulaire réglé avec **ANGL**, comme dans [Move](../move/). Tant qu’elle est verrouillée, tapez une distance et appuyez sur **Entrée** pour étirer exactement de cette distance.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Entrée` / `Espace` | Confirmer la sélection |
| `0`–`9`, `.`, `-` | Saisir une coordonnée X, ou une distance quand la direction est verrouillée |
| `,` | Verrouiller X et passer à la saisie Y |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Confirmer la coordonnée ou la distance saisie |
| `Échap` | Annuler |

Les objets restent sélectionnés après l’étirement. [Undo](../undo/) annule l’étirement en entier.

---

*Voir aussi : [Move](../move/) pour déplacer des objets entiers, [Scale](../scale/) pour les redimensionner et [Extend](../extend/) pour prolonger une ligne jusqu’à une limite.*
