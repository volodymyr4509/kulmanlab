---
title: "Commande StyleRepère — Gérer les styles de repère"
description: "Créez des styles de repère CAO avec pointe, attache, écart, rotation, police, hauteur et cadre de texte."
keywords: [style de repère CAO, style multirepère, MLEADERSTYLE, pointe de flèche CAO, attache du texte, style DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

La commande `StyleRepère` ouvre une boîte de dialogue permettant de créer, modifier et sélectionner des styles de repère nommés. Chaque nouveau [Repère](../leader/) copie les réglages de repère et de texte du style *courant* lors de sa création.

## Ouvrir la boîte de dialogue Style de repère

- Tapez `StyleRepère` dans le terminal, **ou**
- cliquez sur le libellé du panneau **Annoter** pour ouvrir ses réglages, puis sur le bouton **Style de repère**.

La liste de gauche contient tous les styles de repère visibles. Une coche identifie le style courant. Cliquez sur un style pour le modifier ; utilisez le crayon à côté de son nom pour le renommer.

## Réglages du repère

| Champ | Ce qu'il contrôle |
|---|---|
| Attache du texte | Endroit où la ligne d'accroche rejoint l'étiquette : Haut, Milieu, Bas ou Souligné |
| Pointe de flèche | Le symbole à l'extrémité de chaque bras, choisi dans le sélecteur visuel |
| Taille des flèches | La taille de la pointe de flèche en unités de dessin |
| Écart de la ligne d'accroche | Espace entre l'extrémité de la ligne d'accroche et le texte |
| Rotation du texte | Rotation de l'étiquette en degrés ; vider le champ la remet à `0` |

## Réglages du texte

| Champ | Ce qu'il contrôle |
|---|---|
| Style de texte | Remplit rapidement la police, la hauteur, le gras et l'italique depuis un [StyleTexte](../text-style/) nommé |
| Police | Police de l'étiquette du nouveau repère |
| Hauteur du texte | Hauteur de l'étiquette en unités de dessin |
| Gras / Italique | Mises en forme par défaut indépendantes |
| Cadre du texte | Trace un cadre rectangulaire autour de l'étiquette |

Le style de texte est un remplissage rapide unique, pas une liaison dynamique. Modifier une valeur copiée ne change pas le style de texte source, et les modifications ultérieures de ce style ne mettent pas à jour le style de repère.

L'aperçu utilise le même moteur de rendu de multirepère que le canevas et se met à jour immédiatement. Sa valeur de zoom indique l'échelle utilisée pour faire tenir toute la flèche, la ligne d'accroche et le texte dans l'aperçu.

## Créer, renommer et supprimer des styles

- **Dupliquer** copie le style sélectionné sous le prochain nom libre (`Leader1`, `Leader2`, …).
- Utilisez le crayon de la ligne du style pour le renommer. `Standard` ne peut pas être renommé.
- **Supprimer** ne retire le style sélectionné que s'il n'est ni `Standard` ni le style courant.

Les noms doivent être non vides, uniques même parmi les styles masqués, et valides pour DXF. Les noms contenant `` < > / \ " : ; ? * | , = ` `` sont refusés, et **OK** reste désactivé tant que chaque style visible n'a pas un nom valide.

Les styles annotatifs importés d'un DXF sont actuellement masqués, car la mise à l'échelle annotative n'est pas encore rendue. Leurs enregistrements restent dans le dessin et sont conservés.

## Définir le style courant

**Définir courant** fait du style sélectionné le style par défaut des futurs repères. La liste déroulante à côté de **Style de repère** dans les réglages du panneau Annoter offre le même choix sans ouvrir la boîte de dialogue.

Un style de repère est copié à la création. Les repères existants ne sont pas liés au style et ne changent pas quand un style est modifié, renommé ou supprimé.

## Enregistrement des changements

Il n'y a pas d'annulation : les modifications sont enregistrées au fil de votre travail — quand vous changez de style, dupliquez, supprimez, définissez le style courant ou fermez la boîte de dialogue. **OK**, le bouton **✕**, un clic sur l'arrière-plan et `Escape` la ferment tous en conservant les changements. Rien n'est enregistré tant qu'un nom de style est invalide : corrigez-le avant de fermer.

| Touche | Action |
|---|---|
| `↑` / `↓` | Parcourir la liste des styles quand aucun champ n'a le focus |
| `Escape` | Fermer la boîte de dialogue en conservant les changements |

## Compatibilité DXF

KulmanLab importe et exporte les enregistrements `MLEADERSTYLE`. Le nom, la pointe et la taille de flèche, l'écart de la ligne d'accroche, la hauteur du texte, l'attache du texte, le cadre et l'indicateur annotatif sont conservés comme champs du style nommé. À l'export, le groupe `342` pointe vers le StyleTexte dont la police, le gras, l'italique et la hauteur correspondent au style de repère ; à défaut, vers `Standard`. Cette référence DXF ne transforme pas le remplissage rapide en liaison dynamique. La rotation du texte n'est pas stockée dans l'enregistrement du style. L'unique réglage d'attache du texte est écrit à la fois dans les champs d'attache gauche et droit, pour rester correct quand un repère change de côté.

## Commandes associées

| Commande | Ce qu'elle fait |
|---|---|
| [Repère](../leader/) | Trace un multirepère avec le style de repère courant |
| [AjouterBrasRepère](../leader-add/) | Ajoute un bras à pointe de flèche à un repère existant |
| [SupprimerBrasRepère](../leader-remove/) | Retire un bras d'un repère qui en a plusieurs |
| [StyleTexte](../text-style/) | Fournit les réglages de texte par le remplissage rapide |
