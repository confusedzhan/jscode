// Общий счёт по всем пройденным сценариям.
export default function ScoreBoard({ results, total, onReset }) {
  const list = Object.values(results)
  const sum = (key) => list.reduce((acc, r) => acc + r[key], 0)
  const score = sum('score')
  const max = sum('max')
  const correct = list.filter((r) => r.verdictOk).length
  const percent = max ? Math.round((score / max) * 100) : 0

  return (
    <header className="scoreboard">
      <div className="brand">🎣 Антифишинг-тренажёр</div>
      <div className="score-items">
        <span>Пройдено: <b>{list.length}/{total}</b></span>
        <span>Верных вердиктов: <b>{correct}</b></span>
        <span>Найдено: <b>{sum('found')}</b></span>
        <span>Пропущено: <b>{sum('missed')}</b></span>
        <span>Ложных: <b>{sum('falsePositives')}</b></span>
        <span className="score-total">Баллы: <b>{score}/{max}</b> ({percent}%)</span>
        {list.length > 0 && <button className="btn btn-small" onClick={onReset}>Сбросить</button>}
      </div>
    </header>
  )
}
