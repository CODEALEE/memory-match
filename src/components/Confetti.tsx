import { useState } from 'react'

const COLORS = ['#f5b400', '#e07be0', '#8b8bf0', '#2f9e6b', '#ff7a59', '#ffffff']

/** Makes `count` glitter pieces with random positions, sizes and timings. */
function makePieces(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,           // % across the screen
    delay: Math.random() * 0.8,          // seconds before it starts falling
    duration: 2.2 + Math.random() * 1.8, // seconds to fall
    size: 6 + Math.random() * 8,         // px
    drift: (Math.random() - 0.5) * 160,  // px sideways
    color: COLORS[i % COLORS.length],
    round: Math.random() > 0.5,
  }))
}

export function Confetti({ count = 70 }: { count?: number }) {
  // Made once when the popup opens, then kept the same on every re-render
  const [pieces] = useState(() => makePieces(count))

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={p.round ? 'confetti__piece confetti__piece--round' : 'confetti__piece'}
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.round ? p.size : p.size * 0.45,
              background: p.color,
              color: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--drift': `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}