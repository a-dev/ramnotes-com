---
title: Pourquoi j’ai créé RAMnotes, une app de notes rapides sur Mac
headline: La RAM et les notes, ou pourquoi j’ai créé une app de notes à court terme pour Mac
description: Pourquoi j’ai créé RAMnotes, une petite app Mac rapide pour les notes à court terme, et comment je l’utilise avec mes projets d’IA.
published: 2026-11-11
updated: 2026-12-23
---

Tout est parti de quelques idées que je voulais garder pour plus tard. Et là… grand classique ! Le temps de choisir dans quelle app les noter, je les avais oubliées. Ces idées-là sont perdues, mais on y a gagné RAMnotes, une idée encore meilleure, je crois.

J’ai d’abord essayé Notes, l’app d’Apple. Elle est très bien, et rapide, mais revenir à une note prend plus de temps que je ne voudrais. C’est là qu’il faut mettre les notes longues et importantes, celles qu’on veut avoir sur tous ses appareils Apple. Pour des notes rapides et jetables, en revanche, c’est trop. Les vieilles notes s’entassent vite, et si on ne fait pas le ménage, on a du mal à s’y retrouver et les notes perdent leur intérêt.

Il y a aussi les outils d’équipe, comme Notion et Coda, et les bases de connaissances, comme Obsidian. Ce sont de bonnes apps, mais toutes ces fonctions les alourdissent. Moi, je voulais quelque chose de simple : une app rapide, là quand j’en ai besoin, qui s’ouvre d’un clic ou d’un raccourci.

Et puis j’ai pensé à la RAM, la mémoire vive des ordinateurs (random-access memory). C’est une mémoire à court terme, rapide à lire et à écrire. J’ai essayé de tirer une app de cette idée, et ça a donné RAMnotes.

|                       | La RAM de votre Mac                          | RAMnotes                                                              |
| --------------------- | -------------------------------------------- | --------------------------------------------------------------------- |
| Contenu               | Ce dont les programmes ont besoin maintenant | Ce dont vous avez besoin maintenant                                   |
| Vitesse               | Très rapide à écrire et à lire               | Un raccourci pour afficher ou masquer                                 |
| Durée de vie          | Jusqu’à l’extinction du Mac                  | Jusqu’à ce que vous en ayez fini avec une note                        |
| Stockage à long terme | Le disque                                    | Notes d’Apple, Obsidian ou l’endroit où vous rangez ce qui doit durer |

Plus j’avançais, plus je trouvais d’astuces utiles. Voici mes préférées.

## Petit et rapide

RAMnotes est écrit en Swift, le langage natif des apps Mac. La seule bibliothèque externe est Sparkle, qui gère les mises à jour de la version GitHub. L’app entière pèse moins de 10 Mo et sollicite à peine votre Mac, parce que ce n’est que du texte brut.

