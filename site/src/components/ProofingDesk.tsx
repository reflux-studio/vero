import { useState } from 'react'
import type { Locale, VeroContent } from '../i18n/content'

export default function ProofingDesk({ lang, t }: { lang: Locale; t: VeroContent }) {
  const [mode, setMode] = useState<'slop' | 'clay' | 'vero'>('vero')
  const active = t.deskStates.find((s) => s.id === mode) ?? t.deskStates[2]

  return (
    <div className="desk">
      <div className="desk-bar">
        <div className="desk-tabs" role="tablist" aria-label="Manuscript state">
          {t.deskStates.map((st) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              className="desk-tab"
              aria-selected={mode === st.id}
              onClick={() => setMode(st.id)}
            >
              <span className={`desk-dot ${st.id}`} aria-hidden="true" />
              <span>{st.label}</span>
            </button>
          ))}
        </div>
        <span className="desk-file">{active.file}</span>
      </div>

      <div className="desk-spread" role="tabpanel">
        <div className="manuscript">
          <div className="manuscript-kicker">
            <span>{active.kicker}</span>
            <span>{active.meta}</span>
          </div>

          <div className="manuscript-body">
            {lang === 'zh' ? (
              mode === 'slop' ? (
                <>
                  <p>
                    <span className="mark-slop">随着人工智能技术的迅猛发展</span>，AI 编码工具正在深刻重塑软件工程范式。
                    <span className="mark-slop">研究表明</span>，合理运用大模型能够显著提升团队研发效能。
                  </p>
                  <p>
                    <span className="mark-slop">不仅如此，值得注意的是</span>，在享受技术红利的同时，研发团队也面临着代码质量与可维护性的双重挑战。因此，建立完善的工程规范显得尤为重要。
                  </p>
                </>
              ) : mode === 'clay' ? (
                <>
                  <p>
                    <span className="mark-filler">就是说</span>上周我们拿 AI 跑一个需求，<span className="mark-filler">然后那个</span>半小时就吐了 800 行代码，当时大家都觉得太爽了。结果上线前测了三天，把老模块隐式状态全改炸了。
                  </p>
                  <p>
                    我现在越来越觉得，让 AI 自己乱写就像<span className="mark-keep">在街边发传单</span>，印得飞快，但你根本不知道发给了谁。<span className="mark-filler">反正就是</span>代码越便宜，人越不能把设计和验收权交出去。
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <span className="mark-cut">随着 AI 编码工具普及，团队越来越容易忽视返工成本。</span>
                    上周我们用 AI 半小时吐出 800 行代码，随后花了整整三天修它顺手改炸的老模块状态。
                  </p>
                  <p>
                    没有边界约束的 AI 编码就像<span className="mark-keep">在街边发传单</span>——印得飞快，却没人对去向负责。代码生成越便宜，人越必须握紧<span className="mark-keep">设计与验收权</span>。
                  </p>
                </>
              )
            ) : mode === 'slop' ? (
              <>
                <p>
                  <span className="mark-slop">In today’s rapidly evolving landscape</span>, AI coding tools are fundamentally transforming software engineering.{' '}
                  <span className="mark-slop">Studies show</span> that teams leveraging LLMs achieve significant productivity gains.
                </p>
                <p>
                  <span className="mark-slop">Moreover, it is worth noting</span> that balancing velocity with maintainability remains a crucial challenge for modern organizations.
                </p>
              </>
            ) : mode === 'clay' ? (
              <>
                <p>
                  <span className="mark-filler">So like,</span> last week we let the agent generate 800 lines in thirty minutes,{' '}
                  <span className="mark-filler">and you know,</span> it felt amazing until we spent three straight days untangling broken legacy state.
                </p>
                <p>
                  Honestly, unconstrained AI coding feels like <span className="mark-keep">handing out flyers on a windy street</span>—fast to print, zero ownership.{' '}
                  <span className="mark-filler">Basically,</span> the cheaper code gets, the tighter humans have to hold design and acceptance.
                </p>
              </>
            ) : (
              <>
                <p>
                  <span className="mark-cut">As AI coding grows popular, teams often overlook hidden rework costs.</span>{' '}
                  Last week an agent wrote 800 lines in thirty minutes—and cost us three straight days untangling broken legacy state.
                </p>
                <p>
                  Unconstrained AI coding feels like <span className="mark-keep">handing out flyers on a windy street</span>: fast to print, zero ownership. The cheaper code gets, the tighter humans must hold{' '}
                  <span className="mark-keep">design and acceptance</span>.
                </p>
              </>
            )}
          </div>
        </div>

        <aside className="margin-notes">
          <div className="margin-title">{active.notesTitle}</div>
          {active.notes.map((n) => (
            <div key={n.author} className={`note-card ${n.tone}`}>
              <b>{n.author}</b>
              {n.text}
            </div>
          ))}
          <div className="desk-verdict">{active.verdict}</div>
        </aside>
      </div>
    </div>
  )
}
