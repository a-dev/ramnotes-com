---
title: Aide
description: Comment afficher, écrire, retrouver, teinter et ranger vos notes dans RAMnotes, et que faire quand une note ne s’enregistre pas.
updated: 2026-12-23
---

RAMnotes garde vos notes courtes dans des fichiers Markdown (`.md`) ou texte (`.txt`), dans un dossier que vous choisissez. Un raccourci affiche vos notes. Le même raccourci les masque.

## Premiers pas

1. Ouvrez RAMnotes. La première fois, une fenêtre de bienvenue vous demande de choisir un dossier pour vos notes.
2. Cliquez sur **Choisir le dossier de notes…** et sélectionnez un dossier. Pour en créer un, cliquez sur **Nouveau dossier**. La liste des notes s’ouvre ensuite.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="La fenêtre « Bienvenue dans RAMnotes ». Elle vous demande de choisir un nouveau dossier ou un dossier existant pour vos notes et comporte deux boutons : Quitter RAMnotes et Choisir le dossier de notes.">
   </picture>

3. Appuyez sur <kbd>⌘N</kbd> pour créer une note. Chaque note s’ouvre dans sa propre fenêtre.
4. Tapez votre texte. RAMnotes l’enregistre automatiquement.
5. Appuyez sur <kbd>Échap</kbd> pour masquer vos notes.

Par défaut, les nouvelles notes sont des fichiers Markdown (version 1.2.0 ou ultérieure). Une note vide reste dans le dossier jusqu’à ce que vous la supprimiez.

Pour voir toutes les commandes, appuyez sur <kbd>⇧⌘?</kbd> dans n’importe quelle fenêtre de RAMnotes.

## Afficher et masquer vos notes

Appuyez sur <kbd>⌃\`</kbd> (Contrôle et accent grave) dans n’importe quelle app pour afficher vos notes ouvertes. Appuyez de nouveau pour les masquer. Sur un clavier américain, le raccourci est <kbd>⌃\\</kbd>. Une note masquée reste ouverte et son fichier ne change pas.

Quand vos notes apparaissent, vous pouvez écrire immédiatement dans la dernière note utilisée. Si aucune note n’est ouverte, RAMnotes affiche la liste des notes.

Pour afficher à la fois vos notes et la liste des notes, appuyez sur <kbd>⌃⌘\`</kbd>.

Pour ouvrir la liste des notes, appuyez sur <kbd>⌘L</kbd> dans RAMnotes. Appuyez de nouveau dans la liste pour la masquer.

Vous pouvez aussi appuyer sur <kbd>Échap</kbd> pour masquer vos notes. Si un menu ou une zone de dialogue est ouvert, le premier appui sur <kbd>Échap</kbd> le ferme.

### Masquer les notes automatiquement

Vos notes se masquent après trois minutes passées dans une autre app. Pour changer ce délai, ouvrez **Réglages → Fenêtres** et utilisez **Masquer les notes après une période d’inactivité**. Pour garder vos notes à l’écran, choisissez **Jamais**.

### Icônes du Dock et de la barre des menus

RAMnotes a une icône dans le Dock et une autre dans la barre des menus (version 1.3.0 ou ultérieure).

- Cliquez sur l’icône du Dock pour afficher vos notes.
- Cliquez sur l’icône de la barre des menus pour ouvrir un menu. Utilisez-le pour créer une note, afficher vos notes ou la liste des notes, ouvrir les Réglages ou quitter RAMnotes.

Pour masquer une icône, ouvrez **Réglages → Général** et décochez **Afficher l’icône dans le Dock** ou **Afficher l’icône dans la barre des menus**. Vous pouvez masquer les deux. Vos raccourcis continuent de fonctionner. Vous pouvez aussi rouvrir RAMnotes pour afficher vos notes.

### Faire défiler sur la barre des menus

Vous pouvez faire défiler sur la barre des menus pour afficher vos notes. La barre des menus est la fine bande en haut de l’écran. Ce geste est désactivé par défaut.

1. Ouvrez **Réglages → Fenêtres** et repérez **Gestes de la barre des menus**.
2. Activez **Le défilement vertical dans la barre des menus affiche les notes**. Placez ensuite le pointeur sur la barre des menus et faites défiler vers le haut ou vers le bas pour afficher vos notes.
3. Si vous voulez aussi la liste des notes, activez **Le défilement horizontal dans la barre des menus affiche les notes et la liste des notes**. Faites ensuite défiler vers la gauche ou vers la droite.

Faites défiler de nouveau pour masquer vos notes. Le geste fonctionne avec un trackpad ou une souris à défilement précis. S’il ne fonctionne pas, lisez le message d’état sous les options.

## Écrire une note

RAMnotes affiche exactement le texte que vous tapez. Dans une note Markdown, vous voyez le `#` devant un titre et les astérisques autour de `**bold**`. Pour voir le texte mis en forme, ouvrez le même fichier dans un lecteur Markdown.

