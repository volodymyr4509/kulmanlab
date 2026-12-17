---
title: "Commande StyleCote — créer et gérer des styles de cote nommés"
description: "Créez et gérez des styles de cote CAO pour les flèches, lignes d’attache, marques de centre, texte, précision, alignement et DIMSTYLE DXF."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# StyleCote

La commande `StyleCote` ouvre une boîte de dialogue permettant de créer, modifier, prévisualiser et sélectionner des styles de cote nommés. Toute nouvelle cote linéaire, alignée, radiale, diamétrale ou angulaire copie le style *courant* à sa création. Les cotes existantes ne restent pas liées au style.

## Ouvrir la boîte de dialogue Style de cote

- Tapez `StyleCote` dans le terminal, **ou**
- cliquez sur le libellé du panneau **Annoter** pour ouvrir ses réglages, puis sur le bouton **Style de cote**.

La liste de gauche contient tous les styles de cote visibles. Une coche identifie le style courant. Cliquez sur un style pour le modifier ; utilisez le crayon à côté de son nom pour le renommer.

## Lignes et flèches

| Champ | Ce qu'il contrôle |
|---|---|
| Flèche 1 / Flèche 2 | Les deux symboles de pointe de flèche. Ils se choisissent indépendamment. |
| Taille des flèches | Taille des pointes de flèche en unités de dessin. |
| Décalage des lignes d'attache | Écart entre la géométrie mesurée et le début de chaque ligne d'attache. |
| Prolongement des lignes d'attache | Distance dont chaque ligne d'attache dépasse la ligne de cote. |
| Marque de centre / Taille de la marque de centre | `None`, une `Mark` centrale ou des `Lines` de centre pour les cotes de rayon et de diamètre, et leur taille. |

## Texte

| Champ | Ce qu'il contrôle |
|---|---|
| Style de texte | Remplissage rapide, une seule fois, de la police, de la hauteur, du gras, de l'italique et du cadre depuis un [StyleTexte](../text-style/) nommé. |
| Police / Hauteur du texte | Police et hauteur de l'étiquette des nouvelles cotes. |
| Gras / Italique / Cadre du texte | Mise en forme de l'étiquette et cadre rectangulaire facultatif. |
| Écart du texte | Espace entre la ligne de cote et l'étiquette. |
| Alignement du texte | L'une des neuf positions autour de la ligne de cote. |
| Texte aligné | Fait tourner l'étiquette avec la ligne de cote au lieu de la garder horizontale. |
| Format d'unité | Écriture des longueurs : Scientifique, Décimal, Ingénierie, Architectural, Fractionnaire ou Système. |
| Précision | Précision des valeurs linéaires, alignées, de rayon et de diamètre, lue selon le format d'unité de longueur. |
| Format des unités angulaires | Écriture des angles : degrés décimaux, degrés/minutes/secondes, grades ou radians. |
| Précision angulaire | Précision des valeurs angulaires, lue selon le format des unités angulaires. |

Le style de texte est un remplissage rapide, pas une liaison dynamique. Modifier un champ copié ne change pas le style de texte source, et les modifications ultérieures de ce style ne mettent pas à jour le style de cote.

L'aperçu utilise le même moteur de rendu que le canevas. Passez entre les exemples linéaire, de rayon, de diamètre et angulaire pour vérifier les flèches, les marques de centre, la position du texte, la précision et les cadres avant d'enregistrer.

## Créer, renommer et supprimer des styles

- **Dupliquer** copie le style sélectionné sous le prochain nom libre (`DimStyle1`, `DimStyle2`, …).
- Utilisez le crayon de la ligne du style pour le renommer. `Standard` ne peut pas être renommé.
- **Supprimer** ne retire le style sélectionné que s'il n'est ni `Standard` ni le style courant.

Les noms doivent être non vides, uniques même parmi les styles masqués, et valides pour DXF. Les noms contenant `` < > / \ " : ; ? * | , = ` `` sont refusés, et **OK** reste désactivé tant que chaque style visible n'a pas un nom valide.

Les styles annotatifs importés d'un DXF sont masqués, car la mise à l'échelle annotative n'est pas encore rendue. Leurs enregistrements restent dans le dessin et sont conservés à l'export.

## Définir le style courant

**Définir courant** fait du style sélectionné le style par défaut des futures cotes. La liste déroulante à côté de **Style de cote** dans les réglages du panneau Annoter offre le même choix sans ouvrir la boîte de dialogue.

Un style de cote est copié à la création. Les cotes existantes ne changent pas quand le style source est modifié, renommé ou supprimé. [Cote continue](../dim-continue/) copie au contraire la plus grande partie de l'apparence de sa cote de base.

## Enregistrement des changements

Il n'y a pas d'annulation : les modifications sont enregistrées au fil de votre travail — quand vous changez de style, dupliquez, supprimez, définissez le style courant ou fermez la boîte de dialogue. **OK**, le bouton **✕**, un clic sur l'arrière-plan et `Escape` la ferment tous en conservant les changements. Rien n'est enregistré tant qu'un nom de style est invalide : corrigez-le avant de fermer.

## Compatibilité DXF

KulmanLab importe et exporte les enregistrements de table `DIMSTYLE` nommés, notamment les flèches distinctes, la taille des flèches, le décalage et le prolongement des lignes d'attache, la hauteur et l'écart du texte, l'attache et l'alignement du texte, le format d'unité et la précision linéaires et angulaires, le type et la taille de la marque de centre, les cadres, les références aux styles de texte et l'indicateur annotatif. Les remplacements `DSTYLE` propres à une entité priment sur le style nommé à l'importation d'un DXF. La police, le gras et l'italique ne sont pas des champs `DIMSTYLE` : ils ne reviennent que par un style de texte référencé autre que `Standard` qui leur correspond.

À l'export, les enregistrements `STYLE` référencés utilisent une hauteur variable (`40 = 0`) et conservent la dernière hauteur utilisée dans le groupe `42`. Ainsi, une hauteur fixe de style de texte ne remplace pas la hauteur de texte propre au style de cote dans d'autres applications CAO.

## Commandes associées

- [Cote linéaire](../dim-linear/)
- [Cote alignée](../dim-aligned/)
- [Cote continue](../dim-continue/)
- [Cote rayon](../dim-radius/)
- [Cote diamètre](../dim-diameter/)
- [Cote angulaire](../dim-angular/)
- [StyleTexte](../text-style/)
