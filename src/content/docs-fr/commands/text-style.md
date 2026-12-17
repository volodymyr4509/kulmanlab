---
title: "Commande StyleTexte — Créer et gérer les styles de texte"
description: "Créez et gérez des styles de texte CAO avec police, hauteur, gras, italique, interligne, alignement et cadre. Le nouveau texte utilise le style courant."
keywords: [style de texte CAO, police CAO, style de texte nommé, gestionnaire de styles, cadre de texte CAO, alignement de texte CAO, style DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

La commande `StyleTexte` ouvre une boîte de dialogue listant tous les styles de texte nommés du dessin. Créez des styles, modifiez leur mise en forme par défaut et choisissez celui qui est *courant*. Tout nouveau [Texte](../text/) copie les réglages du style courant lors de sa création.

## Ouvrir la boîte de dialogue Style de texte

- Tapez `StyleTexte` dans le terminal, **ou**
- cliquez sur le libellé du panneau **Annoter** pour ouvrir ses réglages, puis sur le bouton **Style de texte**.

La boîte de dialogue s'ouvre comme une fenêtre flottante : tous les styles listés à gauche, les propriétés du style sélectionné à droite.

## La liste des styles

Chaque ligne affiche le nom du style. Une coche identifie le style *courant*, celui qu'utilise le nouveau texte.

| Marque | Signification |
|--------|---------------|
| ✓ | C'est le style *courant* — le nouveau texte copie sa mise en forme par défaut |

Cliquez sur une ligne pour la sélectionner et la modifier ; double-cliquez pour la sélectionner **et** la rendre courante en une fois. Utilisez le crayon à côté d'un nom de style pour le renommer sur place. `Standard` ne peut pas être renommé.

## Modifier un style

Quand un style est sélectionné, ses propriétés se trouvent à droite :

| Champ | Ce qu'il contrôle |
|-------|-------------------|
| Police | La police, choisie dans la même liste que celle que gère [FontManager](../font-manager/) — une police personnalisée téléversée là-bas apparaît ici aussi. |
| Hauteur | Une hauteur de texte positive obligatoire. Les styles nouveaux ou anciens à hauteur nulle ou négative utilisent `1` ; le gestionnaire accepte les valeurs supérieures à `0`. |
| Gras / Italique | Chacun s'active indépendamment ; l'aperçu ci-dessus se met à jour immédiatement. |
| Interligne | Multiplicateur appliqué entre les lignes de texte. `1` donne un espacement normal ; des valeurs plus grandes écartent les lignes. |
| Alignement horizontal | Alignement de paragraphe par défaut du nouveau texte : Gauche, Centre, Droite ou Justifié. |
| Cadre | Trace un cadre rectangulaire autour du nouveau texte créé avec le style. |

L'aperçu dessine un pangramme sur deux lignes avec le même moteur de rendu que le texte du canevas. La police, la hauteur, le gras, l'italique, le cadre, l'interligne et l'alignement horizontal se mettent tous à jour immédiatement ; la valeur de zoom indique l'échelle utilisée pour faire tenir l'aperçu. Les nouveaux styles sont par défaut alignés à **Gauche**.

Les styles annotatifs importés d'un DXF sont actuellement masqués, car la mise à l'échelle annotative n'est pas encore rendue. Leurs enregistrements sont conservés, mais ils ne peuvent être ni sélectionnés ni modifiés dans cette boîte de dialogue.

Un nom vide, déjà utilisé par un autre style, ou contenant un caractère qu'un fichier DXF ne peut pas contenir (`` < > / \ " : ; ? * | , = ` ``) est refusé avec une erreur affichée en ligne, et **OK** reste désactivé tant que tous les noms de style ne sont pas valides.

## Créer et supprimer des styles

- **Dupliquer** copie le style sélectionné — toute sa mise en forme par défaut — sous le prochain nom libre (`Style1`, `Style2`, …) et le sélectionne pour modification.
- **Supprimer** retire le style sélectionné, mais seulement s'il n'est ni `Standard` ni le style courant ; sinon le bouton est désactivé.

## Définir le style courant

**Définir courant** fait du style sélectionné celui avec lequel le nouveau texte est créé, et est désactivé une fois que ce style est déjà courant. Le même choix est possible sans ouvrir la boîte de dialogue : la liste déroulante à côté de **Style de texte** dans les réglages du panneau Annoter affiche tous les styles visibles.

Un style est un *modèle au moment de la création*. La police, la hauteur, le gras, l'italique, l'interligne, l'alignement et le cadre sont copiés sur la nouvelle entité Texte ; l'entité ne reste pas liée au style. Modifier ou supprimer le style ensuite ne change pas le texte existant.

## Enregistrement des changements

Il n'y a pas d'annulation : les modifications sont enregistrées au fil de votre travail — quand vous changez de style, dupliquez, supprimez, définissez le style courant ou fermez la boîte de dialogue. **OK**, le bouton **✕**, un clic sur l'arrière-plan et `Escape` la ferment tous en conservant les changements. Rien n'est enregistré tant qu'un nom de style est invalide : corrigez-le avant de fermer.

## Référence clavier

| Touche | Action |
|--------|--------|
| `↑` / `↓` | Déplacer la sélection vers le haut ou le bas dans la liste des styles |
| `Escape` | Fermer la boîte de dialogue en conservant les changements |

## Commandes associées

| Commande | Ce qu'elle fait |
|----------|-----------------|
| [Texte](../text/) | Trace une étiquette de texte — sa police, sa graisse et sa hauteur viennent du style de texte courant |
| [FontManager](../font-manager/) | Parcourir, prévisualiser et téléverser les polices personnalisées proposées par le champ Police d'un style |
| [CopierPropriétés](../match-properties/) | Copie la hauteur d'une entité texte vers d'autres — pas sa police, son gras ni son italique |

## Compatibilité DXF

Le nom, les fichiers de police, le gras, l'italique et l'indicateur annotatif appartiennent aux enregistrements de style de texte DXF et sont conservés à l'import et à l'export. KulmanLab écrit le groupe `40` de STYLE à `0` (hauteur variable) et la dernière hauteur utilisée du style dans le groupe `42` ; une hauteur STYLE fixe ne remplace ainsi pas la hauteur de texte propre à un style de cote dans d'autres applications CAO. Le cadre, l'interligne et l'alignement horizontal sont des valeurs par défaut propres au texte dans KulmanLab, et non des champs de la table STYLE DXF ; ils ne sont donc pas stockés sur le style nommé lors d'un aller-retour DXF.
