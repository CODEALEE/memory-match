import { formatTime } from '../game/format'

interface StatsBarProps {
  level: number
  totalLevels: number
  moves: number
  seconds: number
  matched: number
  pairs: number
}

export function StatsBar({ level, totalLevels, moves, seconds, matched, pairs }: StatsBarProps) {
  const stats = [
    { label: 'Level', value: `${level}/${totalLevels}` },
    { label: 'Time', value: formatTime(seconds) },
    { label: 'Moves', value: moves },
    { label: 'Pairs', value: `${matched}/${pairs}` },
  ]

  return (
    <dl className="stats">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}