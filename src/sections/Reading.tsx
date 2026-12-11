import { useState, useEffect, memo } from 'react'
import { steps, statuses, roles, faq, roleSymbols } from '../data/workflow'
import { Mini, Glyph } from '../assets/illustrations/FlowArt'
import { L } from '../lib/i18n'
export const Reading = memo(function Reading({
  open
}: {
  open: (id: string) => void
}) {
  const [active, setActive] = useState(steps[0].id),
    [status, setStatus] = useState(statuses[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting)
            setActive((e.target as HTMLElement).dataset.step!)
      },
      { rootMargin: '-12% 0px -50%' }
    )
    document
      .querySelectorAll('[data-step]')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <section className="reading" id="walk">
        <div className="sticky">
          <h2>{L('อ่านทีละขั้น', 'Step by step')}</h2>
          <Mini ids={steps.map((s) => s.id)} active={active} />
        </div>
        <div className="timeline">
          {steps.map((s, i) => (
            <article
              data-step={s.id}
              key={s.id}
              className={active === s.id ? 'selected' : ''}
            >
              <small>
                {s.role} · {s.durationLabel}
              </small>
              <h3>
                <button onClick={() => open(s.id)}>
                  {String(i + 1).padStart(2, '0')}　{s.title}
                </button>
              </h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>{L('สถานะของคำขอ', 'Application statuses')}</h2>
        <div className="status-strip">
          {statuses.map((s) => (
            <button
              className={s.color}
              key={s.id}
              aria-pressed={s === status}
              onClick={() => setStatus(s)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p>{L('ขั้นที่เกี่ยวข้องกับสถานะ', 'Steps linked to the status')} “{status.label}”</p>
        <div className="actions">
          {status.from.map((id) => (
            <button key={id} onClick={() => open(id)}>
              {steps.find((s) => s.id === id)?.title}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2>{L('หน่วยงานไหนรับช่วงไหน', 'Which agency handles which part')}</h2>
        {roles.map((role) => (
          <div className="role-row" key={role}>
            <strong>
              {roleSymbols[role] ? (
                <svg
                  aria-hidden="true"
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                >
                  <path
                    d={roleSymbols[role]}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              ) : (
                <Glyph type="action" />
              )}{' '}
              {role}
            </strong>
            <div>
              {steps
                .filter((s) => s.role === role)
                .map((s) => (
                  <button key={s.id} onClick={() => open(s.id)}>
                    {s.title}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </section>
      {faq.length > 0 && (
        <section id="faq">
          <h2>{L('คำถามที่พบบ่อย', 'Frequently asked questions')}</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      )}
    </>
  )
})
