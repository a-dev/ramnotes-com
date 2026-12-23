import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    crêpe gaufre biscuit bretzel brioche croissant chouquette madeleine macaron meringue
    guimauve nougat caramel réglisse tartine baguette ravioli raclette fondue camembert
    cornichon radis navet poireau potiron citrouille artichaut courgette mirabelle myrtille
    abricot noisette châtaigne cannelle miel cacao grenadine loutre pingouin hérisson castor
    marmotte écureuil hermine capybara lama alpaga paresseux koala panda chouette hibou flamant
    canard chaton chiot tortue poulpe méduse hippocampe homard bigorneau escargot coccinelle
    libellule grillon têtard pélican théière bouilloire parapluie moufle chaussette pantoufle
    écharpe béret salopette lanterne ballon caillou boussole longue-vue carnet crayon trombone
    gommette bicyclette trottinette hamac coussin édredon oreiller accordéon ukulélé banjo kazoo
    tambourin grelot confetti cerf-volant manège cabane phare fusée nuage arc-en-ciel flaque
    brise flocon giboulée rosée fougère pâquerette tournesol coquelicot cactus champignon
    coquillage volcan comète galaxie luciole bidule machin truc zinzin tintamarre charivari
    ribambelle farandole galipette pirouette galéjade carabistouille saperlipopette abracadabra
    dinosaure magicien licorne dragon lutin yéti moelleux douillet duveteux rebondi croustillant
    croquant fondant pétillant scintillant pailleté rayé tacheté velouté givré ensoleillé
    frisquet minuscule dodu joufflu guilleret pimpant coquet espiègle malicieux rigolo farfelu
    loufoque saugrenu fantasque curieux futé chafouin ronchon étourdi dégourdi taquin gourmand
    frétillant ébouriffé froissé doré mentholé lavande
