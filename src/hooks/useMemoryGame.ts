import { useEffect, useReducer } from "react";
import { gameReducer, initGame } from "../game/reducer";

export function useMemoryGame() {
    const [state, dispatch] = useReducer(gameReducer, 0, initGame)
    useEffect(() => {
        if (state.flippedIds.length !== 2) return
        const timeoutId = setTimeout(() => dispatch({ type: 'HIDE_UNMATCHED' }), 900)
        return () => clearTimeout(timeoutId)
    }, [state.flippedIds])
    return {
        state,
        flip: (id: number) => dispatch({ type: 'FLIP', id }),
        startLevel: (levelIndex: number) => dispatch({ type: 'START_LEVEL', levelIndex })
    }


}