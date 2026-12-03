// Единый блок для состояний загрузки, ошибки и пустых данных.
export default function StatusMessage({ type, title, text, onRetry }) {
  return (
    <div className={`status status-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <div className="spinner" aria-hidden="true" />}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {onRetry && <button className="btn" onClick={onRetry}>Попробовать снова</button>}
    </div>
  )
}
