import type { CSSProperties } from 'react'
import { orbitInner, orbitOuter, type Logo } from '../../content/skills'
import { BrandLogo } from '../ui/BrandLogo'

interface RingProps {
  logos: Logo[]
  /** Ring diameter as share of the stage (0–1). */
  size: number
  /** Seconds per full turn. */
  duration: number
  reverse?: boolean
}

/**
 * One rotating ring. Each logo turns the opposite way at the same speed, so
 * it stays upright while travelling around the circle. Pure CSS animation –
 * it pauses with the global switch and under reduced motion.
 */
function Ring({ logos, size, duration, reverse = false }: RingProps) {
  const timing = { '--duration': `${duration}s` } as CSSProperties
  return (
    <div
      className={`absolute rounded-full border border-paper/10 ${reverse ? 'orbit-reverse' : 'orbit'}`}
      style={{ ...timing, inset: `${((1 - size) / 2) * 100}%` }}
    >
      {logos.map((logo, i) => {
        const angle = (i / logos.length) * 2 * Math.PI
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + 50 * Math.sin(angle)}%`, top: `${50 - 50 * Math.cos(angle)}%` }}
          >
            <div className={reverse ? 'orbit' : 'orbit-reverse'} style={timing}>
              <div className="grid size-12 place-items-center rounded-2xl border border-line bg-ink-2 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] sm:size-16">
                <BrandLogo logo={logo} className="size-6 sm:size-8" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/**
 * Two counter-rotating rings of logos: languages inside, frameworks and
 * tools outside, a glowing code mark in the centre.
 */
export function LogoOrbit() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="absolute inset-[30%] rounded-full bg-ember/25 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ember/40 bg-ink sm:size-24">
        <span className="font-mono text-2xl text-ember sm:text-3xl">{'</>'}</span>
      </div>
      <Ring logos={orbitInner} size={0.56} duration={38} />
      <Ring logos={orbitOuter} size={0.9} duration={60} reverse />
    </div>
  )
}
