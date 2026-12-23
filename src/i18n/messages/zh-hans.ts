import { site } from "../../site.config";
import type { Messages } from "./en";

const words = `
    糖葫芦 小笼包 煎饼果子 螺蛳粉 麻薯 汤圆 饺子 馄饨 锅巴 豆腐脑 珍珠奶茶 绿豆糕 桂花糕 驴打滚
    冰粉 凉皮 酸梅汤 爆米花 棉花糖 跳跳糖 麻花 蛋挞 菠萝包 肉松 烤红薯 糖炒栗子 荷包蛋 番茄炒蛋
    泡面 豆沙包 春卷 葱油饼 锅包肉 水獭 水豚 企鹅 刺猬 羊驼 树懒 考拉 熊猫 仓鼠 柴犬 橘猫
    鸭嘴兽 河马 长颈鹿 火烈鸟 猫头鹰 啄木鸟 小黄鸭 大白鹅 寄居蟹 海马 水母 章鱼 河豚 萤火虫
    七星瓢虫 蜗牛 小蝌蚪 松鼠 土拨鼠 北极熊 独角兽 小恐龙 锦鲤 茶壶 拨浪鼓 竹蜻蜓 陀螺 风筝
    灯笼 算盘 望远镜 指南针 放大镜 橡皮擦 回形针 蒲扇 毛线球 秋千 滑梯 跷跷板 积木 弹珠 泡泡机
    口琴 葫芦丝 手风琴 八音盒 雨靴 草帽 棉拖鞋 搪瓷杯 保温杯 不倒翁 纸飞机 热气球 三轮车 帐篷
    吊床 小板凳 毛毛雨 彩虹 晚霞 雪花 露珠 蒲公英 向日葵 仙人掌 含羞草 多肉 松果 蘑菇 四叶草
    银杏叶 流星 月牙 银河 火烧云 小水坑 圆滚滚 毛茸茸 软绵绵 亮晶晶 胖嘟嘟 慢吞吞 笑眯眯 香喷喷
    脆生生 热乎乎 暖洋洋 甜丝丝 咕嘟咕嘟 叮叮当当 扑通 哗啦啦 嘎嘣脆 晃悠悠 懒洋洋 美滋滋 乐呵呵
    蹦蹦跳跳 滴溜溜 古灵精怪 奇奇怪怪 迷迷糊糊 噼里啪啦 叽叽喳喳 磨磨蹭蹭
`;

