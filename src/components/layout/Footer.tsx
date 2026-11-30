import { profile } from '../../content/profile'
import { useScrollTo } from '../../hooks/smoothScroll'

/** Footer with credits line and privacy note (no cookies, no tracking). */
export function Footer() {
  const scrollTo = useScrollTo()
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · Gebaut mit React, TypeScript und Framer Motion
        </p>
        <p>Keine Cookies, kein Tracking, Schriften lokal eingebunden.</p>
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="inline-flex min-h-11 items-center gap-2 self-start text-paper transition-colors hover:text-ember md:self-auto"
        >
          Nach oben <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  )
}
