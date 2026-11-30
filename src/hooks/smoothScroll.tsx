import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import { useMotion } from './motion'

type ScrollTo = (target: string | number) => void

const ScrollContext = createContext<ScrollTo | null>(null)

/**
 * Smooth, inertia-based scrolling via Lenis.
 *
 * Lenis drives the native scroll position, so keyboard scrolling, find-in-page
 * and framer-motion's `useScroll` keep working. It is switched off entirely
 * when the visitor prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { reduced } = useMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    let frame = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const scrollTo = useCallback<ScrollTo>((target) => {
    const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null
    if (lenisRef.current) {
      lenisRef.current.scrollTo(element ?? (typeof target === 'number' ? target : 0), { offset: element ? -72 : 0 })
    } else if (element) {
      element.scrollIntoView()
    } else {
      window.scrollTo(0, typeof target === 'number' ? target : 0)
    }
    // Move keyboard focus with the view so screen readers continue there (WCAG 2.4.3).
    if (element) {
      element.setAttribute('tabindex', '-1')
      element.focus({ preventScroll: true })
    }
  }, [])

  return <ScrollContext.Provider value={scrollTo}>{children}</ScrollContext.Provider>
}

/**
 * Returns a function that scrolls to a CSS selector (e.g. "#kontakt") or a
 * pixel offset, smoothly when allowed.
 * @throws Error when used outside of {@link SmoothScrollProvider}
 */
// Provider and its hook belong together; fast refresh is irrelevant here.
// eslint-disable-next-line react-refresh/only-export-components
export function useScrollTo(): ScrollTo {
  const context = useContext(ScrollContext)
  if (!context) throw new Error('useScrollTo must be used inside <SmoothScrollProvider>')
  return context
}
