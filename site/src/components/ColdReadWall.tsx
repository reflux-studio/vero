import type { VeroContent } from '../i18n/content'

export default function ColdReadWall({ t }: { t: VeroContent }) {
  return (
    <>
      <div className="isolation-stage">
        <div className="main-session-box">
          <small>{t.mainSessionLabel}</small>
          <h3>{t.mainSessionTitle}</h3>
          <p>{t.mainSessionDesc}</p>
        </div>

        <div className="wall-divider" aria-hidden="true">
          <div className="wall-line" />
          <span className="wall-pill">{t.wallLabel}</span>
          <div className="wall-line" />
        </div>

        <div className="readers-pair">
          {t.readers.map((r) => (
            <div key={r.name} className="reader-card">
              <div className="reader-head">
                <b>{r.name}</b>
                <span className="reader-input">{r.input}</span>
              </div>
              <ul>
                {r.checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="gate-box">
        <div className="gate-header">
          <h3>{t.gateTitle}</h3>
          <span>{t.gateSub}</span>
        </div>
        <div className="gate-list">
          {t.gateItems.map((item) => (
            <div key={item.title} className="gate-item">
              <span className={`gate-tag ${item.action}`}>{item.badge}</span>
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
