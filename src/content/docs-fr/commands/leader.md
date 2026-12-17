---
title: Leader — Annotation multirépère avec flèche et texte
description: "La commande Leader dessine un multirepère avec pointe, coude et texte. Les nouveaux repères utilisent le StyleRepère courant et sont enregistrés en DXF."
keywords: [commande leader CAO, annotation multirépère, répère CAO, annotation flèche texte, répère avec coude, direction texte CAO, kulmanlab]
group: markup
order: 1
---

# Leader

La commande `LigneRepère` dessine une annotation multirépère en quatre étapes : une pointe de flèche touchant une entité, une ligne de répère coudée au niveau d'une brisure, une ancre de texte et un libellé saisi. Le libellé se tape dans l'éditeur de texte.

## Anatomie d'un multirépère

```
  ◄── pointe de flèche  (étape 2 — touche l'entité)
      \
       \  ligne de répère
        \
         ●──── brisure (étape 3) ──── ancre de texte (étape 4)
                                     Libellé du texte  (étape 5)
```

- **Pointe de flèche** — l'extrémité pointue placée sur l'entité annotée.
- **Brisure** — le coude où la ligne de répère se plie vers le texte.
- **Ancre de texte** — où le libellé est positionné. Le texte s'aligne automatiquement à gauche ou à droite.

## Dessiner un répère

1. Tapez `LigneRepère` dans le terminal ou cliquez sur **Leader** dans la barre d'outils.
2. **Cliquez sur la pointe de flèche**, ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
3. **Cliquez sur la brisure** — le coude dans le répère. Le verrouillage d'angle s'applique (le pas réglé avec **ANGL**, 45° par défaut) ; tapez une longueur et appuyez sur **Entrée** pour un placement précis. Ou tapez `X,Y` pour une coordonnée absolue.
4. **Cliquez sur la position du texte** — où le libellé sera ancré. Mêmes options : clic, verrouillage d'angle + longueur, ou `X,Y`.
5. **Tapez le libellé** dans l'éditeur de texte, qui s'ouvre à la position du texte. Appuyez sur **Échap** pour le valider et fermer l'éditeur.

## Saisie de coordonnées (toutes les phases de points)

À chaque étape de sélection de point (pointe, brisure, position du texte), vous pouvez taper une coordonnée exacte au lieu de cliquer :

1. Tapez la valeur X (chiffres, `.` ou `-`).
2. Appuyez sur `,` — le terminal affiche `[X], [Y{curseur}]` confirmant que X est verrouillé.
3. Tapez la valeur Y.
4. Appuyez sur **Entrée** pour placer le point.

## Verrouillage d'angle (étapes 3 et 4)

Après chaque point placé, la commande s'accroche au pas de repérage angulaire (45° par défaut) lorsque le curseur est suffisamment éloigné. Pendant le verrouillage :
- L'aperçu s'accroche à l'axe.
- Tapez une longueur et appuyez sur **Entrée** pour placer le point suivant à cette distance exacte.

Le verrouillage d'angle et la saisie de coordonnées sont mutuellement exclusifs — dès que vous tapez un chiffre sans `,` précédent, la commande l'interprète comme une distance (le verrouillage d'angle doit être actif). Pour saisir une coordonnée absolue, commencez par le nombre X suivi d'une virgule.

## Édition du libellé de texte

Le libellé se tape dans le même [éditeur de texte](../../interface/text-editor/) que celui de [Text](../text/), en **rich** mode : **Entrée** insère un saut de ligne et **Échap** valide le libellé et ferme l'éditeur.

## Direction automatique du texte

L'alignement du texte s'ajuste selon la position du curseur par rapport à la brisure :

| Position du curseur | Direction du texte |
|---------------------|-------------------|
| À **droite** de la brisure | De gauche à droite depuis l'ancre de texte |
| À **gauche** de la brisure | De droite à gauche (ancré côté droit) |

Aucun ajustement manuel n'est nécessaire — déplacez le curseur du côté où vous voulez le libellé et il s'aligne correctement.

## Référence clavier

**Phases de points (pointe, brisure, position du texte)**

| Touche | Action |
|--------|--------|
| `0`–`9`, `.`, `-` | Commencer à saisir la coordonnée X (puis `,` pour verrouiller X et saisir Y) |
| `,` | Confirmer X et passer à la saisie Y |
| `0`–`9`, `.`, `-` | Accumuler une distance quand l'angle est verrouillé |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Confirmer la coordonnée ou distance saisie |

Tant que l'éditeur de texte est ouvert, ses propres touches s'appliquent — voir [Éditeur de texte](../../interface/text-editor/).

| Touche | Action |
|--------|--------|
| `Échap` | Annuler la commande (phases de points), ou valider le libellé (éditeur de texte) |

## Modifier un répère existant

**Double-cliquez** sur un multirépère placé pour rouvrir l'éditeur de texte en **rich** mode. En rich mode vous pouvez appliquer gras, italique, souligné et barré, ainsi que des substitutions de police ou hauteur par caractère, et insérer des sauts de ligne avec `Enter`. Appuyez sur **Échap** pour valider et fermer.

Voir [Éditeur de texte — rich mode](../../interface/text-editor/#rich-mode) pour la référence complète.

## Ajouter et supprimer des bras

- Pour ajouter un bras de pointe de flèche supplémentaire à un répère existant : [LeaderAdd](../leader-add/)
- Pour supprimer un bras d'un répère qui en a deux ou plus : [LeaderRemove](../leader-remove/)
- Pour choisir les valeurs par défaut (pointe, palier, attache et texte) des nouveaux repères : [LeaderStyle](../leader-style/)

## Compatibilité DXF

KulmanLab lit et écrit les entités `MULTILEADER` et leurs enregistrements `MLEADERSTYLE` nommés. Pointes, branches, géométrie du palier, texte, attache, rotation et cadre sont conservés lorsque DXF les prend en charge. Un repère n'est pas lié à un style nommé : les repères exportés référencent `Standard`. Gérez les valeurs par défaut des nouveaux repères avec [LeaderStyle](../leader-style/).
