---
title: Gestionnaire d'exportation — Enregistrer des Dessins en DXF ou JSON sur votre ordinateur ou Google Drive
description: "Enregistrez le dessin courant en DXF ou JSON, sur votre ordinateur ou dans votre propre Google Drive, en cochant les types d’entités et les styles à inclure. Les deux contiennent géométrie, texte, cotes, repères, hachures, solides et références de bloc, ainsi que calques et types de ligne."
keywords: [exporter DXF, enregistrer DXF dans Google Drive, exporter vers Google Drive, exporter fichier CAO, télécharger DXF navigateur, enregistrer DXF en ligne, exporter JSON CAO, export KulmanLab, télécharger fichier CAO, export DXF, enregistrer dessin en fichier, téléchargement DXF]
group: file
order: 6
---

# Gestionnaire d'exportation

La commande `GestionnaireExport` enregistre le dessin courant en **DXF** pour la compatibilité avec les autres outils CAO ou en **JSON** pour des sauvegardes fidèles au sein de KulmanLab CAD. Il va sur votre ordinateur sous forme de téléchargement, ou dans un dossier KulmanLab de votre propre [Google Drive](#enregistrer-dans-google-drive). Une seule liste de cases à cocher décide de ce qui va dans le fichier.

## Comment exporter

1. Cliquez sur le bouton **Export** de la barre d'outils (icône de téléchargement) dans le panneau fichier, ou tapez `GestionnaireExport` dans le terminal.
2. La fenêtre **Export Manager** s'ouvre. À gauche se trouvent les cartes **Format** et **Enregistrer dans** ; à droite, sous **Choisissez le contenu**, une liste des types d'entités du dessin et une liste de ses styles, chaque ligne ayant une case à cocher et un nombre. Une ligne au-dessus indique, par exemple, *12 sur 12 objets*.
3. Choisissez **DXF** ou **JSON** sous **Format**, et vérifiez la liste **Unités** à côté.
4. Sous **Enregistrer dans**, choisissez **Cet ordinateur** ou **Google Drive**.
5. Décochez ce que vous voulez laisser de côté. Tout est coché au départ.
6. Cliquez sur **Exporter**. La fenêtre se ferme une fois le fichier téléchargé ou enregistré dans Drive.

Appuyez sur `Échap`, cliquez sur **Annuler** ou sur la ✕, ou cliquez en dehors de la fenêtre pour la fermer sans exporter. La fenêtre garde la même taille quels que soient le format ou la destination. **Format** et **Enregistrer dans** sont mémorisés pour la prochaine fois ; un nouveau visiteur commence avec JSON et Google Drive.

## Choisir ce qui est exporté

La liste **Objet** a une ligne pour chaque type que le dessin contient réellement, parmi :

Lignes · Cercles · Arcs · Ellipses · Polylignes · Splines · Points · Textes · Cotes de rayon · Cotes de diamètre · Cotes angulaires · Cotes linéaires · Lignes de repère · Hachures · Solides · Références de bloc

La liste **Style** a trois lignes : styles de texte, styles de repère et styles de cote. En décocher une ne laisse dans le fichier que ses styles intégrés, comme `Standard`.

- **Une seule sélection sert les deux formats.** Ce que vous décochez est exclu, que le format soit **JSON** ou **DXF**.
- **La case dans l'en-tête d'une liste** coche ou décoche toute la liste.
- **Les décomptes sont un instantané.** Ils sont pris à l'ouverture de la fenêtre. Fermez et rouvrez pour les rafraîchir.
- **La liste Entity couvre l'espace objet.** Elle compte et filtre uniquement les entités de l'espace objet. Ce qui est dessiné sur une présentation, ou dans une définition de bloc, va dans le fichier quoi qu'on ait coché.
- **Rien n'est supprimé.** Décocher ne façonne que le fichier exporté ; le dessin lui-même reste intact.

**Cotes linéaires** couvre les cotations linéaires, alignées et continues : un seul type d'entité créé par trois commandes différentes. Rayon, diamètre et angle ont chacun leur ligne.

Pour un fichier de découpe, décochez les textes, les lignes de cotation, les lignes de repère et les hachures, puis exportez en **DXF** : il ne reste dans l'espace objet que la géométrie de découpe — voir [préparer un DXF pour la découpe laser](/fr/blog/prepare-dxf-for-laser-cutting/).

## Choisir un format

Le sélecteur **Format**, en haut de la colonne de gauche, choisit le type de fichier pour l'unique bouton **Exporter**.

| Format | Extension | Idéal pour | Limitations |
|--------|-----------|-----------|-------------|
| **JSON** *(natif)* | `.json` | Enregistrer un travail pour le rouvrir dans KulmanLab CAD | Non compatible avec d'autres outils CAO |
| **DXF** | `.dxf` | Partage avec FreeCAD, LibreCAD, etc. | Ce qui subsiste dépend du logiciel destinataire |

**Quand utiliser JSON :** dès que vous voulez enregistrer une copie complète de votre travail. JSON est le format natif de KulmanLab et conserve chaque entité exactement — y compris les cotes, leaders, hachures et toutes les données de calques.

**Quand utiliser DXF :** lorsque vous devez transmettre le dessin à quelqu'un utilisant une autre application CAO. Le fichier exporté utilise le format DXF AC1032 et peut être ouvert dans la plupart des outils compatibles DXF.

## Enregistrer dans Google Drive

Sous **Enregistrer dans**, choisissez **Google Drive** pour placer le fichier dans votre propre Drive au lieu de le télécharger. Une note sous le choix indique où il va.

- **Un dossier KulmanLab.** Le fichier arrive dans un dossier nommé KulmanLab de votre Drive. KulmanLab ne demande à Google que l'accès aux fichiers qu'il enregistre lui-même (l'autorisation `drive.file`), il ne peut donc atteindre rien d'autre dans votre Drive.
- **Enregistrer à nouveau met le fichier à jour.** Exporter le même dessin dans le même format écrase son fichier Drive au lieu d'ajouter une copie. Un DXF et un JSON d'un même dessin sont deux fichiers distincts.
- **Connexion.** La première fois, Google ouvre une fenêtre de connexion demandant cet accès. Ensuite KulmanLab réutilise l'accès tant qu'il dure, on vous le demande donc moins souvent. Vous pouvez retirer son accès à tout moment dans les autorisations de votre compte Google.
- **Une fois terminé.** Le terminal indique *Enregistré dans Google Drive* avec le nom du fichier.

Si l'enregistrement échoue, un message apparaît à côté de **Exporter** et la fenêtre reste ouverte pour que vous puissiez réessayer :

| Message | Que faire |
|---|---|
| L'accès à Google Drive n'a pas été autorisé | Vous avez fermé ou refusé la fenêtre de Google. Exportez à nouveau et autorisez l'accès. |
| La fenêtre de connexion Google a été bloquée | Autorisez les fenêtres pop-up pour ce site, puis réessayez. |
| Impossible d'enregistrer dans Google Drive | Vérifiez la connexion et réessayez. |

Choisissez plutôt **Cet ordinateur** : le navigateur télécharge le fichier, en général dans son dossier Téléchargements, et chaque export crée un nouveau fichier.

:::note Pas disponible partout
Google est inaccessible depuis certains pays. Dans ce cas la carte **Enregistrer dans** est masquée et le Gestionnaire d'exportation ne fait que télécharger.
:::

## Ce qui est exporté par format

### Export JSON

Chaque type d'entité est inclus :

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Cotes (linéaire, alignée, continue, rayon, diamètre, angle)
- Leaders (multileaders)
- Hatches, y compris leur motif, échelle, angle et origine
- Layers et Linetypes
- Les présentations avec leurs fenêtres, et les styles de texte, de ligne de repère et de cote
- Solides et références de bloc, avec les blocs qu’elles dessinent

### Export DXF

Chaque type d'entité est inclus :

- Lines, Circles, Arcs, Ellipses, Polylines (exportées en `LWPOLYLINE`), Splines, Points
- Text, écrit en `MTEXT` avec sa mise en forme par segment — police, hauteur, gras, italique, souligné, barré
- Cotes (linéaire, alignée, continue, rayon, diamètre, angle), en entités `DIMENSION` standard
- Leaders, en `MULTILEADER`
- Hatches, avec leur motif, échelle, angle et origine
- Layers et Linetypes
- Les présentations, avec leur nom, leur format de papier et leur ordre d’onglets, tout ce qui est dessiné sur chacune, et leurs fenêtres avec échelle et verrouillage — une présentation revient donc intacte quand le fichier est rouvert
- Solides en `SOLID`, et références de bloc en `INSERT` avec leurs valeurs d’attribut, leurs blocs étant écrits comme définitions de bloc

Le fichier est écrit en DXF AC1032 : un dessin exporté depuis KulmanLab s'ouvre donc avec son annotation intacte dans les autres outils compatibles DXF, au lieu d'arriver en géométrie nue.

Ce que chaque logiciel destinataire en fait ensuite varie toujours — la prise en charge du DXF diffère d'un outil à l'autre, et un plus ancien peut ignorer des entités qu'un plus récent lit. Si un dessin doit être identique partout, [Gestionnaire d'impression](../print-manager/) le capture plutôt en PDF ou en image.

## Unités

La liste **Unités**, sous **Format**, indique l'unité que déclare un DXF : millimètres (par défaut), centimètres, mètres, pouces, pieds ou sans unité. Les nombres sont écrits exactement tels que dessinés ; seule l'unité déclarée change, et c'est elle qu'une découpeuse laser ou un autre outil CAO lit pour dimensionner la pièce. Elle est aussi affichée pour le JSON, mais seul un DXF est écrit dans une unité.

La liste part de la ligne **Unités** des [Options](../options/) à chaque ouverture du Gestionnaire d'exportation ; une unité choisie ici ne vaut que pour cet export, et le suivant repart des Options.

## Nom du fichier exporté

Le fichier porte le nom du fichier de dessin actuel (p. ex. `myplan.json`), avec l'extension changée pour correspondre au format choisi, qu'il soit téléchargé ou enregistré dans Drive. Un dessin jamais nommé s'exporte sous le nom `drawing.dxf` ou `drawing.json`.

## Différence entre le Gestionnaire d'exportation et le Gestionnaire d'impression

| Fonctionnalité | Gestionnaire d'exportation | Gestionnaire d'impression |
|-----------------|------------------------------|------------------------------|
| Sortie | Fichier source vectoriel (.dxf / .json) | Image matricielle (.png / .jpeg / .webp / .pdf) |
| Modifiable dans d'autres outils | Oui (DXF) | Non |
| Conserve layers & linetypes | Oui | Non (rendu à plat) |
| Capture cotes & leaders | Oui | Oui |

Utilisez le **Gestionnaire d'exportation** lorsque vous avez besoin d'un fichier modifiable. Utilisez le [Gestionnaire d'impression](../print-manager/) lorsque vous avez besoin d'un instantané visuel.

## Commandes associées

- [Import](../import/) — ouvrir un fichier DXF ou JSON, depuis votre ordinateur ou Google Drive
- [Partager](../share/) — créer un lien qui ouvre une copie du dessin
- [Gestionnaire d'impression](../print-manager/) — exporter le canevas sous forme d'image PNG, JPEG, WebP ou PDF
- [File Manager](../file-manager/) — parcourir les dessins enregistrés dans le stockage du navigateur
