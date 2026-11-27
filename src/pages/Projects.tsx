import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-28 pb-24 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: 'var(--color-bio-teal)' }}
        >
          Was ich gebaut habe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-14"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Projekte
        </motion.h1>

        <div className="flex flex-col gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group relative block rounded-2xl overflow-hidden p-8 transition-all duration-300"
                style={{
                  background: 'rgba(10,26,18,0.6)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = `${project.accentHex}30`
                  el.style.boxShadow = `0 8px 32px ${project.accentHex}0e`
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'rgba(255,255,255,0.05)'
                  el.style.boxShadow = 'none'
                  el.style.transform = 'none'
                }}
              >
                {/* Leuchtlinie oben – Farbe je Projekt */}
                <div
                  className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
                  style={{
                    background: `linear-gradient(to right, transparent, ${project.accentHex}60, transparent)`,
                  }}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span
                      className="text-xs uppercase tracking-widest block mb-2"
                      style={{ color: project.accentHex }}
                    >
                      {project.subtitle} · {project.year}
                    </span>
                    <h2
                      className="text-2xl font-bold"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {project.title}
                    </h2>
                  </div>

                  <StatusBadge status={project.status} />
                </div>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: 'var(--color-text-dim)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span
                    className="text-xs flex items-center gap-1 transition-gap"
                    style={{ color: project.accentHex }}
                    aria-hidden="true"
                  >
                    Details →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    Live: {
      bg: 'rgba(0,255,200,0.07)',
      text: '#00ffc8',
      border: 'rgba(0,255,200,0.18)',
    },
    'In Entwicklung': {
      bg: 'rgba(181,255,77,0.07)',
      text: '#b5ff4d',
      border: 'rgba(181,255,77,0.18)',
    },
    Geplant: {
      bg: 'rgba(199,125,255,0.07)',
      text: '#c77dff',
      border: 'rgba(199,125,255,0.18)',
    },
  }

  const style = colors[status] ?? colors['Geplant']

  return (
    <span
      className="shrink-0 text-xs px-3 py-1 rounded-full whitespace-nowrap"
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
      }}
    >
      {status}
    </span>
  )
}
