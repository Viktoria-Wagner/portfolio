import { motion } from 'framer-motion'
import Particles from '../components/Particles'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
}

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-28 pb-24 px-6"
    >
      <Particles count={18} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: 'var(--color-bio-teal)' }}
        >
          Über mich
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-14"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Viktoria Wagner
        </motion.h1>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Bio-Karte */}
          <motion.div variants={fadeUp}>
            <GlowCard accentHex="#00ffc8">
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Ich studiere Informatik an der{' '}
                <strong style={{ color: 'var(--color-text-primary)' }}>HAW Hamburg</strong> und
                arbeite leidenschaftlich an sauberem, maintainbarem Code. Mein Fokus liegt auf der
                Schnittstelle zwischen gutem Design und robuster Technik.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                Wenn ich nicht gerade an Projekten arbeite, lerne ich neue Technologien kennen und
                erkunde, wie digitale Erlebnisse Menschen wirklich bereichern können.
              </p>
            </GlowCard>
          </motion.div>

          {/* Vinf-Karte */}
          <motion.div variants={fadeUp}>
            <GlowCard accentHex="#c77dff">
              <h2
                className="text-xl font-bold mb-1"
                style={{ color: 'var(--color-bio-violet)' }}
              >
                Vinf
              </h2>
              <p
                className="text-xs tracking-[0.2em] uppercase mb-5"
                style={{ color: 'var(--color-text-dim)' }}
              >
                Viktorias Informatik
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Vinf ist mein kleines IT-Dienstleistungsunternehmen. Als Einzelunternehmerin biete
                ich individuelle Lösungen für digitale Herausforderungen – gerade im Aufbau, mit
                viel Herzblut.
              </p>
              <a
                href="mailto:viktoria.wagner03@web.de"
                className="inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-80"
                style={{ color: 'var(--color-bio-violet)' }}
              >
                <span aria-hidden="true">✉</span>
                viktoria.wagner03@web.de
              </a>
            </GlowCard>
          </motion.div>
        </motion.div>

        {/* Ausbildung-Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14"
          aria-labelledby="edu-heading"
        >
          <h2
            id="edu-heading"
            className="text-2xl font-bold mb-8"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Ausbildung
          </h2>

          <div className="relative pl-10">
            {/* Vertikale Timeline-Linie */}
            <div
              className="absolute left-3 top-2 bottom-2 w-px"
              style={{
                background:
                  'linear-gradient(to bottom, var(--color-bio-teal), transparent)',
              }}
              aria-hidden="true"
            />

            {/* Eintrag */}
            <div className="relative">
              {/* Punkt */}
              <div
                className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full"
                style={{
                  background: 'var(--color-bio-teal)',
                  boxShadow: '0 0 14px rgba(0,255,200,0.6)',
                }}
                aria-hidden="true"
              />
              <GlowCard accentHex="#00ffc8">
                <p
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: 'var(--color-text-dim)' }}
                >
                  Seit 2022 · Aktuell
                </p>
                <h3
                  className="text-lg font-semibold mb-1"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  B.Sc. Informatik
                </h3>
                <p style={{ color: 'var(--color-text-muted)' }}>HAW Hamburg</p>
              </GlowCard>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  )
}

/** Wiederverwendbare Card mit Glow-Oberkante */
function GlowCard({
  children,
  accentHex,
}: {
  children: React.ReactNode
  accentHex: string
}) {
  return (
    <div
      className="relative rounded-2xl p-7"
      style={{
        background: 'rgba(10,26,18,0.6)',
        border: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Leuchtlinie oben */}
      <div
        className="absolute top-0 left-8 right-8 h-px rounded-full"
        style={{
          background: `linear-gradient(to right, transparent, ${accentHex}80, transparent)`,
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  )
}
