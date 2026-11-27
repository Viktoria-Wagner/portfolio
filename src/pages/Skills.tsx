import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Skill {
  name: string
  level: number
}

interface Category {
  title: string
  accentHex: string
  skills: Skill[]
}

const CATEGORIES: Category[] = [
  {
    title: 'Programmiersprachen',
    accentHex: '#00ffc8',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'Kotlin', level: 75 },
      { name: 'TypeScript', level: 70 },
      { name: 'Dart', level: 70 },
      { name: 'SQL', level: 72 },
    ],
  },
  {
    title: 'Mobile & Web',
    accentHex: '#c77dff',
    skills: [
      { name: 'Flutter', level: 75 },
      { name: 'React', level: 72 },
      { name: 'HTML & CSS', level: 88 },
      { name: 'Tailwind CSS', level: 72 },
    ],
  },
  {
    title: 'Backend & Datenbanken',
    accentHex: '#b5ff4d',
    skills: [
      { name: 'Node.js', level: 60 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'SQLite', level: 73 },
      { name: 'MongoDB', level: 55 },
    ],
  },
  {
    title: 'Tools & Workflow',
    accentHex: '#00c9a0',
    skills: [
      { name: 'Git', level: 82 },
      { name: 'IntelliJ IDEA', level: 86 },
      { name: 'Android Studio', level: 76 },
      { name: 'VS Code', level: 80 },
    ],
  },
]

const LEARNING = ['React Three Fiber', 'Three.js', 'Spring Boot', 'Framer Motion']

export default function Skills() {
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
          Technologien
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-14"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Skills
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl p-6"
              style={{
                background: 'rgba(10,26,18,0.6)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {/* Leuchtlinie oben */}
              <div
                className="absolute top-0 left-6 right-6 h-px"
                style={{
                  background: `linear-gradient(to right, transparent, ${cat.accentHex}80, transparent)`,
                }}
                aria-hidden="true"
              />

              <h2
                className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
                style={{ color: cat.accentHex }}
              >
                {cat.title}
              </h2>

              <div>
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} accentHex={cat.accentHex} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lerne gerade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 rounded-2xl p-6"
          style={{
            background: 'rgba(199,125,255,0.03)',
            border: '1px solid rgba(199,125,255,0.14)',
          }}
        >
          <h2
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-5"
            style={{ color: 'var(--color-bio-violet)' }}
          >
            Lerne gerade
          </h2>
          <div className="flex flex-wrap gap-3">
            {LEARNING.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(199,125,255,0.07)',
                  border: '1px solid rgba(199,125,255,0.18)',
                  color: 'var(--color-bio-violet)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

interface SkillBarProps extends Skill {
  accentHex: string
}

function SkillBar({ name, level, accentHex }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>
          {name}
        </span>
        <span className="text-xs tabular-nums" style={{ color: 'var(--color-text-dim)' }}>
          {level} %
        </span>
      </div>
      <div
        className="h-1 w-full rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.05)' }}
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={name}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(to right, ${accentHex}bb, ${accentHex})`,
            boxShadow: `0 0 6px ${accentHex}80`,
          }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        />
      </div>
    </div>
  )
}