Les commandes d’orthographe, de grammaire et du menu Services de macOS fonctionnent dans RAMnotes.

Chaque note a sa propre taille de texte. Appuyez sur <kbd>⌘+</kbd> pour agrandir le texte et sur <kbd>⌘−</kbd> pour le réduire. Appuyez sur <kbd>⌘0</kbd> pour revenir à la taille par défaut. RAMnotes conserve la taille du texte sur ce Mac et ne modifie pas le fichier.

### Liens

RAMnotes repère les liens web et les liens e-mail dans votre texte. Pour ouvrir un lien :

1. Maintenez <kbd>⌘</kbd> enfoncée et placez le pointeur sur le lien. Une ligne apparaît sous le lien.
2. Cliquez sur le lien.

Vous pouvez aussi placer le curseur sur un lien et appuyer sur <kbd>⌥⌘Retour</kbd>.

Quand vous collez ou déposez du texte mis en forme, RAMnotes garde les mots et les liens, pas la mise en forme. Par exemple, un lien sur les mots « release notes » devient `[release notes](https://example.com)`. Le principe est le même dans les notes Markdown et texte.

RAMnotes ne lit votre presse-papiers que lorsque vous collez.

### Fermer une fenêtre de note

Appuyez sur <kbd>⌘W</kbd> ou cliquez sur le bouton de fermeture. RAMnotes enregistre vos dernières modifications avant de fermer la fenêtre. La note reste dans la liste des notes. Pour la rouvrir, sélectionnez-la dans la liste et appuyez sur <kbd>Retour</kbd>.

## Retrouver une note

1. Appuyez sur <kbd>⇧⌘F</kbd>. La liste des notes s’ouvre avec le curseur dans le champ de recherche.
2. Tapez un ou plusieurs mots.
3. Appuyez sur <kbd>↑</kbd> ou <kbd>↓</kbd> pour sélectionner un résultat.
4. Appuyez sur <kbd>Retour</kbd> pour ouvrir la note.

Comment fonctionne la recherche :

- RAMnotes cherche dans les noms de fichiers et dans le texte des notes.
- La recherche ne fait pas de différence entre majuscules et minuscules.
- Si vous tapez plusieurs mots, RAMnotes ne trouve que les notes qui les contiennent tous.
- Chaque résultat montre un extrait du texte trouvé.
- Les notes modifiées le plus récemment apparaissent en premier. Si le champ de recherche est vide, la liste affiche toutes les notes.

Pour chercher dans la note ouverte, appuyez sur <kbd>⌘F</kbd>.

## Teinter une note

Une teinte donne à une note un arrière-plan de couleur claire. Les teintes vous aident à reconnaître vos notes rapidement. Par exemple, utilisez le vert pour toutes les notes du projet A et le bleu pour toutes vos notes de cours.

Pour choisir une teinte, cliquez sur le bouton en forme de palette dans la fenêtre de la note. Vous pouvez aussi choisir **Présentation → Teinte d’arrière-plan**. Les choix possibles sont **Aucune couleur**, **Gris**, **Bleu**, **Vert**, **Jaune**, **Rouge** et **Violet**.

Dans la liste des notes, un petit point de couleur indique la teinte de chaque note. RAMnotes conserve les teintes sur ce Mac. Une teinte ne modifie pas le fichier, et une copie du fichier ne contient pas la teinte.

## Où se trouvent vos notes

### Le dossier par défaut

RAMnotes range les nouvelles notes dans le dossier par défaut. Vous le choisissez à la première ouverture de RAMnotes. Pour l’ouvrir dans le Finder, choisissez **Fichier → Afficher le dossier de notes dans le Finder**.

Pour utiliser un autre dossier :

1. Ouvrez **Réglages → Général**.
2. Cliquez sur **Choisir le dossier par défaut…** et sélectionnez un dossier.
3. Pour déplacer vos notes, laissez cochée l’option **Déplacer les notes existantes vers le nouvel emplacement**. Pour les laisser dans l’ancien dossier, décochez-la.
4. Si macOS vous le demande, autorisez RAMnotes à accéder au dossier.

RAMnotes ne déplace pas les notes que vous avez ajoutées depuis d’autres dossiers.

RAMnotes lit les fichiers `.md` et `.txt` placés directement dans le dossier par défaut. Il ne lit pas les sous-dossiers. Un fichier de note peut faire 20 Mo au maximum.

### Choisir un format de fichier

1. Ouvrez **Réglages → Général**.
2. Sous **Format de fichier par défaut**, choisissez **Format Markdown (.md)** pour créer des fichiers `.md` ou **Texte (.txt)** pour créer des fichiers `.txt`.

