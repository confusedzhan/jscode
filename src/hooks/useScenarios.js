import { useEffect, useState } from 'react'

// Загружает сценарии из public/scenarios.json. Возвращает данные и состояния loading / error.
export function useScenarios() {
  const [scenarios, setScenarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(`${import.meta.env.BASE_URL}scenarios.json`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Сервер ответил ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Неверный формат файла сценариев')
        setScenarios(data)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [attempt])

  const retry = () => setAttempt((n) => n + 1)
  return { scenarios, loading, error, retry }
}
