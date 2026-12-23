import { useCallback, useEffect, useState } from 'react'

export function useTimer(running: boolean) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!running) return                                   // not running: start nothing
    const intervalId = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(intervalId)                 // stop it when running turns false
  }, [running])

  const reset = useCallback(() => setSeconds(0), [])

  return { seconds, reset }
}