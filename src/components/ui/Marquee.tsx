import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useMotion } from '../../hooks/motion'
import { cn } from '../../lib/cn'

interface MarqueeProps {
  children: ReactNode
  /** Percent of the band moved per second at rest. */
  speed?: number
  reverse?: boolean
  className?: string
}

/** Keeps `value` inside [min, max) by wrapping around. */
function wrap(min: number, max: number, value: number): number {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

/**
 * Endless band that speeds up – and flips direction – with the scroll
 * velocity. Content is rendered twice for a seamless loop; the copy is
 * hidden from assistive technology. Rests when motion is paused.
 */
export function Marquee({ children, speed = 2, reverse = false, className }: MarqueeProps) {
  const { paused } = useMotion()
  const offset = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1000, 0, 1000], [-5, 0, 5], { clamp: false })
  const direction = useRef(reverse ? -1 : 1)
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (paused) return
    const extra = boost.get()
    if (extra < 0) direction.current = reverse ? 1 : -1
    else if (extra > 0) direction.current = reverse ? -1 : 1
    const step = direction.current * -speed * (delta / 1000)
    offset.set(offset.get() + step + step * Math.abs(extra))
  })

  return (
    <div
      className={cn(
        'overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        className,
      )}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-12 pr-12">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
