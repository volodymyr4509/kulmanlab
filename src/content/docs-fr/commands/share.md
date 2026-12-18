---
title: "Partager — Envoyer un lien qui ouvre une copie de votre dessin via Google Drive"
description: "La fenêtre Partager enregistre le dessin dans votre Google Drive et crée un lien. Toute personne disposant du lien ouvre sa propre copie dans KulmanLab, sans connexion, et votre dessin ne change jamais."
keywords: [partager dessin CAO, partager lien DXF, partager dessin en ligne, partage CAO Google Drive, envoyer lien fichier CAO, partage KulmanLab, voir dessin CAO par lien, partage par lien]
group: file
order: 5
---

# Partager

La commande `Partager` crée un lien vers le dessin courant. Activez **Partage par lien** : KulmanLab enregistre le dessin dans votre Google Drive et vous donne un lien ; toute personne qui l'ouvre obtient **sa propre copie** dans son navigateur, sans connexion. Rien de ce qu'elle modifie n'atteint votre dessin.

## Comment partager un dessin

1. Cliquez sur **Partager via Google Drive** en haut à droite de l'écran, ou tapez `Partager` dans le terminal. La fenêtre **Partager** s'ouvre.
2. Activez **Partage par lien**. La première fois, Google ouvre une fenêtre de connexion demandant l'accès aux fichiers que KulmanLab enregistre dans votre Drive.
3. KulmanLab enregistre le dessin et affiche le lien. Cliquez sur **Copier** et envoyez-le à la personne qui doit voir le dessin.

Fermez la fenêtre avec la ✕, en cliquant à l'extérieur ou avec `Échap`. Le lien continue de fonctionner une fois la fenêtre fermée.

## Ce que montre la fenêtre

- **Le dessin.** Son nom de fichier, avec le nombre d'**Objets**, de **Calques** et de **Présentations** et sa **Taille**, pour voir ce qui est partagé.
- **Partage par lien.** L'interrupteur. Désactivé, le dessin n'est pas partagé. Activé, toute personne disposant du lien peut en ouvrir une copie.
- **Une courte explication.** Le dessin est enregistré comme fichier dans le dossier KulmanLab de votre Google Drive, et KulmanLab ne voit que les fichiers qu'il y a lui-même enregistrés. Les gens ouvrent le lien dans KulmanLab sans connexion, chacun obtient sa propre copie, et désactiver le partage ou supprimer le fichier empêche le lien d'ouvrir le dessin.
- **L'état de synchronisation et le lien,** une fois le partage activé (ci-dessous).

## Garder le lien à jour

Un lien ouvre le dessin **tel qu'il était à la dernière synchronisation**, pas tel qu'il est maintenant. Une fois le partage activé, la fenêtre indique *Synchronisé avec Google Drive* avec l'heure, et compare le fichier à votre dessin d'après son contenu :

| Message | Signification |
|---|---|
| Le lien ouvre le dessin tel qu'il est maintenant. | Rien n'a changé depuis la dernière synchronisation. |
| Le dessin a changé depuis. Synchronisez pour partager les modifications. | Vous l'avez modifié. Le bouton **Synchroniser** passe en surbrillance. |

Cliquez sur **Synchroniser** pour enregistrer à nouveau le dessin dans le même fichier Drive. Le lien lui-même ne change jamais.

Le fichier est un JSON du dessin, le même que le [Gestionnaire d'exportation](../export-manager/) écrit dans Drive quand vous exportez ce dessin en JSON ; exporter là-bas met donc aussi à jour ce que le lien ouvre.

## Ce que voit l'autre personne

Ouvrir le lien charge KulmanLab, lit le fichier depuis Drive et le conserve comme **nouveau dessin dans son propre navigateur**. Le terminal l'en informe : *<fichier> ouvert, partagé avec vous : c'est votre propre copie dans ce navigateur, l'original n'est pas modifié.* La barre d'adresse revient à l'adresse propre de l'application, et le dessin est enregistré dans son [File Manager](../file-manager/) comme n'importe quel autre.

Un lien collé dans un onglet où KulmanLab est déjà ouvert y ouvre aussi le dessin. Si le lien a été désactivé ou le fichier supprimé, un avertissement s'affiche, *Le dessin partagé ne peut plus être ouvert*, et son dessin le plus récent s'ouvre comme d'habitude. Si sa connexion échoue, l'avertissement lui dit de la vérifier et de rouvrir le lien.

## Arrêter le partage

Désactivez **Partage par lien**, ou supprimez le fichier de votre Google Drive. Le lien n'ouvre plus le dessin. Les copies déjà faites restent à leurs auteurs.

## Quand le partage échoue

| Message | Que faire |
|---|---|
| Google n'a pas autorisé de lien public pour ce fichier | Les comptes professionnels et scolaires bloquent souvent le partage hors de l'organisation. Utilisez un compte personnel, ou [exportez](../export-manager/) le fichier et envoyez-le. |
| L'accès à Google Drive n'a pas été autorisé | Vous avez fermé ou refusé la fenêtre de Google. Réactivez l'interrupteur et autorisez l'accès. |
| La fenêtre de connexion Google a été bloquée | Autorisez les fenêtres pop-up pour ce site, puis réessayez. |

## Bon à savoir

- Le fichier dans Drive est réglé sur **toute personne disposant du lien peut le consulter**. Ne partagez le lien qu'avec les personnes qui doivent voir le dessin.
- Le partage nécessite Google. Dans les pays où Google est inaccessible, le bouton Partager et la commande `Partager` ne sont pas affichés.

## Commandes associées

- [Gestionnaire d'exportation](../export-manager/) — enregistrer un DXF ou JSON sur votre ordinateur ou dans Google Drive
- [Import](../import/) — ouvrir un dessin depuis votre ordinateur ou Google Drive
- [File Manager](../file-manager/) — dessins enregistrés dans votre navigateur, y compris les copies partagées que vous avez ouvertes
