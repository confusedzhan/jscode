// Одна кликабельная зона письма или сайта.
// Во время ответа её можно отметить, после проверки она окрашивается по итогу.
export function zoneStatus(part, marked) {
  if (part.danger && marked) return 'found'
  if (part.danger && !marked) return 'missed'
  if (!part.danger && marked) return 'false'
  return 'neutral'
}

export default function Zone({ part, marked, reviewing, onToggle, children }) {
  const status = reviewing ? zoneStatus(part, marked) : marked ? 'marked' : 'idle'
  return (
    <button
      type="button"
      className={`zone zone-${part.type ?? 'field'} zone-${status}`}
      aria-pressed={marked}
      disabled={reviewing}
      onClick={() => onToggle(part.id)}
      title={reviewing ? part.why : 'Нажмите, чтобы отметить как опасное'}
    >
      {children ?? part.text}
    </button>
  )
}
