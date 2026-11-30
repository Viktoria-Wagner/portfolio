import { useEffect, useState } from 'react'
import { useMotion } from './motion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#*+'

/**
 * "Decoding" text effect: random glyphs resolve into the real text from left
 * to right once `start` becomes true. Returns the real text immediately under
 * reduced motion. Render the result aria-hidden next to the real text.
 *
 * @param text final text
 * @param start begins the effect (e.g. when scrolled into view)
 * @param duration total time in milliseconds
 */
export function useScramble(text: string, start: boolean, duration = 900): string {
  const { reduced } = useMotion()
  const [output, setOutput] = useState(text)

  useEffect(() => {
    if (!start || reduced) return
    const begin = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - begin) / duration)
      const resolved = Math.floor(progress * text.length)
      setOutput(
        text
          .split('')
          .map((char, i) => (i < resolved || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (progress < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [start, reduced, text, duration])

  return output
}
