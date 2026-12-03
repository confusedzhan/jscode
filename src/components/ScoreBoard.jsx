import ProgressRing from './ProgressRing'

// Общий счёт по всем пройденным сценариям.
export default function ScoreBoard({ results, total, onReset, onHome }) {
  const list = Object.values(results)
  const sum = (key) => list.reduce((acc, r) => acc + r[key], 0)
  const score = sum('score')
  const max = sum('max')
  const correct = list.filter((r) => r.verdictOk).length
  const percent = max ? Math.round((score / max) * 100) : 0

  return (
    <header className="scoreboard">
      <button className="brand" onClick={onHome} title="На главную">
        <span className="brand-logo">🎣</span>
        <span>Anti<b>Fish</b></span>
      </button>

      <div className="progress" title={`Пройдено ${list.length} из ${total}`}>
        <div className="progress-bar" style={{ width: `${(list.length / total) * 100}%` }} />
        <span>{list.length}/{total}</span>
      </div>

      <div className="score-items">
        <span className="chip chip-ok">✔ {correct} верно</span>
        <span className="chip chip-found">◎ {sum('found')} найдено</span>
        <span className="chip chip-missed">✘ {sum('missed')} пропущено</span>
        <span className="chip chip-false">? {sum('falsePositives')} ложных</span>
        <span className="score-total">
          <ProgressRing value={percent} />
          <span><b>{score}</b>/{max}<small>баллов</small></span>
        </span>
        {list.length > 0 && <button className="btn btn-ghost btn-small" onClick={onReset}>Сброс</button>}
      </div>
    </header>
  )
}
