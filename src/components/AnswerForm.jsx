import { useState } from 'react'

const MIN = 20
const MAX = 500

function validate({ verdict, reason }, marksCount) {
  const errors = {}
  if (!verdict) errors.verdict = 'Выберите: фишинг или безопасно.'
  const text = reason.trim()
  if (text.length < MIN) errors.reason = `Объясните своими словами — минимум ${MIN} символов (сейчас ${text.length}).`
  else if (text.length > MAX) errors.reason = `Не больше ${MAX} символов.`
  if (verdict === 'phishing' && marksCount === 0) errors.marks = 'Вы считаете это фишингом — отметьте хотя бы одну опасную зону.'
  return errors
}

// Форма ответа с контролируемыми полями и проверкой ввода.
export default function AnswerForm({ marksCount, onSubmit, busy = false, serverError = null }) {
  const [values, setValues] = useState({ verdict: '', reason: '' })
  const [submitted, setSubmitted] = useState(false)
  const errors = validate(values, marksCount)
  const show = (key) => submitted && errors[key]

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (!busy && Object.keys(errors).length === 0) onSubmit({ verdict: values.verdict, reason: values.reason.trim() })
  }

  return (
    <form className="answer" onSubmit={submit} noValidate>
      <fieldset>
        <legend>Ваш вердикт</legend>
        <label className="radio">
          <input type="radio" name="verdict" value="phishing" checked={values.verdict === 'phishing'} onChange={change} />
          🎣 Это фишинг
        </label>
        <label className="radio">
          <input type="radio" name="verdict" value="safe" checked={values.verdict === 'safe'} onChange={change} />
          ✅ Выглядит безопасно
        </label>
        {show('verdict') && <p className="error">{errors.verdict}</p>}
      </fieldset>

      <label className="field">
        <span>Почему вы так считаете?</span>
        <textarea
          name="reason"
          rows={4}
          maxLength={MAX + 50}
          value={values.reason}
          onChange={change}
          placeholder="Например: адрес отправителя не совпадает с доменом банка, просят CVV…"
          aria-invalid={Boolean(show('reason'))}
        />
        <small className="counter">{values.reason.trim().length} / {MAX}</small>
      </label>
      {show('reason') && <p className="error">{errors.reason}</p>}
      {show('marks') && <p className="error">{errors.marks}</p>}

      <p className="hint">Отмечено зон: <b>{marksCount}</b></p>
      {serverError && <p className="error">Не удалось проверить: {serverError}</p>}
      <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Проверяем…' : 'Проверить'}</button>
    </form>
  )
}
