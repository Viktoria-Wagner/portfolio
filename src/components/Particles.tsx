import { useMemo } from 'react'
import { motion } from 'framer-motion'

interface ParticleConfig {
  id: number
  x: number
  y: number
  size: number
  color: string
  delay: number
  duration: number
  amplitude: number
}

const PALETTE = ['#00ffc8', '#c77dff', '#b5ff4d', '#00c9a0', '#9b4dca', '#00ffc8', '#c77dff']

/** Deterministische Pseudo-Zufallswerte – kein Math.random(), damit Hydration stabil bleibt. */
function buildParticles(count: number): ParticleConfig[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: ((i * 13 + 7) * 3.7) % 100,
    y: ((i * 17 + 5) * 2.9) % 100,
    size: (i % 3) + 2,
    color: PALETTE[i % PALETTE.length],
    delay: (i * 0.43) % 5,
    duration: 9 + (i % 7),
    amplitude: 10 + (i % 25),
  }))
}

interface ParticlesProps {
  count?: number
  className?: string
}

export default function Particles({ count = 20, className = '' }: ParticlesProps) {
  const particles = useMemo(() => buildParticles(count), [count])

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}80`,
          }}
          animate={{ y: [0, -p.amplitude, 0], opacity: [0.1, 0.5, 0.1] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
