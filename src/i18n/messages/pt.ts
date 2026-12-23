import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    brigadeiro beijinho paçoca tapioca pamonha cocada quindim goiabada rapadura canjica curau
    bolinho churros biscoito bolacha cafezinho guaraná pipoca farofa moqueca panqueca pudim
    jabuticaba caju pitanga maracujá cupuaçu abacaxi abacate melancia carambola jaca quiabo chuchu
    abobrinha beterraba capivara tamanduá tatu quati preguiça jabuti tucano arara papagaio lambari
    caranguejo polvo joaninha vaga-lume borboleta libélula grilo sapo pinguim coruja ouriço
    ornitorrinco axolote lhama esquilo hipopótamo girafa marreco bezerro cuíca pandeiro berimbau
    cavaquinho sanfona chocalho ioiô peteca pipa pião bambolê balão rede chinelo touca cachecol
    pijama sombrinha lamparina bule chaleira xícara colherinha almofada travesseiro cobertor
    maçaneta carretel botão clipe giz lápis apontador caderno bússola luneta foguete robô nuvem
    garoa brisa neblina orvalho poça cachoeira duna vulcão cometa luar girassol margarida cacto
    cogumelo bromélia ipê concha dinossauro dragão astronauta mago saci curupira duende geringonça
    bugiganga traquitana treco cacareco balangandã trambolho muvuca fuzuê furdunço cafuné xodó
    chamego cambalhota gambiarra cócegas soneca faísca fofo macio dengoso sapeca serelepe faceiro
    ranzinza molenga tagarela cintilante crocante quentinho cremoso saltitante desengonçado esperto
    felpudo listrado geladinho estrelado ensolarado trapalhão supimpa batuta jeitoso espevitado
    risonho gigante pequenino
