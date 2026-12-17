---
title: New File — Démarrer un dessin vierge dans KulmanLab CAD
description: La commande New File vide le canevas et ouvre un nouveau dessin vierge. Un nom de fichier simple est généré automatiquement et sauvegardé dans le stockage du navigateur.
keywords: [nouveau fichier CAO, nouveau dessin, canevas vierge CAO, créer nouveau dessin en ligne, démarrer nouveau DXF, nouveau fichier KulmanLab, réinitialiser canevas, vider dessin]
group: file
order: 2
---

# New File

La commande **New File** vide le canevas et commence un nouveau dessin vierge. Un nom de fichier unique est généré automatiquement.

## Comment créer un nouveau fichier

Cliquez sur le bouton **New File** dans la barre d'outils (icône nouvelle page) dans le panneau Fichier. Le canevas est vidé immédiatement — sans invites ni dialogues de confirmation.

## Ce que contient le nouveau fichier

Un fichier nouvellement créé commence avec :

- **Aucune entité** sur le canevas.
- **Un calque par défaut** nommé `0` avec une couleur blanche et un type de ligne `Continuous`.
- **Un onglet de présentation**, `layout1`, une feuille A4 avec une fenêtre.
- Un **nom de fichier généré**, `kulman.dxf` — ou `kulman (2).dxf`, `kulman (3).dxf`, … si ce nom est déjà pris.

Le calque, la couleur, le type de ligne, l'épaisseur de ligne et les styles courants reviennent à leurs valeurs par défaut, quel qu'ait été le dessin précédent.

Le fichier est automatiquement sauvegardé dans le stockage du navigateur, apparaît dans le [File Manager](../file-manager/), et peut être [renommé](../file-manager/#renommer-un-fichier) à tout moment.

## Le dessin précédent est conservé

Cliquer sur **New File** vide le canevas sans demander, mais rien n'est perdu : le dessin qui était ouvert est déjà enregistré dans le stockage du navigateur et peut être rouvert depuis le [File Manager](../file-manager/). Pour en garder une copie hors du navigateur, [exportez-le](../export-manager/).

## Quand utiliser New File vs Import

| Situation | Action recommandée |
|-----------|-------------------|
| Démarrer un dessin depuis zéro | **New File** |
| Ouvrir un fichier DXF ou JSON existant | [Import](../import/) |
| Copier un dessin pour travailler sur une variante | [Exportez](../export-manager/) le fichier actuel, puis [importez](../import/) la copie |

## Commandes associées

- [Import](../import/) — ouvrir un dessin DXF ou JSON existant
- [Export Manager](../export-manager/) — télécharger le dessin avant d'en commencer un nouveau
- [File Manager](../file-manager/) — restaurer un dessin précédent depuis le stockage du navigateur
