---
title: KulmanLab CAD — Référence des commandes
description: Référence des commandes KulmanLab CAD — guide complet de toutes les commandes de dessin, d'édition, d'annotation, de calques, de mesure et de fichiers dans KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, commandes CAO, CAO gratuite navigateur, éditeur DXF en ligne, commandes de dessin, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — Référence des commandes

Bienvenue dans la référence des commandes **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) est un outil CAO gratuit basé sur navigateur pour dessiner, éditer et exporter des fichiers DXF — sans installation requise. Utilisez la barre latérale pour parcourir toutes les commandes disponibles groupées par panneau.

## Formes

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Line](./commands/line/) | Trace un segment de droite entre deux points |
| [Polyline](./commands/polyline/) | Trace un chemin ouvert multi-segments |
| [Rectangle](./commands/rectangle/) | Trace un rectangle aligné sur les axes |
| [Polygon](./commands/polygon/) | Trace un polygone régulier depuis son centre ou un côté |
| [Circle](./commands/circle/) | Trace un cercle par son centre et son rayon ou diamètre, ou par deux ou trois points |
| [Arc](./commands/arc/) | Trace un arc par trois points, ou à partir de son début, centre, fin, angle, longueur, direction ou rayon |
| [Ellipse](./commands/ellipse/) | Trace une ellipse par centre et deux axes |
| [Hatch](./commands/hatch/) | Remplit la région entourant un point cliqué avec un motif |
| [Spline CV](./commands/spline-cv/) | Trace une spline en plaçant des sommets de contrôle |
| [Spline Fit](./commands/spline-fit/) | Trace une spline passant par les points cliqués |
| [Point](./commands/point/) | Place des points à des positions cliquées ou saisies |
| [Point Divide](./commands/point-divide/) | Place des points qui divisent un objet en longueurs égales |
| [Point Interval](./commands/point-interval/) | Place des points à distance fixe le long d’un objet |

## Édition

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Move](./commands/move/) | Déplace les entités sélectionnées vers une nouvelle position |
| [Copy](./commands/copy/) | Copie les entités sélectionnées vers une nouvelle position |
| [Rotate](./commands/rotate/) | Fait pivoter les entités sélectionnées autour d'un point de base |
| [Mirror](./commands/mirror/) | Symétrise les entités sélectionnées par rapport à une ligne |
| [Scale](./commands/scale/) | Met à l'échelle les entités sélectionnées autour d'un point de base |
| [Align](./commands/align/) | Translate, fait pivoter et redimensionne des entités à l'aide de paires de points |
| [Stretch](./commands/stretch/) | Déplacer les points situés dans la fenêtre de sélection et garder le reste en place |
| [Delete](./commands/delete/) | Supprime les entités sélectionnées du dessin |
| [Trim](./commands/trim/) | Raccorde une ligne, un arc, un cercle, une ellipse, une polyligne ou une spline à ses intersections |
| [Extend](./commands/extend/) | Prolonge une ligne, un arc, une ellipse ou une polyligne ouverte jusqu'à la limite la plus proche |
| [Offset](./commands/offset/) | Crée une copie parallèle d'une entité à une distance donnée |
| [Fillet](./commands/fillet/) | Arrondit un angle entre deux lignes, arcs, cercles ou segments de polyligne avec un arc tangent |
| [Chamfer](./commands/chamfer/) | Coupe un angle diagonal droit entre deux lignes ou polylignes |
| [Explode](./commands/explode/) | Décomposer une polyligne en lignes et arcs, ou un bloc en ce qu’il dessine |
| [Clipboard Copy](./commands/clipboard-copy/) | Copie la sélection dans le presse-papiers système |
| [Clipboard Paste](./commands/clipboard-paste/) | Colle des entités depuis le presse-papiers système |
| [Undo](./commands/undo/) | Annule la dernière action |
| [Redo](./commands/redo/) | Rétablit la dernière action annulée |
| [Array Grid](./commands/array-grid/) | Répète des entités dans une grille rectangulaire de lignes et colonnes |
| [Array Polar](./commands/array-polar/) | Répète des objets autour d’un point central |

