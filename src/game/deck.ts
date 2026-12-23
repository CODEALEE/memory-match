import type { Card } from './types'
import { SYMBOLS } from './levels'

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]                          // copy, so the input stays untouched
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))    // random index from 0 to i
    ;[result[i], result[j]] = [result[j], result[i]] // swap the two items
  }
  return result
}

export function createDeck(pairs: number): Card[] {
  const symbols = shuffle(SYMBOLS).slice(0, pairs)   // pick `pairs` random emoji
  return shuffle([...symbols, ...symbols])           // two of each, mixed up
    .map((symbol, id) => ({
      id,
      symbol,
      isFlipped: false,
      isMatched: false,
    }))
}

/** 3 stars at or under par time, 2 stars up to 1.5x par, otherwise 1. */
export function starsFor(seconds: number, parTime: number): number {
  if (seconds <= parTime) return 3
  if (seconds <= parTime * 1.5) return 2
  return 1
}