---
title: Suivi de distance — Saisir une longueur exacte depuis un point épinglé
description: Avec le repérage par accrochage aux objets activé, le dernier point épinglé peut servir d'ancrage depuis lequel le repérage angulaire mesure, afin de saisir une longueur exacte et de placer un point à une distance et un angle précis d'un point existant — y compris le premier point d'une forme.
keywords: [saisie de distance CAO, saisir une longueur exacte CAO, repérage par accrochage aux objets,  suivi de distance depuis les repères, suivi polaire CAO, saisie directe de distance, kulmanlab]
group: interface
order: 3
---

# Suivi de distance

**Le suivi de distance** permet de placer un point en saisissant une longueur exacte plutôt qu'en cliquant. Il n'a pas de bouton propre : il fait partie du [repérage par accrochage aux objets](../vector-pins/), qui est **actif par défaut**, le réglage étant conservé d'une session à l'autre.

Ce qu'il apporte est limité mais utile : le **dernier point épinglé** sert d'ancrage depuis lequel le repérage angulaire mesure. Sans lui, une commande ne peut mesurer qu'à partir d'un point qu'elle a déjà recueilli elle-même — ce qui veut dire que le *premier* point d'une forme n'a rien depuis quoi mesurer.

## Les deux boutons travaillent ensemble

| Bouton | Rôle |
|--------|------|
| **Repérage par accrochage aux objets** (`OTRACK`) | Fournit le point de référence. Survolez un point d'accrochage pendant 500 ms pour l'épingler — voir [Repérage par accrochage aux objets](../vector-pins/). |
| **ANGL** | Fournit l'angle. Vous pouvez taper une longueur une fois le curseur verrouillé en angle : réglez donc ANGL sur un pas (10°, 20°, 30°, 45°, 90° ou personnalisé) et non sur Désactivé. |

Avec ANGL sur **Désactivé**, il n'y a aucun pas angulaire sur lequel se verrouiller, et donc aucune direction verrouillée le long de laquelle mesurer une longueur depuis l'épingle.

## Placer un point à une distance exacte

1. Activez le **repérage par accrochage aux objets** et réglez **ANGL** sur un pas angulaire.
2. Lancez une commande qui demande un point — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), etc.
3. **Épinglez un point de référence** : survolez un point d'accrochage existant jusqu'à ce qu'un plus vert y apparaisse.
4. Éloignez le curseur du repère, à peu près dans l'angle voulu. Lorsqu'il approche l'un des pas d'ANGL, la direction se **verrouille** — un indicateur de suivi apparaît depuis le repère.
5. **Saisissez la longueur** et appuyez sur **Enter** ou **Espace**. Le point est placé exactement à cette distance du repère, le long de l'angle verrouillé.

L'invite du terminal indique quand vous pouvez saisir. En position verrouillée elle affiche :

```
Choisissez le point de départ ou saisissez la longueur :
```

et la valeur saisie apparaît à la suite.

## Pourquoi le premier point compte

C'est le cas qui serait autrement impossible. Supposons que vous vouliez démarrer une ligne exactement 250 unités à droite d'un angle existant :

1. Lancez [Line](../../commands/line/).
2. Épinglez l'angle existant.
3. Déplacez-vous vers la droite jusqu'à ce que la direction se verrouille à 0°.
4. Saisissez `250`, appuyez sur **Enter**.

La ligne démarre maintenant à 250 unités de l'angle, sans géométrie de construction ni calcul. Sans l'épingle,  la commande Line n'a encore recueilli aucun point : il n'y a donc rien *depuis quoi* mesurer une longueur saisie — vous ne pourriez que cliquer approximativement, ou tracer une ligne de construction et l'effacer ensuite.

Pour le **deuxième point et les suivants**, la commande dispose déjà de son propre ancrage (le point précédent), et c'est lui qui prime. Le repère n'est consulté comme solution de repli que si votre propre ancrage n'est pas verrouillé : épingler quelque chose ne détourne donc pas un verrouillage que vous avez déjà.

## La saisie fige le verrouillage

Dès que vous commencez à taper des chiffres, l'ancrage cesse de changer. Le point verrouillé au moment de la première frappe reste l'ancrage jusqu'à validation ou effacement du champ — bouger la souris en cours de saisie ne basculera pas silencieusement la mesure vers un autre repère ou vers le point propre à la commande.

## Référence clavier

| Touche | Action |
|--------|--------|
| `0`–`9`, `.` | Ajouter à la longueur |
| `-` | Longueur négative — inverse le sens le long de l'angle verrouillé (premier caractère uniquement) |
| `Backspace` | Effacer le dernier caractère |
| `Enter` / `Espace` | Placer le point à la longueur saisie |
| `Échap` | Annuler la commande ; le verrouillage et la valeur saisie sont effacés |

Saisir une longueur reste facultatif. Avec la direction verrouillée, vous pouvez toujours cliquer, et le point est projeté sur l'angle verrouillé.

## Où cela fonctionne

Le suivi de distance est disponible dans la plupart des commandes qui demandent de choisir des points, notamment :

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) et [ViewportCopy](../../commands/viewport-copy/).

## Voir aussi

- [Repérage par accrochage aux objets](../vector-pins/) — épingler des points et suivre leurs lignes de référence
- [Grid & Snap](../grid-snap/) — les autres aides à la précision de la barre de contrôle
- [Distance](../../commands/distance/) — mesurer une distance existante plutôt que d'en saisir une nouvelle
