import { createDeck } from "./deck";
import { LEVELS } from "./levels";
import type { GameState } from "./types";

export type GameAction = 
| {type: 'FLIP'; id:number}
| { type: 'HIDE_UNMATCHED' }
| { type: 'START_LEVEL'; levelIndex:number}

export function initGame(levelIndex = 0) :
GameState {
    return {
        levelIndex,
        cards : createDeck(LEVELS[levelIndex].pairs),
        flippedIds:[],
        moves:0,
        status: 'idle'
    }
}

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch(action.type){
        case 'FLIP' :{
            const card = state.cards.find((c) => c.id === action.id)
            if( !card || card.isFlipped || card.isMatched ) return state
             if (state.flippedIds.length === 2 || state.status === 'won') return state

      // Rule 2: flip it and remember its id
      const flippedIds = [...state.flippedIds, action.id]
      let cards = state.cards.map((c) =>
        c.id === action.id ? { ...c, isFlipped: true } : c,
      )
      let moves = state.moves

      // Rule 3: a second card was flipped
      if (flippedIds.length === 2) {
        moves += 1
        const [a, b] = flippedIds.map((id) => cards.find((c) => c.id === id)!)
        if (a.symbol === b.symbol) {
          cards = cards.map((c) =>
            flippedIds.includes(c.id) ? { ...c, isMatched: true } : c,
          )
          const won = cards.every((c) => c.isMatched)
          return { ...state, cards, flippedIds: [], moves, status: won ? 'won' : 'playing' }
        }
      }

      // Rule 4: one card up, or a mismatch, so both stay face up for now
      return { ...state, cards, flippedIds, moves, status: 'playing' }
    }

    case 'HIDE_UNMATCHED': {
      if (state.flippedIds.length !== 2) return state
      return {
        ...state,
        cards: state.cards.map((c) =>
          state.flippedIds.includes(c.id) ? { ...c, isFlipped: false } : c,
        ),
        flippedIds: [],
      }
    }

    case 'START_LEVEL':
      return initGame(action.levelIndex)
  
        
    }
}