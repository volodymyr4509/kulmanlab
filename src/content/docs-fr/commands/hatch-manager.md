---
title: Commande Hatch Manager — Parcourir et téléverser des motifs .pat
description: La commande Hatch Manager ouvre une boîte de dialogue pour parcourir les motifs de hachures avec un aperçu d'échantillon en direct, et pour téléverser vos propres fichiers de motifs .pat. Les motifs téléversés sont enregistrés dans le navigateur et supplantent les motifs intégrés portant le même nom.
keywords: [hatch manager, motif de hachures personnalisé CAD, téléverser fichier pat, acad.pat, bibliothèque de motifs de hachures, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

La commande `GestionnaireHachures` ouvre une boîte de dialogue pour parcourir les motifs de hachures avec un aperçu d'échantillon en direct, et pour téléverser vos propres fichiers de motifs `.pat` à utiliser avec [Hatch](../hatch/).

## Ouvrir le Hatch Manager

Tapez `GestionnaireHachures` dans le terminal, ou cliquez sur **Gestionnaire de hachures** en bas du sélecteur de motifs. Ceci est distinct du sélecteur de motifs qui s'ouvre lorsque vous cliquez sur la puce **Pattern** d'un hatch — le sélecteur choisit un motif pour un seul hatch, le Hatch Manager est l'endroit où vous ajoutez ou supprimez des fichiers `.pat`.

## Groupes de motifs

| Groupe | Contenu |
|--------|---------|
| **User** | Motifs ajoutés depuis des fichiers `.pat`, listés par nom (affiché uniquement une fois que vous en avez ajouté un) |
| **Standard** | `SOLID` plus la propre table de motifs de ce dessin — chaque nouveau dessin commence avec la même bibliothèque intégrée, tout comme ses calques et types de ligne |

Cliquez sur n'importe quel motif de la liste (ou utilisez `↑`/`↓`) pour le prévisualiser à droite — un échantillon dessiné avec le même code que celui qui remplit le canevas, donc c'est exactement ce que le dessin affichera, ainsi que le nom, la description et le nombre de lignes du motif.

## Téléverser un fichier de motifs personnalisé

1. Cliquez sur **Ajouter un fichier .pat** dans le pied de la boîte de dialogue.
2. Choisissez un fichier `.pat` — le format standard des motifs de hachures. Un seul fichier définit souvent de nombreux motifs nommés à la fois ; ils apparaissent tous comme des entrées distinctes du groupe **User**, listées par nom. Le fichier lui-même n'est pas conservé.
3. Les motifs sont enregistrés de façon permanente dans le navigateur (IndexedDB) et rechargés automatiquement la prochaine fois que vous ouvrez KulmanLab CAD.

Téléverser un fichier qui définit un motif portant le même nom qu'un motif intégré **supplante** la valeur par défaut — c'est la méthode prise en charge pour obtenir les définitions de motifs officielles : téléversez un véritable `acad.pat`, et ses versions d'ANSI31 et des autres noms standards prennent le relais des approximations propres à KulmanLab.

Si un dessin fait référence à un nom de motif absent de votre bibliothèque — importé depuis un DXF ayant utilisé un motif d'un `acad.pat` que vous n'avez pas téléversé — le hatch s'affiche quand même, en utilisant `ANSI31` comme substitut, plutôt que de revenir à un remplissage plat, sans motif.

## Supprimer un motif

Cliquez sur le **×** à côté d'un motif dans le groupe **User** pour le supprimer. Chaque motif se supprime séparément. Tout hatch qui l'utilise revient à `ANSI31`, sauf si le dessin possède un motif intégré du même nom. Les motifs **Standard** intégrés ne peuvent pas être supprimés.

## Référence clavier

| Touche | Action |
|--------|--------|
| `↑` / `↓` | Déplace la sélection vers le haut ou le bas dans la liste des motifs |
| `Escape` | Ferme le Hatch Manager |

## Commandes associées

- [Hatch](../hatch/) — remplit une zone cliquée en utilisant le dernier motif choisi dans le sélecteur de motifs
- [Font Manager](../font-manager/) — le même modèle de téléversement/parcours, pour les polices personnalisées plutôt que les motifs de hachures
