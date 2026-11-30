import { useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import type { PointerEvent } from 'react'
import { useMotion } from './motion'

interface Tilt {
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  onPointerMove: (event: PointerEvent<HTMLElement>) => void
  onPointerLeave: () => void
}

/**
 * 3D tilt that follows the pointer across an element.
 * Disabled (stays flat) under reduced motion or when animations are paused.
 *
 * @param maxDegrees strongest rotation at the element's edge
 */
export function useTilt(maxDegrees = 8): Tilt {
  const { paused } = useMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 150, damping: 18 }
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxDegrees, maxDegrees]), spring)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxDegrees, -maxDegrees]), spring)

  return {
    rotateX,
    rotateY,
    onPointerMove: (event) => {
      if (paused || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      x.set((event.clientX - rect.left) / rect.width - 0.5)
      y.set((event.clientY - rect.top) / rect.height - 0.5)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
  }
}
