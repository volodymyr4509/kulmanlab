---
title: "LeaderRemove — Supprimer un bras de pointe de flèche d'un multirépère"
description: "La commande LeaderRemove supprime un bras de pointe de flèche d'un multirépère qui en a deux ou plus. Placez le curseur près du bras à supprimer — le bras le plus proche est mis en évidence. La brisure, le texte et les bras restants sont conservés."
keywords: [supprimer bras répère CAO, commande leaderremove, supprimer flèche répère, supprimer bras multirépère, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

La commande `SupprimerBrasRepère` supprime un bras de pointe de flèche d'un multirépère existant. Le libellé de texte, la brisure et tous les bras restants sont conservés — seul le bras sélectionné est supprimé. Un multirépère avec un seul bras ne peut pas avoir son bras supprimé.

## Supprimer un bras

1. Tapez `SupprimerBrasRepère` dans le terminal ou cliquez sur le bouton **Leader Remove** de la barre d'outils.
2. **Cliquez sur un multirépère** qui a deux bras ou plus (étape sautée si exactement un tel répère est déjà sélectionné). Si le répère sur lequel vous avez cliqué n'a qu'un seul bras, le terminal affiche une erreur et attend une sélection valide.
3. **Déplacez le curseur près du bras** que vous souhaitez supprimer — le bras le plus proche est mis en évidence avec un marqueur.
4. **Cliquez** pour supprimer ce bras.

Le bras est supprimé et la commande reste sur le même repère, vous pouvez donc supprimer d'autres de ses bras. Elle se termine d'elle-même quand il ne reste qu'un bras ; appuyez sur **Entrée**, **Espace** ou **Échap** pour terminer plus tôt. Pour travailler sur un autre repère, relancez la commande.

```
  Avant :                  Après :
  ◄── bras 1               ◄── bras 1
       \                         \
        ●──── brisure ──── texte   ●──── brisure ──── texte
       /
  bras 2 ──►  ← ce bras supprimé
```

## Comment le bras le plus proche est déterminé

La commande mesure la distance du curseur à chaque bras — le segment droit allant de sa pointe à la brisure. Le bras le plus proche est marqué à sa pointe et sera supprimé au clic.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Entrée` / `Espace` | Terminer la suppression de bras |
| `Échap` | Annuler et réinitialiser |

## Notes

- Un répère avec **un seul bras** est protégé — vous devez d'abord ajouter un bras avant d'en supprimer un.
- La position de la brisure et le contenu du texte sont toujours conservés quel que soit le bras supprimé.

## Commandes associées

| Commande | Action |
|----------|--------|
| [Leader](../leader/) | Créer un nouveau multirépère depuis zéro |
| [LeaderAdd](../leader-add/) | Ajouter un bras à un multirépère existant |
