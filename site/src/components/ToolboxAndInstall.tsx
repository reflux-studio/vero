import { useRef, useState } from 'react'
import { SKILLS_BASE, type VeroContent } from '../i18n/content'

const ORG = 'reflux-studio'
const PKG = 'vero'

const HOST_CMDS = {
  cc: [
    `/plugin marketplace add ${ORG}/${PKG}`,
    `/plugin install ${PKG}@${PKG}`
  ],
  codex: [
    `codex plugin marketplace add ${ORG}/${PKG}`,
    `codex plugin add ${PKG}@${PKG}`
  ],
  agy: [
    `agy plugin install https://github.com/${ORG}/${PKG}`
  ]
} as const

type HostKey = keyof typeof HOST_CMDS

export function StandaloneTools({ t }: { t: VeroContent }) {
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const copyText = (key: string, value: string) => {
    const finish = () => {
      setCopied(key)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(null), 1600)
    }
    navigator.clipboard?.writeText(value).then(finish, finish) ?? finish()
  }

  return (
    <div className="tools-grid">
      {t.standaloneTools.map((tool) => (
        <div key={tool.name} className="tool-card">
          <div className="tool-top">
            <a href={`${SKILLS_BASE}${tool.name}/SKILL.md`} target="_blank" rel="noopener">
              {tool.name} ↗
            </a>
            <small>{tool.tag}</small>
          </div>
          <p>{tool.desc}</p>
          <div className="tool-prompt">
            <span>{tool.prompt}</span>
            <button
              type="button"
              className="copy-mini"
              onClick={() => copyText(tool.name, tool.prompt)}
            >
              {copied === tool.name ? t.copied : t.copy}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export function InstallPanel({ t }: { t: VeroContent }) {
  const [host, setHost] = useState<HostKey>('cc')
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const copyCmd = (key: string, value: string) => {
    const finish = () => {
      setCopied(key)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(null), 1600)
    }
    navigator.clipboard?.writeText(value).then(finish, finish) ?? finish()
  }

  const cmds = HOST_CMDS[host]
  const steps = t.hostSteps[host]

  return (
    <div className="install-box">
      <div className="box-head">
        <h3>{t.installTitle}</h3>
        <div className="host-tabs" role="group" aria-label="Host">
          <button type="button" aria-pressed={host === 'cc'} onClick={() => setHost('cc')}>Claude Code</button>
          <button type="button" aria-pressed={host === 'codex'} onClick={() => setHost('codex')}>Codex</button>
          <button type="button" aria-pressed={host === 'agy'} onClick={() => setHost('agy')}>Antigravity</button>
        </div>
      </div>

      <p className="install-step">{steps[0]}</p>
      {cmds.map((cmd, idx) => (
        <div key={cmd} className="cmd-row">
          <code>{cmd}</code>
          <button
            type="button"
            onClick={() => copyCmd(`${host}-${idx}`, cmd)}
          >
            {copied === `${host}-${idx}` ? t.copied : t.copy}
          </button>
        </div>
      ))}
      <p className="install-step">{steps[1]}</p>
      <p className="install-note">{t.installNote}</p>
    </div>
  )
}
