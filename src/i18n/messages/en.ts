import { site } from "../../site.config";

const words = `
    pancake waffle biscuit cupcake pretzel noodle dumpling croissant bagel popcorn marshmallow
    pickle avocado lemon mango blueberry pumpkin turnip radish potato toast honey cocoa cinnamon
    porridge pudding sprinkles lollipop gingerbread meringue teacake macaron otter penguin
    hedgehog walrus platypus llama alpaca sloth puffin koala panda owl narwhal flamingo giraffe
    hamster raccoon badger squirrel goose duckling kitten puppy tortoise octopus jellyfish
    seahorse axolotl capybara lobster chipmunk pelican teapot kettle umbrella mitten sock slipper
    scarf teacup lantern kite balloon button pebble marble compass telescope notebook pencil
    crayon paperclip spoon whistle bicycle hammock sweater beanie backpack pillow blanket doorknob
    accordion ukulele kazoo trombone banjo pajamas picnic carousel confetti sandcastle treehouse
    lighthouse rocket robot teaspoon postcard cloud rainbow puddle breeze snowflake acorn pinecone
    meadow comet moonbeam sunflower daisy tulip cactus mushroom seashell volcano glacier island
    galaxy drizzle dewdrop firefly pond gadget gizmo jamboree kerfuffle hullabaloo shenanigans
    whatnot thingamajig doohickey dinosaur wizard astronaut unicorn dragon gnome fuzzy fluffy
    sleepy breezy cozy snug bouncy wobbly squishy sparkly shiny tiny giant jolly cheerful sunny
    gentle curious clever brave quirky zany wiggly crunchy crispy toasty frosty misty dreamy silly
    goofy peppy plucky nimble dapper fancy humble mellow merry nifty snazzy spiffy zippy chirpy
    dizzy grumpy lumpy mighty peculiar polite rosy speckled spotted striped velvety whimsical wise
    witty zesty glittery bubbly giddy lucky lively cuddly puffy crinkly tidy rumpled golden
    lavender minty marvelous
`;

