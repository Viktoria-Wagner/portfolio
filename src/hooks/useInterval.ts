import { useEffect, useRef } from 'react'

/**
 * Calls `callback` every `ms` milliseconds while `active` is true.
 * The latest callback is always used, so callers need no memoisation.
 *
 * @param callback work to do on every tick
 * @param ms interval length in milliseconds
 * @param active pauses the loop when false (e.g. off-screen or paused)
 */
export function useInterval(callback: () => void, ms: number, active: boolean): void {
  const saved = useRef(callback)
  useEffect(() => {
    saved.current = callback
  }, [callback])

  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => saved.current(), ms)
    return () => window.clearInterval(id)
  }, [ms, active])
}
