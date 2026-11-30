import { useInView } from 'framer-motion'
import type { RefObject } from 'react'
import { useMotion } from './motion'

/**
 * True while a looping demo should run: it is on screen and motion is not
 * paused. Off-screen loops stop, which keeps the page light on the CPU.
 */
export function useLoopActive(ref: RefObject<Element | null>): boolean {
  const inView = useInView(ref, { amount: 0.2 })
  const { paused } = useMotion()
  return inView && !paused
}
