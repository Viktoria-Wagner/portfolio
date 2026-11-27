import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Particles from '../components/Particles'

const NAV_CARDS = [
  {
    to: '/about',
    label: 'Über mich',
    glyph: '◈',
    description: 'Wer steckt hinter Vinf?',
    hex: '#00ffc8',
  },
  {
    to: '/skills',
    label: 'Skills',
    glyph: '◇',
    description: 'Technologien & Werkzeuge',
    hex: '#c77dff',
  },
  {
    to: '/projects',
    label: 'Projekte',
    glyph: '◆',
    description: 'Was ich gebaut habe',
    hex: '#b5ff4d',
  },
  {
    to: '/contact',
    label: 'Kontakt',
    glyph: '○',
    description: 'Schreib mir',
    hex: '#00c9a0',
  },
]

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.4 } },
}

const cardItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Atmosphärischer Hintergrund-Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 38%, rgba(0,255,200,0.05) 0%, transparent 65%),' +
            'radial-gradient(ellipse 50% 40% at 20% 80%, rgba(199,125,255,0.04) 0%, transparent 60%)',
        }}
      />
      <Particles count={35} />

      {/* Hauptinhalt */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full">
        {/* Augenbraue */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="text-xs uppercase mb-7"
          style={{ color: 'var(--color-text-dim)', letterSpacing: '0.3em' }}
        >
          Viktorias Informatik
        </motion.p>

        {/* Titel */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold leading-[1.1] mb-6"
          style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', color: 'var(--color-text-primary)' }}
        >
          Viktoria
          <br />
          <span
            style={{
              color: 'var(--color-bio-teal)',
              textShadow: '0 0 60px rgba(0,255,200,0.35)',
            }}
          >
            Wagner
          </span>
        </motion.h1>

        {/* Untertitel */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
          className="text-base md:text-lg mb-16 max-w-md mx-auto leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Informatikstudentin · Full-Stack Entwicklerin
          <br />
          Gründerin von{' '}
          <span style={{ color: 'var(--color-bio-violet)' }}>Vinf</span>
        </motion.p>

        {/* Navigationskarten */}
        <motion.div
          variants={cardContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {NAV_CARDS.map((card) => (
            <motion.div key={card.to} variants={cardItem}>
              <NavCard {...card} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll-Hinweis */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10"
          style={{
            background: `linear-gradient(to bottom, var(--color-text-dim), transparent)`,
          }}
        />
      </motion.div>
    </div>
  )
}

interface NavCardProps {
  to: string
  label: string
  glyph: string
  description: string
  hex: string
}

function NavCard({ to, label, glyph, description, hex }: NavCardProps) {
  return (
    <Link
      to={to}
      className="group block rounded-2xl p-5 text-left transition-all duration-300 focus-visible:outline focus-visible:outline-2"
      style={{
        background: 'rgba(10,26,18,0.55)',
        border: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(8px)',
        outlineColor: hex,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.borderColor = `${hex}35`
        el.style.boxShadow = `0 4px 24px ${hex}12, 0 0 0 1px ${hex}12`
        el.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.borderColor = 'rgba(255,255,255,0.05)'
        el.style.boxShadow = 'none'
        el.style.transform = 'none'
      }}
    >
      <span className="text-2xl block mb-3 leading-none" style={{ color: hex }}>
        {glyph}
      </span>
      <span
        className="block text-sm font-semibold mb-1"
        style={{ color: 'var(--color-text-primary)' }}
      >
        {label}
      </span>
      <span className="block text-xs leading-snug" style={{ color: 'var(--color-text-dim)' }}>
        {description}
      </span>
    </Link>
  )
}
