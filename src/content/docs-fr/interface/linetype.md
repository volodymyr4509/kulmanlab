---
title: Sélecteur de Type de Ligne — Contrôler les Motifs de Tirets
description: Le sélecteur de type de ligne dans la barre d'outils de KulmanLab CAD définit le motif de tirets appliqué à toutes les nouvelles entités dessinées. Prend en charge tous les types de ligne chargés depuis le fichier DXF actuel plus les types intégrés, Du calque (ParCalque) et Continu.
keywords: [type de ligne CAO, motif tirets, ligne pointillée, type ligne DXF, type ligne ParCalque, kulmanlab]
group: interface
order: 4
---

# Linetype

Le chip **linetype** dans la barre d'outils contrôle le motif de tirets assigné à chaque nouvelle entité que vous dessinez. Cliquez dessus pour ouvrir le menu déroulant du sélecteur.

## Options

| Valeur | Signification |
|--------|---------------|
| **From Layer** | L'entité hérite du type de ligne défini dans son calque. Affiché comme `ByLayer` en DXF. |
| **Continuous** | Ligne continue solide — sans motif de tirets. |
| **Types de ligne nommés** | Tout type de ligne en tirets du dessin (ex. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Le menu déroulant affiche un aperçu en direct de chaque motif et sa chaîne de définition. |

## Comment c'est appliqué

Le type de ligne sélectionné s'applique à chaque entité créée après le changement. Il n'affecte pas rétroactivement les entités existantes.

Pour changer le type de ligne des entités existantes, sélectionnez-les et modifiez le champ **Linetype** dans le panneau de propriétés, ou utilisez [MatchProperties](../../commands/match-properties/) pour le copier depuis une autre entité.

## Échelle de type de ligne

Chaque entité a aussi une propriété **Linetype Scale** (par défaut `1`). Le motif de tirets est multiplié par ce facteur. Une valeur de `2` rend les tirets deux fois plus longs ; `0,5` les rend deux fois plus courts. Modifiez-la dans le panneau de propriétés après avoir sélectionné une entité.

## Types de ligne disponibles

Le menu déroulant liste les types de ligne du dessin courant. Un nouveau dessin possède déjà le jeu standard — `ACAD_ISO02W100` à `ACAD_ISO15W100`, ainsi que `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` et `PHANTOM` avec leurs tailles `2` et `X2`. Quand vous importez un DXF, les types de ligne de sa table `LTYPE` viennent en premier, suivis des types standard que le fichier ne nomme pas.

Si vous avez besoin d'un type de ligne qui n'est pas dans la liste, importez un fichier DXF qui le contient — le type de ligne apparaît alors dans le sélecteur pour ce dessin.

## Compatibilité DXF

Les noms de types de ligne sont stockés comme chaînes dans les enregistrements d'entités. `ByLayer` et `ByBlock` sont les valeurs sentinelles standard DXF. Les types de ligne nommés et leurs motifs de tirets, d'espaces et de points sont conservés à l'export. Les formes ou textes incorporés à un type de ligne complexe ne le sont pas.
