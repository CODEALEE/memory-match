/** Formats seconds as m:ss, for example 75 -> "1:15". */
export function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}