export const en = {
  skipToContent: "Skip to content",
  tagline: "A little space for what's on your mind.",
  header: { home: "RAMnotes home" },
  footer: {
    label: "Footer",
    credit: (year: number, author: string) => `MIT License, ${year} • built by ${author}`,
    compare: "Compare notes apps",
    help: "Help",
    privacy: "Privacy",
    support: "Support",
    language: "Language",
  },
  download: {
    github: "Download from GitHub",
    appStore: "Mac App Store download:",
    comingSoon: "Coming soon",
  },
  article: {
    contents: "Contents",
    updated: "Updated",
    draft: "Draft. This article may still change.",
    comingSoon: "Coming soon. This article is still being written.",
  },
  tones: {
    none: "No color",
    gray: "Gray",
    blue: "Blue",
    green: "Green",
    yellow: "Yellow",
    red: "Red",
    purple: "Purple",
  },
  home: {
    title: "Quick notes for Mac, one shortcut away",
    description:
      "Quick notes for Mac. One shortcut shows or hides them. Give each note a color and keep it as a Markdown or text file in any folder.",
    eyebrow: "RAM for your brain",
    headline: "A tiny Mac app for the notes you need right now.",
    lead: "Press one shortcut and your notes appear. Press it again and they hide. Give each note its own color and keep it as a plain Markdown or text file in any folder.",
    requirements: "Apple Silicon · macOS 27+",
    languages: "RAMnotes speaks:",
    readArticle: "Read the article",
    aboutArticle: {
      title: "RAM and notes",
      text: "Why I built this app, and how I use it.",
    },
    comparisonArticle: {
      title: "12 Mac notes apps",
      text: "What each one does best, and when to pick another app over mine.",
    },
    tour: "Meet the\u00a0note",
    list: "Meet the\u00a0list",
    files: {
      eyebrow: "YOURS TO KEEP",
      title: "Your notes are just files",
      text: "Every note is an ordinary file on your Mac, so any app can open it. No account needed, and RAMnotes never uploads a thing. Want your notes on other devices? Put the folder in iCloud Drive or another sync service. When a file changes on disk, the note updates right away.",
    },
    ai: {
      eyebrow: "WORKS WITH AI",
      title: "Share a note with your AI tools",
      text: "Save a note as agent-inbox.md in your project folder and drop in tasks as they come up. Point Claude, ChatGPT, or another AI tool at the file to read your tasks and write back into the same note. RAMnotes has no built-in AI, so you choose which tool reads which file.",
    },
    faq: "FAQ",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "First note",
    second: "Second note",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "Try it",
    callouts: {
      tint: "Tint the note",
      size: "Text size",
      list: "Show the note list",
      new: "New note",
      trash: "Move to Trash",
    },
    tint: "Background tint",
    decrease: "Decrease font size",
    increase: "Increase font size",
    title: "A RAM upgrade for your brain",
    write: {
      title: "FAST TO WRITE",
      text: "Press ⌃\\ and you're back in the last note you used, ready to type. Prefer gestures? Scroll over the menu bar instead. Press Esc to hide everything.",
    },
    find: {
      title: "EASY TO FIND",
      text: "Give each note its own color and text size, like sticky notes on your desk. Project A is green, study notes are blue, and the urgent one is HUGE.",
    },
    open: {
      title: "QUICK TO OPEN",
      /** A sample link sits between these two strings. */
      beforeLink: "Links work like they do in a code editor. Hold ⌘, point at",
      afterLink: ", and click to open it.",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "Note list",
    search: "Search notes",
    create: "New Note",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 notes · 1 selected",
    defaultFolder: "Default folder",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `${tone} tint`,
    sortLabel: "Sort notes",
    sorts: {
      "updated-desc": "Recently updated",
      "updated-asc": "Oldest updated first",
      "created-desc": "Recently created",
      "created-asc": "Oldest created first",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "Note menu",
      open: "Open",
      showInFinder: "Show in Finder",
      move: "Move To…",
      trash: "Move to Trash…",
    },
    callouts: {
      "custom-folder": "Note in a custom folder",
      "default-folder": "Note in the default folder",
      tint: "A color for each note",
      move: "Move a note any time",
    },
    notes: {
      "plain-files": {
        text: "Keep my-ideas.md in the project folder so the release script can read it. My shopping list can stay in iCloud Drive.",
        when: "Today at 9:41 AM",
      },
      formatting: {
        text: "There are no formatting tools, and that's on purpose. Once you start formatting, you're already processing the information, and RAMnotes is for the moment before that.",
        when: "Today at 8:07 AM",
      },
      scroll: {
        text: "Don't like shortcuts? No problem, scroll over the menu bar.",
        when: "Yesterday at 6:52 PM",
      },
      bookkeeping: {
        text: "The tedious part of maintaining a knowledge base is the bookkeeping, not the reading or the thinking.",
        when: "Yesterday at 11:18 AM",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "How much does RAMnotes cost?",
        answer: `Nothing. RAMnotes is <a href="${site.githubUrl}" target="_blank" rel="noopener">open source</a> and free on <a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a>. A paid Mac App Store version is coming soon. It's the same app, just a way to say thanks and support development.`,
      },
      {
        question: "Why do I have to choose my folder again on a new Mac?",
        answer:
          "macOS asks for permission to use a folder on each Mac separately. When you first open RAMnotes on the new Mac, choose the folder that already has your notes, and they'll all be there. If you use iCloud Drive, let the files finish downloading first.",
      },
      {
        question: "Where are my notes stored?",
        answer:
          "On your Mac, in the folder you chose on first launch. You can change it anytime in Settings, and RAMnotes never uploads your notes. New notes are .md files; if you prefer .txt, choose Text in Settings → General → Default new file format.",
      },
      {
        question: "The app is running, but I can't see my notes. Where are they?",
        answer: `<p>They're probably just hidden. Press <kbd>⌃\\</kbd> (Control and Backslash) to show them, and press it again to hide them. To see your notes together with the note list, press <kbd>⌃⌘\\</kbd>. You can also click the RAMnotes icon in the Dock, or click the menu bar icon and choose Show Notes.</p>
    <p>If you hid both icons, use the shortcut or open RAMnotes again from your Applications folder.</p>
    <p>There's a scroll gesture too. It's off by default, so turn it on in Settings → Windows → Menu Bar Gestures. Then scroll up or down over the menu bar (the thin strip at the top of your screen) to show your notes. With the second option on, scroll left or right to show the note list too. You need a trackpad or a mouse with smooth scrolling.</p>
    <p>Changed a shortcut and forgot it? Open any RAMnotes window, press <kbd>⌘,</kbd>, and look in Settings → Windows.</p>`,
      },
      {
        question: "How do I report a bug?",
        answer: `Use the form on the <a href="/support">support page</a> or <a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">open an issue on GitHub</a>. Tell me what you expected, what happened instead, and how to make it happen again. Your macOS and RAMnotes versions help a lot. Please leave out anything private from your notes.`,
      },
    ],
    more: 'Still stuck? <a href="/help">Read the full manual</a> or <a href="/support">write to me</a>.',
  },
  support: {
    title: "Support",
    description: "Ask a question about RAMnotes, report a bug, or suggest a feature.",
    heading: "Get in touch",
    /** HTML. */
    intro:
      'Got a question, a bug, or an idea? I\'d like to hear it. For a quick answer, try the <a href="/#faq">FAQ</a> or <a href="/help">the full manual</a> first.',
    form: {
      title: "Send a message",
      email: "Email (required)",
      name: "Name (optional)",
      topic: "Topic",
      topics: {
        Bug: "Bug",
        Question: "Question",
        "Feature idea": "Feature idea",
        Other: "Other",
      },
      versions: "macOS and RAMnotes versions (optional)",
      message: "Message (required)",
      messageHint:
        "For a bug, tell me how to make it happen again. Please leave out anything private from your notes.",
      honeypot: "Leave this field empty",
      /** HTML. */
      privacy:
        'Your message goes through Web3Forms. <a href="/privacy#support-form">How support data is handled</a>.',
      /** HTML. */
      unavailable: `The form is not available yet. Email <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.`,
      send: "Send message",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable: "The form is not available yet. Please use the email address above.",
      rejected: "Your message could not be sent. Please try again.",
      sendingButton: "Sending…",
      sending: "Sending your message…",
      sent: "Message sent. Thank you! I'll reply by email. Your text stays here in case you want a copy.",
      failed: `Couldn't send your message, but your text is still here. Try again or email ${site.contactEmail}.`,
      unconfirmed: `I couldn't confirm delivery, but your text is still here. Check your connection and try again, or email ${site.contactEmail}.`,
    },
  },
  thanks: {
    title: "Thank you",
    heading: "Your message has been sent",
    text: "Thanks for writing! I'll reply to the email address you gave.",
    back: "Back to RAMnotes →",
  },
  notFound: {
    title: "Note not found",
    heading: "This note doesn't exist",
    text: "The page may have moved, or there may be a typo in the address.",
    home: "Home",
  },
};

/** A translation has the same shape as the English messages. */
export type Messages = typeof en;
