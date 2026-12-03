---
title: Scale — Redimensionner des entités autour d'un point de base
description: La commande Scale redimensionne les entités sélectionnées uniformément autour d'un point de base fixe. Tapez le facteur ou réglez-le en déplaçant le curseur, avec un aperçu en direct. Un facteur supérieur à 1 agrandit ; inférieur à 1 réduit. Tous les types d'entités sont supportés.
keywords: [commande scale CAO, redimensionner entités CAO, mise à l'échelle objets CAO, scale uniforme CAO, facteur d'échelle CAO, agrandir réduire CAO, kulmanlab]
group: edit
order: 5
---

# Scale

La commande `Échelle` redimensionne les entités sélectionnées uniformément autour d'un point de base. Toutes les distances depuis le point de base sont multipliées par le facteur d'échelle — un facteur de `2` double toutes les dimensions, `0.5` les divise par deux. Vous pouvez taper le facteur ou le régler avec le curseur.

## Deux façons de démarrer

**Pré-sélectionner, puis mettre à l'échelle** — sélectionnez d'abord les entités, puis activez :

1. Sélectionnez une ou plusieurs entités sur le canevas.
2. Tapez `Échelle` dans le terminal ou cliquez sur le bouton **Scale** de la barre d'outils.
3. **Cliquez sur le point de base** — le point fixe qui ne bouge pas pendant la mise à l'échelle. Ou tapez `X,Y` et appuyez sur **Entrée** pour une coordonnée exacte.
4. **Déplacez le curseur et cliquez** pour régler le facteur, ou **tapez-le** et appuyez sur **Entrée**.

**Activer, puis sélectionner** — démarrez la commande sans rien de sélectionné :

1. Tapez `Échelle` ou cliquez sur le bouton de la barre d'outils.
2. **Sélectionnez les objets** — cliquez pour basculer, ou faites glisser pour sélectionner par zone.
3. Appuyez sur **Entrée** ou **Espace** pour confirmer la sélection.
4. **Cliquez sur le point de base** (la saisie de coordonnées est disponible), puis réglez le facteur par glissement ou tapez-le.

```
  Base ●                Base ●
        [entité]   →          [entité plus grande]
  facteur = 2 → les distances depuis ● sont doublées
```

## Saisir le facteur d'échelle

Après que le point de base est placé, le terminal affiche `Saisissez le facteur d'échelle ou [Copie=désactivé] :` et attend la saisie au clavier :

| Touche | Action |
|--------|--------|
| `0`–`9`, `.` | Ajouter un chiffre au facteur |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `C` | Activer ou désactiver Copie |
| `Entrée` / `Espace` | Appliquer la mise à l'échelle au facteur saisi |

Le facteur doit être un nombre positif ; un signe moins est ignoré. Valeurs courantes :

| Facteur | Effet |
|---------|-------|
| `2` | Double toutes les dimensions |
| `0.5` | Divise toutes les dimensions par deux |
| `1.5` | Augmente de 50% |

La sélection est affichée en aperçu à sa nouvelle taille pendant que vous déplacez le curseur ou tapez. Pendant le glissement, le facteur vaut 1 quand le curseur est à une distance du point de base égale à la moitié du plus grand côté de la sélection, et 2 au double de cette distance ; l'invite l'affiche.

## Option Copie

À l'invite du facteur, tapez `C` pour passer de `[Copie=désactivé]` à `[Copie=activé]` : les objets mis à l'échelle sont ajoutés comme copies et les originaux restent tels quels. Chaque Scale démarre avec Copie désactivée.

## Référence clavier

| Touche | Action |
|--------|--------|
| `Entrée` / `Espace` | Confirmer la sélection |
| `0`–`9`, `.`, `-` | Démarrer la saisie de coordonnée X (phase point de base) |
| `0`–`9`, `.` | Taper le facteur d'échelle (phase facteur) |
| `,` | Verrouiller X et passer à la saisie Y (phase point de base) |
| `C` | Activer ou désactiver Copie (phase facteur) |
| `Retour arrière` | Supprimer le dernier caractère saisi |
| `Entrée` | Confirmer la coordonnée ou appliquer la mise à l'échelle |
| `Échap` | Annuler et réinitialiser |

## Sélection pendant la commande

| Méthode | Comportement |
|---------|-------------|
| **Clic** | Bascule l'entité sous le curseur |
| **Glisser à droite** (strict) | Ajoute les entités entièrement à l'intérieur du cadre |
| **Glisser à gauche** (croisement) | Ajoute les entités qui intersectent le cadre |
| **Entrée** / **Espace** | Confirme la sélection |

## Ce qui est mis à l'échelle

Tous les types d'entités sont supportés. Chaque entité met à l'échelle sa géométrie par rapport au point de base :

| Entité | Ce qui change |
|--------|--------------|
| Line | Les deux points finaux mis à l'échelle depuis le point de base |
| Circle | Centre mis à l'échelle depuis le point de base ; rayon multiplié par le facteur |
| Arc | Centre mis à l'échelle ; rayon multiplié par le facteur ; angles inchangés |
| Ellipse | Centre mis à l'échelle ; les deux longueurs de demi-axe multipliées par le facteur |
| Polyline / Rectangle | Chaque sommet mis à l'échelle depuis le point de base |
| Text | Point d'ancrage mis à l'échelle ; hauteur multipliée par le facteur |
| Spline | Tous les sommets de contrôle / points d'ajustement mis à l'échelle |
