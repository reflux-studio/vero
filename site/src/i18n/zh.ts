import type { VeroContent } from './types'

export const zh: VeroContent = {
  meta: {
    htmlLang: 'zh-Hans',
    title: 'Vero · 人出泥坯、AI 做冷读审阅的写作工作流',
    description: '面向 Claude Code、Codex 与 Antigravity 的分阶段写作工作流：观点、经历与声音由你主导，AI 负责定锚、查证与隔离上下文冷读审阅。'
  },
  skip: '跳到正文',
  issueTag: 'Editorial Workflow · v0.1.0',
  nav: [
    ['rulers', '三条标尺'],
    ['folio', '五幕案头'],
    ['cold-read', '冷读审阅'],
    ['tools', '案头工具'],
    ['setup', '开始使用']
  ],
  heroBadge: 'Vero v0.1.0',
  heroSubBadge: 'Claude Code · Codex · Antigravity',
  heroTitlePrefix: '观点、经历与',
  heroTitleEmphasis: '声音',
  heroTitleSuffix: '由你主导，AI 只做定锚、查证与冷读审阅。',
  heroLead: '模型一分钟就能写出语法无懈可击的文章，但只要你只给了一个 prompt，文字就不属于你。Vero 把「人出泥坯、AI 做支架与冷血质检」落成五幕案头工作流，砍掉水话，却绝不磨平你的棱角。',
  ctaStart: '放到你的案头',
  ctaRepo: '查看 GitHub',
  deskStates: [
    {
      id: 'slop',
      label: '一键 AI 代写（Slop）',
      file: 'ai-one-shot.md',
      kicker: '反面样本 · 只给一句话提示词的典型产物',
      meta: '无个人立场 · AI 腔密集',
      notesTitle: 'anti-slop-scan 诊断',
      notes: [
        { tone: 'red', author: 'AI 味套话', text: '「随着……的迅猛发展」「不仅如此」「值得注意的是」——换给任何作者都能用。' },
        { tone: 'red', author: '无来源伪权威', text: '「研究表明」「业内普遍认为」没有一手数据与出处，属于典型水话。' }
      ],
      verdict: '看似工整，其实全篇都是可替换的公文腔，读者划两秒就会关掉。'
    },
    {
      id: 'clay',
      label: '你的口述泥坯（Human Clay）',
      file: 'voice-memo.txt',
      kicker: '原始素材 · 你语音口述的真实踩坑体验',
      meta: '有现场感 · 含口癖与散乱语序',
      notesTitle: 'voice-cleanup 处理原则',
      notes: [
        { tone: 'plain', author: '只去口癖顺标点', text: '清理「然后那个」「就是说」等口语停顿，绝不改写你的核心判断与比喻。' },
        { tone: 'blue', author: '锁定鲜活细节', text: '保住「半小时写 800 行、三天修回归」和「像发传单一样写代码」两处高辨识度素材。' }
      ],
      verdict: '粗糙但有血肉——好文章只能从这块泥坯里长出来，而不是从空白 prompt 生成。'
    },
    {
      id: 'vero',
      label: 'Vero 冷读重构稿（Reorganized）',
      file: 'final.md',
      kicker: '终稿对照 · 删水话、理结构、保人味',
      meta: '重构而非平滑 · 已通过朗读检验',
      notesTitle: '双视角冷读 + 反平滑门禁',
      notes: [
        { tone: 'red', author: '结构审阅者 A · 删减', text: '砍掉开头 42 字空泛铺垫，直接把真实事故推到第一句。' },
        { tone: 'blue', author: '人味审阅者 B · 保鲜', text: '拦截「把口语类比改成书面语」的平滑建议，完整保留「写代码像发传单」。' }
      ],
      verdict: '大声朗读无卡顿：既有编辑部级别的紧致骨架，又一听就是你本人说的话。'
    }
  ],
  rulersEyebrow: 'Writing Manifesto',
  rulersTitle: '好写作的三条标尺，AI 只能帮你做好前两条',
  rulersLead: '融合工程化分阶段交付范式与 Addy Osmani《Good writing, with or without an agent》的写作准则，先把人与模型的边界划清。',
  rulers: [
    {
      num: '01 / USEFUL',
      title: '有用',
      badge: 'AI 可协助查证',
      desc: '事实站得住脚、出处可溯源、能帮读者解决具体困惑。AI 负责核查数据与一手资料，消灭空洞的「研究表明」。'
    },
    {
      num: '02 / CLEAR',
      title: '清晰',
      badge: 'AI 可协助立骨',
      desc: '段段相扣、没有伪因果跳步、砍掉多余铺垫。AI 负责用独立上下文冷读挑刺，把松散的草稿理顺。'
    },
    {
      num: '03 / YOURS',
      title: '属于你自己',
      badge: '人类绝对主场',
      desc: '你的亲身经历、实测数据、踩过的坑和愿意公开捍卫的立场。这一条 AI 永远替不了你，Vero 也严禁它越界代写。',
      highlight: true
    }
  ],
  folioEyebrow: 'Five-Act Editorial Desk',
  folioTitle: '五幕写作案头：翻开每一份卷宗，分工一目了然',
  folioLead: '每一幕都明确写死了「你握在手里的」、「AI 负责的支架」以及「绝不触碰的红线」。',
  labelHuman: '你握在手里的',
  labelAi: 'AI 负责的支架',
  labelRedline: '本幕红线',
  folioStages: [
    {
      id: 'anchoring',
      num: 'Act 01',
      name: '定锚',
      skill: 'anchoring',
      human: '拍板唯一具体读者、可反驳的核心论点（Claim），并倒出你的一手经历与实测素材。',
      ai: '反向追问读者认知缺口，帮大而空的选题收窄切口，并核查外部事实与原始出处。',
      redline: '绝不接受「给所有人看的泛泛科普」；没有可反驳论点之前不进入写大纲。',
      artifacts: ['brief.md', 'research/'],
      file: '.vero/articles/<slug>/brief.md',
      lines: [
        { cls: 'st-h', text: '文章定锚 · 后软件工程时代的 AI 交付' },
        { cls: 'st-k', text: '唯一具体读者' },
        { cls: 'st-q', text: '带 5–20 人团队、试水 AI 编码却被返工拖垮的技术负责人' },
        { cls: 'st-k', text: '可反驳的核心论点（Claim）' },
        { cls: 'st-b', text: '代码越便宜，人越必须握紧设计与验收权，否则省下的全赔在返工里。' },
        { cls: 'st-k', text: '一手素材清单' },
        { cls: 'st-p', text: '- 3 个迭代的真实返工工时对照 · 2 次线上回归事故复盘' }
      ]
    },
    {
      id: 'outlining',
      num: 'Act 02',
      name: '立骨',
      skill: 'outlining',
      human: '确认开头钩子、叙事节奏，以及哪一个真实案例落在哪一段。',
      ai: '编排段段相扣的推进链，并派独立大纲审阅者冷读检查逻辑断层与重复段落。',
      redline: '不允许用「总-分-总」八股模板应付；段与段之间必须有因果或递进拉力。',
      artifacts: ['outline.md', 'reviews/outline-1.md'],
      file: '.vero/articles/<slug>/outline.md',
      lines: [
        { cls: 'st-h', text: '叙事骨架 · 四段推进链' },
        { cls: 'st-k', text: '01 钩子（具体现场）' },
        { cls: 'st-q', text: '半小时生成 800 行代码，随后三天修不完隐式状态回归' },
        { cls: 'st-k', text: '02 拆解误区 → 03 提出机制' },
        { cls: 'st-b', text: '为何提示词技巧救不了返工 → 讨论定界、双案评审、隔离审阅' },
        { cls: 'st-k', text: '独立大纲审阅记录' },
        { cls: 'st-p', text: '✓ 已补齐第 2 节到第 3 节的过渡桥接，删去一处重复小节' }
      ]
    },
    {
      id: 'drafting',
      num: 'Act 03',
      name: '落笔',
      skill: 'drafting',
      human: '亲自手写或语音口述核心内容，保留你的判断锋芒与说话节奏。',
      ai: '对语音口述做轻度整理（只去口癖、顺标点）、查证引用资料，仅在局部卡壳时给切入思路。',
      redline: '严禁越俎代庖整篇代写。若全篇都是水话，直接定性为「内容问题」退回定锚补素材。',
      artifacts: ['draft.md'],
      file: '.vero/articles/<slug>/draft.md',
      lines: [
        { cls: 'st-h', text: '工作草稿 · 语音口述轻度整理' },
        { cls: 'st-k', text: '口述清理记录' },
        { cls: 'st-p', text: '✓ 删去 19 处「然后那个」「就是说」等口癖，保留全部短句节奏' },
        { cls: 'st-k', text: '事实核查批注' },
        { cls: 'st-b', text: '✓ 已核对引用数据原始出处，删掉一条无来源的二手转述' },
        { cls: 'st-k', text: '未改写声明' },
        { cls: 'st-q', text: '全篇观点、类比与案例叙述 100% 源自作者本人口述原稿' }
      ]
    },
    {
      id: 'editorial-review',
      num: 'Act 04',
      name: '冷读审阅',
      skill: 'editorial-review',
      human: '拍板删哪段、挪哪段，决定保住哪些鲜活的口语与锐利立场，并在定稿前大声朗读。',
      ai: '并行派两名上下文隔离的审阅者冷读审稿；执行「重构而非平滑」，删减后补回误伤的生命力。',
      redline: '拒绝任何把鲜活口语、好类比磨成四平八稳公文腔的「润色」意见。',
      artifacts: ['reviews/', 'final.md'],
      file: '.vero/articles/<slug>/reviews/summary.md',
      lines: [
        { cls: 'st-h', text: '双视角冷读审阅结论' },
        { cls: 'st-k', text: '结构审阅者 A（brief + draft）' },
        { cls: 'st-p', text: 'P0：第 2 段与第 4 段论点重叠，合并后全文紧致 220 字' },
        { cls: 'st-k', text: '人味审阅者 B（仅看 draft 盲读）' },
        { cls: 'st-b', text: '标出 3 处空洞形容词；强制保留「写代码像发传单」活类比' },
        { cls: 'st-k', text: '发布前终检' },
        { cls: 'st-q', text: '✓ 作者大声朗读全文，无卡顿与单调句式，输出 final.md' }
      ]
    },
    {
      id: 'material-bank',
      num: 'Act 05',
      name: '素材沉淀',
      skill: 'material-bank',
      human: '挑选值得长期复用的核实出处、割爱的好案例与读者常见误解。',
      ai: '将核验过的弹药按主题并入长期素材库，并把本次文章目录干净归档。',
      redline: '不把未核实的二手说法写进素材库，不为单次成稿堆砌无用的结项总结。',
      artifacts: ['materials/', 'archived/'],
      file: '.vero/materials/ai-delivery.md',
      lines: [
        { cls: 'st-h', text: '长期素材库 · AI 工程交付' },
        { cls: 'st-k', text: '一手出处' },
        { cls: 'st-p', text: '- Addy Osmani《Good writing, with or without an agent》' },
        { cls: 'st-k', text: '割爱案例（留待下篇）' },
        { cls: 'st-q', text: '批量重构时漏掉隐式状态迁移的 200 字现场记录' },
        { cls: 'st-k', text: '归档状态' },
        { cls: 'st-b', text: '→ .vero/articles/ai-delivery 已归档至 .vero/archived/' }
      ]
    }
  ],
  coldEyebrow: 'Isolated Cold-Read Room',
  coldTitle: '隔开主会话的脑补盲区，让两双陌生眼睛冷读',
  coldLead: '陪你写完初稿的主会话早就知道你「想表达什么」，它会自动脑补缺失的逻辑。真正的审稿必须跨越上下文隔离墙。',
  mainSessionLabel: '主会话 · 存在作者盲区',
  mainSessionTitle: '陪跑过定锚与起草',
  mainSessionDesc: '因为全程看过你的聊天记录，哪怕正文写得跳跃、含糊，主会话也会下意识替你补全语境——所以绝不能让它自己审自己。',
  wallLabel: '上下文隔离墙',
  readers: [
    {
      name: '结构审阅者 A',
      input: 'brief.md + draft.md',
      checks: [
        '逐段核对是否偏离 brief 里的唯一读者与核心论点',
        '抓出逻辑断层、重复论证、伪因果短句与凑字数水话',
        '给出「删哪段、挪哪段」的结构级重构建议'
      ]
    },
    {
      name: '人味审阅者 B',
      input: '仅 draft.md · 完全盲读',
      checks: [
        '模拟陌生读者第一次打开文章的真实观感与卡顿点',
        '扫描 AI 味套话、空洞形容词与故弄玄虚的黑话隐喻',
        '标出最鲜活的个人细节与类比，防止改稿时被误删磨平'
      ]
    }
  ],
  gateTitle: '反平滑门禁（Reorganizing, not smoothing）',
  gateSub: '每一条审阅意见在改动正文前，必须经过三道取舍',
  gateItems: [
    {
      action: 'accept',
      badge: '✓ 采纳 · 动结构',
      title: '砍掉 180 字空泛铺垫',
      desc: '把真正抓人的现场事故直接提前到第一段，让读者前十秒就进入问题。'
    },
    {
      action: 'reject',
      badge: '✕ 驳回 · 拒平滑',
      title: '不把锐利口语改成公文腔',
      desc: '拒绝「建议改为更客观中立的表述」——有立场、带温度的句子才是你的声音。'
    },
    {
      action: 'accept',
      badge: '✓ 补鲜 · 朗读检',
      title: '大刀阔斧删减后补回画面感',
      desc: '结构收紧后再大声朗读一遍，把读着磕巴的长句拆顺，把误伤的鲜活细节补回来。'
    }
  ],
  principlesEyebrow: 'Editorial Principles',
  principlesTitle: '写进骨子里的五条创作准则',
  principles: [
    { num: 'I', title: '人出泥坯，AI 做支架', desc: '绝不越俎代庖整篇代写。如果全篇都是水话，直说这是「内容问题而非写作问题」，回到定锚补一手素材。' },
    { num: 'II', title: '两双独立眼睛冷读', desc: '结构审阅者看 brief + draft 抓骨架，人味审阅者只看 draft 盲读抓人声，双视角互不污染。' },
    { num: 'III', title: '重构而非平滑', desc: '只动结构与砍水话，拒绝把自然口语、锋芒或好类比磨成四平八稳的公文；删减后显式补回生命力。' },
    { num: 'IV', title: '中文与跨学科适配', desc: '删掉故弄玄虚的黑话隐喻，保留降低理解门槛的解释性类比；追求「单意句」流畅，不机械切碎中文。' },
    { num: 'V', title: '发布前大声朗读', desc: '耳朵能抓到眼睛自动跳过的卡顿与单调句式；念着磕巴的地方，句子一定出了问题。' }
  ],
  toolsEyebrow: 'Modular Skillset',
  toolsTitle: '完整五幕流，或随时单拆的四件案头工具',
  toolsLead: '需要深度写一篇长文时用 using-vero 串起全程；平时改稿、整理语音或查出处，直接点名单个工具即可。',
  ribbonEntry: 'using-vero（入口）',
  ribbonRewrite: 'rewriting（随时从最上游重构）',
  standaloneTools: [
    {
      name: 'editorial-review',
      tag: '双视角冷读',
      desc: '对任意现成草稿直接拉起上下文隔离的结构审阅者与人味审阅者。',
      prompt: '用 editorial-review 派两名独立审阅者分别从结构逻辑和表达人味冷读这篇草稿。'
    },
    {
      name: 'voice-cleanup',
      tag: '口述整理',
      desc: '把语音转文字后的杂乱口述稿轻度理顺：只去口癖、补标点，完整保留你的语感。',
      prompt: '用 voice-cleanup 轻度整理这段语音口述稿，只去口癖、顺标点，保留我的说话节奏。'
    },
    {
      name: 'anti-slop-scan',
      tag: '去 AI 味体检',
      desc: '快速扫描草稿里的 AI 味套话、空洞形容词、黑话隐喻与伪因果短句。',
      prompt: '用 anti-slop-scan 扫一遍这篇草稿里的 AI 味句式、空洞形容词和伪因果短句。'
    },
    {
      name: 'fact-checking',
      tag: '事实核查',
      desc: '核实文中所有数据、引述与一手出处，彻底消灭无来源的「研究表明 / 专家认为」。',
      prompt: '用 fact-checking 核实这篇草稿里所有数据、引述和模糊出处的说法。'
    }
  ],
  setupEyebrow: 'On Your Desk',
  setupTitle: '三分钟装好，把 Vero 放到你的写作案头',
  installTitle: '多宿主一键安装',
  copy: '复制',
  copied: '已复制',
  hostSteps: {
    cc: ['在 Claude Code 会话中注册市场并安装：', '开启新会话，说「用 Vero 开始这篇新文章」即可进入五幕流。'],
    codex: ['在终端添加市场并安装插件：', '开启新会话即可在 Codex 中调用全套写作技能。'],
    agy: ['在终端中一键安装插件：', '开启新会话即可在 Antigravity 中直接使用全部技能。']
  },
  installNote: '普通写作对话不会被强行接管——哪怕项目里有 .vero/ 目录，也只在你主动调用时才启动流程。',
  cabinetTitle: '.vero/ 案头档案柜',
  cabinetItems: [
    ['articles/<slug>/brief.md', '读者画像、认知缺口与核心论点'],
    ['articles/<slug>/research/', '核实过的外部资料与一手出处'],
    ['articles/<slug>/outline.md', '开头钩子、推进链与素材落点'],
    ['articles/<slug>/draft.md', '你亲手写就或口述整理的工作草稿'],
    ['articles/<slug>/reviews/', '大纲、结构与人味冷读审阅报告'],
    ['articles/<slug>/final.md', '通过朗读检验的定稿版本'],
    ['materials/', '按主题沉淀的长期复利素材库'],
    ['archived/', '定稿后归档的历史文章目录']
  ],
  colophonQuote: '别让模型替你思考，也别让它把你的声音磨平。',
  colophonCta: '前往 GitHub 仓库'
}