## Annotation

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Text](./commands/text/) | Place un label de texte sur le canevas |
| [Leader](./commands/leader/) | Trace une annotation multi-repère avec pointe de flèche et texte |
| [LeaderAdd](./commands/leader-add/) | Ajoute un bras supplémentaire à un multi-repère existant |
| [LeaderRemove](./commands/leader-remove/) | Supprime un bras d'un multi-repère existant |
| [Dimension Linear](./commands/dim-linear/) | Ajoute une cote horizontale ou verticale |
| [Dimension Aligned](./commands/dim-aligned/) | Ajoute une cote alignée sur deux points |
| [Dimension Continue](./commands/dim-continue/) | Enchaîne une nouvelle cote à partir de la dernière |
| [Dimension Radius](./commands/dim-radius/) | Ajoute une cote de rayon à un cercle ou un arc |
| [Dimension Diameter](./commands/dim-diameter/) | Ajoute une cote de diamètre à un cercle ou un arc |
| [Dimension Angular](./commands/dim-angular/) | Ajoute une cote angulaire à deux lignes, un arc ou un cercle |

## Calque

| Commande | Ce qu'elle fait |
|----------|----------------|
| [LayerManager](./commands/layer-manager/) | Ajoutez des calques et modifiez pour chacun le gel, le verrouillage, le tracé, la couleur, l'épaisseur et le type de ligne |
| [LayerMakeCurrent](./commands/layer-make-current/) | Définit le calque actif pour qu'il corresponde au calque de l'entité cliquée |
| [LayerMatch](./commands/layer-match/) | Réassigne les entités sélectionnées au calque d'une entité source |
| [LayerIsolate](./commands/layer-isolate/) | Gèle tous les calques sauf ceux des entités sélectionnées |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Dégèle tous les calques en une seule étape |
| [Isolate](./commands/isolate/) | Masque tout sauf les objets désignés |
| [Hide](./commands/hide/) | Masque les objets désignés |
| [Unisolate](./commands/unisolate/) | Réaffiche tout ce qu'Isolate et Hide ont mis de côté |

## Mises en page

| Commande | Ce qu'elle fait |
|----------|----------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Crée une fenêtre de vue dans un layout papier en sélectionnant deux coins |
| [ViewportCopy](./commands/viewport-copy/) | Duplique une fenêtre de vue vers une nouvelle position |
| [PageManager](./commands/page-manager/) | Modifie le format papier et l'échelle d'un layout |

## Blocs

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Block Create](./commands/block-create/) | Créer un bloc à partir d’objets |
| [Block Insert](./commands/block-insert/) | Placer un bloc choisi parmi les aperçus des blocs du dessin |

## Navigation

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Pan](./commands/pan/) | Cliquez et faites glisser pour déplacer la fenêtre de vue |
| [Zoom In](./commands/zoom-in/) | Effectue un zoom avant dans la fenêtre de vue |
| [Zoom Out](./commands/zoom-out/) | Effectue un zoom arrière dans la fenêtre de vue |
| [Fit](./commands/fit/) | Ajuste toutes les entités dans la fenêtre de vue |
| [Object Snap Settings](./commands/object-snap-settings/) | Réglages de dessin : accrochages aux objets, repérage, grille et saisie dans une seule fenêtre |
| [Options](./commands/options/) | Thème, couleur d’accent, halo au survol, langue et unité DXF |
| [Help](./commands/help/) | Adresse de contact et détails techniques nécessaires à un signalement de bug |

## Mesure

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Measure](./commands/measure/) | Lit distances, longueurs, angles et aires autour du curseur |
| [Distance](./commands/distance/) | Mesure la distance entre deux points |
| [Angle](./commands/angle/) | Mesure l'angle entre trois points |
| [Area](./commands/area/) | Mesure l'aire et le périmètre d'un polygone |

