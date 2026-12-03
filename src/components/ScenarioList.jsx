// Список сценариев слева. Отмечает пройденные и показывает их результат.
export default function ScenarioList({ scenarios, currentId, results, onSelect }) {
  return (
    <nav className="list" aria-label="Сценарии">
      <h2>Сценарии</h2>
      <ol>
        {scenarios.map((s) => {
          const r = results[s.id]
          return (
            <li key={s.id}>
              <button
                className={`list-item ${s.id === currentId ? 'active' : ''}`}
                onClick={() => onSelect(s.id)}
              >
                <span className="list-icon">{s.kind === 'email' ? '✉️' : '🌐'}</span>
                <span className="list-title">{s.title}</span>
                <span className={`list-status ${r ? (r.verdictOk ? 'ok' : 'bad') : ''}`}>
                  {r ? `${r.score} б.` : s.level}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
