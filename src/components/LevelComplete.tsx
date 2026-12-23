import { formatTime } from '../game/format'
import { Confetti } from './Confetti'

interface LevelCompleteProps {
  level: number
  seconds: number
  moves: number
  stars: number
  isLastLevel: boolean
  isNewBest: boolean
  onNext: () => void
  onReplay: () => void
}

export function LevelComplete(props: LevelCompleteProps) {
  const { level, seconds, moves, stars, isLastLevel, isNewBest, onNext, onReplay } = props

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="complete-title">
      <Confetti />
      <div className="modal">
        <h2 id="complete-title">
          {isLastLevel ? 'You beat every level!' : `Level ${level} complete!`}
        </h2>

        <p className="stars" aria-label={`${stars} out of 3 stars`}>
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={n <= stars ? 'star star--earned' : 'star'}
              style={{ animationDelay: `${0.35 + n * 0.3}s` }}
            >
              ★
            </span>
          ))}
        </p>

        <p>{moves} moves in {formatTime(seconds)}</p>
        {isNewBest && <p className="badge">New best score!</p>}

        <div className="modal__actions">
          <button className="btn btn--ghost" onClick={onReplay}>Replay level</button>
          <button className="btn" onClick={onNext} autoFocus>
            {isLastLevel ? 'Play again from level 1' : 'Next level'}
          </button>
        </div>
      </div>
    </div>
  )
}