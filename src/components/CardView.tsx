import type { Card } from '../game/types'

interface CardViewProps {
  card: Card
  onFlip: (id: number) => void
}

export function CardView({ card, onFlip }: CardViewProps) {
  const faceUp = card.isFlipped || card.isMatched
  const classes = ['card', faceUp && 'card--flipped', card.isMatched && 'card--matched']
    .filter(Boolean)
    .join(' ')

  return (
    <button
      className={classes}
      onClick={() => onFlip(card.id)}
      disabled={faceUp}
      aria-label={faceUp ? `Card ${card.symbol}` : 'Hidden card'}
    >
      <span className="card__inner">
        <span className="card__face card__back" aria-hidden="true">?</span>
        <span className="card__face card__front" aria-hidden="true">{card.symbol}</span>
      </span>
    </button>
  )
}