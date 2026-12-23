import type { Card } from "../game/types";
import { CardView } from "./CardView";

interface BoardProps{
    cards: Card[]
    columns: number
    onFlip: (id: number) => void
}

export function Board({cards, columns, onFlip}: BoardProps){
const rows = Math.ceil(cards.length / columns)
    return (
      <div
        className="board"
        style={{ '--columns': columns, '--rows': rows } as React.CSSProperties}
      >
      {cards.map((card) => (
        <CardView key={card.id} card={card} onFlip={onFlip} />
      ))}
    </div>
    )
}