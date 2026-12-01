import { motion } from 'framer-motion'
import { passedModules, profile } from '../../content/profile'
import { CountUp } from '../ui/CountUp'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * All passed study modules, grouped by area. Chips cascade in, top results
 * carry a small badge; the credit counter runs up to the current total.
 */
export function ModuleGrid() {
  const total = passedModules.reduce((sum, area) => sum + area.modules.length, 0)
  let order = 0

  return (
    <div className="mt-20 rounded-3xl border border-line bg-ink-2 p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h3 className="eyebrow">Bereits abgeschlossen an der HAW Hamburg</h3>
          <p className="display mt-3 text-4xl sm:text-5xl">
            <CountUp value={total} /> Module · <CountUp value={profile.study.creditsEarned} /> von {profile.study.creditsTotal} CP
          </p>
        </div>
        {/* Credit progress as a thin animated bar. */}
        <div className="w-full max-w-xs" role="img" aria-label={`${profile.study.creditsEarned} von ${profile.study.creditsTotal} Leistungspunkten`}>
          <div className="h-1.5 overflow-hidden rounded-full bg-paper/10">
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-ember to-honey"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: profile.study.creditsEarned / profile.study.creditsTotal }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease }}
            />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {passedModules.map((area) => (
          <div key={area.area}>
            <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-ember">{area.area}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {area.modules.map((module) => {
                const delay = order++ * 0.04
                return (
                  <motion.li
                    key={module.name}
                    className="group flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-1.5 text-sm transition-colors hover:border-ember/60"
                    initial={{ opacity: 0, y: 14, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.5, delay, ease }}
                  >
                    <span aria-hidden="true" className="text-moss transition-transform duration-300 group-hover:scale-125">
                      ✓
                    </span>
                    {module.name}
                    {module.note && <span className="rounded-full bg-honey/15 px-2 py-0.5 text-[10px] font-semibold text-honey">{module.note}</span>}
                  </motion.li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
