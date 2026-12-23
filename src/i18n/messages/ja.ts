import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    おにぎり たい焼き 肉まん だんご どら焼き わらび餅 大福 メロンパン コロッケ たこ焼き
    プリン ラムネ 金平糖 せんべい ようかん かき氷 りんご飴 綿あめ 焼きいも 甘酒 おでん ちくわ
    はんぺん こんにゃく 梅干し たくあん なめこ しいたけ れんこん かぼちゃ とうもろこし 枝豆
    みかん 柿 すいか ゆず 柴犬 三毛猫 たぬき きつね ペンギン カピバラ アルパカ コアラ ラッコ
    ハリネズミ モモンガ レッサーパンダ ナマケモノ カワウソ ふくろう ひよこ すずめ シマエナガ
    文鳥 あひる カモノハシ うさぎ りす ハムスター こぐま 子ヤギ クラゲ タコ ダイオウイカ
    チンアナゴ マンボウ ウーパールーパー 金魚 めだか カメ カエル カタツムリ てんとう虫 ほたる
    どんぐり まつぼっくり たんぽぽ ひまわり 朝顔 サボテン クローバー 苔 流れ星 三日月 満月
    オーロラ 虹 入道雲 夕焼け 木漏れ日 そよ風 粉雪 雪だるま つらら 水たまり しゃぼん玉 風鈴
    花火 こけし だるま けん玉 ヨーヨー 折り紙 紙ひこうき 竹とんぼ 凧 こたつ 座布団 湯たんぽ
    手ぬぐい 風呂敷 ちゃぶ台 やかん 急須 湯のみ しゃもじ 毛糸 くつした 長ぐつ 麦わら帽子 望遠鏡
    方位磁石 虫めがね 気球 観覧車 灯台 秘密基地 縁側 銭湯 縁日 ロボット 恐竜 忍者 河童 天狗
    座敷わらし ドラゴン 宇宙人 木琴 カスタネット もふもふ ふわふわ ぷにぷに もちもち ぽかぽか
    きらきら ころころ ぷかぷか のんびり うとうと わくわく にこにこ ほくほく さくさく つやつや
    くるくる ぴょんぴょん よちよち ぽよぽよ しゅわしゅわ うきうき
