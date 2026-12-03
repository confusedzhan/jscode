// Круговой индикатор процента.
export default function ProgressRing({ value, size = 46, stroke = 5 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-bg" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} className="ring-fg" strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={c - (c * value) / 100}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle">{value}%</text>
    </svg>
  )
}
