// Стартовый экран: о чём тренажёр, как играть, кнопка начала.
const STEPS = [
  { icon: '🔍', title: 'Изучи', text: 'Перед тобой письмо или страница сайта. Читай внимательно: адрес, ссылки, формы.' },
  { icon: '🚩', title: 'Отметь', text: 'Нажми на каждое подозрительное место. Но осторожно: за ложную тревогу снимаются баллы.' },
  { icon: '🧠', title: 'Объясни', text: 'Вынеси вердикт и своими словами объясни почему. Потом получишь подробный разбор.' },
]

export default function Hero({ scenarios, onStart }) {
  const phishing = scenarios.filter((s) => s.isPhishing).length
  const zones = scenarios.reduce((n, s) => n + s.parts.filter((p) => p.danger).length, 0)

  return (
    <section className="hero">
      <div className="hero-text">
        <span className="eyebrow">// тренажёр кибербезопасности</span>
        <h1>
          Не клюй на <span className="gradient">наживку</span>
        </h1>
        <p className="lead">
          Мошенники маскируют письма и сайты под банки, курьеров и госпорталы.
          Научись замечать подделку за несколько секунд.
        </p>
        <div className="hero-stats">
          <div><b>{scenarios.length}</b><span>сценариев</span></div>
          <div><b>{phishing}</b><span>ловушек</span></div>
          <div><b>{zones}</b><span>признаков</span></div>
        </div>
        <button className="btn btn-glow" onClick={onStart}>Начать тренировку →</button>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="mock">
          <div className="mock-row"><span className="mock-avatar">Н</span><span className="mock-line w60" /></div>
          <div className="mock-flag f1">🚩 nordbank-support.top</div>
          <span className="mock-line w90" />
          <span className="mock-line w70" />
          <div className="mock-flag f2">🚩 Введите CVV</div>
          <span className="mock-line w80" />
          <div className="mock-flag f3">🚩 СРОЧНО!!!</div>
          <div className="mock-btn" />
        </div>
        <div className="orbit"><span>🎣</span></div>
      </div>

      <div className="steps">
        {STEPS.map((s, i) => (
          <article className="step" key={s.title}>
            <span className="step-num">0{i + 1}</span>
            <span className="step-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
