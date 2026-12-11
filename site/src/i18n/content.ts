import { en } from './en'
import type { Locale, VeroContent } from './types'
import { zh } from './zh'

export { REPO_URL, SKILLS_BASE } from './types'
export type { DeskState, FolioStage, Locale, VeroContent } from './types'

export const content: Record<Locale, VeroContent> = { zh, en }
