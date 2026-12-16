---
title: "Commande MasquerObjets — Masquer les objets désignés"
description: "La commande MasquerObjets masque les objets désignés et laisse le reste tel quel, pour la session seulement — rien n'est supprimé, modifié ni enregistré."
keywords: ["masquer des objets CAO", "masquer des entités", "kulmanlab"]
group: layer
order: 7
---

# Hide

La commande `MasquerObjets` masque les **objets désignés** et laisse tout le reste tel quel. Rien n'est supprimé ni modifié. Utilisez [Unisolate](../unisolate/) pour les réafficher.

## Utilisation

1. Tapez `MasquerObjets`, ou choisissez **Masquer les objets** dans la liste sous le signe d'isolement sur la barre.
2. Cliquez sur les objets à masquer, ou cliquez sur deux coins d'un cadre. Cliquez de nouveau sur un objet désigné pour le retirer de la liste.
3. Appuyez sur **Entrée** ou **Espace**. Les objets désignés disparaissent, et le terminal indique combien ont été masqués.

Si des objets sont déjà sélectionnés au lancement, la commande s'exécute aussitôt sur eux.

## Ce que signifie masqué

Les objets masqués ne sont ni dessinés, ni désignés, ni sélectionnés, ni accrochés, ni imprimés, ni utilisés comme contours de hachure. [Cadrer](../fit/) et la zone « tout ajuster » de la fenêtre d'impression les ignorent aussi.

## Pour la session seulement

Le masquage n'est jamais enregistré. Ouvrir un autre dessin, ou rouvrir celui-ci, affiche tout, et l'[export](../export-manager/) inclut tous les objets. Tant que quelque chose est masqué, le signe d'isolement sur la barre est allumé dans la couleur d'accent.

---

*Voir aussi : [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