RAMnotes utilise ce format pour chaque nouvelle note. Vous pouvez ouvrir et modifier les deux formats à tout moment. Les deux sont encodés en UTF-8.

Si le dossier par défaut contient des notes dans l’autre format, RAMnotes vous demande si vous voulez les convertir. Acceptez pour changer l’extension de chaque fichier. Refusez pour laisser les fichiers tels quels. Le texte de vos notes ne change pas.

RAMnotes ne convertit pas les notes qui se trouvent dans des sous-dossiers ou dans d’autres dossiers. Si un fichier porte déjà le nouveau nom, RAMnotes ne modifie aucun des deux fichiers.

### Synchroniser avec iCloud Drive ou un autre service cloud

Pour sauvegarder et synchroniser vos notes, choisissez un dossier par défaut situé dans iCloud Drive, Dropbox, Google Drive ou un service similaire. C’est ce service qui synchronise les fichiers. RAMnotes n’envoie pas vos notes à un serveur.

### Ajouter des fichiers d’autres dossiers

Une note peut se trouver dans n’importe quel dossier, par exemple dans celui d’un projet. Pour ajouter des fichiers `.md` ou `.txt` que vous avez déjà, choisissez **Fichier → Ajouter des fichiers existants…** : RAMnotes laisse chaque fichier dans son dossier.

### Déplacer une note

1. Dans la liste des notes, cliquez sur la note en maintenant la touche Contrôle enfoncée et choisissez **Déplacer vers…**
2. Choisissez un dossier. Vous pouvez aussi changer le nom du fichier.
3. Cliquez sur **Déplacer**.

Pour remettre une note dans le dossier par défaut, suivez les mêmes étapes et choisissez le dossier par défaut.

### Renommer une note du dossier par défaut

1. Dans la liste des notes, cliquez sur le nom du dossier sous la note. La fenêtre **Emplacement de la note** s’ouvre.
2. Tapez un nouveau nom de fichier.
3. Cliquez sur **Enregistrer**.

Vous pouvez aussi déplacer ou renommer le fichier d’une note dans le Finder. RAMnotes met la liste à jour dès qu’il détecte le changement.

### Retrouver ou copier le fichier d’une note

Pour voir le fichier d’une note dans le Finder, cliquez sur la note dans la liste en maintenant la touche Contrôle enfoncée et choisissez **Afficher dans le Finder**.

Pour enregistrer une copie d’une note qui se trouve dans un autre dossier, cliquez sur le nom du dossier sous la note. Cliquez ensuite sur **Enregistrer une copie…**

### Utiliser un autre Mac

Sur le nouveau Mac, choisissez votre dossier de notes existant dans la fenêtre de bienvenue. L’autorisation d’accès à un dossier n’est valable que sur un seul Mac : vous devez donc choisir le dossier sur chaque Mac.

## Supprimer une note

1. Cliquez sur **Placer dans la corbeille** dans la fenêtre de la note ou appuyez sur <kbd>⌘⌫</kbd>. RAMnotes vous demande si vous voulez déplacer la note.
2. Cliquez sur **Placer dans la corbeille**. RAMnotes déplace le fichier dans la corbeille de macOS.

Pour récupérer la note, ouvrez la corbeille dans le Finder. Cliquez sur le fichier en maintenant la touche Contrôle enfoncée et choisissez **Remettre**. Si la note ne réapparaît pas dans la liste des notes, choisissez **Fichier → Ajouter des fichiers existants…** et sélectionnez le fichier.

## Si une note ne s’enregistre pas

Si RAMnotes ne peut pas enregistrer une note, la fenêtre de la note affiche un avertissement. **Ne fermez pas la fenêtre.** Essayez l’une de ces solutions :

- Cliquez sur **Exporter** pour enregistrer le texte dans un autre fichier.
- Utilisez l’un des autres boutons de l’avertissement (par exemple **Enregistrer une copie…**, **Localiser le fichier…** ou **Restaurer l’accès au fichier…**). RAMnotes n’affiche que les boutons utiles pour cette note.

Quand c’est possible, RAMnotes conserve aussi une copie de récupération de votre texte. Ne fermez la fenêtre qu’une fois l’avertissement disparu ou le texte exporté.

Si du texte non enregistré n’appartient plus à aucune note, il est signalé en bas de la liste des notes. Cliquez sur cette ligne pour ouvrir le texte. Exportez-le ou supprimez-le ensuite.

### Quand le fichier change en dehors de RAMnotes

Une autre app peut modifier ou supprimer un fichier alors que vos modifications ne sont pas encore enregistrées. Dans ce cas, RAMnotes enregistre votre texte dans une note de récupération séparée. Pour ouvrir les deux notes, utilisez **Ouvrir l’original** et **Ouvrir la récupération** dans la fenêtre de la note. Lisez les deux avant d’en supprimer une.