## Styles

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Match Properties](./commands/match-properties/) | Copie la couleur, le calque et d'autres propriétés d'une entité vers d'autres |
| [Font Manager](./commands/font-manager/) | Parcourez, sélectionnez et téléversez des polices TTF personnalisées |
| [FontAdd](./commands/font-add/) | Téléversez une police TTF personnalisée directement depuis le terminal |
| [Hatch Manager](./commands/hatch-manager/) | Parcourez la bibliothèque de motifs de hachures et téléversez des fichiers .pat |
| [HatchAdd](./commands/hatch-add/) | Téléversez un fichier de motifs .pat depuis le terminal |
| [StyleTexte](./commands/text-style/) | Créer et gérer des styles de texte nommés pour les nouveaux textes |
| [StyleRepère](./commands/leader-style/) | Créer et gérer des styles de lignes de repère multiples |
| [StyleCote](./commands/dimension-style/) | Créer et gérer des styles nommés pour les nouvelles cotes |

## Fichier

| Commande | Ce qu'elle fait |
|----------|----------------|
| [Import](./commands/import/) | Ouvre un fichier de dessin DXF ou JSON, depuis votre ordinateur ou Google Drive |
| [New File](./commands/new-file/) | Démarre un nouveau dessin vierge |
| [File Manager](./commands/file-manager/) | Parcourir, renommer ou supprimer les dessins enregistrés dans le navigateur |
| [Print Manager](./commands/print-manager/) | Exporte une zone de dessin en image ou PDF |
| [Partager](./commands/share/) | Crée un lien qui ouvre une copie du dessin, via Google Drive |
| [Export Manager](./commands/export-manager/) | Enregistre le dessin en DXF ou JSON, sur votre ordinateur ou dans Google Drive |
| [WipeStorage](./commands/wipestorage/) | Efface tous les dessins du stockage du navigateur |

## Récupération

Si l'application plante à chaque démarrage (par exemple après avoir travaillé avec des coordonnées extrêmement grandes), vous pouvez effacer toutes les données stockées localement en ajoutant `?resetKulmanLocalStorage` à l'URL :

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Cela supprime tout de la base de données locale du navigateur et ouvre le dessin d'exemple avec lequel l'application démarre. Le paramètre `?resetKulmanLocalStorage` se supprime automatiquement de l'URL. Utilisez ceci en dernier recours lorsque [WipeStorage](./commands/wipestorage/) est inaccessible parce que l'application ne se charge pas du tout.

## Comment fonctionnent les commandes

Chaque commande suit le même schéma :

1. **Activer** — cliquez sur le bouton de la barre d'outils ou tapez le nom de la commande dans le terminal en bas de l'écran.
2. **Suivre l'invite** — le terminal indique quelle entrée est attendue ensuite.
3. **Terminer ou annuler** — la plupart des commandes se terminent automatiquement après la dernière entrée. Appuyez sur **Échap** à tout moment pour annuler.

Les commandes tapées acceptent aussi les alias courts habituels, comme `L` pour Line, `C` pour Circle, `TR` pour Trim et `X` pour Explode.

## Sélectionner des objets

Plusieurs commandes d'édition (Move, Copy, Rotate, Mirror, Scale, Delete) partagent le même comportement de sélection :

- **Cliquez** sur une entité pour la sélectionner ou la désélectionner.
- **Cadre vers la droite** (cliquez sur un endroit vide, déplacez de gauche à droite et cliquez à nouveau) pour la sélection stricte — seules les entités entièrement dans le cadre sont sélectionnées.
- **Cadre vers la gauche** (de droite à gauche) pour la sélection croisée — toute entité qui croise le cadre est sélectionnée.
- Appuyez sur **Entrée** ou **Espace** pour confirmer la sélection et passer à l'étape suivante.

Sans commande en cours, vous pouvez aussi sélectionner au **lasso** : appuyez sur un endroit vide et faites glisser autour de ce que vous voulez. Tracé dans le sens horaire, il ne prend que ce qui est entièrement à l’intérieur ; dans le sens antihoraire, il prend aussi ce qu’il touche. Il est désactivé par défaut : activez-le avec le bouton **Lasso** de la barre de contrôle.
