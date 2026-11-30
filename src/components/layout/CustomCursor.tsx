import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useMotion } from '../../hooks/motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

/**
 * Decorative cursor ring that trails the mouse and grows over links and
 * buttons. The real system cursor stays visible, so nothing depends on it.
 * Only rendered for fine pointers (mouse) and without reduced motion.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery('(pointer: fine)')
  const { reduced } = useMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })
  const [hovering, setHovering] = useState(false)
  const enabled = finePointer && !reduced

  useEffect(() => {
    if (!enabled) return
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target instanceof Element ? event.target : null
      setHovering(Boolean(target?.closest('a, button, [role="button"]')))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference">
      <motion.span className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper" style={{ x, y }} />
      <motion.span
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper"
        style={{ x: ringX, y: ringY }}
        animate={{ width: hovering ? 64 : 32, height: hovering ? 64 : 32, backgroundColor: hovering ? 'rgb(237 230 218 / 1)' : 'rgb(237 230 218 / 0)' }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      />
    </div>
  )
}
