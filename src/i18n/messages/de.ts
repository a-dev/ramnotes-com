import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    Pfannkuchen Waffel Brezel Knödel Spätzle Krapfen Streusel Zimtschnecke Pudding Marmelade
    Honig Kakao Popcorn Lakritz Gummibärchen Lebkuchen Radieschen Kürbis Kohlrabi Gurke Erbse
    Blaubeere Zitrone Mango Nudel Keks Gugelhupf Butterbrot Brause Igel Otter Pinguin Walross
    Lama Alpaka Faultier Papagei Uhu Dachs Waschbär Eichhörnchen Hamster Maulwurf Murmeltier
    Erdmännchen Schnabeltier Flamingo Giraffe Hummel Libelle Marienkäfer Glühwürmchen
    Seepferdchen Qualle Krake Axolotl Gans Grashüpfer Dackel Mops Frosch Schnecke Widder
    Teekanne Regenschirm Socke Pantoffel Mütze Laterne Luftballon Knopf Murmel Kompass Fernrohr
    Bleistift Büroklammer Löffel Trillerpfeife Fahrrad Hängematte Kissen Wolldecke Türklinke
    Akkordeon Ukulele Posaune Konfetti Karussell Sandburg Baumhaus Leuchtturm Rakete Roboter
    Postkarte Gießkanne Gartenzwerg Strandkorb Wärmflasche Eierbecher Quietscheente Kuckucksuhr
    Schneekugel Wundertüte Purzelbaum Dingsbums Krimskrams Schnickschnack Firlefanz Papperlapapp
    Tohuwabohu Kuddelmuddel Remmidemmi Tamtam Schabernack Klimbim Mumpitz Kokolores Pusteblume
    Ohrwurm Einhorn Kobold Dinosaurier Astronaut Wolke Regenbogen Pfütze Schneeflocke
    Tannenzapfen Komet Mondschein Sonnenblume Gänseblümchen Kaktus Moos Muschel Vulkan Insel
    Nieselregen Tautropfen Kieselstein flauschig kuschelig wackelig knusprig knautschig gemütlich
    pfiffig putzig schrullig verträumt verschmitzt quirlig kunterbunt pudelwohl winzig riesig
    federleicht sonnig samtig gepunktet gestreift kariert zerknittert himmelblau zappelig munter
    flink drollig tapsig piekfein blitzblank hibbelig plüschig honigsüß wuschelig ulkig kugelrund
