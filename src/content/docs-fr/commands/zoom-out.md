---
title: "Commande Zoom Out — Réduire le Zoom du Viewport 1,5× par Étape"
description: "La commande Zoom Out divise le niveau de zoom actuel par 1,5× et se termine immédiatement. Centré sur le point médian du viewport. Utilisez la molette de souris pour zoomer en arrière vers le curseur pour un contrôle plus précis."
keywords: [CAO zoom out, réduire zoom viewport, commande zoom out, vue d'ensemble CAO, pas de zoom 1,5x, kulmanlab]
group: navigate
order: 3
---

# Zoom Out

La commande `ZoomArrière` divise le niveau de zoom actuel par **1,5×** (équivalent à multiplier par ~0,667) et se termine immédiatement, centré sur le point médian du viewport. C'est l'inverse de [Zoom In](../zoom-in/).

## Zoomer en arrière

Cliquez sur le bouton **Zoom Out** dans la barre d'outils ou tapez `ZoomArrière` dans le terminal. Le zoom est appliqué instantanément et la commande se termine — aucun clic sur le canevas n'est requis.

## Comment fonctionne le pas de 1,5×

| Zoom actuel | Après un Zoom Out |
|-------------|------------------|
| 1,50× | 1,00× |
| 2,25× | 1,50× |
| 10,00× | 6,67× |
| Déjà au plus loin possible | Aucun changement |

Le niveau de zoom est toujours affiché dans le **coin inférieur droit** du canevas. Il n'y a pas de valeur minimale fixe : le zoom arrière s'arrête là où la vue remplit juste l'espace de dessin, il dépend donc de la taille de la fenêtre. À cette limite, la valeur du zoom devient rouge jusqu'à ce que le zoom s'en éloigne.

## Bouton Zoom Out vs molette de souris

| | Bouton Zoom Out | Molette de souris |
|---|-----------------|------------------|
| Centre de zoom | Point médian du viewport | Position du curseur |
| Taille du pas | 1,5× par clic | ~1,03× par cran pour une souris classique |
| Activation requise | Non | Non — fonctionne toujours |
| Idéal pour | Reculer pour voir plus de contexte | Zoom arrière doux ancré au curseur |

## Référence clavier

Aucun raccourci clavier pour cette commande. Utilisez la molette de souris à la place — elle fonctionne à tout moment sans activer de commande.

## Commandes de vue associées

| Commande | Action |
|----------|--------|
| [Zoom In](../zoom-in/) | Multiplie le zoom par 1,5× par étape |
| [Fit](../fit/) | Réinitialise le zoom pour afficher toutes les entités |
| [Pan](../pan/) | Déplace le viewport sans zoomer |
