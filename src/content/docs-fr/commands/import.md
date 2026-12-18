---
title: Import — Ouvrir des fichiers DXF ou JSON depuis votre ordinateur ou Google Drive
description: "Utilisez la commande Import pour ouvrir des fichiers DXF ou JSON KulmanLab depuis votre ordinateur ou Google Drive dans KulmanLab CAD. Prend en charge lignes, cercles, arcs, ellipses, polylignes, splines, points, texte, cotes, repères, hachures, solides et références de bloc."
keywords: [importer fichier DXF, importer depuis Google Drive, ouvrir DXF navigateur, importer fichier CAO en ligne, ouvrir fichier DXF, visionneur DXF navigateur, importer JSON CAO, importer KulmanLab, visionneur CAO DXF gratuit, charger dessin, DXF navigateur]
group: file
order: 1
---

# Import

La commande **Import** charge un dessin existant dans KulmanLab CAD, depuis votre ordinateur ou depuis votre Google Drive. Les formats standard **DXF** et le format **JSON** natif de KulmanLab sont tous deux pris en charge.

## Comment importer un fichier

1. Cliquez sur le bouton **Import** dans la barre d'outils (icône dossier) dans le panneau Fichier en haut de l'écran. Un petit menu s'ouvre avec deux éléments : **Depuis cet ordinateur** et **Depuis Google Drive**.
2. Choisissez **Depuis cet ordinateur**, ou tapez `Importer` dans le terminal. Le sélecteur de fichiers du navigateur s'ouvre. Naviguez jusqu'à votre fichier de dessin et sélectionnez-le.
3. Le dessin se charge sur le canevas et la vue s'ajuste automatiquement à toutes les entités. Pour les gros fichiers, une barre défile sous la barre d'outils jusqu'à l'apparition du dessin.

Vous pouvez également glisser-déposer un fichier directement sur le canevas.

## Importer depuis Google Drive

Choisissez **Depuis Google Drive** dans le menu Import, ou tapez `ImporterGoogleDrive` dans le terminal.

1. La première fois, Google ouvre une fenêtre de connexion demandant l'accès. KulmanLab ne demande que les fichiers qu'il ouvre ou enregistre lui-même, jamais le reste de votre Drive.
2. Le sélecteur de fichiers de Google affiche les fichiers DXF et JSON de **Mon Drive** et de **Partagés avec moi**. Choisissez-en un.
3. Le fichier est téléchargé et importé exactement comme un fichier de votre ordinateur — mêmes formats, même nom, même barre de chargement. L'original dans Drive est seulement lu, jamais modifié.

Un DXF que Drive stocke sous un type de fichier générique n'est pas listé ; téléchargez-le et importez-le plutôt **depuis cet ordinateur**.

Si l'import échoue, le terminal en donne la raison : *Impossible d'ouvrir le fichier depuis Google Drive — vérifiez votre connexion et réessayez*, ou *Ce fichier n'est plus disponible dans Google Drive* lorsqu'il a été déplacé ou supprimé. Là où Google est inaccessible, le bouton Import saute le menu et ouvre directement le sélecteur de fichiers.

## Formats de fichier pris en charge

| Format | Extension | Quand l'utiliser |
|--------|-----------|-----------------|
| **DXF** | `.dxf` | Dessins de FreeCAD, LibreCAD ou d'autres outils CAO |
| **JSON** *(natif)* | `.json` | Dessins précédemment enregistrés depuis KulmanLab CAD — fidélité totale |

## Ce qui est importé depuis DXF

KulmanLab analyse les types d'entités DXF suivants :

