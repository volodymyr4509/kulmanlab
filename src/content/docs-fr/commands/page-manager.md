---
title: PageManager — Taille du papier et échelle de mise en page
description: La commande PageManager ouvre le panneau de configuration de page pour une mise en page, où vous pouvez changer le format du papier, l'orientation et l'échelle des unités de dessin.
keywords: [gestionnaire de pages, configuration mise en page, taille papier, échelle dessin, espace mise en page, kulmanlab]
group: layouts
order: 3
---

# PageManager

La commande `GestionnairePages` ouvre le dialogue de configuration de page pour une mise en page, vous permettant de changer le format du papier, l'orientation et l'échelle entre les unités de dessin et le papier.

## Ouvrir le Gestionnaire de Pages

- Tapez `GestionnairePages` dans le terminal, **ou**
- Cliquez droit sur un onglet de mise en page en bas et choisissez **Page Manager**.

## Paramètres

| Réglage | Description |
|---------|-------------|
| **Présentation** | La mise en page à laquelle s'appliquent les réglages |
| **Format du papier** | Taille de feuille standard (A4, A3, A2, Letter, etc.) |
| **Orientation** | Portrait ou paysage |
| **Échelle** | Correspondance entre les unités de dessin et le papier : choisissez dans la liste, ou saisissez la vôtre sous la forme tant de mm ou de pouces = tant d'unités |

Changer la taille du papier ou l'échelle redimensionne tous les viewports existants dans la mise en page proportionnellement pour que leurs positions restent correctes.

## Notes

- PageManager s'applique uniquement aux mises en page papier. Il n'est pas disponible dans l'espace modèle.
- Passer du Modèle à une présentation, ou l’inverse, met fin à la commande en cours, comme **Échap**, car ses points appartiennent à l’espace où elle a commencé.
- Pour ajouter une nouvelle mise en page, cliquez sur le bouton **+** dans la barre d'onglets en bas.
- Pour renommer ou supprimer une mise en page, cliquez droit sur son onglet.
- Pour réordonner les présentations, faites glisser un onglet le long de la barre d’onglets et relâchez-le à sa place ; Model reste en premier. Le nouvel ordre est enregistré, peut être annulé et est écrit dans le DXF.
