import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    croqueta churro buñuelo empanadilla magdalena rosquilla galleta tostada mermelada chocolate
    canela aceituna aguacate mandarina sandía cereza frambuesa arándano calabaza rábano garbanzo
    lenteja alcachofa berenjena pepinillo palomita cacahuete avellana castaña merengue flan
    turrón mazapán gazpacho sopa albóndiga guisante caramelo piruleta limonada horchata
    ornitorrinco murciélago erizo nutria pingüino morsa perezoso alpaca koala panda búho lechuza
    flamenco jirafa hámster mapache tejón ardilla ganso patito gatito cachorro tortuga pulpo medusa
    ajolote carpincho langosta pelícano luciérnaga saltamontes caracol renacuajo colibrí lagartija
    camaleón dinosaurio unicornio dragón gnomo mago astronauta robot
    paraguas chubasquero calcetín manopla bufanda pantufla sombrero botón mochila almohada cojín
    manta hamaca tetera cuchara cucharilla linterna farolillo globo canica peonza cometa brújula
    telescopio lápiz tiza cuaderno pegatina clip silbato bicicleta monopatín tobogán columpio
    acordeón ukelele bandurria pandereta maracas castañuela trombón cascabel tiovivo confeti
    chiringuito cabaña faro cohete postal piñata
    cachivache artilugio cacharro garabato jaleo jolgorio tejemaneje rompecabezas
    trabalenguas siesta sobremesa cosquillas abracadabra
    nube arcoíris charco brisa llovizna rocío chaparrón bellota piña girasol margarita cactus
    musgo seta caracola volcán glaciar galaxia satélite
    esponjoso mullido crujiente achuchable saltarín risueño dormilón gruñón tiquismiquis
    pizpireto dicharachero patidifuso zigzagueante chiquitín redondito calentito pecoso
    burbujeante centelleante majestuoso despeinado