`;

export const pt: Messages = {
  skipToContent: "Ir para o conteúdo",
  tagline: "Um cantinho para o que está na sua cabeça.",
  header: { home: "Página inicial do RAMnotes" },
  footer: {
    label: "Rodapé",
    credit: (year: number, author: string) => `Licença MIT, ${year} • feito por ${author}`,
    compare: "Comparar apps de notas",
    help: "Ajuda",
    privacy: "Privacidade",
    support: "Suporte",
    language: "Idioma",
  },
  download: {
    github: "Baixar no GitHub",
    appStore: "Download na Mac App Store:",
    comingSoon: "Em breve",
  },
  article: {
    contents: "Nesta página",
    updated: "Atualizado em",
    draft: "Rascunho. Este artigo ainda pode mudar.",
    comingSoon: "Em breve. Este artigo ainda está sendo escrito.",
  },
  tones: {
    none: "Sem cor",
    gray: "Cinza",
    blue: "Azul",
    green: "Verde",
    yellow: "Amarelo",
    red: "Vermelho",
    purple: "Roxo",
  },
  home: {
    title: "Notas rápidas para Mac com um só atalho",
    description:
      "Notas rápidas para Mac. Um atalho mostra ou oculta as notas. Dê uma cor a cada nota e salve em Markdown ou texto, na pasta que quiser.",
    eyebrow: "Memória RAM para o seu cérebro",
    headline: "Um app minúsculo de Mac para as notas de agora.",
    lead: "Pressione um atalho e suas notas aparecem. Pressione de novo para ocultá-las. Cada nota pode ter sua própria cor e fica em um arquivo comum, Markdown ou texto, em qualquer pasta.",
    requirements: "Apple Silicon · macOS 27+",
    languages: "O RAMnotes fala:",
    readArticle: "Ler o artigo",
    aboutArticle: {
      title: "RAM e notas",
      text: "Por que criei este app e como eu uso.",
    },
    comparisonArticle: {
      title: "12 apps de notas para Mac",
      text: "O ponto forte de cada um e quando vale mais a pena usar outro em vez do meu.",
    },
    tour: "Conheça a\u00a0nota",
    list: "Conheça a\u00a0lista",
    files: {
      eyebrow: "SUAS DE VERDADE",
      title: "Suas notas são só arquivos",
      text: "Cada nota é um arquivo comum no seu Mac, por isso qualquer app consegue abrir. Você não precisa criar conta, e o RAMnotes nunca faz upload de nada. Quer as notas em outros aparelhos? Coloque a pasta no iCloud Drive ou em outro serviço de sincronização. Quando um arquivo muda no disco, a nota é atualizada na hora.",
    },
    ai: {
      eyebrow: "FUNCIONA COM IA",
      title: "Compartilhe uma nota com suas ferramentas de IA",
      text: "Salve uma nota como agent-inbox.md na pasta do projeto e vá anotando as tarefas que surgirem. Indique o arquivo ao Claude, ao ChatGPT ou a outra ferramenta de IA para ela ler suas tarefas e escrever de volta na mesma nota. O RAMnotes não tem IA embutida: é você quem escolhe qual ferramenta lê qual arquivo.",
    },
    faq: "Perguntas frequentes",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "Primeira nota",
    second: "Segunda nota",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "Experimente",
    callouts: {
      tint: "Colorir a nota",
      size: "Tamanho do texto",
      list: "Mostrar a lista",
      new: "Nova nota",
      trash: "Mover para o Lixo",
    },
    tint: "Tonalidade do fundo",
    decrease: "Diminuir tamanho da fonte",
    increase: "Aumentar tamanho da fonte",
    title: "Mais RAM para o cérebro",
    write: {
      title: "PARA ESCREVER RÁPIDO",
      text: "Pressione ⌃\\ e você volta à última nota que usou. É só digitar. Prefere gestos? Role sobre a barra de menus. Para ocultar tudo, pressione Esc.",
    },
    find: {
      title: "PARA ACHAR FÁCIL",
      text: "Dê a cada nota uma cor e um tamanho de texto, como nas notas adesivas da sua mesa. A do Projeto A é verde, as de estudo são azuis e a urgente é ENORME.",
    },
    open: {
      title: "PARA ABRIR NUM CLIQUE",
      /** A sample link sits between these two strings. */
      beforeLink: "Os links funcionam como em um editor de código. Segure ⌘, aponte para",
      afterLink: " e clique para abrir.",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "Lista de notas",
    search: "Buscar notas",
    create: "Nova Nota",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 notas · 1 selecionada",
    defaultFolder: "Pasta padrão",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `Tonalidade do fundo: ${tone}`,
    sortLabel: "Ordenar notas",
    sorts: {
      "updated-desc": "Atualizadas recentemente",
      "updated-asc": "Atualizadas há mais tempo primeiro",
      "created-desc": "Criadas recentemente",
      "created-asc": "Criadas há mais tempo primeiro",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "Menu da nota",
      open: "Abrir",
      showInFinder: "Mostrar no Finder",
      move: "Mover Para…",
      trash: "Mover para o Lixo…",
    },
    callouts: {
      "custom-folder": "Nota em outra pasta",
      "default-folder": "Nota na pasta padrão",
      tint: "Uma cor para cada nota",
      move: "Mova a nota quando quiser",
    },
    notes: {
      "plain-files": {
        text: "Deixar o my-ideas.md na pasta do projeto para o script de release conseguir ler. A lista de compras pode ficar no iCloud Drive.",
        when: "Hoje, 09:41",
      },
      formatting: {
        text: "Não há ferramentas de formatação, e isso é de propósito. Quem começa a formatar já está processando a informação, e o RAMnotes é para o momento que vem antes.",
        when: "Hoje, 08:07",
      },
      scroll: {
        text: "Não gosta de atalhos? Sem problema, role sobre a barra de menus.",
        when: "Ontem, 18:52",
      },
      bookkeeping: {
        text: "A parte chata de cuidar de uma base de conhecimento é manter tudo em ordem, não ler nem pensar.",
        when: "Ontem, 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "Quanto custa o RAMnotes?",
        answer: `Nada. O RAMnotes é <a href="${site.githubUrl}" target="_blank" rel="noopener">de código aberto</a> e gratuito no <a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a>. Em breve haverá uma versão paga na Mac App Store. É o mesmo app: comprar é só um jeito de agradecer e apoiar o desenvolvimento.`,
      },
      {
        question: "Por que preciso escolher a pasta novamente em um Mac novo?",
        answer:
          "O macOS pede permissão para usar uma pasta em cada Mac separadamente. Quando abrir o RAMnotes pela primeira vez no Mac novo, escolha a pasta em que suas notas já estão, e todas vão aparecer. Se você usa o iCloud Drive, espere os arquivos terminarem de baixar primeiro.",
      },
      {
        question: "Onde ficam as minhas notas?",
        answer:
          "No seu Mac, na pasta que você escolheu ao abrir o app pela primeira vez. Dá para trocar de pasta quando quiser em Ajustes, e o RAMnotes nunca faz upload das suas notas. As novas notas são arquivos .md. Se preferir .txt, escolha Texto em Ajustes → Geral → Formato padrão dos novos arquivos.",
      },
      {
        question: "O app está aberto, mas não vejo minhas notas. Onde elas estão?",
        answer: `<p>Provavelmente só estão ocultas. Pressione <kbd>⌃\\</kbd> (Control e Barra Invertida) para mostrar as notas e pressione de novo para ocultar. Para ver as notas junto com a lista, pressione <kbd>⌃⌘\\</kbd>. Você também pode clicar no ícone do RAMnotes no Dock, ou clicar no ícone da barra de menus e escolher Mostrar Notas.</p>
    <p>Se você ocultou os dois ícones, use o atalho ou abra o RAMnotes de novo na pasta Aplicativos.</p>
    <p>Também existe um gesto de rolagem. Ele vem desativado: ative em Ajustes → Janelas → Gestos da Barra de Menus. Depois, role para cima ou para baixo sobre a barra de menus (a faixa fina no alto da tela) para mostrar as notas. Com a segunda opção ativada, role para a esquerda ou para a direita para mostrar também a lista de notas. Você precisa de um trackpad ou de um mouse com rolagem suave.</p>
    <p>Mudou um atalho e esqueceu qual era? Abra qualquer janela do RAMnotes, pressione <kbd>⌘,</kbd> e veja em Ajustes → Janelas.</p>`,
      },
      {
        question: "Como relato um bug?",
        answer: `Use o formulário da <a href="/support">página de suporte</a> ou <a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">abra uma issue no GitHub</a>. Conte o que você esperava, o que aconteceu e como fazer o problema se repetir. As versões do macOS e do RAMnotes ajudam muito. Por favor, não inclua nada particular das suas notas.`,
      },
    ],
    more: 'Ainda com dúvidas? <a href="/help">Leia o manual completo</a> ou <a href="/support">escreva para mim</a>.',
  },
  support: {
    title: "Suporte",
    description: "Tire uma dúvida sobre o RAMnotes, relate um bug ou sugira um recurso.",
    heading: "Fale comigo",
    /** HTML. */
    intro:
      'Tem uma dúvida, um bug ou uma ideia? Pode me contar. Para uma resposta rápida, veja antes as <a href="/#faq">perguntas frequentes</a> ou <a href="/help">o manual completo</a>.',
    form: {
      title: "Envie uma mensagem",
      email: "E-mail (obrigatório)",
      name: "Nome (opcional)",
      topic: "Assunto",
      topics: {
        Bug: "Bug",
        Question: "Dúvida",
        "Feature idea": "Ideia de recurso",
        Other: "Outro",
      },
      versions: "Versões do macOS e do RAMnotes (opcional)",
      message: "Mensagem (obrigatória)",
      messageHint:
        "Se for um bug, conte como fazer o problema se repetir. Por favor, não inclua nada particular das suas notas.",
      honeypot: "Deixe este campo vazio",
      /** HTML. */
      privacy:
        'Sua mensagem é enviada pelo Web3Forms. <a href="/privacy#support-form">Como os dados do suporte são tratados</a>.',
      /** HTML. */
      unavailable: `O formulário ainda não está disponível. Escreva para <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.`,
      send: "Enviar mensagem",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable:
        "O formulário ainda não está disponível. Por favor, use o endereço de e-mail acima.",
      rejected: "Não foi possível enviar sua mensagem. Por favor, tente de novo.",
      sendingButton: "Enviando…",
      sending: "Enviando sua mensagem…",
      sent: "Mensagem enviada. Obrigado! Vou responder por e-mail. O texto continua aqui, caso você queira uma cópia.",
      failed: `Não foi possível enviar sua mensagem, mas o texto continua aqui. Tente de novo ou escreva para ${site.contactEmail}.`,
      unconfirmed: `Não consegui confirmar que a mensagem chegou, mas o texto continua aqui. Verifique sua conexão e tente de novo, ou escreva para ${site.contactEmail}.`,
    },
  },
  thanks: {
    title: "Obrigado",
    heading: "Sua mensagem foi enviada",
    text: "Obrigado por escrever! Vou responder no e-mail que você informou.",
    back: "Voltar ao RAMnotes →",
  },
  notFound: {
    title: "Nota não encontrada",
    heading: "Esta nota não existe",
    text: "A página pode ter mudado de lugar, ou pode haver um erro de digitação no endereço.",
    home: "Página inicial",
  },
};
