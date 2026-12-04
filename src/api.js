// Запрашивает эталон сценария с сервера при каждой проверке ответа.
// cache: 'no-store' — чтобы браузер каждый раз делал настоящий сетевой запрос (виден во вкладке «Сеть»).
export async function fetchScenario(id) {
  const res = await fetch(`${import.meta.env.BASE_URL}scenarios.json?check=${encodeURIComponent(id)}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`Сервер ответил ${res.status}`)
  const data = await res.json()
  const scenario = Array.isArray(data) && data.find((s) => s.id === id)
  if (!scenario) throw new Error('Сценарий не найден на сервере')
  return scenario
}
