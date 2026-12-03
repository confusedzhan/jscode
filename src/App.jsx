import { useState } from 'react'
import { useScenarios } from './hooks/useScenarios'
import ScenarioList from './components/ScenarioList'
import StatusMessage from './components/StatusMessage'

export default function App() {
  const { scenarios, loading, error, retry } = useScenarios()
  const [currentId, setCurrentId] = useState(null)
  const [results] = useState({})

  if (loading) return <StatusMessage type="loading" title="Загружаем сценарии…" />
  if (error) return <StatusMessage type="error" title="Не удалось загрузить сценарии" text={error} onRetry={retry} />
  if (scenarios.length === 0) return <StatusMessage type="empty" title="Сценариев пока нет" text="Добавьте их в public/scenarios.json." />

  const current = scenarios.find((s) => s.id === currentId) ?? scenarios[0]

  return (
    <div className="layout">
      <ScenarioList scenarios={scenarios} currentId={current.id} results={results} onSelect={setCurrentId} />
      <main><h1>{current.title}</h1></main>
    </div>
  )
}
