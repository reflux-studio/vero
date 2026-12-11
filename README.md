# Vero

**观点、经历与声音由你主导，AI 查证、定锚，并做冷读审阅。**

面向 Claude Code、Codex 与 Antigravity 的分阶段写作工作流技能，融合了 Rivo 的分阶段工程交付范式与 Addy Osmani《Good writing, with or without an agent》的写作准则。

![五阶段写作工作流：定锚、立骨、落笔（人主写）、冷读审阅、素材沉淀，以及按需从最上游重构的回路](assets/workflow.svg)

## 为什么

AI 可以一分钟生成一篇语法正确、结构工整的文章，但只要你只贡献了一个 prompt，写出来的东西就和别人没有任何区别。好写作归根结底要满足三件事：**有用（Useful）、清晰（Clear）、属于你自己（Yours）**——模型能帮上忙的是前两件，最后一件只能来自你的亲身经历、实测数据、踩过的坑和愿意公开捍卫的立场。

Vero 把「人出泥坯、AI 做支架与冷血质检」固化成一套可分阶段调用的写作工作流：

你带着零散想法和亲身素材开始。AI 先通过追问帮你定锚唯一具体读者、认知缺口与可反驳的核心论点，并查证外部事实；接着搭出段段相扣的叙事骨架，请独立审阅者检查逻辑断层。**落笔由你亲自手写或语音口述**，AI 只做轻度口述整理与局部支架。初稿完成后，并行派两名**独立上下文（冷读）审阅者**分别从「结构与水话」和「表达与人味」挑刺；改稿时只动结构、砍水话，拒绝把鲜活的个人表达磨平。定稿后，核实过的出处与割爱的好案例沉淀进长期素材库。

## 怎样工作

| 阶段 | 你主导什么 | AI 做什么 | 留下什么 |
| --- | --- | --- | --- |
| **定锚** | 拍板唯一具体读者、核心论点（Claim）与个人素材 | 反向追问认知缺口，查证外部事实与出处 | `brief.md`、`research/` |
| **立骨** | 确认开头钩子、叙事顺序与素材落点 | 编排段段相扣的段落推进链，派独立审阅者查逻辑断层 | `outline.md`、`reviews/outline-<n>.md` |
| **落笔** | **亲自手写或语音口述核心内容** | 口述稿轻度整理（只去口癖保语感）、查证资料、局部卡壳给思路 | `draft.md` |
| **审阅与重构** | 决定删哪段、挪哪段、保留哪些锋芒 | 并行派两名独立上下文审阅者冷读审稿，按反平滑原则协助重构 | `reviews/`、`final.md` |
| **沉淀** | — | 把核实过的出处、未用上的案例/类比、读者误解合进长期素材库并归档 | `materials/` |

![双视角独立冷读审阅：隔离上下文并行派发结构审阅者与表达审阅者，经反平滑门禁核实，有属实 P0 则重构复核，无 P0 后大声朗读定稿](assets/review.svg)

## 开始使用

带着想法或碎片素材进入完整流程：

> 用 Vero 开始这篇新文章《……》，先和我定锚读者、认知缺口、核心论点和个人素材。

五个方法技能也可以脱离 Vero 单独使用，做完即止：

> 用 editorial-review 派两名独立审阅者分别从结构逻辑和表达人味冷读这篇草稿。
>
> 用 voice-cleanup 轻度整理这段语音口述稿，只去口癖、顺标点，保留我的说话节奏。
>
> 用 anti-slop-scan 扫一遍这篇草稿里的 AI 味句式、空洞形容词和伪因果短句。
>
> 用 fact-checking 核实这篇草稿里所有数据、引述和模糊出处。

普通写作请求按普通方式处理。目录里有 `.vero/` 不会强制所有对话进入流程。

## 设计原则