Si iCloud Drive ou un disque n’est pas disponible, attendez qu’il le soit de nouveau. Rouvrez ensuite la note.

## Réglages

Appuyez sur <kbd>⌘,</kbd> pour ouvrir les Réglages.

- **Général.** Choisissez le dossier et le format de fichier des nouvelles notes. Affichez ou masquez l’icône du Dock et celle de la barre des menus. Activez **Lancer à l’ouverture de session** pour démarrer RAMnotes quand vous ouvrez votre session.
- **Fenêtres.** Choisissez quand vos notes se masquent. Définissez les raccourcis globaux et les gestes de la barre des menus. Activez **Garder les fenêtres de notes au premier plan** pour afficher vos notes au-dessus des autres fenêtres.
- **Apparence.** Choisissez la famille, la graisse et la taille de police, ainsi que l’interligne. Choisissez un thème de couleurs : Système, Clair ou Sombre.
- **Raccourcis.** Modifiez les raccourcis clavier des commandes de RAMnotes.
- **À propos.** Consultez la version. Si vous avez installé RAMnotes depuis GitHub, c’est aussi là que vous trouvez les mises à jour.

Si **Lancer à l’ouverture de session** est activé, RAMnotes démarre en arrière-plan sans ouvrir de fenêtre. Utilisez votre raccourci pour afficher vos notes ouvertes.

## Raccourcis clavier

Vous pouvez modifier les raccourcis marqués « Oui ». Pour les deux premiers, ouvrez **Réglages → Fenêtres**. Pour les autres, ouvrez **Réglages → Raccourcis**.

| Action                                              | Raccourci                        | Modifiable |
| --------------------------------------------------- | -------------------------------- | ---------- |
| Afficher ou masquer les notes                       | <kbd>⌃\`</kbd>                   | Oui        |
| Afficher ou masquer les notes et la liste des notes | <kbd>⌃⌘\`</kbd>                  | Oui        |
| Afficher ou masquer la liste des notes              | <kbd>⌘L</kbd>                    | Oui        |
| Note suivante                                       | <kbd>⌘$</kbd>                    | Oui        |
| Note précédente                                     | <kbd>⌘^</kbd>                    | Oui        |
| Placer la note dans la corbeille                    | <kbd>⌘⌫</kbd>                    | Oui        |
| Nouvelle note                                       | <kbd>⌘N</kbd>                    |            |
| Rechercher dans toutes les notes                    | <kbd>⇧⌘F</kbd>                   |            |
| Rechercher dans la note ouverte                     | <kbd>⌘F</kbd>                    |            |
| Ouvrir le lien sous le curseur                      | <kbd>⌥⌘Retour</kbd>              |            |
| Agrandir ou réduire le texte                        | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Oui        |
| Revenir à la taille de texte par défaut             | <kbd>⌘0</kbd>                    | Oui        |
| Masquer les notes ou fermer un menu                 | <kbd>Échap</kbd>                 |            |
| Fermer la fenêtre                                   | <kbd>⌘W</kbd>                    |            |
| Fenêtre suivante ou précédente                      | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |            |
| Afficher toutes les commandes                       | <kbd>⇧⌘?</kbd>                   |            |
| Ouvrir les Réglages                                 | <kbd>⌘,</kbd>                    |            |
| Quitter RAMnotes                                    | <kbd>⌘Q</kbd>                    |            |

Sur un clavier américain, le raccourci de la note suivante est <kbd>⌘]</kbd> et celui de la note précédente <kbd>⌘[</kbd>. Sur les claviers allemands et similaires, le raccourci par défaut de la note suivante est <kbd>⇧⌘Ü</kbd>.

Annuler, rétablir, couper, copier, coller et tout sélectionner utilisent les raccourcis habituels de macOS.

Si vous attribuez <kbd>⌥⌘Retour</kbd> à une autre commande, ce raccourci n’ouvre plus les liens.

## Mettre à jour RAMnotes

Choisissez **RAMnotes → Rechercher les mises à jour…** si vous avez installé RAMnotes depuis GitHub. Pour activer ou désactiver la recherche automatique, utilisez **Rechercher automatiquement les mises à jour** dans **Réglages → À propos**.

### Mettre à jour depuis la version 1.2.0 ou une version antérieure

Si vous n’aviez pas choisi de dossier par défaut dans une version antérieure, RAMnotes vous demande d’en choisir un à la première ouverture de la version 1.3.0. RAMnotes déplace ensuite vos notes de son dossier intégré d’origine vers le nouveau dossier. Si vous aviez déjà choisi un dossier, rien ne change.
