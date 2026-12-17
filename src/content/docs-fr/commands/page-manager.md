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
- Cliquez droit sur un onglet de mise en page en bas (ou sur le canevas quand vous êtes sur cette présentation) et choisissez **Mise en page**.

## Paramètres

| Réglage | Description |
|---------|-------------|
| **Présentation** | La mise en page à laquelle s'appliquent les réglages |
| **Format de page** | Taille de feuille standard (A4, A3, A2, Letter, etc.) |
| **Orientation** | Portrait ou paysage |
| **Échelle** | Correspondance entre les unités de dessin et le papier : choisissez dans la liste, ou saisissez la vôtre sous la forme tant de mm ou de pouces = tant d'unités |

Cliquez sur **OK** ou appuyez sur `Entrée` pour appliquer ; **Annuler**, `Escape` ou un clic hors de la fenêtre la ferme sans changements.

Changer l'échelle redimensionne proportionnellement toutes les fenêtres existantes de la présentation pour qu'elles restent au même endroit sur la feuille. Changer seulement le format de page laisse les fenêtres telles quelles.

## Notes

- PageManager s'applique uniquement aux mises en page papier. Lancé depuis l'espace objet, il s'ouvre sur la première présentation ; choisissez-en une autre à la ligne **Présentation**.
- Passer du Modèle à une présentation, ou l’inverse, met fin à la commande en cours, comme **Échap**, car ses points appartiennent à l’espace où elle a commencé.
- Pour ajouter une nouvelle mise en page, cliquez sur le bouton **+** dans la barre d'onglets en bas.
- Pour renommer ou supprimer une mise en page, cliquez droit sur son onglet.
- Pour réordonner les présentations, faites glisser un onglet le long de la barre d’onglets et relâchez-le à sa place ; Model reste en premier. Le nouvel ordre est enregistré, peut être annulé et est écrit dans le DXF.
