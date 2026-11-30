import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useMotion } from '../../hooks/motion'

/**
 * Counts from 0 to `value` once the number scrolls into view.
 * Shows the final value straight away under reduced motion.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const { reduced } = useMotion()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduced, value])

  return (
    <span ref={ref} className={className}>
      {reduced ? value : shown}
    </span>
  )
}
