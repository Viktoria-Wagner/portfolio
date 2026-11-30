import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'

interface MotionState {
  /** True when looping animations must rest (OS setting or the pause toggle). */
  paused: boolean
  /** True when the operating system asks for reduced motion. */
  reduced: boolean
  /** The visitor's own pause toggle (WCAG 2.2.2 Pause, Stop, Hide). */
  userPaused: boolean
  toggleUserPaused: () => void
}

const MotionContext = createContext<MotionState | null>(null)

/**
 * Central switch for all looping animations on the page.
 *
 * Respects `prefers-reduced-motion` and additionally offers a pause toggle
 * in the header, because several demos loop for longer than five seconds.
 * The choice is kept in memory only – no storage, so nothing to consent to.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() ?? false
  const [userPaused, setUserPaused] = useState(false)

  // Lets pure-CSS loops (logo float, orbit, shine) pause as well.
  useEffect(() => {
    document.documentElement.dataset.motion = reduced || userPaused ? 'paused' : 'running'
  }, [reduced, userPaused])

  const value = useMemo<MotionState>(
    () => ({
      paused: reduced || userPaused,
      reduced,
      userPaused,
      toggleUserPaused: () => setUserPaused((p) => !p),
    }),
    [reduced, userPaused],
  )

  return (
    <MotionContext.Provider value={value}>
      {/* "user" makes every framer-motion animation honour the OS setting. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </MotionContext.Provider>
  )
}

/**
 * Reads the shared motion state.
 * @throws Error when used outside of {@link MotionProvider}
 */
// Provider and its hook belong together; fast refresh is irrelevant here.
// eslint-disable-next-line react-refresh/only-export-components
export function useMotion(): MotionState {
  const context = useContext(MotionContext)
  if (!context) throw new Error('useMotion must be used inside <MotionProvider>')
  return context
}
