import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      {/* Skip-Link für Tastaturnutzer (WCAG 2.4.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
        style={{ background: 'var(--color-bio-teal)', color: 'var(--color-forest-950)' }}
      >
        Zum Inhalt springen
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
    </div>
  )
}