| Type d'entité | Code DXF | Notes |
|---------------|----------|-------|
| Ligne | `LINE` | |
| Cercle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyligne | `LWPOLYLINE`, `POLYLINE` | Les maillages polygonaux et à faces multiples sont ignorés |
| Spline | `SPLINE` | |
| Point | `POINT` | |
| Texte | `TEXT`, `MTEXT` | |
| Cote | `DIMENSION` | |
| Multirépère | `MULTILEADER` | |
| Leader | `LEADER` | Lu comme un repère multiple sans texte propre ; l’annotation à côté est lue comme du texte |
| Hatch | `HATCH` | Le nom, l'échelle et l'angle du motif sont lus ; un nom absent de votre bibliothèque de motifs revient à ANSI31. Voir [Hatch](../hatch/) |
| Block Reference | `INSERT` | Dessinée comme le fichier l’a enregistrée : valeurs d’attribut affichées, entités masquées par l’état d’un bloc dynamique omises |
| Solid | `SOLID` | Remplissage plein à trois ou quatre sommets, comme les cases noires d’une barre d’échelle |

Les définitions de calques, les tables de types de ligne et les styles de texte, de ligne de repère et de cote sont aussi importés du fichier DXF quand ils sont présents.

Les présentations sont importées aussi, chacune avec son format de papier, ses fenêtres et ses entités, et leurs onglets s’ouvrent dans l’ordre du fichier. Ce qui est dessiné sur une présentation — un cartouche, un cadre, des notes — reste sur cette présentation au lieu d’atterrir dans l’espace objet.

Les entités utilisant des types DXF non pris en charge sont ignorées — le reste du dessin se charge quand même, et le terminal liste chaque type ignoré avec un nombre.

## Nom et stockage des fichiers

Le fichier importé conserve son nom d'origine. Si ce nom est déjà utilisé par un autre dessin sauvegardé, un suffixe de style Finder/Explorer est ajouté automatiquement (`myplan (2)`, `myplan (3)`, …) afin que l'entrée existante ne soit jamais écrasée. Vous pouvez renommer le fichier ensuite depuis le [File Manager](../file-manager/#renommer-un-fichier).

Le dessin est automatiquement sauvegardé dans le stockage du navigateur (IndexedDB) après l'importation, il apparaît donc dans le panneau [File Manager](../file-manager/) et survit aux rechargements de page. Si le navigateur ne peut pas le stocker (stockage plein ou bloqué), le terminal avertit une fois que vos modifications seront perdues à la fermeture de l'onglet, et d'exporter le dessin pour conserver votre travail.

## Ce qui se passe avec le dessin actuel

L'importation remplace le canevas actuel. Il n'y a pas de fusion ni d'ajout. Le dessin qui était ouvert est déjà enregistré dans le stockage du navigateur et peut être rouvert depuis le [File Manager](../file-manager/).

## Au démarrage

KulmanLab rouvre automatiquement le fichier modifié le plus récemment quand la page se charge. S'il n'existe aucun fichier sauvegardé, un dessin d'exemple par défaut est chargé.

## Résolution de problèmes

| Problème | Cause probable | Solution |
|----------|----------------|----------|
| Le canevas est vide après l'import | Le fichier ne contient que des types d'entités non lus | Ceux-ci sont ignorés — le terminal liste chaque type ignoré avec un nombre, par exemple `Could not read 3DFACE: 12`. Un fichier qui n'est pas du tout un dessin valide signale `Could not read <file>: not a valid drawing file` |
| Le bouton Import ne fait rien | Le navigateur a bloqué le sélecteur de fichiers | Cliquez à nouveau sur le bouton ; certains navigateurs nécessitent un nouveau geste de l'utilisateur |
| Les cotes semblent incorrectes | DXF d'un outil qui écrit une géométrie de cotes non standard | Réexportez depuis l'application d'origine en utilisant une version DXF récente |

## Commandes associées

- [Export Manager](../export-manager/) — enregistrer le dessin actuel en DXF ou JSON, sur votre ordinateur ou dans Google Drive
- [Partager](../share/) — envoyer un lien qui ouvre une copie du dessin
- [File Manager](../file-manager/) — parcourir et restaurer les dessins sauvegardés dans le navigateur
- [New File](../new-file/) — démarrer un dessin vierge
