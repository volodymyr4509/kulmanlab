---
title: Commande ViewportRectangle — Créer une Fenêtre de Mise en Page
description: La commande ViewportRectangle crée une fenêtre dans une mise en page papier en sélectionnant deux coins opposés. La fenêtre affiche les entités de l'espace modèle à l'échelle par défaut de la mise en page.
keywords: [viewport rectangle, créer viewport, viewport mise en page, viewport espace papier, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

La commande `FenêtreRectangulaire` crée une nouvelle fenêtre dans la mise en page papier active en sélectionnant deux coins opposés. Disponible uniquement dans l'espace de mise en page.

## Créer une fenêtre

1. Passez à une mise en page papier en utilisant l'onglet en bas de l'écran.
2. Tapez `FenêtreRectangulaire` dans le terminal ou cliquez sur le bouton **Nouvelle fenêtre** dans le panneau Fenêtre à gauche.
3. **Cliquez sur le premier coin**, ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
4. **Cliquez sur le coin opposé** — la fenêtre est placée immédiatement. La saisie de coordonnées fonctionne aussi ici.

La nouvelle fenêtre affiche l'espace objet centré sur son origine (0,0) à l'échelle par défaut de la présentation. Une fois la fenêtre sélectionnée, utilisez la molette à l'intérieur pour zoomer, faites glisser avec le bouton central pour déplacer la vue du modèle, ou lancez [Cadrer](../fit/) pour y faire tenir tout le modèle.

## Saisie de coordonnées

À chaque étape de coin, vous pouvez taper une coordonnée exacte :

1. Tapez la valeur X.
2. Appuyez sur `,` — le terminal affiche `[X], [Y{curseur}]`.
3. Tapez la valeur Y.
4. Appuyez sur **Entrée** pour placer le point.

## Référence clavier

| Touche | Action |
|--------|--------|
| `0`–`9`, `.`, `-` | Commencer la saisie de coordonnée X |
| `,` | Fixer X et passer à la saisie Y |
| `Entrée` | Confirmer la coordonnée saisie |
| `Échap` | Annuler |

## Modifier une fenêtre

Après avoir placé une fenêtre, cliquez sur sa bordure pour la sélectionner :

- **Cliquez sur une poignée de bord ou de coin**, déplacez, puis cliquez à nouveau pour redimensionner.
- **Cliquez sur la poignée centrale**, déplacez, puis cliquez à nouveau pour la déplacer.
- Appuyez sur **Suppr** ou **Retour arrière** pour la supprimer.
- Utilisez le **sélecteur d'échelle** dans la barre de contrôle pour définir une échelle exacte (ex. 1:50). Pour saisir une échelle qui n'est pas dans la liste, tapez-la directement dans le champ de saisie en bas du menu déroulant — accepte le format de proportion (`1:200`, `5:1`) ou un décimal simple (`0.005`), puis appuyez sur **Entrée**.
- Utilisez le bouton **Verrouiller l'échelle de la fenêtre** dans la barre de contrôle pour éviter les modifications accidentelles : une fenêtre verrouillée ne peut être ni redimensionnée, ni déplacée, ni zoomée, ni panoramiquée, ni supprimée.

## Notes

- ViewportRectangle n'est disponible que lorsqu'un onglet de mise en page papier est actif. L'exécuter dans l'espace modèle affiche un message d'erreur et quitte.
- Pour copier une fenêtre existante, utilisez [ViewportCopy](../viewport-copy/).
