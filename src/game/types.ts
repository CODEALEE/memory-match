export interface Card {
  id: number
  symbol: string
  isFlipped: boolean
  isMatched: boolean
}
export interface Level { number: number; pairs: number; columns: number; parTime: number }
export type GameStatus = 'idle' | 'playing' | 'won'
export interface GameState {
  levelIndex: number
  cards: Card[]
  flippedIds: number[]
  moves: number
  status:GameStatus
}