export const zhHans: Messages = {
  skipToContent: "跳到正文",
  tagline: "给脑子里的事，留一小块地方。",
  header: { home: "RAMnotes首页" },
  footer: {
    label: "页脚",
    credit: (year: number, author: string) => `MIT许可证，${year} • 由${author}开发`,
    compare: "笔记应用对比",
    help: "帮助",
    privacy: "隐私政策",
    support: "支持",
    language: "语言",
  },
  download: {
    github: "从GitHub下载",
    appStore: "从Mac App Store下载：",
    comingSoon: "即将推出",
  },
  article: {
    contents: "目录",
    updated: "更新于",
    draft: "草稿，内容可能还会改动。",
    comingSoon: "即将发布，这篇文章还在写。",
  },
  tones: {
    none: "无颜色",
    gray: "灰色",
    blue: "蓝色",
    green: "绿色",
    yellow: "黄色",
    red: "红色",
    purple: "紫色",
  },
  home: {
    title: "Mac桌面便签，快速笔记一键呼出",
    description:
      "Mac上的快速笔记应用。按一个快捷键，就能显示或隐藏笔记。每条笔记都能设置颜色，保存为Markdown或文本文件，存放在任意文件夹中。",
    eyebrow: "给大脑加条内存",
    headline: "眼下要用的笔记，交给这款小巧的Mac应用。",
    lead: "按一下快捷键，笔记就出现；再按一下，就收起来。每条笔记都能有自己的颜色，存成普通的Markdown或文本文件，放在哪个文件夹都行。",
    requirements: "Apple芯片 · macOS 27或更高版本",
    languages: "RAMnotes会说这些语言：",
    readArticle: "阅读文章",
    aboutArticle: {
      title: "内存与笔记",
      text: "我为什么做这个应用，平时又怎么用它。",
    },
    comparisonArticle: {
      title: "12款Mac笔记应用",
      text: "每款最擅长什么，什么时候该选别家，而不是我这款。",
    },
    tour: "认识笔记",
    list: "认识列表",
    files: {
      eyebrow: "笔记归你",
      title: "笔记就是普通文件",
      text: "每条笔记都是Mac上的普通文件，任何应用都能打开。无需账户，RAMnotes也从不上传任何内容。想在其他设备上看笔记？把文件夹放进iCloud Drive或其他同步服务就行。文件在磁盘上一有改动，笔记马上跟着更新。",
    },
    ai: {
      eyebrow: "配合AI使用",
      title: "和AI工具共用一条笔记",
      text: "在项目文件夹里存一条名为 agent-inbox.md 的笔记，想到什么任务就随手写进去。让Claude、ChatGPT或其他AI工具读取这个文件，它就能看到你的任务，再把内容写回同一条笔记。RAMnotes没有内置AI，哪个工具读哪个文件，由你决定。",
    },
    faq: "常见问题",
  },
  /** The two animated notes at the top of the home page. */
  wordNotes: {
    first: "第一条笔记",
    second: "第二条笔记",
    /** Playful single words that fly between the two notes. */
    words: words.trim().split(/\s+/),
  },
  /** The note window with arrows to its toolbar buttons. */
  tour: {
    tryIt: "试一试",
    callouts: {
      tint: "给笔记上色",
      size: "字体大小",
      list: "显示笔记列表",
      new: "新建笔记",
      trash: "移到废纸篓",
    },
    tint: "背景色调",
    decrease: "减小字体大小",
    increase: "增大字体大小",
    title: "大脑内存升级",
    write: {
      title: "提笔就写",
      text: "按⌃\\，就回到上次用的那条笔记，直接往下写。更喜欢手势？在菜单栏上滚动也行。按Esc键，笔记全部隐藏。",
    },
    find: {
      title: "一眼找到",
      text: "每条笔记都能有自己的颜色和字号，就像贴在桌上的便利贴。项目A是绿色，学习笔记是蓝色，最急的那条，字号特——大。",
    },
    open: {
      title: "一点就开",
      /** A sample link sits between these two strings. */
      beforeLink: "链接的用法和代码编辑器里一样。按住⌘，指向",
      afterLink: "，点按就能打开。",
    },
  },
  /** The note list window. Its labels match the app. */
  list: {
    title: "笔记列表",
    search: "搜索笔记",
    create: "新建笔记",
    /** The list always shows 4 notes with 1 selected. */
    count: "4 个笔记 · 已选择 1 个",
    defaultFolder: "默认文件夹",
    /** For screen readers. `tone` is a name from `tones`. */
    tint: (tone: string) => `背景色调：${tone}`,
    sortLabel: "笔记排序方式",
    sorts: {
      "updated-desc": "最近更新",
      "updated-asc": "最早更新",
      "created-desc": "最近创建",
      "created-asc": "最早创建",
      "text-asc": "A–Z",
      "text-desc": "Z–A",
    },
    menu: {
      label: "笔记菜单",
      open: "打开",
      showInFinder: "在访达中显示",
      move: "移动到…",
      trash: "移到废纸篓…",
    },
    callouts: {
      "custom-folder": "自选文件夹里的笔记",
      "default-folder": "默认文件夹里的笔记",
      tint: "每条笔记都能选颜色",
      move: "笔记随时可以移动",
    },
    notes: {
      "plain-files": {
        text: "把 my-ideas.md 放在项目文件夹里，这样发布脚本就能读到它。购物清单留在iCloud Drive就好。",
        when: "今天 09:41",
      },
      formatting: {
        text: "这里没有排版工具，这是故意的。一旦开始排版，你就已经在加工信息了，而RAMnotes要接住的，是在那之前的一刻。",
        when: "今天 08:07",
      },
      scroll: {
        text: "不喜欢快捷键？没关系，在菜单栏上滚动一下就行。",
        when: "昨天 18:52",
      },
      bookkeeping: {
        text: "维护知识库，烦人的是记账似的琐碎整理，不是阅读或思考。",
        when: "昨天 11:18",
      },
    },
  },
  /** Answers and `more` are HTML. Write page links without a language prefix. */
  faq: {
    items: [
      {
        question: "RAMnotes多少钱？",
        answer: `免费。RAMnotes是<a href="${site.githubUrl}" target="_blank" rel="noopener">开源软件</a>，可以在<a href="${site.releasesUrl}" target="_blank" rel="noopener">GitHub Releases</a>免费下载。Mac App Store付费版即将推出。两个版本是同一个应用，付费只是多一种方式表达感谢、支持开发。`,
      },
      {
        question: "换了新Mac，为什么要重新选择文件夹？",
        answer:
          "使用文件夹的权限，macOS要在每台Mac上单独征得你的同意。在新Mac上首次打开RAMnotes时，选择原来存放笔记的文件夹，笔记就都回来了。如果你用的是iCloud Drive，请先等文件下载完。",
      },
      {
        question: "我的笔记存在哪里？",
        answer:
          "就在你的Mac上，也就是首次打开应用时选择的文件夹里。你随时可以在“设置”中更改文件夹，RAMnotes从不上传你的笔记。新笔记是 .md 文件；如果更喜欢 .txt，请在“设置”→“通用”→“默认新文件格式”中选择“文本”。",
      },
      {
        question: "应用开着，却看不到笔记，它们去哪儿了？",
        answer: `<p>多半只是隐藏了。按<kbd>⌃\\</kbd>（Control–反斜杠）显示笔记，再按一次隐藏。想同时看到笔记和笔记列表，按<kbd>⌃⌘\\</kbd>。你也可以点按程序坞中的RAMnotes图标，或点按菜单栏图标，然后选择“显示笔记”。</p>
    <p>如果两个图标都隐藏了，请使用快捷键，或从“应用程序”文件夹重新打开RAMnotes。</p>
    <p>还可以用滚动手势。它默认关闭，请先在“设置”→“窗口”→“菜单栏手势”中打开。之后在菜单栏（屏幕顶部的那条细栏）上向上或向下滚动，就能显示笔记。如果打开第二个选项，向左或向右滚动还会同时显示笔记列表。你需要使用触控板，或支持平滑滚动的鼠标。</p>
    <p>改过快捷键却忘了？打开任意RAMnotes窗口，按<kbd>⌘,</kbd>，然后在“设置”→“窗口”中查看。</p>`,
      },
      {
        question: "怎么报告bug？",
        answer: `请填写<a href="/support">支持页面</a>上的表单，或<a href="${site.githubUrl}/issues/new" target="_blank" rel="noopener">在GitHub上提交issue</a>。告诉我你原本预期的结果、实际发生了什么，以及怎样重现。附上macOS和RAMnotes的版本号会很有帮助。请不要包含笔记中的私人内容。`,
      },
    ],
    more: '还没解决？<a href="/help">查看完整手册</a>，或者<a href="/support">给我写信</a>。',
  },
  support: {
    title: "支持",
    description: "咨询RAMnotes的使用问题、报告bug，或提出功能建议。",
    heading: "联系我",
    /** HTML. */
    intro:
      '有疑问、遇到bug，或者有什么想法？都欢迎告诉我。想尽快找到答案，可以先看看<a href="/#faq">常见问题</a>或<a href="/help">完整手册</a>。',
    form: {
      title: "发送消息",
      email: "邮箱（必填）",
      name: "姓名（选填）",
      topic: "主题",
      topics: {
        Bug: "Bug报告",
        Question: "使用咨询",
        "Feature idea": "功能建议",
        Other: "其他",
      },
      versions: "macOS和RAMnotes版本（选填）",
      message: "内容（必填）",
      messageHint: "如果是bug，请告诉我怎样重现。请不要包含笔记中的私人内容。",
      honeypot: "请将此栏留空",
      /** HTML. */
      privacy:
        '你的消息会通过Web3Forms发送。<a href="/privacy#support-form">了解支持数据的处理方式</a>。',
      /** HTML. */
      unavailable: `表单暂时不可用。请发邮件到 <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>。`,
      send: "发送消息",
    },
    /** Plain text that the page shows after the form is sent. */
    results: {
      unavailable: "表单暂时不可用，请使用上方的邮箱地址。",
      rejected: "消息未能发送，请重试。",
      sendingButton: "正在发送…",
      sending: "正在发送消息…",
      sent: "消息已发送，谢谢！我会通过邮件回复你。你写的内容还留在这里，需要的话可以拷贝一份。",
      failed: `消息没能发出去，不过你写的内容还在这里。请重试，或发邮件到 ${site.contactEmail}。`,
      unconfirmed: `无法确认消息是否送达，不过你写的内容还在这里。请检查网络连接后重试，或发邮件到 ${site.contactEmail}。`,
    },
  },
  thanks: {
    title: "谢谢",
    heading: "消息已发送",
    text: "谢谢来信！我会回复到你填写的邮箱。",
    back: "返回RAMnotes →",
  },
  notFound: {
    title: "找不到笔记",
    heading: "这条笔记不存在",
    text: "页面可能换了地址，也可能是网址输错了。",
    home: "首页",
  },
};
