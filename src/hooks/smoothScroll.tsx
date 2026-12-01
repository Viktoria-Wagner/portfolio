import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { useMotion } from './motion'

type ScrollTo = (target: string | number) => void

const ScrollContext = createContext<ScrollTo | null>(null)

/** Height of the fixed header, so anchored sections are not hidden under it. */
const HEADER_OFFSET = 72

/**
 * Smooth scrolling to anchors with the browser's native scrolling.
 *
 * A JavaScript scroll library caused flickering with touchpads, so wheel and
 * touchpad scrolling stay fully native; only jumps to sections are animated
 * (instantly under reduced motion).
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { reduced } = useMotion()

  const scrollTo = useCallback<ScrollTo>(
    (target) => {
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior })
        return
      }
      const element = document.querySelector<HTMLElement>(target)
      if (!element) return
      window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior })
      // Move keyboard focus with the view so screen readers continue there (WCAG 2.4.3).
      element.setAttribute('tabindex', '-1')
      element.focus({ preventScroll: true })
    },
    [reduced],
  )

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