- **人出泥坯，AI 做支架**：落笔阶段绝不越俎代庖整篇代写。如果全篇都是水话，直接指出这是「内容问题而非写作问题」，回到定锚补一手素材。
- **两双独立眼睛冷读**：主会话早就知道你「想说什么」，容易脑补盲区。审稿必须交给未参与构思与起草的独立子代理：审阅者 A 看 `brief.md + draft.md` 查结构、水话与伪因果；审阅者 B **只看 `draft.md`** 查具体性、AI 味与人声。
- **重构而非平滑（Reorganizing, not smoothing）**：接收审阅意见时明确拒绝把自然口语、锋芒或好类比磨成四平八稳的公文；大刀阔斧删减后，显式把误伤的画面感和鲜活细节补回来。
- **中文与跨学科写作适配**：删掉故弄玄虚的黑话隐喻，保留降低理解门槛的解释性类比；追求「单意句」清晰流畅，不把中文机械切碎。
- **发布前大声朗读**：耳朵能抓到眼睛跳过的卡顿与单调句式；读着磕巴的地方，句子一定有问题。

## 技能

![Vero 技能全景：入口与按需重构、五个创作阶段技能、四个独立方法技能](assets/skills.svg)

**创作流程**

| 技能 | 用途 | 模板与参考 |
| --- | --- | --- |
| [anchoring](skills/anchoring/SKILL.md) | 反向追问并收敛唯一读者、认知缺口、可反驳论点与个人素材 | [brief 模板](skills/anchoring/references/brief.md) |
| [outlining](skills/outlining/SKILL.md) | 编排开头钩子、段间推进链与素材落点，并组织独立审阅 | [骨架模板](skills/outlining/references/outline-structure.md)、[大纲审阅者](skills/outlining/references/reviewer.md) |
| [drafting](skills/drafting/SKILL.md) | 人主写或语音口述，AI 做轻度整理与局部支架，禁止代写 | — |
| [editorial-review](skills/editorial-review/SKILL.md) | 并行派两名独立审阅者冷读审稿，按反平滑原则核实处理意见 | [结构审阅者](skills/editorial-review/references/reviewer-structure.md)、[人味审阅者](skills/editorial-review/references/reviewer-voice.md)、[接收意见](skills/editorial-review/references/receiving-review.md) |
| [rewriting](skills/rewriting/SKILL.md) | 从受影响的最上游（brief/outline/draft）重构结构、砍水话并补回生命力 | — |
| [material-bank](skills/material-bank/SKILL.md) | 定稿后将核实过的出处、割爱案例与读者误区合进长期素材库并归档 | [素材库结构](skills/material-bank/references/materials.md) |

**方法（脱离 Vero 也能单独使用）**

| 技能 | 用途 |
| --- | --- |
| [dispatching-subagents](skills/dispatching-subagents/SKILL.md) | 安排上下文隔离的独立冷读审阅、大纲评审或事实查证子代理 |
| [fact-checking](skills/fact-checking/SKILL.md) | 核实数据、引用与一手出处，消灭无来源的「研究表明 / 专家认为」 |
| [voice-cleanup](skills/voice-cleanup/SKILL.md) | 语音口述转文字后的轻度整理，只去口癖、顺标点、保语感 |
| [editorial-review](skills/editorial-review/SKILL.md) | 对任意草稿直接拉起双视角冷读审阅 |
| [anti-slop-scan](skills/anti-slop-scan/SKILL.md) | 轻量体检：扫描 AI 味句式、空洞形容词、黑话隐喻与伪因果短句 |

[using-vero](skills/using-vero/SKILL.md) 是入口，说明何时走 Vero、阶段顺序与目录约定。

## 文件位置

```text
.vero/
├── articles/<slug>/
│   ├── brief.md             读者画像、认知缺口、单一论点与个人素材
│   ├── research/            核实过的外部资料与一手出处
│   ├── outline.md           开头钩子、段间推进链与素材落点
│   ├── draft.md             工作草稿
│   ├── reviews/             大纲审阅、结构审阅与人味审阅报告
│   └── final.md             定稿版本
├── materials/               按主题维护的长期素材库
└── archived/                定稿归档的文章目录
```

各宿主通过 `.antigravity-plugin/` 与根目录 `hooks.json`（Antigravity）、`.claude-plugin/`（Claude Code / ZCode）、`.codex-plugin/`（Codex）加载同一套 `skills/`，并共享 `hooks/` 下的启动脚本。

## 许可证

[MIT](LICENSE)
