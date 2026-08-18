const COLORS = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-text-muted)']

export default function DonutChart({ data, size = 160, stroke = 22 }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius

  let offsetAcc = 0

  return (
    <div className="donut-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={stroke}
        />
        {total > 0 &&
          data.map((d, i) => {
            if (d.value <= 0) return null
            const fraction = d.value / total
            const dash = fraction * circumference
            const gap = circumference - dash
            const el = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={COLORS[i % COLORS.length]}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={-offsetAcc}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            )
            offsetAcc += dash
            return el
          })}
      </svg>
      <ul className="donut-legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <span className="dot" style={{ background: COLORS[i % COLORS.length] }} />
            {d.label} — {total > 0 ? Math.round((d.value / total) * 100) : 0}%
          </li>
        ))}
      </ul>
    </div>
  )
}
