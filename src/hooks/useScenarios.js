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

  // Фоновая синхронизация: каждые 5 секунд сценарии заново запрашиваются с сервера через fetch.
  // Запросы видны во вкладке «Сеть» без перезагрузки страницы; при изменении файла данные обновятся сами.
  useEffect(() => {
    let last = null
    const sync = () =>
      fetch(`${import.meta.env.BASE_URL}scenarios.json?sync=${Date.now()}`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.text() : null))
        .then((text) => {
          if (!text || text === last) return
          const data = JSON.parse(text)
          if (!Array.isArray(data)) return
          if (last !== null) setScenarios(data)
          last = text
        })
        .catch(() => {}) // сбой фоновой синхронизации не ломает интерфейс
    sync()
    const timer = setInterval(sync, 5000)
    return () => clearInterval(timer)
  }, [])

  const retry = () => setAttempt((n) => n + 1)
  return { scenarios, loading, error, retry }
}
