import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import Particles from '../components/Particles'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-24 px-6 flex flex-col items-center justify-center">
        <p className="text-lg mb-6" style={{ color: 'var(--color-text-muted)' }}>
          Projekt nicht gefunden.
        </p>
        <Link
          to="/projects"
          className="text-sm"
          style={{ color: 'var(--color-bio-teal)' }}
        >
          ← Zurück zu Projekten
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-28 pb-24 px-6"
    >
      <Particles count={14} />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Zurück-Link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: 'var(--color-text-dim)' }}
          >
            <span aria-hidden="true">←</span>
            Alle Projekte
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-12"
        >
          <span
            className="text-xs uppercase tracking-[0.3em] block mb-3"
            style={{ color: project.accentHex }}
          >
            {project.subtitle} · {project.year}
          </span>
          <h1
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {project.description}
          </p>
        </motion.div>

        {/* Langer Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative rounded-2xl p-8 mb-8"
          style={{
            background: 'rgba(10,26,18,0.6)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div
            className="absolute top-0 left-8 right-8 h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${project.accentHex}70, transparent)`,
            }}
            aria-hidden="true"
          />
          <p
            className="text-base leading-relaxed whitespace-pre-line"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {project.longDescription}
          </p>
        </motion.div>

        {/* Tech-Stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h2
            className="text-xs uppercase tracking-[0.2em] mb-4"
            style={{ color: 'var(--color-text-dim)' }}
          >
            Tech-Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-sm px-3 py-1.5 rounded-lg"
                style={{
                  background: `${project.accentHex}0d`,
                  border: `1px solid ${project.accentHex}25`,
                  color: project.accentHex,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