`;

export const ja: Messages = {
  skipToContent: "本文へスキップ",
  tagline: "頭に浮かんだことを、ちょっと置いておく場所。",
  header: { home: "RAMnotesのホーム" },
  footer: {
    label: "フッター",
    credit: (year: number, author: string) => `MITライセンス、${year}年 • 開発：${author}`,
    compare: "メモアプリの比較",
    help: "ヘルプ",
    privacy: "プライバシー",
    support: "サポート",
    language: "言語",
  },
  download: {
    github: "GitHubからダウンロード",
    appStore: "Mac App Storeでのダウンロード：",
    comingSoon: "近日公開",
  },
  article: {
    contents: "目次",
    updated: "更新日",
    draft: "下書きです。内容は変わることがあります。",
    comingSoon: "近日公開。この記事はまだ執筆中です。",
  },
  tones: {
    none: "色なし",
    gray: "グレイ",
    blue: "ブルー",
    green: "グリーン",
    yellow: "イエロー",
    red: "レッド",
    purple: "パープル",
  },
  home: {
    title: "ショートカット1つで開くMac用の付箋メモアプリ",
    description:
      "ショートカット1つで表示も非表示もできる、Mac用の付箋メモアプリ。メモを色で分け、好きなフォルダにMarkdownかテキストのファイルとして保存できます。",
    eyebrow: "頭にもRAMを",
    // The headline breaks only at the zero-width spaces, so that no word splits on a phone.
    headline: "いま使う\u200bメモの\u200bための、\u200b小さな\u200bMacアプリ。",
    lead: "ショートカット1つでメモが現れ、もう一度押すと隠れます。メモには1つずつ好きな色を付けられます。保存形式はMarkdownかプレーンテキストで、フォルダはどこでもかまいません。",
    requirements: "Appleシリコン · macOS 27以降",
    languages: "対応言語：",
    readArticle: "記事を読む",
    aboutArticle: {
      title: "RAMとメモ",
      text: "このアプリを作った理由と、私の使い方。",
    },
    comparisonArticle: {
      title: "Macのメモアプリ12選",
      text: "それぞれの得意なことと、RAMnotesより別のアプリが向いている場面。",
    },
    tour: "これがメモ",
    list: "これがメモリスト",
    files: {
      eyebrow: "ずっと手元に",
      title: "メモは、ただのファイル",
      text: "メモは1件ずつ、Macの中にある普通のファイルです。だから、どのアプリでも開けます。アカウントは不要で、RAMnotesが何かをアップロードすることもありません。ほかのデバイスでも使いたいときは、フォルダをiCloud Driveなどの同期サービスに置いてください。ディスク上のファイルが変わると、メモにもすぐ反映されます。",
    },
    ai: {
      eyebrow: "AIと一緒に",
      title: "メモをAIツールと共有",
      text: "プロジェクトフォルダにagent-inbox.mdという名前でメモを保存し、思いついたタスクをどんどん書き込みます。ClaudeやChatGPTなどのAIツールにこのファイルを指定すれば、タスクを読んで、同じメモに書き込んでくれます。RAMnotes自体にAI機能はないので、どのツールにどのファイルを読ませるかは、自分で決められます。",
    },
    faq: "よくある質問",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "1つ目のメモ",
    second: "2つ目のメモ",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "試してみる",
    callouts: {
      tint: "メモの色",
      size: "文字の大きさ",
      list: "メモリスト",
      new: "新規メモ",
      trash: "ゴミ箱に入れる",
    },
    tint: "背景の色合い",
    decrease: "フォントを小さく",
    increase: "フォントを大きく",
    title: "脳のメモリを増設",
    write: {
      title: "すぐ書ける",
      text: "⌃]を押すと、最後に使ったメモがそのまま入力できる状態で戻ってきます。ジェスチャのほうが好きなら、メニューバーの上でスクロールしてください。Escを押すと、全部隠れます。",
    },
    find: {
      title: "すぐ見つかる",
      text: "机に貼った付箋のように、メモごとに色と文字の大きさを変えられます。プロジェクトAは緑、勉強のメモは青、急ぎの1枚はドーンと特大で。",
    },
    open: {
      title: "すぐ開ける",
      /** A sample link sits between these two strings. */
      beforeLink: "リンクの開き方はコードエディタと同じです。⌘を押したまま",
      afterLink: "にポインタを合わせて、クリックしてください。",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "メモリスト",
    search: "メモを検索",
    create: "新規メモ",
    /** The list always shows 4 notes with 1 selected. */
    count: "4件のメモ · 1件を選択中",
    defaultFolder: "デフォルトのフォルダ",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `背景の色合い：${tone}`,
    sortLabel: "メモの並び順",
    sorts: {
      "updated-desc": "更新日が新しい順",
      "updated-asc": "更新日が古い順",
      "created-desc": "作成日が新しい順",
      "created-asc": "作成日が古い順",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "メモのメニュー",
      open: "開く",
      showInFinder: "Finderに表示",
      move: "移動…",
      trash: "ゴミ箱に入れる…",
    },
    callouts: {
      "custom-folder": "別のフォルダに置いたメモ",
      "default-folder": "デフォルトのフォルダにあるメモ",
      tint: "色はメモごとに",
      move: "メモはいつでも移動できます",
    },
    notes: {
      "plain-files": {
        text: "my-ideas.mdはプロジェクトフォルダに置いて、リリース用のスクリプトから読めるようにする。買い物リストはiCloud Driveのままでいい。",
        when: "今日 9:41",
      },
      formatting: {
        text: "書式設定の機能は、あえてつけていません。書式を整え始めたら、それはもう情報の整理です。RAMnotesは、その一歩手前で使うアプリです。",
        when: "今日 8:07",
      },
      scroll: {
        text: "ショートカットは苦手ですか？ 大丈夫、メニューバーの上でスクロールすれば開きます。",
        when: "昨日 18:52",
      },
      bookkeeping: {
        text: "ナレッジベースを続けるうえで面倒なのは、読むことでも考えることでもなく、帳簿づけのような管理作業だ。",
        when: "昨日 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "RAMnotesはいくらですか？",
        answer: `0円です。RAMnotesは<a href="${site.githubUrl}" target="_blank" rel="noopener">オープンソース</a>で、<a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHubのリリースページ</a>から無料で入手できます。Mac App Storeの有料版も近日公開予定です。中身は同じアプリで、お礼や開発支援の気持ちを形にしたい方のために用意しています。`,
      },
      {
        question: "新しいMacで、フォルダを選び直す必要があるのはなぜですか？",
        answer:
          "フォルダを使う許可を、macOSがMacごとに確認するためです。新しいMacで初めてRAMnotesを開いたら、メモが入っている既存のフォルダを選んでください。メモはすべてそこにあります。iCloud Driveを使っている場合は、先にファイルのダウンロードが終わるのを待ってください。",
      },
      {
        question: "メモはどこに保存されますか？",
        answer:
          "Macの中です。最初に起動したときに選んだフォルダに保存されます。フォルダは「設定」でいつでも変更できます。RAMnotesがメモをアップロードすることはありません。新しいメモは.mdファイルになります。.txtがよければ、「設定」→「一般」→「新規ファイルのデフォルト形式」で「テキスト (.txt)」を選んでください。",
      },
      {
        question: "アプリは動いているのに、メモが見えません。どこにありますか？",
        answer: `<p>おそらく、隠れているだけです。<kbd>⌃]</kbd>（Control + ]、US配列のキーボードではControl + \\）を押すと表示され、もう一度押すと隠れます。メモリストも一緒に表示するには、<kbd>⌃⌘]</kbd>を押します。DockのRAMnotesアイコンをクリックするか、メニューバーのアイコンをクリックして「メモを表示」を選ぶ方法もあります。</p>
    <p>アイコンを両方とも非表示にしている場合は、ショートカットを使うか、「アプリケーション」フォルダからRAMnotesをもう一度開いてください。</p>
    <p>スクロールで表示するジェスチャもあります。最初はオフなので、「設定」→「ウインドウ」→「メニューバーのジェスチャ」でオンにしてください。メニューバー（画面のいちばん上にある細い帯）の上で上下にスクロールすると、メモが表示されます。2つ目のオプションもオンにすると、左右のスクロールでメモリストも表示されます。トラックパッドか、滑らかなスクロールに対応したマウスが必要です。</p>
    <p>変更したショートカットを忘れたときは、RAMnotesのウインドウをどれか開いて<kbd>⌘,</kbd>を押してください。「設定」→「ウインドウ」で確認できます。</p>`,
      },
      {
        question: "バグはどこに報告すればいいですか？",
        answer: `<a href="/support">サポートページ</a>のフォームを使うか、<a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">GitHubでIssueを作成</a>してください。どうなると思っていたか、実際にはどうなったか、どうすれば再現できるかを教えてください。macOSとRAMnotesのバージョンもわかると、とても助かります。メモの中の個人的な内容は書かないようにしてください。`,
      },
    ],
    more: '解決しないときは、<a href="/help">ヘルプの全文</a>を読むか、<a href="/support">メッセージを送って</a>ください。',
  },
  support: {
    title: "サポート",
    description: "RAMnotesについての質問、バグの報告、機能の提案はこちらからどうぞ。",
    heading: "お問い合わせ",
    /** HTML. */
    intro:
      '質問、バグ、アイデアなど、ぜひお聞かせください。すぐに答えが必要なときは、先に<a href="/#faq">よくある質問</a>か<a href="/help">ヘルプ</a>をご確認ください。',
    form: {
      title: "メッセージを送る",
      email: "メールアドレス（必須）",
      name: "お名前（任意）",
      topic: "種類",
      topics: {
        Bug: "バグ",
        Question: "質問",
        "Feature idea": "機能のアイデア",
        Other: "その他",
      },
      versions: "macOSとRAMnotesのバージョン（任意）",
      message: "メッセージ（必須）",
      messageHint:
        "バグの場合は、再現する手順を教えてください。メモの中の個人的な内容は書かないようにしてください。",
      honeypot: "この欄は空のままにしてください",
      /** HTML. */
      privacy:
        'メッセージはWeb3Formsを通じて送信されます。<a href="/privacy#support-form">サポートで受け取った情報の取り扱い</a>',
      /** HTML. */
      unavailable: `フォームは現在準備中です。<a href="mailto:${site.contactEmail}">${site.contactEmail}</a>までメールをお送りください。`,
      send: "送信",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable: "フォームは現在準備中です。上のメールアドレスをご利用ください。",
      rejected: "メッセージを送信できませんでした。もう一度お試しください。",
      sendingButton: "送信中…",
      sending: "メッセージを送信しています…",
      sent: "送信しました。ありがとうございます！ お返事はメールでお送りします。控えが必要なときのために、入力した内容はここに残しておきます。",
      failed: `メッセージを送信できませんでした。入力した内容はここに残っています。もう一度お試しいただくか、${site.contactEmail}までメールをお送りください。`,
      unconfirmed: `メッセージが届いたかどうか確認できませんでした。入力した内容はここに残っています。接続を確認してもう一度お試しいただくか、${site.contactEmail}までメールをお送りください。`,
    },
  },
  thanks: {
    title: "ありがとうございます",
    heading: "メッセージを送信しました",
    text: "ご連絡ありがとうございます！ ご入力いただいたメールアドレスにお返事します。",
    back: "RAMnotesに戻る →",
  },
  notFound: {
    title: "メモが見つかりません",
    heading: "このメモは存在しないようです",
    text: "ページが移動したか、アドレスの入力ミスかもしれません。",
    home: "ホーム",
  },
};