`;

export const fr: Messages = {
  skipToContent: "Aller au contenu",
  tagline: "Un peu de place pour ce que vous avez en tête.",
  header: { home: "Accueil de RAMnotes" },
  footer: {
    label: "Pied de page",
    credit: (year: number, author: string) => `Licence MIT, ${year} • créé par ${author}`,
    compare: "Comparer les apps de notes",
    help: "Aide",
    privacy: "Confidentialité",
    support: "Assistance",
    language: "Langue",
  },
  download: {
    github: "Télécharger sur GitHub",
    appStore: "Téléchargement sur le Mac App Store :",
    comingSoon: "Bientôt disponible",
  },
  article: {
    contents: "Sommaire",
    updated: "Mis à jour le",
    draft: "Brouillon. Cet article peut encore changer.",
    comingSoon: "Bientôt en ligne. Cet article est en cours d’écriture.",
  },
  tones: {
    none: "Aucune couleur",
    gray: "Gris",
    blue: "Bleu",
    green: "Vert",
    yellow: "Jaune",
    red: "Rouge",
    purple: "Violet",
  },
  home: {
    title: "Notes rapides sur Mac, à portée de raccourci",
    description:
      "Notes rapides pour Mac : un raccourci les affiche ou les masque. À chaque note sa couleur et son fichier Markdown ou texte, dans le dossier de votre choix.",
    eyebrow: "De la RAM pour le cerveau",
    headline: "Une toute petite app Mac pour vos notes du moment.",
    lead: "Appuyez sur un raccourci et vos notes apparaissent. Appuyez de nouveau et elles se masquent. Donnez à chaque note sa couleur et gardez-la en simple fichier Markdown ou texte, dans le dossier de votre choix.",
    requirements: "Puce Apple · macOS 27+",
    languages: "RAMnotes parle\u00a0:",
    readArticle: "Lire l’article",
    aboutArticle: {
      title: "La RAM et les notes",
      text: "Pourquoi j’ai créé cette app, et comment je m’en sers.",
    },
    comparisonArticle: {
      title: "12 apps de notes pour Mac",
      text: "Le point fort de chacune, et les cas où une autre app vous ira mieux que la mienne.",
    },
    tour: "Voici la\u00a0note",
    list: "Voici la\u00a0liste",
    files: {
      eyebrow: "À VOUS, POUR DE BON",
      title: "Vos notes sont de simples fichiers",
      text: "Chaque note est un fichier ordinaire sur votre Mac, que n’importe quelle app peut ouvrir. Il n’y a pas de compte à créer, et RAMnotes n’envoie jamais rien en ligne. Vous voulez retrouver vos notes sur d’autres appareils ? Placez le dossier dans iCloud Drive ou dans un autre service de synchronisation. Quand un fichier change sur le disque, la note se met à jour aussitôt.",
    },
    ai: {
      eyebrow: "S’ENTEND BIEN AVEC L’IA",
      title: "Partagez une note avec vos outils d’IA",
      text: "Enregistrez une note sous le nom agent-inbox.md dans le dossier de votre projet et notez-y les tâches comme elles viennent. Indiquez ce fichier à Claude, à ChatGPT ou à un autre outil d’IA : il y lira vos tâches et pourra écrire à son tour dans la même note. RAMnotes n’a pas d’IA intégrée, c’est donc vous qui choisissez quel outil lit quel fichier.",
    },
    faq: "FAQ",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "Première note",
    second: "Seconde note",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "Essayez",
    callouts: {
      tint: "Teinter la note",
      size: "Taille du texte",
      list: "Afficher la liste",
      new: "Nouvelle note",
      trash: "Placer dans la corbeille",
    },
    tint: "Teinte d’arrière-plan",
    decrease: "Réduire la taille de police",
    increase: "Augmenter la taille de police",
    title: "Barrette de RAM pour le cerveau",
    write: {
      title: "VITE ÉCRIT",
      text: "Appuyez sur ⌃` et vous revoilà dans la dernière note utilisée : il n’y a plus qu’à écrire. Vous préférez les gestes ? Faites défiler sur la barre des menus. Échap masque tout.",
    },
    find: {
      title: "VITE RETROUVÉ",
      text: "Donnez à chaque note sa couleur et sa taille de texte, comme aux pense-bêtes collés sur un bureau. Le projet A est en vert, les notes de cours en bleu et l’urgence en ÉNORME.",
    },
    open: {
      title: "VITE OUVERT",
      /** A sample link sits between these two strings. */
      beforeLink:
        "Les liens fonctionnent comme dans un éditeur de code. Maintenez ⌘ enfoncée, pointez sur",
      afterLink: " et cliquez pour l’ouvrir.",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "Liste des notes",
    search: "Rechercher dans les notes",
    create: "Nouvelle note",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 notes · 1 sélectionnée",
    defaultFolder: "Dossier par défaut",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `Teinte : ${tone}`,
    sortLabel: "Trier les notes",
    sorts: {
      "updated-desc": "Modification, plus récentes d’abord",
      "updated-asc": "Modification, plus anciennes d’abord",
      "created-desc": "Création, plus récentes d’abord",
      "created-asc": "Création, plus anciennes d’abord",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "Menu de la note",
      open: "Ouvrir",
      showInFinder: "Afficher dans le Finder",
      move: "Déplacer vers…",
      trash: "Placer dans la corbeille…",
    },
    callouts: {
      "custom-folder": "Note dans un dossier de votre choix",
      "default-folder": "Note dans le dossier par défaut",
      tint: "Une couleur pour chaque note",
      move: "Déplacez une note à tout moment",
    },
    notes: {
      "plain-files": {
        text: "Garder my-ideas.md dans le dossier du projet, pour que le script de publication puisse le lire. La liste de courses, elle, peut rester dans iCloud Drive.",
        when: "aujourd’hui à 09:41",
      },
      formatting: {
        text: "Il n’y a aucun outil de mise en forme, et c’est voulu. Mettre en forme, c’est déjà traiter l’information, et RAMnotes, c’est pour le moment d’avant.",
        when: "aujourd’hui à 08:07",
      },
      scroll: {
        text: "Vous n’aimez pas les raccourcis ? Pas de problème, faites défiler sur la barre des menus.",
        when: "hier à 18:52",
      },
      bookkeeping: {
        text: "Ce qui est pénible, quand on tient une base de connaissances, c’est l’intendance, pas la lecture ni la réflexion.",
        when: "hier à 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "Combien coûte RAMnotes ?",
        answer: `Rien. RAMnotes est <a href="${site.githubUrl}" target="_blank" rel="noopener">open source</a> et gratuit sur <a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a>. Une version payante arrive bientôt sur le Mac App Store. C’est la même app, juste une façon de dire merci et de soutenir le développement.`,
      },
      {
        question: "Pourquoi dois-je encore choisir mon dossier sur un nouveau Mac ?",
        answer:
          "Parce que macOS demande l’autorisation d’utiliser un dossier sur chaque Mac séparément. Quand vous ouvrez RAMnotes pour la première fois sur le nouveau Mac, choisissez le dossier où se trouvent déjà vos notes : elles seront toutes là. Si vous utilisez iCloud Drive, attendez d’abord que les fichiers aient fini de se télécharger.",
      },
      {
        question: "Où sont enregistrées mes notes ?",
        answer:
          "Sur votre Mac, dans le dossier que vous avez choisi au premier lancement. Vous pouvez en changer à tout moment dans les Réglages, et RAMnotes n’envoie jamais vos notes en ligne. Les nouvelles notes sont des fichiers .md. Si vous préférez le .txt, choisissez « Texte (.txt) » dans Réglages → Général → Format de fichier par défaut.",
      },
      {
        question: "L’app est ouverte, mais je ne vois pas mes notes. Où sont-elles ?",
        answer: `<p>Elles sont sans doute simplement masquées. Appuyez sur <kbd>⌃\`</kbd> (Contrôle et accent grave) pour les afficher, et encore une fois pour les masquer. Sur un clavier américain, c’est <kbd>⌃\\</kbd>. Pour voir vos notes avec la liste des notes, appuyez sur <kbd>⌃⌘\`</kbd>. Vous pouvez aussi cliquer sur l’icône de RAMnotes dans le Dock, ou cliquer sur celle de la barre des menus et choisir « Afficher les notes ».</p>
    <p>Si vous avez masqué les deux icônes, utilisez le raccourci ou rouvrez RAMnotes depuis votre dossier Applications.</p>
    <p>Il existe aussi un geste de défilement. Il est désactivé par défaut : activez-le dans Réglages → Fenêtres → Gestes de la barre des menus. Faites ensuite défiler vers le haut ou vers le bas sur la barre des menus (la fine bande tout en haut de l’écran) pour afficher vos notes. Si vous activez aussi la deuxième option, un défilement vers la gauche ou la droite affiche en plus la liste des notes. Il faut un trackpad ou une souris à défilement précis.</p>
    <p>Vous avez changé un raccourci et vous l’avez oublié ? Ouvrez n’importe quelle fenêtre de RAMnotes, appuyez sur <kbd>⌘,</kbd> et regardez dans Réglages → Fenêtres.</p>`,
      },
      {
        question: "Comment signaler un bug ?",
        answer: `Utilisez le formulaire de la <a href="/support">page d’assistance</a> ou <a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">ouvrez un ticket sur GitHub</a>. Dites-moi ce que vous attendiez, ce qui s’est passé à la place et comment reproduire le problème. Vos numéros de version de macOS et de RAMnotes m’aident beaucoup. Merci de ne pas recopier de passages privés de vos notes.`,
      },
    ],
    more: 'Ça coince toujours ? <a href="/help">Lisez le manuel complet</a> ou <a href="/support">écrivez-moi</a>.',
  },
  support: {
    title: "Assistance",
    description: "Posez une question sur RAMnotes, signalez un bug ou proposez une fonctionnalité.",
    heading: "Écrivez-moi",
    /** HTML. */
    intro:
      'Une question, un bug, une idée ? Je vous écoute. Pour une réponse rapide, commencez par la <a href="/#faq">FAQ</a> ou <a href="/help">le manuel complet</a>.',
    form: {
      title: "Envoyer un message",
      email: "E-mail (obligatoire)",
      name: "Nom (facultatif)",
      topic: "Sujet",
      topics: {
        Bug: "Bug",
        Question: "Question",
        "Feature idea": "Idée de fonctionnalité",
        Other: "Autre",
      },
      versions: "Versions de macOS et de RAMnotes (facultatif)",
      message: "Message (obligatoire)",
      messageHint:
        "Pour un bug, dites-moi comment le reproduire. Merci de ne pas recopier de passages privés de vos notes.",
      honeypot: "Laissez ce champ vide",
      /** HTML. */
      privacy:
        'Votre message passe par Web3Forms. <a href="/privacy#support-form">Comment les données d’assistance sont traitées</a>.',
      /** HTML. */
      unavailable: `Le formulaire n’est pas encore disponible. Vous pouvez écrire à <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.`,
      send: "Envoyer le message",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable:
        "Le formulaire n’est pas encore disponible. Merci d’utiliser l’adresse e-mail ci-dessus.",
      rejected: "Votre message n’a pas pu être envoyé. Veuillez réessayer.",
      sendingButton: "Envoi…",
      sending: "Envoi de votre message…",
      sent: "Message envoyé. Merci ! Je vous répondrai par e-mail. Votre texte reste ici si vous voulez en garder une copie.",
      failed: `Impossible d’envoyer votre message, mais votre texte est toujours là. Réessayez ou écrivez à ${site.contactEmail}.`,
      unconfirmed: `Je n’ai pas pu confirmer l’envoi, mais votre texte est toujours là. Vérifiez votre connexion et réessayez, ou écrivez à ${site.contactEmail}.`,
    },
  },
  thanks: {
    title: "Merci",
    heading: "Votre message a été envoyé",
    text: "Merci de m’avoir écrit ! Je répondrai à l’adresse e-mail que vous avez indiquée.",
    back: "Retour à RAMnotes →",
  },
  notFound: {
    title: "Note introuvable",
    heading: "Cette note n’existe pas",
    text: "La page a peut-être été déplacée, ou il y a une faute de frappe dans l’adresse.",
    home: "Accueil",
  },
};