`;

export const de: Messages = {
  skipToContent: "Zum Inhalt springen",
  tagline: "Ein bisschen Platz für alles, was Ihnen gerade durch den Kopf geht.",
  header: { home: "RAMnotes-Startseite" },
  footer: {
    label: "Fußzeile",
    credit: (year: number, author: string) => `MIT-Lizenz, ${year} • entwickelt von ${author}`,
    compare: "Notiz-Apps im Vergleich",
    help: "Hilfe",
    privacy: "Datenschutz",
    support: "Support",
    language: "Sprache",
  },
  download: {
    github: "Von GitHub laden",
    appStore: "Download im Mac App Store:",
    comingSoon: "Demnächst",
  },
  article: {
    contents: "Inhalt",
    updated: "Aktualisiert",
    draft: "Entwurf. Dieser Artikel kann sich noch ändern.",
    comingSoon: "Demnächst. An diesem Artikel schreibe ich noch.",
  },
  tones: {
    none: "Keine Farbe",
    gray: "Grau",
    blue: "Blau",
    green: "Grün",
    yellow: "Gelb",
    red: "Rot",
    purple: "Lila",
  },
  home: {
    title: "Notiz-App für den Mac: schnelle Notizen per Kurzbefehl",
    description:
      "Schnelle Notizen auf dem Mac. Ein Kurzbefehl blendet sie ein und aus. Jede hat ihre Farbe und liegt als Markdown- oder Textdatei in einem Ordner Ihrer Wahl.",
    eyebrow: "RAM fürs Hirn",
    headline: "Eine kleine Mac\u2011App für Notizen, die Sie jetzt brauchen.",
    lead: "Ein Kurzbefehl, und Ihre Notizen sind da. Noch einmal, und sie sind wieder weg. Jede bekommt ihre eigene Farbe und liegt als einfache Markdown- oder Textdatei in einem Ordner Ihrer Wahl.",
    requirements: "Apple-Chip · macOS 27 oder neuer",
    languages: "RAMnotes spricht:",
    readArticle: "Artikel lesen",
    aboutArticle: {
      title: "RAM und Notizen",
      text: "Warum ich diese App gebaut habe und wie ich sie benutze.",
    },
    comparisonArticle: {
      title: "12 Notiz-Apps für den Mac",
      text: "Was jede am besten kann und wann eine andere besser passt als meine.",
    },
    tour: "Das ist die\u00a0Notiz",
    list: "Das ist die\u00a0Liste",
    files: {
      eyebrow: "GEHÖRT IHNEN",
      title: "Ihre Notizen sind einfach nur Dateien",
      text: "Jede Notiz ist eine ganz normale Datei auf Ihrem Mac, die jede App öffnen kann. Sie brauchen kein Konto, und RAMnotes lädt nie etwas hoch. Sie möchten Ihre Notizen auch auf anderen Geräten haben? Legen Sie den Ordner in iCloud Drive oder bei einem anderen Sync-Dienst ab. Ändert sich eine Datei, ändert sich sofort auch die Notiz.",
    },
    ai: {
      eyebrow: "VERSTEHT SICH MIT KI",
      title: "Eine Notiz für Sie und Ihre KI-Tools",
      text: "Sichern Sie eine Notiz als agent-inbox.md in Ihrem Projektordner und schreiben Sie Aufgaben hinein, sobald sie anfallen. Lassen Sie Claude, ChatGPT oder ein anderes KI-Tool Ihre Aufgaben aus dieser Datei lesen und in dieselbe Notiz zurückschreiben. RAMnotes hat keine eingebaute KI. Welches Tool welche Datei liest, entscheiden also Sie.",
    },
    faq: "Häufige Fragen",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "Erste Notiz",
    second: "Zweite Notiz",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "Ausprobieren",
    callouts: {
      tint: "Notiz einfärben",
      size: "Schriftgröße",
      list: "Notizliste zeigen",
      new: "Neue Notiz",
      trash: "In den Papierkorb legen",
    },
    tint: "Hintergrundtönung",
    decrease: "Schrift verkleinern",
    increase: "Schrift vergrößern",
    title: "Ein RAM-Upgrade fürs Hirn",
    write: {
      title: "SCHNELL GESCHRIEBEN",
      text: "Drücken Sie ⌃#, und Sie sind wieder in der Notiz, die Sie zuletzt benutzt haben. Einfach lostippen. Lieber eine Geste? Dann scrollen Sie in der Menüleiste. Mit Esc blenden Sie alles wieder aus.",
    },
    find: {
      title: "LEICHT ZU FINDEN",
      text: "Geben Sie jeder Notiz ihre eigene Farbe und Schriftgröße, wie bei Klebezetteln auf dem Schreibtisch. Projekt A ist grün, die Lernnotizen sind blau, und das Dringende ist RIESIG.",
    },
    open: {
      title: "IM NU GEÖFFNET",
      /** A sample link sits between these two strings. */
      beforeLink:
        "Links funktionieren wie in einem Code-Editor. Halten Sie ⌘ gedrückt, zeigen Sie auf",
      afterLink: " und klicken Sie, um ihn zu öffnen.",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "Notizliste",
    search: "Notizen durchsuchen",
    create: "Neue Notiz",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 Notizen · 1 ausgewählt",
    defaultFolder: "Standardordner",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `Hintergrundtönung: ${tone}`,
    sortLabel: "Notizen sortieren",
    sorts: {
      "updated-desc": "Aktualisiert, neueste zuerst",
      "updated-asc": "Aktualisiert, älteste zuerst",
      "created-desc": "Erstellt, neueste zuerst",
      "created-asc": "Erstellt, älteste zuerst",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "Notizmenü",
      open: "Öffnen",
      showInFinder: "Im Finder zeigen",
      move: "Bewegen nach …",
      trash: "In den Papierkorb legen …",
    },
    callouts: {
      "custom-folder": "Notiz in einem eigenen Ordner",
      "default-folder": "Notiz im Standardordner",
      tint: "Eine Farbe für jede Notiz",
      move: "Notizen jederzeit verschieben",
    },
    notes: {
      "plain-files": {
        text: "my-ideas.md gehört in den Projektordner, damit das Release-Skript die Datei lesen kann. Die Einkaufsliste darf in iCloud Drive bleiben.",
        when: "Heute, 09:41",
      },
      formatting: {
        text: "Formatieren kann man hier nichts, und das ist Absicht. Wer formatiert, verarbeitet die Information schon. RAMnotes ist für den Moment davor.",
        when: "Heute, 08:07",
      },
      scroll: {
        text: "Sie mögen keine Kurzbefehle? Kein Problem, scrollen Sie in der Menüleiste.",
        when: "Gestern, 18:52",
      },
      bookkeeping: {
        text: "Das Mühsame an einer Wissenssammlung ist die Buchhaltung, nicht das Lesen oder das Nachdenken.",
        when: "Gestern, 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "Was kostet RAMnotes?",
        answer: `Nichts. RAMnotes ist <a href="${site.githubUrl}" target="_blank" rel="noopener">Open Source</a> und kostenlos auf <a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a> zu haben. Demnächst kommt eine kostenpflichtige Version in den Mac App Store. Es ist dieselbe App. Mit dem Kauf können Sie Danke sagen und die Entwicklung unterstützen.`,
      },
      {
        question: "Warum muss ich auf einem neuen Mac meinen Ordner noch einmal wählen?",
        answer:
          "macOS fragt auf jedem Mac einzeln, ob eine App einen Ordner verwenden darf. Wenn Sie RAMnotes auf dem neuen Mac zum ersten Mal öffnen, wählen Sie den Ordner, in dem Ihre Notizen schon liegen. Dann sind alle wieder da. Falls Sie iCloud Drive verwenden, lassen Sie vorher alle Dateien fertig laden.",
      },
      {
        question: "Wo werden meine Notizen gespeichert?",
        answer:
          "Auf Ihrem Mac, in dem Ordner, den Sie beim ersten Start gewählt haben. In den Einstellungen können Sie ihn jederzeit ändern. RAMnotes lädt Ihre Notizen nie hoch. Neue Notizen sind .md-Dateien. Wenn Ihnen .txt lieber ist, wählen Sie unter „Einstellungen → Allgemein → Standardformat für neue Dateien“ die Option „Textdatei (.txt)“.",
      },
      {
        question: "Die App läuft, aber ich sehe meine Notizen nicht. Wo sind sie?",
        answer: `<p>Wahrscheinlich sind sie nur ausgeblendet. Drücken Sie <kbd>⌃#</kbd> (Control und Raute, auf US-Tastaturen <kbd>⌃\\</kbd>), um sie einzublenden, und noch einmal, um sie wieder auszublenden. Mit <kbd>⌃⌘#</kbd> sehen Sie Ihre Notizen zusammen mit der Notizliste. Sie können auch im Dock auf das RAMnotes-Symbol klicken oder in der Menüleiste auf das Symbol klicken und „Notizen anzeigen“ wählen.</p>
    <p>Haben Sie beide Symbole ausgeblendet, hilft der Kurzbefehl. Oder Sie öffnen RAMnotes noch einmal aus dem Ordner „Programme“.</p>
    <p>Es gibt auch eine Scrollgeste. Sie ist standardmäßig ausgeschaltet. Einschalten können Sie sie unter „Einstellungen → Fenster → Gesten in der Menüleiste“. Danach scrollen Sie in der Menüleiste (dem schmalen Streifen ganz oben am Bildschirm) nach oben oder unten, um Ihre Notizen einzublenden. Ist auch die zweite Option eingeschaltet, zeigt Scrollen nach links oder rechts zusätzlich die Notizliste. Sie brauchen dafür ein Trackpad oder eine Maus mit präzisem Scrollen.</p>
    <p>Sie haben einen Kurzbefehl geändert und wissen ihn nicht mehr? Öffnen Sie ein beliebiges RAMnotes-Fenster, drücken Sie <kbd>⌘,</kbd> und sehen Sie unter „Einstellungen → Fenster“ nach.</p>`,
      },
      {
        question: "Wie melde ich einen Fehler?",
        answer: `Über das Formular auf der <a href="/support">Supportseite</a> oder mit einem <a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">Issue auf GitHub</a>. Schreiben Sie mir, was Sie erwartet haben, was stattdessen passiert ist und wie sich der Fehler wiederholen lässt. Ihre Versionen von macOS und RAMnotes helfen mir sehr. Private Inhalte aus Ihren Notizen lassen Sie bitte weg.`,
      },
    ],
    more: 'Sie kommen nicht weiter? <a href="/help">Lesen Sie das ganze Handbuch</a> oder <a href="/support">schreiben Sie mir</a>.',
  },
  support: {
    title: "Support",
    description:
      "Stellen Sie eine Frage zu RAMnotes, melden Sie einen Fehler oder schlagen Sie eine Funktion vor.",
    heading: "Schreiben Sie mir",
    /** HTML. */
    intro:
      'Eine Frage, ein Fehler oder eine Idee? Ich freue mich über Ihre Nachricht. Wenn es schnell gehen soll, sehen Sie zuerst in den <a href="/#faq">häufigen Fragen</a> oder im <a href="/help">Handbuch</a> nach.',
    form: {
      title: "Nachricht senden",
      email: "E-Mail (erforderlich)",
      name: "Name (optional)",
      topic: "Thema",
      topics: {
        Bug: "Fehler",
        Question: "Frage",
        "Feature idea": "Idee für eine Funktion",
        Other: "Sonstiges",
      },
      versions: "Versionen von macOS und RAMnotes (optional)",
      message: "Nachricht (erforderlich)",
      messageHint:
        "Bei einem Fehler: Schreiben Sie mir, wie er sich wiederholen lässt. Private Inhalte aus Ihren Notizen lassen Sie bitte weg.",
      honeypot: "Dieses Feld leer lassen",
      /** HTML. */
      privacy:
        'Ihre Nachricht wird über Web3Forms gesendet. <a href="/privacy#support-form">Mehr zum Umgang mit Supportdaten</a>.',
      /** HTML. */
      unavailable: `Das Formular ist noch nicht verfügbar. Schreiben Sie an <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.`,
      send: "Nachricht senden",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable:
        "Das Formular ist noch nicht verfügbar. Bitte verwenden Sie die E-Mail-Adresse oben.",
      rejected: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal.",
      sendingButton: "Wird gesendet …",
      sending: "Ihre Nachricht wird gesendet …",
      sent: "Nachricht gesendet. Vielen Dank! Ich antworte per E-Mail. Ihr Text bleibt hier stehen, falls Sie ihn kopieren möchten.",
      failed: `Ihre Nachricht konnte nicht gesendet werden, aber Ihr Text ist noch da. Versuchen Sie es noch einmal oder schreiben Sie an ${site.contactEmail}.`,
      unconfirmed: `Ob Ihre Nachricht angekommen ist, ließ sich nicht feststellen. Ihr Text ist noch da. Prüfen Sie Ihre Verbindung und versuchen Sie es noch einmal oder schreiben Sie an ${site.contactEmail}.`,
    },
  },
  thanks: {
    title: "Vielen Dank",
    heading: "Ihre Nachricht wurde gesendet",
    text: "Danke, dass Sie mir geschrieben haben! Ich antworte an die E-Mail-Adresse, die Sie angegeben haben.",
    back: "Zurück zu RAMnotes →",
  },
  notFound: {
    title: "Notiz nicht gefunden",
    heading: "Diese Notiz gibt es nicht",
    text: "Vielleicht ist die Seite umgezogen, oder in der Adresse steckt ein Tippfehler.",
    home: "Startseite",
  },
};
