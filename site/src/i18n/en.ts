import type { VeroContent } from './types'

export const en: VeroContent = {
  meta: {
    htmlLang: 'en',
    title: 'Vero · Human-Led Editorial Writing Workflow for AI Agents',
    description: 'A five-act writing workflow for Claude Code, Codex, and Antigravity: you bring the claim, story, and voice; AI anchors, fact-checks, and runs blind cold-read reviews.'
  },
  skip: 'Skip to content',
  issueTag: 'Editorial Workflow · v0.1.0',
  nav: [
    ['rulers', 'Manifesto'],
    ['folio', 'Five Acts'],
    ['cold-read', 'Cold Read'],
    ['tools', 'Tools'],
    ['setup', 'Install']
  ],
  heroBadge: 'Vero v0.1.0',
  heroSubBadge: 'Claude Code · Codex · Antigravity',
  heroTitlePrefix: 'Your claim, story, and ',
  heroTitleEmphasis: 'voice',
  heroTitleSuffix: ' stay yours. AI anchors, fact-checks, and cold-reads.',
  heroLead: 'An AI can spin up grammatical prose in sixty seconds—but one prompt buys text that could belong to anyone. Vero encodes "human clay, AI scaffolding and cold critique" into a five-act editorial desk that cuts bloat without sanding down your edge.',
  ctaStart: 'Put Vero on Your Desk',
  ctaRepo: 'View on GitHub',
  deskStates: [
    {
      id: 'slop',
      label: 'One-Prompt AI Slop',
      file: 'ai-one-shot.md',
      kicker: 'Anti-Pattern · What a single prompt usually produces',
      meta: 'Zero lived stance · Dense AI clichés',
      notesTitle: 'anti-slop-scan Diagnostics',
      notes: [
        { tone: 'red', author: 'AI Clichés', text: '"In today’s rapidly evolving landscape", "Moreover", "It is worth noting"—interchangeable filler.' },
        { tone: 'red', author: 'Unverified Authority', text: '"Studies show" and "experts agree" with zero primary citations.' }
      ],
      verdict: 'Grammatically spotless yet completely hollow—readers bounce in two seconds.'
    },
    {
      id: 'clay',
      label: 'Your Raw Clay (Voice Memo)',
      file: 'voice-memo.txt',
      kicker: 'First-Hand Material · Dictated field notes with real scars',
      meta: 'Vivid texture · Verbal fillers intact',
      notesTitle: 'voice-cleanup Guardrails',
      notes: [
        { tone: 'plain', author: 'Fillers Only', text: 'Strips "like, you know" and fixes punctuation without rewriting your judgment or cadence.' },
        { tone: 'blue', author: 'Voice Anchors', text: 'Preserves "800 lines in 30 minutes, 3 days of regression fixes" and sharp colloquial analogies.' }
      ],
      verdict: 'Rough around the edges, rich in truth—real essays can only grow from this clay.'
    },
    {
      id: 'vero',
      label: 'Vero Cold-Read Rewrite',
      file: 'final.md',
      kicker: 'Proofed Final · Tighter spine, untouched human voice',
      meta: 'Reorganized, not smoothed · Read-aloud tested',
      notesTitle: 'Dual Cold Read + Anti-Smoothing Gate',
      notes: [
        { tone: 'red', author: 'Structure Reader A · Cut', text: 'Trimmed 42 words of throat-clearing so the real incident opens sentence one.' },
        { tone: 'blue', author: 'Voice Reader B · Protect', text: 'Blocked a suggestion to formalize the analogy—kept your spoken punch intact.' }
      ],
      verdict: 'Reads cleanly aloud: magazine-grade structure that still unmistakably sounds like you.'
    }
  ],
  rulersEyebrow: 'Writing Manifesto',
  rulersTitle: 'Good writing meets three bars. AI can only help with the first two.',
  rulersLead: 'Combining staged engineering discipline with Addy Osmani’s "Good writing, with or without an agent" to draw a crisp line between human and machine.',
  rulers: [
    {
      num: '01 / USEFUL',
      title: 'Useful',
      badge: 'AI-Assisted Fact Check',
      desc: 'Grounded in real evidence and primary citations. AI verifies benchmarks and kills vague "studies show" claims.'
    },
    {
      num: '02 / CLEAR',
      title: 'Clear',
      badge: 'AI-Assisted Structure',
      desc: 'Tight beat-to-beat flow with zero logical jumps or bloat. AI runs isolated cold reads to expose weak seams.'
    },
    {
      num: '03 / YOURS',
      title: 'Unmistakably Yours',
      badge: 'Human-Only Territory',
      desc: 'Your lived scars, field metrics, and willingness to defend a real stance. AI can never fake this—and Vero forbids it from trying.',
      highlight: true
    }
  ],
  folioEyebrow: 'Five-Act Editorial Desk',
  folioTitle: 'Open any folio to see who leads, what AI scaffolds, and what stays off-limits',
  folioLead: 'Every stage locks a clear ownership contract and leaves durable Markdown files on disk.',
  labelHuman: 'What You Own',
  labelAi: 'AI Scaffold',
  labelRedline: 'Hard Red Line',
  folioStages: [
    {
      id: 'anchoring',
      num: 'Act 01',
      name: 'Anchor',
      skill: 'anchoring',
      human: 'Lock one concrete reader, a falsifiable claim, and your first-hand stories or metrics.',
      ai: 'Interrogates vague topics, narrows the knowledge gap, and verifies external sources.',
      redline: 'Refuses generic "for everyone" explainers; no outline until a falsifiable claim is locked.',
      artifacts: ['brief.md', 'research/'],
      file: '.vero/articles/<slug>/brief.md',
      lines: [
        { cls: 'st-h', text: 'Essay Brief · AI Code Delivery' },
        { cls: 'st-k', text: 'Single Concrete Reader' },
        { cls: 'st-q', text: 'Tech leads running 5–20 devs who are losing sprint velocity to AI rework' },
        { cls: 'st-k', text: 'Falsifiable Claim' },
        { cls: 'st-b', text: 'Cheaper code demands tighter human design and acceptance gates—not looser ones.' },
        { cls: 'st-k', text: 'First-Hand Ammo' },
        { cls: 'st-p', text: '- Rework hours across 3 sprints · 2 real regression postmortems' }
      ]
    },
    {
      id: 'outlining',
      num: 'Act 02',
      name: 'Outline',
      skill: 'outlining',
      human: 'Approve the opening hook, narrative order, and where each lived anecdote lands.',
      ai: 'Drafts a beat-by-beat progression and dispatches an independent reviewer to catch logical leaps.',
      redline: 'No cookie-cutter five-paragraph templates; every beat must pull the reader into the next.',
      artifacts: ['outline.md', 'reviews/outline-1.md'],
      file: '.vero/articles/<slug>/outline.md',
      lines: [
        { cls: 'st-h', text: 'Narrative Spine · 4-Beat Flow' },
        { cls: 'st-k', text: '01 Opening Hook' },
        { cls: 'st-q', text: '800 lines shipped in 30 minutes; 3 days spent chasing silent regressions' },
        { cls: 'st-k', text: '02 Myth → 03 Mechanism' },
        { cls: 'st-b', text: 'Why prompt tricks fail at team scale → Three human-led review gates' },
        { cls: 'st-k', text: 'Independent Outline Review' },
        { cls: 'st-p', text: '✓ Patched transition before section 3 and cut one redundant beat' }
      ]
    },
    {
      id: 'drafting',
      num: 'Act 03',
      name: 'Draft',
      skill: 'drafting',
      human: 'Write or dictate the core draft yourself so the texture, edge, and cadence stay genuine.',
      ai: 'Lightly cleans voice memos (fillers and punctuation only) and supplies spot citations on demand.',
      redline: 'Never ghostwrites the essay. If a draft is all fluff, flags a content problem and returns to Anchor.',
      artifacts: ['draft.md'],
      file: '.vero/articles/<slug>/draft.md',
      lines: [
        { cls: 'st-h', text: 'Working Draft · Light Voice Cleanup' },
        { cls: 'st-k', text: 'Transcript Edits' },
        { cls: 'st-p', text: '✓ Removed 19 verbal fillers while keeping spoken rhythm and punch' },
        { cls: 'st-k', text: 'Fact-Check Notes' },
        { cls: 'st-b', text: '✓ Verified primary benchmark links; removed one unsourced secondhand stat' },
        { cls: 'st-k', text: 'Authorship Guard' },
        { cls: 'st-q', text: '100% of claims, analogies, and field stories come directly from the author' }
      ]
    },
    {
      id: 'editorial-review',
      num: 'Act 04',
      name: 'Cold Read',
      skill: 'editorial-review',
      human: 'Choose what gets cut or moved, protect sharp phrasing, and read the final piece aloud.',
      ai: 'Spawns two isolated cold readers; reorganizes structure and cuts fluff while blocking voice smoothing.',
      redline: 'Rejects edits that flatten vivid analogies or colloquial clarity into bland corporate prose.',
      artifacts: ['reviews/', 'final.md'],
      file: '.vero/articles/<slug>/reviews/summary.md',
      lines: [
        { cls: 'st-h', text: 'Dual Cold-Read Summary' },
        { cls: 'st-k', text: 'Structure Reader A (brief + draft)' },
        { cls: 'st-p', text: 'P0: Sections 2 and 4 repeat the same point; merged and cut 220 words' },
        { cls: 'st-k', text: 'Voice Reader B (draft only, blind)' },
        { cls: 'st-b', text: 'Flagged 3 hollow adjectives; protected vivid spoken analogy from smoothing' },
        { cls: 'st-k', text: 'Ship Gate' },
        { cls: 'st-q', text: '✓ Passed read-aloud check with zero rhythm stumbles → final.md' }
      ]
    },
    {
      id: 'material-bank',
      num: 'Act 05',
      name: 'Bank',
      skill: 'material-bank',
      human: 'Pick which verified sources, cut anecdotes, and reader myths deserve long-term reuse.',
      ai: 'Merges approved ammo into your topic-indexed material bank and archives the completed essay.',
      redline: 'Never banks unverified claims or bloats the repo with one-off wrap-up summaries.',
      artifacts: ['materials/', 'archived/'],
      file: '.vero/materials/ai-delivery.md',
      lines: [
        { cls: 'st-h', text: 'Material Bank · AI Engineering' },
        { cls: 'st-k', text: 'Verified Primary Sources' },
        { cls: 'st-p', text: '- Addy Osmani, "Good writing, with or without an agent"' },
        { cls: 'st-k', text: 'Cut Anecdotes (Saved for Next Essay)' },
        { cls: 'st-q', text: '200-word note on silent state drift during batch AI refactors' },
        { cls: 'st-k', text: 'Archive Status' },
        { cls: 'st-b', text: '→ .vero/articles/ai-delivery archived to .vero/archived/' }
      ]
    }
  ],
  coldEyebrow: 'Isolated Cold-Read Room',
  coldTitle: 'Cross the context wall so two fresh readers judge what is actually on the page',
  coldLead: 'Your main session already knows what you meant to say and mentally fills in missing logic. Real editorial critique requires isolated contexts.',
  mainSessionLabel: 'Main Session · Author Blindspot',
  mainSessionTitle: 'Knows your whole chat history',
  mainSessionDesc: 'Because it helped anchor and draft the piece, it unconsciously patches over logical leaps—so it must never grade its own homework.',
  wallLabel: 'CONTEXT WALL',
  readers: [
    {
      name: 'Structure Reader A',
      input: 'brief.md + draft.md',
      checks: [
        'Audits every section against your locked reader and falsifiable claim',
        'Catches logical jumps, repeated beats, fake causality, and bloat',
        'Proposes structural cuts and re-ordering rather than surface polish'
      ]
    },
    {
      name: 'Voice Reader B',
      input: 'draft.md only · Blind',
      checks: [
        'Reads completely cold like a first-time subscriber',
        'Hunts AI-isms, hollow adjectives, and pretentious jargon metaphors',
        'Flags your sharpest details so revisions never sand them down'
      ]
    }
  ],
  gateTitle: 'Anti-Smoothing Gate (Reorganizing, not smoothing)',
  gateSub: 'Every review note passes through three editorial filters before touching the draft',
  gateItems: [
    {
      action: 'accept',
      badge: '✓ Accept · Cut Fluff',
      title: 'Delete 180 words of throat-clearing',
      desc: 'Pull the concrete incident straight into paragraph one so the essay earns attention immediately.'
    },
    {
      action: 'reject',
      badge: '✕ Reject · No Smoothing',
      title: 'Refuse corporate-speak rewrites',
      desc: 'Block suggestions to make sharp, lived phrasing "more neutral"—conviction is the whole point.'
    },
    {
      action: 'accept',
      badge: '✓ Restore · Read Aloud',
      title: 'Restore texture after heavy cuts',
      desc: 'Read the tighter draft aloud to catch rhythm stumbles and bring back any vivid detail trimmed by mistake.'
    }
  ],
  principlesEyebrow: 'Editorial Principles',
  principlesTitle: 'Five principles baked into every prompt',
  principles: [
    { num: 'I', title: 'Human clay, AI scaffold', desc: 'AI never ghostwrites the piece. Thin drafts are flagged as content problems and routed back to Anchor.' },
    { num: 'II', title: 'Two isolated cold readers', desc: 'Structure Reader audits brief + draft; Voice Reader reads draft blind—zero shared bias.' },
    { num: 'III', title: 'Reorganizing, not smoothing', desc: 'Move blocks and cut bloat while rejecting edits that flatten colloquial punch or strong analogies.' },
    { num: 'IV', title: 'Clear, cross-lingual prose', desc: 'Strip pretentious jargon while keeping explanatory analogies that lower cognitive load.' },
    { num: 'V', title: 'Read aloud before shipping', desc: 'Your ear catches awkward cadence and monotone sentences that your eyes glide right past.' }
  ],
  toolsEyebrow: 'Modular Skillset',
  toolsTitle: 'Run the full five-act arc—or pick up any standalone desk tool',
  toolsLead: 'Invoke using-vero for deep essays, or call individual method skills on any draft in seconds.',
  ribbonEntry: 'using-vero (entry)',
  ribbonRewrite: 'rewriting (upstream structural loop)',
  standaloneTools: [
    {
      name: 'editorial-review',
      tag: 'Dual Cold Read',
      desc: 'Spawn isolated Structure and Voice reviewers on any draft immediately.',
      prompt: 'Use editorial-review to run two isolated cold readers on this draft for structure and voice.'
    },
    {
      name: 'voice-cleanup',
      tag: 'Voice Cleanup',
      desc: 'Lightly clean dictated transcripts: strip verbal fillers and fix punctuation while keeping cadence.',
      prompt: 'Use voice-cleanup to lightly clean this voice transcript—strip fillers only and keep my rhythm.'
    },
    {
      name: 'anti-slop-scan',
      tag: 'Anti-Slop Scan',
      desc: 'Scan any draft for AI clichés, hollow adjectives, jargon metaphors, and fake causal transitions.',
      prompt: 'Use anti-slop-scan to flag AI-isms, hollow adjectives, and fake causal transitions in this draft.'
    },
    {
      name: 'fact-checking',
      tag: 'Fact Check',
      desc: 'Verify stats, quotes, and primary citations—eliminate vague "studies show" claims.',
      prompt: 'Use fact-checking to verify every stat, quote, and vague citation in this draft.'
    }
  ],
  setupEyebrow: 'On Your Desk',
  setupTitle: 'Three minutes to install across Claude Code, Codex, or Antigravity',
  installTitle: 'Multi-Host Install',
  copy: 'Copy',
  copied: 'Copied',
  hostSteps: {
    cc: ['Register the marketplace and install inside Claude Code:', 'Open a new session and say "Start a new essay with Vero".'],
    codex: ['Add the marketplace and plugin in terminal:', 'Start a new session with all writing skills active.'],
    agy: ['Install with a single command:', 'Open a new Antigravity session with all skills ready.']
  },
  installNote: 'Normal writing chats stay untouched—having .vero/ in a repo never forces every conversation into the workflow.',
  cabinetTitle: '.vero/ Filing Cabinet',
  cabinetItems: [
    ['articles/<slug>/brief.md', 'Reader profile, gap, and falsifiable claim'],
    ['articles/<slug>/research/', 'Verified primary sources and citations'],
    ['articles/<slug>/outline.md', 'Hook, beat progression, and story slots'],
    ['articles/<slug>/draft.md', 'Human-written or voice-cleaned draft'],
    ['articles/<slug>/reviews/', 'Outline, structure, and voice reports'],
    ['articles/<slug>/final.md', 'Read-aloud verified final piece'],
    ['materials/', 'Topic-indexed reusable material bank'],
    ['archived/', 'Archived completed essay folders']
  ],
  colophonQuote: 'Never let the model think for you—or sand down your voice.',
  colophonCta: 'View Repository on GitHub'
}
