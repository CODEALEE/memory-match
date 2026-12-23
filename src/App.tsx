import { Board } from './components/Board'
import { LevelComplete } from './components/LevelComplete'
import { useMemoryGame } from './hooks/useMemoryGame'
import { useTimer } from './hooks/useTimer'
import { useLocalStorage } from './hooks/useLocalStorage'
import { LEVELS } from './game/levels'
import { starsFor } from './game/deck'
import { formatTime } from './game/format'
import { StatsBar } from './components/StatsBar'

interface BestScore {
  moves: number
  seconds: number
}

/** Fewer moves wins; on a tie, the faster time wins. */
function isBetter(score: BestScore, best?: BestScore) {
  if (!best) return true
  return score.moves < best.moves || (score.moves === best.moves && score.seconds < best.seconds)
}

export default function App() {
  // State: hooks own it
  const { state, flip, startLevel } = useMemoryGame()
  const { seconds, reset } = useTimer(state.status === 'playing')
  const [bestScores, setBestScores] = useLocalStorage<Record<number, BestScore>>('memory-match:best', {})

  // Derived values: worked out fresh on every render, never stored
  const level = LEVELS[state.levelIndex]
  const isLastLevel = state.levelIndex === LEVELS.length - 1
  const matched = state.cards.filter((c) => c.isMatched).length / 2
  const best = bestScores[level.number]
  const score = { moves: state.moves, seconds }
  const isNewBest = state.status === 'won' && isBetter(score, best)

  function goToLevel(levelIndex: number) {
    if (isNewBest) setBestScores((prev) => ({ ...prev, [level.number]: score }))
    reset()
    startLevel(levelIndex)
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="logo">Memory Match</h1>
        <p className="tagline">Flip the cards. Find every pair.</p>
      </header>

      <StatsBar
        level={level.number}
        totalLevels={LEVELS.length}
        moves={state.moves}
        seconds={seconds}
        matched={matched}
        pairs={level.pairs}
      />

      <Board cards={state.cards} columns={level.columns} onFlip={flip} />

      <footer className="app__footer">
        <span className="best">
          {best
            ? `🏆 Best: ${best.moves} moves · ${formatTime(best.seconds)}`
            : `⭐ 3 stars under ${formatTime(level.parTime)}`}
        </span>
        <button className="btn btn--ghost" onClick={() => goToLevel(state.levelIndex)}>
          ↻ Restart
        </button>
      </footer>

      {state.status === 'won' && (
        <LevelComplete
          level={level.number}
          seconds={seconds}
          moves={state.moves}
          stars={starsFor(seconds, level.parTime)}
          isLastLevel={isLastLevel}
          isNewBest={isNewBest}
          onReplay={() => goToLevel(state.levelIndex)}
          onNext={() => goToLevel(isLastLevel ? 0 : state.levelIndex + 1)}
        />
      )}
    </main>
  )
}