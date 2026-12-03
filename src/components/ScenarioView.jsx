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
    const heading = body.find((p) => p.type === 'heading')
    return (
      <div className="frame browser">
        <div className="browser-tabs">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="tab">🌐 {heading ? heading.text : scenario.title}</span>
        </div>
        <div className="browser-bar">
          <span className="nav" aria-hidden="true">← → ⟳</span>
          {header.map((p) =>
            zone(p, <><span className="lock">{p.text.startsWith('https') ? '🔒' : '⚠️'}</span>{p.text}</>),
          )}
        </div>
        <div className="browser-page">{body.map((p) => zone(p))}</div>
      </div>
    )
  }

  const from = header.find((p) => p.id === 'from')
  const initial = (from?.text.replace(/[^A-Za-zА-Яа-яЁё]/g, '')[0] ?? '?').toUpperCase()

  return (
    <div className="frame mail">
      <div className="mail-toolbar" aria-hidden="true">
        <span>✉️ Входящие</span>
        <span className="mail-tools">↩ Ответить · ↪ Переслать · 🗑</span>
      </div>
      <div className="mail-head">
        <span className="avatar" aria-hidden="true">{initial}</span>
        <div className="mail-fields">
          {header.map((p) => (
            <div className="mail-row" key={p.id}>
              <span className="mail-label">{p.label}:</span>
              {zone(p)}
            </div>
          ))}
        </div>
      </div>
      <div className="mail-body">
        {body.map((p) => zone(p, p.type === 'attachment' ? <>📎 {p.text}</> : undefined))}
      </div>
    </div>
  )
}
