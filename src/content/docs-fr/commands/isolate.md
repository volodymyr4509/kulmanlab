---
title: "Commande IsolerObjets — N'afficher que les objets désignés"
description: "La commande IsolerObjets masque tout ce qui est dans l'espace de travail sauf les objets désignés, pour la session seulement — rien n'est supprimé, modifié ni enregistré."
keywords: ["isoler des objets CAO", "masquer tout le reste", "se concentrer sur des objets", "kulmanlab"]
group: layer
order: 6
---

# Isolate

La commande `IsolerObjets` masque tout dans l'espace où vous dessinez **sauf les objets désignés**, pour travailler sur une partie d'un dessin chargé. Rien n'est supprimé ni modifié. Utilisez [Unisolate](../unisolate/) pour tout faire revenir.

## Utilisation

1. Tapez `IsolerObjets`, ou choisissez **Isoler les objets** dans la liste sous le signe d'isolement sur la barre (un carré, un cercle et un triangle).
2. Cliquez sur les objets à garder affichés, ou cliquez sur deux coins d'un cadre. Cliquez de nouveau sur un objet désigné pour le retirer de la liste.
3. Appuyez sur **Entrée** ou **Espace**. Tout le reste disparaît.

Si des objets sont déjà sélectionnés au lancement, la commande s'exécute aussitôt sur eux. Si rien n'est désigné, Entrée signale qu'aucun objet n'est sélectionné.

## Ce que signifie masqué

Les objets masqués ne sont ni dessinés, ni désignés, ni sélectionnés, ni accrochés, ni imprimés, ni utilisés comme contours de hachure. [Cadrer](../fit/) et la zone « tout ajuster » de la fenêtre d'impression les ignorent aussi, si bien qu'une partie isolée remplit la vue et la page.

## Pour la session seulement

Le masquage n'est jamais enregistré. Ouvrir un autre dessin, ou rouvrir celui-ci, affiche tout, et l'[export](../export-manager/) inclut tous les objets. Tant que quelque chose est masqué, le signe d'isolement sur la barre est allumé dans la couleur d'accent.

## Remarques

- La commande agit sur l'espace où vous dessinez : l'espace objet ou la présentation courante.
- Pour masquer plutôt les objets désignés, voyez [Hide](../hide/). Pour travailler avec les calques plutôt qu'avec les objets, voyez [LayerIsolate](../layer-isolate/).

---

*Voir aussi : [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
