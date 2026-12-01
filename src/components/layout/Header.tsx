import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useMotion } from '../../hooks/motion'
import { useScrollTo } from '../../hooks/smoothScroll'
import { cn } from '../../lib/cn'

const navItems = [
  { id: 'werdegang', label: 'Werdegang' },
  { id: 'microhobbies', label: 'Micro Hobbies' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'projekte', label: 'Projekte' },
  { id: 'skills', label: 'Skills' },
  { id: 'ausbildung', label: 'Ausbildung' },
  { id: 'kontakt', label: 'Kontakt' },
]

/**
 * Fixed header: logo, section links, the animation pause toggle and a
 * full-screen menu on small screens.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  const { userPaused, reduced, toggleUserPaused } = useMotion()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  // Escape closes the menu; the page behind must not scroll while it is open.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setMenuOpen(false)
    if (pathname === '/') {
      scrollTo(`#${id}`)
      history.replaceState(null, '', `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || menuOpen ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="display text-2xl italic text-paper transition-colors hover:text-ember" aria-label="Viktoria Wagner – zur Startseite">
          VW<span className="text-ember">.</span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={goTo(item.id)}
                  className="group relative inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-paper"
                >
                  {item.label}
                  <span className="absolute bottom-2.5 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {!reduced && (
            <button
              type="button"
              onClick={toggleUserPaused}
              aria-pressed={userPaused}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs text-muted transition-colors hover:border-paper/50 hover:text-paper"
            >
              <span aria-hidden="true">{userPaused ? '▶' : '❚❚'}</span>
              <span className="hidden sm:inline">{userPaused ? 'Animationen an' : 'Animationen pausieren'}</span>
              <span className="sr-only sm:hidden">Animationen pausieren</span>
            </button>
          )}
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? 'Menü schließen' : 'Menü öffnen'}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={cn('absolute left-0 h-px w-5 bg-paper transition-transform duration-300', menuOpen ? 'top-1.5 rotate-45' : 'top-0')} />
              <span className={cn('absolute left-0 h-px w-5 bg-paper transition-transform duration-300', menuOpen ? 'top-1.5 -rotate-45' : 'top-3')} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Hauptnavigation"
            className="fixed inset-x-0 bottom-0 top-16 bg-ink lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="wrap flex flex-col gap-2 pt-10">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <a href={`/#${item.id}`} onClick={goTo(item.id)} className="display block py-2 text-5xl text-paper hover:text-ember">
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
