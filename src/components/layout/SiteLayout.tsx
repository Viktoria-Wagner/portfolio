import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useMotion } from '../../hooks/motion'
import { useScrollTo } from '../../hooks/smoothScroll'
import { CustomCursor } from './CustomCursor'
import { Footer } from './Footer'
import { Header } from './Header'

/**
 * Page shell: skip link, header, animated route outlet, footer, the scroll
 * progress line, film grain and the one-time intro curtain.
 */
export function SiteLayout() {
  const location = useLocation()
  const scrollTo = useScrollTo()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  // New route: jump to its anchor (e.g. "/#kontakt") or to the top.
  useEffect(() => {
    const timer = window.setTimeout(() => scrollTo(location.hash || 0), 60)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash, scrollTo])

  return (
    <div className="grain relative min-h-screen">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[70] focus:rounded-full focus:bg-honey focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Zum Inhalt springen
      </a>
      <IntroCurtain />
      <RouteWipe pathname={location.pathname} />
      <CustomCursor />
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-ember" style={{ scaleX: progress }} />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          id="inhalt"
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

/**
 * Ember panel that sweeps across the screen on every route change
 * (not on the first load – the intro curtain covers that).
 */
function RouteWipe({ pathname }: { pathname: string }) {
  const { reduced } = useMotion()
  // Compare with the previous path (not a "first render" flag), so React's
  // StrictMode double effects in development cannot trigger a wipe on load.
  const previous = useRef(pathname)
  const [wipeKey, setWipeKey] = useState<string | null>(null)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    if (!reduced) setWipeKey(pathname)
  }, [pathname, reduced])

  return (
    <AnimatePresence>
      {wipeKey && (
        <motion.div
          key={wipeKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[75] bg-ember"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)', 'inset(0 0 100% 0)'] }}
          transition={{ duration: 1.1, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => setWipeKey(null)}
        />
      )}
    </AnimatePresence>
  )
}

/**
 * Short cinematic opening: the curtain shows the monogram and lifts once.
 * Skipped entirely under reduced motion.
 */
function IntroCurtain() {
  const { reduced } = useMotion()
  const [visible, setVisible] = useState(!reduced)

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 1300)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[80] grid place-items-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden">
            <motion.p
              className="display text-7xl italic text-paper"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              VW<span className="text-ember">.</span>
            </motion.p>
          </div>
          <motion.span
            className="absolute bottom-[calc(50%-3.5rem)] h-px w-24 origin-left bg-ember"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
