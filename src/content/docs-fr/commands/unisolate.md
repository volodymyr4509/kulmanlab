---
title: "Commande TerminerIsolement — Réafficher tout ce qu'Isolate et Hide ont mis de côté"
description: "La commande TerminerIsolement réaffiche tous les objets qu'Isolate et Hide ont mis hors de vue."
keywords: ["fin d'isolement CAO", "afficher les objets masqués", "terminer l'isolement", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

La commande `TerminerIsolement` réaffiche **tous les objets** que [Isolate](../isolate/) et [Hide](../hide/) ont mis hors de vue. Elle s'exécute aussitôt, sans sélection ni invite, et le terminal indique combien d'objets ont été réaffichés.

## Utilisation

Tapez `TerminerIsolement`, ou choisissez **Terminer l’isolement des objets** dans la liste sous le signe d'isolement sur la barre. L'entrée est estompée tant que rien n'est masqué.

## Remarques

- Fermer le dessin revient au même : le masquage ne dure que le temps de la session, donc rouvrir un fichier affiche tout de toute façon.
- La commande ne touche pas aux calques gelés. Pour ceux-ci, voyez [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Voir aussi : [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
