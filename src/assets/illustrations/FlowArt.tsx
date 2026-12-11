import { steps, type Kind } from '../../data/workflow'
export function Glyph({ type, size = 20 }: { type: Kind; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {type === 'decision' ? (
        <path d="m12 2 10 10-10 10L2 12Z" />
      ) : type === 'system' ? (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 11h18m-14-3h2m-2 7h2" />
        </>
      ) : type === 'action' ? (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 10h10M7 14h6" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="8" />
          {type === 'end' && <circle cx="12" cy="12" r="4" />}
        </>
      )}
    </svg>
  )
}
export function Mini({
  ids = steps.slice(0, 5).map((s) => s.id),
  active,
  animate = false
}: {
  ids?: string[]
  active?: string
  animate?: boolean
}) {
  const list = ids.map((id) => steps.find((s) => s.id === id)!)
  return (
    <svg
      viewBox={'0 0 300 ' + (list.length * 32 + 12)}
      role="img"
      aria-label={list.map((s) => s.title).join(', ')}
    >
      <path
        d={'M21 20v' + (list.length - 1) * 32}
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      {list.map((s, i) => (
        <g
          key={s.id}
          transform={'translate(12 ' + (10 + i * 32) + ')'}
          color="var(--ink)"
        >
          <rect width="18" height="21" fill="var(--surface)" />
          <Glyph type={s.type} size={18} />
          <text
            x="39"
            y="14"
            fill="currentColor"
            fontFamily="inherit"
            fontSize="13"
            fontWeight={active === s.id ? 700 : 400}
          >
            {s.title}
          </text>
          <text
            x="285"
            y="14"
            textAnchor="end"
            fill="var(--muted)"
            fontSize="11"
          >
            {s.role}
          </text>
          {active === s.id && (
            <circle cx="27" cy="9" r="3" fill="var(--accent)" />
          )}
        </g>
      ))}
      {animate && (
        <circle
          className="mini-token"
          cx="21"
          cy="20"
          r="3.5"
          fill="var(--accent)"
        />
      )}
    </svg>
  )
}
