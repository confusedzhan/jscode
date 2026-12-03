import { zoneStatus } from './Zone'

function Group({ title, tone, parts }) {
  if (parts.length === 0) return null
  return (
    <section className={`review-group tone-${tone}`}>
      <h3>{title} — {parts.length}</h3>
      <ul>
        {parts.map((p) => (
          <li key={p.id}>
            <q>{p.text}</q>
            <p>{p.why}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Разбор после ответа: найдено, пропущено, ложные срабатывания и объяснение пользователя.
export default function Review({ scenario, marks, answer, result, onRetry, onNext }) {
  const by = (status) => scenario.parts.filter((p) => zoneStatus(p, marks.includes(p.id)) === status)

  return (
    <div className="review">
      <div className={`verdict ${result.verdictOk ? 'ok' : 'bad'}`}>
        <span className="verdict-icon">{result.verdictOk ? '🛡️' : '🎣'}</span>
        <div>
          <strong>{result.verdictOk ? 'Верно!' : 'Попался на крючок.'}</strong>
          <p>{scenario.isPhishing ? 'Это фишинг.' : 'Это настоящее, безопасное сообщение.'}</p>
        </div>
        <span className="verdict-score"><b>{result.score}</b>/{result.max}</span>
      </div>

      <div className="review-stats">
        <span className="stat found">Найдено: {result.found}</span>
        <span className="stat missed">Пропущено: {result.missed}</span>
        <span className="stat false">Ложных: {result.falsePositives}</span>
      </div>

      <section className="review-group tone-user">
        <h3>Ваше объяснение</h3>
        <blockquote>{answer.reason}</blockquote>
      </section>

      <Group title="Найдено" tone="found" parts={by('found')} />
      <Group title="Пропущено" tone="missed" parts={by('missed')} />
      <Group title="Ложные срабатывания" tone="false" parts={by('false')} />

      <div className="review-actions">
        <button className="btn" onClick={onRetry}>Пройти заново</button>
        {onNext && <button className="btn btn-primary" onClick={onNext}>Следующий сценарий →</button>}
      </div>
    </div>
  )
}