`;

export const es: Messages = {
  skipToContent: "Ir al contenido",
  tagline: "Un pequeño rincón para lo que tienes en la cabeza.",
  header: { home: "Inicio de RAMnotes" },
  footer: {
    label: "Pie de página",
    credit: (year: number, author: string) => `Licencia MIT, ${year} • creado por ${author}`,
    compare: "Comparativa de apps de notas",
    help: "Ayuda",
    privacy: "Privacidad",
    support: "Soporte",
    language: "Idioma",
  },
  download: {
    github: "Descargar de GitHub",
    appStore: "Descarga en el Mac App Store:",
    comingSoon: "Próximamente",
  },
  article: {
    contents: "Contenido",
    updated: "Actualizado",
    draft: "Borrador. Este artículo aún puede cambiar.",
    comingSoon: "Próximamente. Todavía estoy escribiendo este artículo.",
  },
  tones: {
    none: "Sin color",
    gray: "Gris",
    blue: "Azul",
    green: "Verde",
    yellow: "Amarillo",
    red: "Rojo",
    purple: "Morado",
  },
  home: {
    title: "Notas rápidas para Mac, a un atajo de distancia",
    description:
      "Notas rápidas para Mac que aparecen y se ocultan con un atajo. Dale un color a cada una y guárdala como archivo Markdown o de texto en cualquier carpeta.",
    eyebrow: "RAM para tu cerebro",
    headline: "Las notas que necesitas ya, en una app diminuta para Mac.",
    lead: "Pulsa un atajo y aparecen tus notas. Púlsalo otra vez y se ocultan. Dale a cada nota su propio color y guárdala como un simple archivo Markdown o de texto en la carpeta que quieras.",
    requirements: "Chip de Apple · macOS 27+",
    languages: "RAMnotes habla:",
    readArticle: "Leer el artículo",
    aboutArticle: {
      title: "RAM y notas",
      text: "Por qué hice esta app y cómo la uso.",
    },
    comparisonArticle: {
      title: "12 apps de notas para Mac",
      text: "Qué hace mejor cada una y cuándo te conviene otra en lugar de la mía.",
    },
    tour: "Así es la\u00a0nota",
    list: "Así es la\u00a0lista",
    files: {
      eyebrow: "SON TUYAS",
      title: "Tus notas son archivos, sin más",
      text: "Cada nota es un archivo normal y corriente en tu Mac, así que puedes abrirlo con cualquier app. No necesitas cuenta y RAMnotes nunca sube nada a internet. ¿Quieres tener tus notas en otros dispositivos? Pon la carpeta en iCloud Drive o en otro servicio de sincronización. Si un archivo cambia en el disco, la nota se actualiza al momento.",
    },
    ai: {
      eyebrow: "SE LLEVA BIEN CON LA IA",
      title: "Comparte una nota con tus herramientas de IA",
      text: "Guarda una nota como agent-inbox.md en la carpeta de tu proyecto y ve apuntando tareas según surjan. Indica a Claude, ChatGPT u otra herramienta de IA dónde está el archivo para que lea tus tareas y escriba en la misma nota. RAMnotes no tiene IA integrada, así que tú decides qué archivo lee cada herramienta.",
    },
    faq: "Preguntas frecuentes",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "Primera nota",
    second: "Segunda nota",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "Pruébalo",
    callouts: {
      tint: "Colorear la nota",
      size: "Tamaño de letra",
      list: "Mostrar la lista de notas",
      new: "Nueva nota",
      trash: "Trasladar a la Papelera",
    },
    tint: "Tono de fondo",
    decrease: "Reducir tamaño de letra",
    increase: "Aumentar tamaño de letra",
    title: "Más RAM para tu cerebro",
    write: {
      title: "ESCRIBE AL MOMENTO",
      text: "Pulsa ⌃Ç y vuelves a la última nota que usaste, con el cursor listo para escribir. ¿Prefieres los gestos? Desplázate sobre la barra de menús. Y con Esc se oculta todo.",
    },
    find: {
      title: "ENCUÉNTRALAS DE UN VISTAZO",
      text: "Dale a cada nota su color y su tamaño de letra, como a los pósits de tu escritorio. El proyecto A en verde, los apuntes de clase en azul y lo urgente, ENORME.",
    },
    open: {
      title: "ABRE ENLACES CON UN CLIC",
      /** A sample link sits between these two strings. */
      beforeLink:
        "Los enlaces funcionan como en un editor de código. Mantén pulsada la tecla ⌘, pon el puntero sobre",
      afterLink: " y haz clic para abrirlo.",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "Lista de notas",
    search: "Buscar notas",
    create: "Nueva nota",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 notas · 1 seleccionada",
    defaultFolder: "Carpeta predeterminada",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `Tono de fondo: ${tone}`,
    sortLabel: "Ordenar notas",
    sorts: {
      "updated-desc": "Actualizadas recientemente",
      "updated-asc": "Actualización más antigua primero",
      "created-desc": "Creadas recientemente",
      "created-asc": "Creación más antigua primero",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "Menú de la nota",
      open: "Abrir",
      showInFinder: "Mostrar en Finder",
      move: "Trasladar a…",
      trash: "Trasladar a la Papelera…",
    },
    callouts: {
      "custom-folder": "Nota en otra carpeta",
      "default-folder": "Nota en la carpeta predeterminada",
      tint: "Un color para cada nota",
      move: "Traslada una nota cuando quieras",
    },
    notes: {
      "plain-files": {
        text: "Guardar my-ideas.md en la carpeta del proyecto para que el script de publicación pueda leerlo. La lista de la compra puede quedarse en iCloud Drive.",
        when: "hoy, 9:41",
      },
      formatting: {
        text: "No hay herramientas de formato, y es a propósito. En cuanto te pones a dar formato, ya estás procesando la información, y RAMnotes es para el momento anterior.",
        when: "hoy, 8:07",
      },
      scroll: {
        text: "¿No te gustan los atajos? No pasa nada: desplázate sobre la barra de menús.",
        when: "ayer, 18:52",
      },
      bookkeeping: {
        text: "Lo pesado de mantener una base de conocimientos es el papeleo, no leer ni pensar.",
        when: "ayer, 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "¿Cuánto cuesta RAMnotes?",
        answer: `Nada. RAMnotes es <a href="${site.githubUrl}" target="_blank" rel="noopener">de código abierto</a> y gratis en <a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a>. Pronto habrá una versión de pago en el Mac App Store. Es la misma app; comprarla es solo una forma de dar las gracias y apoyar el desarrollo.`,
      },
      {
        question: "¿Por qué tengo que volver a elegir mi carpeta en un Mac nuevo?",
        answer:
          "macOS pide permiso para usar una carpeta en cada Mac por separado. Cuando abras RAMnotes por primera vez en el Mac nuevo, elige la carpeta donde ya tienes tus notas y ahí estarán todas. Si usas iCloud Drive, espera antes a que terminen de descargarse los archivos.",
      },
      {
        question: "¿Dónde se guardan mis notas?",
        answer:
          "En tu Mac, en la carpeta que elegiste al abrir la app por primera vez. Puedes cambiarla cuando quieras en Ajustes, y RAMnotes nunca sube tus notas a internet. Las notas nuevas son archivos .md; si prefieres .txt, elige «Texto (.txt)» en Ajustes → General → Formato predeterminado de archivo nuevo.",
      },
      {
        question: "La app está abierta, pero no veo mis notas. ¿Dónde están?",
        answer: `<p>Lo más probable es que solo estén ocultas. Pulsa <kbd>⌃Ç</kbd> (Control y Ç) para mostrarlas y vuelve a pulsarlo para ocultarlas. En los teclados de EE. UU. es <kbd>⌃\\</kbd> (Control y barra invertida). Para ver tus notas junto con la lista de notas, pulsa <kbd>⌃⌘Ç</kbd>. También puedes hacer clic en el icono de RAMnotes en el Dock, o en el de la barra de menús y elegir «Mostrar notas».</p>
    <p>Si ocultaste los dos iconos, usa el atajo o vuelve a abrir RAMnotes desde la carpeta Aplicaciones.</p>
    <p>También hay un gesto de desplazamiento. Viene desactivado, así que actívalo en Ajustes → Ventanas → Gestos de la barra de menús. Después, desplázate hacia arriba o hacia abajo sobre la barra de menús (la franja estrecha de la parte superior de la pantalla) para mostrar tus notas. Si activas la segunda opción, desplázate a la izquierda o a la derecha para mostrar también la lista de notas. Necesitas un trackpad o un ratón con desplazamiento suave.</p>
    <p>¿Cambiaste un atajo y no te acuerdas? Abre cualquier ventana de RAMnotes, pulsa <kbd>⌘,</kbd> y míralo en Ajustes → Ventanas.</p>`,
      },
      {
        question: "¿Cómo informo de un error?",
        answer: `Usa el formulario de la <a href="/support">página de soporte</a> o <a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">abre una incidencia en GitHub</a>. Cuéntame qué esperabas, qué pasó en realidad y cómo puedo reproducirlo. Ayuda mucho saber qué versiones de macOS y de RAMnotes usas. Por favor, no incluyas nada privado de tus notas.`,
      },
    ],
    more: '¿Sigues con dudas? <a href="/help">Lee el manual completo</a> o <a href="/support">escríbeme</a>.',
  },
  support: {
    title: "Soporte",
    description: "Haz una pregunta sobre RAMnotes, informa de un error o propón una función.",
    heading: "Escríbeme",
    /** HTML. */
    intro:
      '¿Tienes una pregunta o una idea, o has encontrado un error? Cuéntamelo. Si quieres una respuesta rápida, mira antes las <a href="/#faq">preguntas frecuentes</a> o <a href="/help">el manual completo</a>.',
    form: {
      title: "Envía un mensaje",
      email: "Correo electrónico (obligatorio)",
      name: "Nombre (opcional)",
      topic: "Tema",
      topics: {
        Bug: "Error",
        Question: "Pregunta",
        "Feature idea": "Idea para una función",
        Other: "Otro",
      },
      versions: "Versiones de macOS y RAMnotes (opcional)",
      message: "Mensaje (obligatorio)",
      messageHint:
        "Si es un error, cuéntame cómo reproducirlo. Por favor, no incluyas nada privado de tus notas.",
      honeypot: "Deja este campo vacío",
      /** HTML. */
      privacy:
        'Tu mensaje se envía a través de Web3Forms. <a href="/privacy#support-form">Cómo se tratan los datos de soporte</a>.',
      /** HTML. */
      unavailable: `El formulario aún no está disponible. Escribe a <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.`,
      send: "Enviar mensaje",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable:
        "El formulario aún no está disponible. Por favor, usa la dirección de correo que aparece arriba.",
      rejected: "No se ha podido enviar tu mensaje. Por favor, vuelve a intentarlo.",
      sendingButton: "Enviando…",
      sending: "Enviando tu mensaje…",
      sent: "Mensaje enviado. ¡Gracias! Te responderé por correo electrónico. Tu texto se queda aquí por si quieres guardar una copia.",
      failed: `No se ha podido enviar tu mensaje, pero el texto sigue aquí. Vuelve a intentarlo o escribe a ${site.contactEmail}.`,
      unconfirmed: `No he podido confirmar que el mensaje haya llegado, pero el texto sigue aquí. Comprueba tu conexión y vuelve a intentarlo, o escribe a ${site.contactEmail}.`,
    },
  },
  thanks: {
    title: "Gracias",
    heading: "Tu mensaje se ha enviado",
    text: "¡Gracias por escribir! Te responderé a la dirección de correo que has indicado.",
    back: "Volver a RAMnotes →",
  },
  notFound: {
    title: "Nota no encontrada",
    heading: "Esta nota no existe",
    text: "Puede que la página haya cambiado de sitio o que haya una errata en la dirección.",
    home: "Inicio",
  },
};
