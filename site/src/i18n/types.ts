export type Locale = 'zh' | 'en'

const GIT_ORIGIN = ['https:', '', 'github.com', 'reflux-studio', 'vero'].join('/')
export const REPO_URL = GIT_ORIGIN
export const SKILLS_BASE = `${GIT_ORIGIN}/blob/main/skills/`

export interface DeskNote {
  tone: 'red' | 'blue' | 'plain'
  author: string
  text: string
}

export interface DeskState {
  id: 'slop' | 'clay' | 'vero'
  label: string
  file: string
  kicker: string
  meta: string
  notesTitle: string
  notes: DeskNote[]
  verdict: string
}

export interface FolioLine {
  cls: string
  text: string
}

export interface FolioStage {
  id: string
  num: string
  name: string
  skill: string
  human: string
  ai: string
  redline: string
  artifacts: string[]
  file: string
  lines: FolioLine[]
}

export interface VeroContent {
  meta: {
    htmlLang: string
    title: string
    description: string
  }
  skip: string
  issueTag: string
  nav: readonly (readonly [string, string])[]
  heroBadge: string
  heroSubBadge: string
  heroTitlePrefix: string
  heroTitleEmphasis: string
  heroTitleSuffix: string
  heroLead: string
  ctaStart: string
  ctaRepo: string
  deskStates: DeskState[]
  rulersEyebrow: string
  rulersTitle: string
  rulersLead: string
  rulers: {
    num: string
    title: string
    badge: string
    desc: string
    highlight?: boolean
  }[]
  folioEyebrow: string
  folioTitle: string
  folioLead: string
  labelHuman: string
  labelAi: string
  labelRedline: string
  folioStages: FolioStage[]
  coldEyebrow: string
  coldTitle: string
  coldLead: string
  mainSessionLabel: string
  mainSessionTitle: string
  mainSessionDesc: string
  wallLabel: string
  readers: {
    name: string
    input: string
    checks: string[]
  }[]
  gateTitle: string
  gateSub: string
  gateItems: {
    action: 'accept' | 'reject'
    badge: string
    title: string
    desc: string
  }[]
  principlesEyebrow: string
  principlesTitle: string
  principles: {
    num: string
    title: string
    desc: string
  }[]
  toolsEyebrow: string
  toolsTitle: string
  toolsLead: string
  ribbonEntry: string
  ribbonRewrite: string
  standaloneTools: {
    name: string
    tag: string
    desc: string
    prompt: string
  }[]
  setupEyebrow: string
  setupTitle: string
  installTitle: string
  copy: string
  copied: string
  hostSteps: {
    cc: readonly [string, string]
    codex: readonly [string, string]
    agy: readonly [string, string]
  }
  installNote: string
  cabinetTitle: string
  cabinetItems: readonly (readonly [string, string])[]
  colophonQuote: string
  colophonCta: string
}
