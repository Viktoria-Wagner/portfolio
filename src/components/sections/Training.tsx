import { animate, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { bridges, officeTools, trainingFacts, type OfficeTool, type TrainingFact } from '../../content/training'
import { useMotion } from '../../hooks/motion'
import { useTilt } from '../../hooks/useTilt'
import { spotlightMove } from '../../lib/spotlight'
import { SectionHeader } from '../ui/SectionHeader'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Skills from the commercial training and what they are worth in IT:
 * exam facts, the Office tools with animated logos and a "bridge" from each
 * training skill to its benefit in software work.
 */
export function Training() {
  return (
    <section id="ausbildung" aria-labelledby="ausbildung-title" className="relative overflow-hidden py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-40 h-[32rem] w-[32rem] rounded-full bg-sky/10 blur-[150px]" />
      <div className="wrap relative">
        <SectionHeader
          index="05"
          label="Skills aus der Ausbildung"
          titleId="ausbildung-title"
          title={['Kaufmännisch gelernt,', 'in der IT gefragt.']}
          lead="Zwei Jahre Kauffrau für Büromanagement haben mir mehr mitgegeben als Office-Kenntnisse: Ich verstehe die Menschen und Prozesse, für die Software gebaut wird."
        />

        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {trainingFacts.map((fact) => (
            <Fact key={fact.label} fact={fact} />
          ))}
        </dl>

        <h3 className="eyebrow mt-20">Microsoft Office im Berufsalltag</h3>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {officeTools.map((tool, i) => (
            <OfficeCard key={tool.name} tool={tool} index={i} />
          ))}
        </ul>

        <h3 className="eyebrow mt-20">Von der Ausbildung in die Informatik</h3>
        <ol className="mt-6 space-y-3">
          {bridges.map((bridge, i) => (
            <BridgeRow key={bridge.training} training={bridge.training} it={bridge.it} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Number that counts up with German decimal comma. */
function Fact({ fact }: { fact: TrainingFact }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const { reduced } = useMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, fact.value, { duration: 1.8, ease, onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduced, fact.value])

  const format = (n: number) => n.toLocaleString('de-DE', { minimumFractionDigits: fact.decimals ?? 0, maximumFractionDigits: fact.decimals ?? 0 })

  return (
    // dt comes first in the DOM (valid list), flex-col-reverse shows the number on top.
    <div className="flex flex-col-reverse bg-ink p-6">
      <dt className="mt-3 text-sm leading-relaxed text-muted">{fact.label}</dt>
      <dd ref={ref} className="display text-5xl text-paper">
        {format(reduced ? fact.value : value)} <span className="text-2xl text-muted">{fact.suffix}</span>
      </dd>
    </div>
  )
}

function OfficeCard({ tool, index }: { tool: OfficeTool; index: number }) {
  const tilt = useTilt(8)
  return (
    <motion.li
      className="spotlight group flex flex-col rounded-3xl border border-line bg-ink-2 p-6 transition-colors duration-500 hover:border-paper/25"
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 900 }}
      onPointerMove={(event) => {
        tilt.onPointerMove(event)
        spotlightMove(event)
      }}
      onPointerLeave={tilt.onPointerLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease }}
    >
      {/* Logo pops in, floats, and a light sweeps across it now and then. */}
      <motion.div
        className="self-start"
        initial={{ scale: 0, rotate: -25 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.2 + index * 0.1 }}
      >
        <span className="shine grid size-20 place-items-center rounded-3xl border border-line bg-ink" style={{ '--delay': `${index * 1.1}s` } as CSSProperties}>
          <span className="float inline-flex" style={{ '--delay': `${index * -1}s` } as CSSProperties}>
            <img
              src={tool.logo}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="size-12 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
            />
          </span>
        </span>
      </motion.div>
      <h4 className="mt-5 text-xl font-semibold tracking-tight">{tool.name}</h4>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-paper/70">In der Ausbildung</span>
        {tool.inTraining}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-paper/90">
        <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-ember">In der IT</span>
        {tool.inIT}
      </p>
    </motion.li>
  )
}

function BridgeRow({ training, it, index }: { training: string; it: string; index: number }) {
  const { paused } = useMotion()
  return (
    <motion.li
      className="grid items-center gap-3 rounded-2xl border border-line bg-ink-2/60 p-4 md:grid-cols-[1fr_8rem_1.4fr] md:gap-6 md:p-5"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease }}
    >
      <p className="font-medium">{training}</p>
      {/* Connector with a light pulse travelling from training to IT. */}
      <div aria-hidden="true" className="relative hidden h-px bg-gradient-to-r from-paper/20 to-ember/60 md:block">
        {!paused && (
          <motion.span
            className="absolute -top-[3px] size-[7px] rounded-full bg-ember shadow-[0_0_12px_3px_rgb(242_160_123/0.7)]"
            animate={{ left: ['0%', '100%'], opacity: [0, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.35, ease: 'easeInOut' }}
          />
        )}
        <span className="absolute -right-1 -top-[5px] text-[10px] text-ember">▶</span>
      </div>
      <p className="text-sm leading-relaxed text-muted md:text-base">
        <span className="sr-only">Nutzen in der IT: </span>
        {it}
      </p>
    </motion.li>
  )
}
