import { useState } from 'react'
import { SKILLS_BASE, type VeroContent } from '../i18n/content'

export default function EditorialFolio({ t }: { t: VeroContent }) {
  const [idx, setIdx] = useState(0)
  const stage = t.folioStages[idx]

  return (
    <div>
      <div className="folio-tabs" role="tablist" aria-label={t.folioTitle}>
        {t.folioStages.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            className="folio-tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
          >
            <small>{s.num}</small>
            <strong>{s.name}</strong>
          </button>
        ))}
      </div>

      <div className="folio-body" role="tabpanel">
        <div className="folio-left">
          <div className="role-block human">
            <span>{t.labelHuman}</span>
            <p>{stage.human}</p>
          </div>
          <div className="role-block">
            <span>{t.labelAi}</span>
            <p>{stage.ai}</p>
          </div>
          <div className="role-block redline">
            <span>{t.labelRedline}</span>
            <p>{stage.redline}</p>
          </div>

          <div className="folio-meta">
            <div className="folio-chips">
              {stage.artifacts.map((a) => (
                <code key={a}>{a}</code>
              ))}
            </div>
            <a
              className="folio-link"
              href={`${SKILLS_BASE}${stage.skill}/SKILL.md`}
              target="_blank"
              rel="noopener"
            >
              vero:{stage.skill} ↗
            </a>
          </div>
        </div>

        <div className="folio-right">
          <div className="stationery-head">
            <span>{stage.file}</span>
            <span>Markdown</span>
          </div>
          <div className="stationery-lines">
            {stage.lines.map((line, i) => (
              <div key={i} className={line.cls}>
                {line.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
