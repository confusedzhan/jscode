import Zone from './Zone'

// Показывает письмо или страницу сайта. Каждая часть — отдельная зона.
export default function ScenarioView({ scenario, marks, reviewing, onToggle }) {
  const header = scenario.parts.filter((p) => p.slot === 'header')
  const body = scenario.parts.filter((p) => p.slot === 'body')

  const zone = (part, children) => (
    <Zone key={part.id} part={part} marked={marks.includes(part.id)} reviewing={reviewing} onToggle={onToggle}>
      {children}
    </Zone>
  )

  if (scenario.kind === 'site') {
    return (
      <div className="frame browser">
        <div className="browser-bar">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          {header.map((p) =>
            zone(p, <><span className="lock">{p.text.startsWith('https') ? '🔒' : '⚠️'}</span>{p.text}</>),
          )}
        </div>
        <div className="browser-page">{body.map((p) => zone(p))}</div>
      </div>
    )
  }

  return (
    <div className="frame mail">
      <div className="mail-head">
        {header.map((p) => (
          <div className="mail-row" key={p.id}>
            <span className="mail-label">{p.label}:</span>
            {zone(p)}
          </div>
        ))}
      </div>
      <div className="mail-body">
        {body.map((p) => zone(p, p.type === 'attachment' ? <>📎 {p.text}</> : undefined))}
      </div>
    </div>
  )
}
