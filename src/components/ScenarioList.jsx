// Список сценариев слева. Отмечает пройденные и показывает их результат.
export default function ScenarioList({ scenarios, currentId, results, onSelect }) {
  return (
    <nav className="list" aria-label="Сценарии">
      <h2>Миссии</h2>
      <ol>
        {scenarios.map((s, i) => {
          const r = results[s.id]
          const state = r ? (r.verdictOk ? 'ok' : 'bad') : 'todo'
          return (
            <li key={s.id}>
              <button
                className={`list-item state-${state} ${s.id === currentId ? 'active' : ''}`}
                onClick={() => onSelect(s.id)}
              >
                <span className="list-num">{r ? (r.verdictOk ? '✔' : '✘') : String(i + 1).padStart(2, '0')}</span>
                <span className="list-body">
                  <span className="list-title">{s.kind === 'email' ? '✉️' : '🌐'} {s.title}</span>
                  <span className={`list-level lvl-${s.level}`}>{r ? `${r.score}/${r.max} б.` : s.level}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
