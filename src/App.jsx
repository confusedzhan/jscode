import { useState } from 'react'
import { useScenarios } from './hooks/useScenarios'
import ScenarioList from './components/ScenarioList'
import ScenarioView from './components/ScenarioView'
import AnswerForm from './components/AnswerForm'
import Review from './components/Review'
import ScoreBoard from './components/ScoreBoard'
import StatusMessage from './components/StatusMessage'

// Считает итог по сценарию: +1 за найденную зону, −1 за ложную, +2 за верный вердикт.
function grade(scenario, marks, verdict) {
  const dangers = scenario.parts.filter((p) => p.danger)
  const found = dangers.filter((p) => marks.includes(p.id)).length
  const falsePositives = marks.filter((id) => !dangers.some((p) => p.id === id)).length
  const verdictOk = (verdict === 'phishing') === scenario.isPhishing
  return {
    found,
    missed: dangers.length - found,
    falsePositives,
    verdictOk,
    score: Math.max(0, found - falsePositives + (verdictOk ? 2 : 0)),
    max: dangers.length + 2,
  }
}

export default function App() {
  const { scenarios, loading, error, retry } = useScenarios()
  const [currentId, setCurrentId] = useState(null)
  const [marks, setMarks] = useState({})     // { [scenarioId]: [partId, ...] }
  const [answers, setAnswers] = useState({}) // { [scenarioId]: { verdict, reason } }
  const [results, setResults] = useState({}) // { [scenarioId]: итог grade() }

  if (loading) return <StatusMessage type="loading" title="Загружаем сценарии…" />
  if (error) return <StatusMessage type="error" title="Не удалось загрузить сценарии" text={error} onRetry={retry} />
  if (scenarios.length === 0) return <StatusMessage type="empty" title="Сценариев пока нет" text="Добавьте их в public/scenarios.json." />

  const index = Math.max(0, scenarios.findIndex((s) => s.id === currentId))
  const current = scenarios[index]
  const currentMarks = marks[current.id] ?? []
  const result = results[current.id]
  const next = scenarios[index + 1]

  const toggle = (partId) =>
    setMarks((m) => {
      const list = m[current.id] ?? []
      return { ...m, [current.id]: list.includes(partId) ? list.filter((id) => id !== partId) : [...list, partId] }
    })

  const submit = (answer) => {
    setAnswers((a) => ({ ...a, [current.id]: answer }))
    setResults((r) => ({ ...r, [current.id]: grade(current, currentMarks, answer.verdict) }))
  }

  const resetScenario = (id) => {
    const drop = (obj) => { const copy = { ...obj }; delete copy[id]; return copy }
    setMarks(drop); setAnswers(drop); setResults(drop)
  }

  const resetAll = () => { setMarks({}); setAnswers({}); setResults({}); setCurrentId(scenarios[0].id) }

  return (
    <>
      <ScoreBoard results={results} total={scenarios.length} onReset={resetAll} />
      <div className="layout">
        <ScenarioList scenarios={scenarios} currentId={current.id} results={results} onSelect={setCurrentId} />
        <main className="workspace">
          <div className="task">
            <h1>{current.title}</h1>
            <span className="level">Сложность: {current.level}</span>
            <p className="task-text">
              {result
                ? 'Наведите на зону, чтобы увидеть пояснение. Зелёные — найдены, красные — пропущены, жёлтые — ложные срабатывания.'
                : 'Нажмите на все подозрительные места: адрес, ссылку, поле ввода, требование срочности. Потом вынесите вердикт.'}
            </p>
          </div>

          <ScenarioView scenario={current} marks={currentMarks} reviewing={Boolean(result)} onToggle={toggle} />

          {result ? (
            <Review
              scenario={current}
              marks={currentMarks}
              answer={answers[current.id]}
              result={result}
              onRetry={() => resetScenario(current.id)}
              onNext={next ? () => setCurrentId(next.id) : null}
            />
          ) : (
            <AnswerForm key={current.id} marksCount={currentMarks.length} onSubmit={submit} />
          )}
        </main>
      </div>
    </>
  )
}
