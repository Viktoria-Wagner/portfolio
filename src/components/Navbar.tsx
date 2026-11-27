import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { to: '/about', label: 'Über mich' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projekte' },
  { to: '/contact', label: 'Kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(3,9,10,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,200,0.07)' : 'none',
      }}
    >
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5"
        aria-label="Hauptnavigation"
      >
        {/* Wortmarke */}
        <NavLink to="/" aria-label="Startseite">
          <span
            className="text-sm font-bold tracking-[0.28em] uppercase"
            style={{
              color: 'var(--color-bio-teal)',
              textShadow: '0 0 18px rgba(0,255,200,0.5)',
            }}
          >
            Vinf
          </span>
        </NavLink>

        {/* Desktop-Links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className="relative text-sm transition-colors duration-300 outline-none focus-visible:ring-1"
                style={({ isActive }) => ({
                  color: isActive
                    ? 'var(--color-bio-teal)'
                    : 'var(--color-text-muted)',
                  textShadow: isActive ? '0 0 10px rgba(0,255,200,0.4)' : 'none',
                })}
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-line"
                        className="absolute -bottom-1 left-0 right-0 h-px"
                        style={{
                          background: 'var(--color-bio-teal)',
                          boxShadow: '0 0 6px var(--color-bio-teal)',
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 flex flex-col gap-[5px]"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px transition-all duration-300 origin-center"
              style={{
                background: 'var(--color-text-muted)',
                transform:
                  open && i === 0
                    ? 'translateY(6px) rotate(45deg)'
                    : open && i === 2
                    ? 'translateY(-6px) rotate(-45deg)'
                    : 'none',
                opacity: open && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile-Menü */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(3,9,10,0.96)',
              borderTop: '1px solid rgba(0,255,200,0.07)',
            }}
          >
            <ul className="flex flex-col px-6 py-4 gap-1" role="list">
              {LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm"
                    style={({ isActive }) => ({
                      color: isActive
                        ? 'var(--color-bio-teal)'
                        : 'var(--color-text-muted)',
                    })}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