RAMnotes peut se lancer au démarrage de votre Mac[^1] et rester masqué jusqu’à ce que vous en ayez besoin. Appuyez sur <kbd>⌃\`</kbd> (Contrôle + accent grave, ou <kbd>⌃\\</kbd> sur un clavier américain)[^2], et vos notes apparaissent. Ou une seule note, si vous n’en gardez qu’une ouverte. Appuyez sur <kbd>Échap</kbd> ou refaites le même raccourci pour les masquer. Vous n’aimez pas les raccourcis ? Pas de problème, faites défiler sur la barre des menus[^3]. Une fois pour afficher vos notes, une autre pour les masquer. Difficile d’imaginer plus simple.

Le curseur reste dans la dernière note utilisée, et vous reprenez exactement là où vous en étiez.

Quelques touches à retenir :

| Touches                        | Effet                                            |
| ------------------------------ | ------------------------------------------------ |
| <kbd>⌃\`</kbd>                 | Afficher ou masquer vos notes                    |
| <kbd>⌃⌘\`</kbd>                | Afficher vos notes avec la liste des notes       |
| <kbd>Échap</kbd>               | Masquer vos notes                                |
| <kbd>⇧⌘F</kbd>                 | Rechercher dans toutes les notes                 |
| <kbd>⌘+</kbd> et <kbd>⌘−</kbd> | Agrandir ou réduire le texte de la note en cours |

Vous pourriez garder une seule note pour toujours. C’est votre mémoire à court terme, organisez-la comme bon vous semble. Mais il y a de bonnes raisons d’en avoir plusieurs.

## Diviser pour régner

Il y a longtemps, on a inventé le pense-bête autocollant : un petit carré de papier de couleur, à coller sur son écran ou sur son bureau. C’est une façon naturelle de se souvenir des choses, et Hollywood a bâti plus d’une intrigue sur un mot de passe griffonné là-dessus. Ce mot de passe est d’ailleurs un cas d’école de mémoire à court terme[^4]. Aujourd’hui, nos téléphones débordent de rappels. Et nos pense-bêtes, où sont-ils passés ?[^5]

Les pense-bêtes sont un moyen rapide de se mettre quelque chose sous les yeux, et ils sont remarquablement bien conçus. Les couleurs aident à les distinguer, et on sait où est chacun, puisqu’il reste là où on l’a collé.

RAMnotes fonctionne de la même façon. Gardez l’arrière-plan par défaut ou prenez l’une des six teintes claires, et vous saurez quelle note est laquelle avant d’en avoir lu un mot. Le projet A peut être en vert, par exemple, et vos notes de cours en bleu.

<ul data-stickies>
<li data-tone="green">Projet A<br>demander la taille des logos</li>
<li data-tone="blue">Cours<br>chapitre 4, page 112</li>
<li data-tone="yellow">Wi-Fi du café<br>croissant2026</li>
<li data-tone="red" data-size="large">APPELER LE DENTISTE</li>
</ul>

Chaque note a aussi sa propre taille de police. Appuyez sur <kbd>⌘+</kbd> ou <kbd>⌘−</kbd>, et la note crie ou chuchote. Dans les Réglages, vous pouvez choisir la police, la taille par défaut et l’interligne, autant pour l’accessibilité que pour avoir des notes à votre goût.

Il n’y a aucun outil de mise en forme, et c’est voulu. Mettre en forme, c’est déjà traiter l’information, et RAMnotes, c’est pour le moment d’avant. Je n’ai pas prévu d’ajouter de mise en forme visuelle. Par contre, j’ai fait du `.md` le format par défaut dans la version 1.2.0, pour que d’autres outils puissent ouvrir le même fichier. On peut par exemple ouvrir une note de projet dans Obsidian sans l’exporter.

Si vous préférez le `.txt` pour les nouvelles notes, choisissez « Texte (.txt) » dans Réglages → Général.

## Gardez vos notes, et servez-vous-en

RAMnotes fait une chose peu courante pour une app de notes : il vous laisse garder vos notes à différents endroits.

Au premier lancement, vous choisissez un dossier par défaut, et vous pourrez en changer plus tard dans les Réglages. Pour la sauvegarde et la synchronisation, prenez un dossier dans iCloud Drive, Dropbox, Google Drive ou un autre service cloud.

Mais l’endroit où je préfère mettre une note, c’est dans un projet d’IA[^6].

On parle beaucoup de la méthode d’Andrej Karpathy pour gérer ses connaissances personnelles[^7], et d’autres systèmes du même genre où l’IA s’occupe de vos notes. Ça marche bien avec Obsidian et d’autres outils faits pour contenir 10 000 notes et en dessiner un joli graphe.

Ce qui m’agace avec tous ces outils, c’est la difficulté à faire une petite chose, comme noter une idée ou mettre un lien de côté.

Avec RAMnotes, ça se passe comme ça :

<ol data-steps>
<li>Gardez la note dans le dossier de votre projet.</li>
<li>Lancez ou planifiez une tâche qui lit la note et ajoute ce qui compte à votre base de connaissances.</li>
<li>Laissez l’IA mettre la note à jour quand elle a fini : effacer le texte, y déposer un compte rendu ou ce que vous lui avez demandé.</li>
<li>La prochaine fois que vous ouvrez RAMnotes, les changements sont déjà là.</li>
</ol>

La RAM donne aux programmes de votre ordinateur un stockage rapide, à court terme. RAMnotes fait la même chose pour votre tête. C’est une mémoire tampon pour vos pensées[^8].

Si vous voulez voir ce que vaut RAMnotes à côté d’autres apps, j’ai écrit [Quelle app de notes pour quel usage ? 12 apps Mac comparées](/articles/mac-note-taking-apps).

[^1]: C’est désactivé par défaut. Activez « Lancer à l’ouverture de session » dans les Réglages. Je vous le conseille, ça simplifie la vie.

[^2]: C’est le raccourci par défaut, et vous pouvez le changer dans les Réglages. Pourquoi Contrôle (⌃) et pas Commande (⌘) ? Il y a longtemps, j’ai transformé ma touche Verrouillage majuscule en touche Contrôle, et c’est tellement pratique ! Je ne comprends pas pourquoi ce n’est pas comme ça par défaut. Franchement, qui se sert encore de Verrouillage majuscule ? Ça se change dans Réglages Système. De rien.

[^3]: La barre des menus est la fine bande en haut de l’écran, avec les menus des apps et les commandes. Le geste de défilement est désactivé par défaut. Activez-le dans Réglages → Fenêtres.

[^4]: Je ne vous encourage pas à garder des mots de passe ou des clés dans RAMnotes, même si je le fais parfois moi-même, pour peu de temps.

[^5]: Le Mac a son app Aide-mémoire (Stickies) depuis 1994 et le Système 7.5, et elle est toujours fournie avec macOS. Son design est si skeuomorphique que les notes ont vraiment l’air collées à l’écran. (Je plaisante.)

[^6]: N’oubliez pas que des notes différentes (avec des teintes différentes) peuvent être enregistrées dans des projets différents. Vous voyez où je veux en venir ?

[^7]: [gist.github.com/karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

[^8]: J’avais aussi pensé à appeler l’app « BufferNotes », de l’anglais buffer, la mémoire tampon. Mais la RAM est chère et précieuse ces temps-ci, alors autant en avoir un peu plus. Et puis, en anglais, ram veut aussi dire bélier : un mouton, mais du genre à foncer dans le tas. 🐏
