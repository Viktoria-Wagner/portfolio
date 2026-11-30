import { useRef, useState } from 'react'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'
import { seededRandom } from '../../lib/random'

const PODS = 5
const ROUNDS = 3
/** Tick on which the "Accident" thread interrupts all pods. */
const ACCIDENT_TICK = 46
const RESTART_TICK = 64

/**
 * Re-enacts the PodRace lab: five pod threads race three rounds with random
 * speeds until an accident thread calls interrupt() on all of them.
 */
export function ThreadRaceDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const [race, setRace] = useState(() => ({ tick: 0, progress: Array<number>(PODS).fill(0), seed: 1 }))

  useInterval(
    () => {
      setRace((r) => {
        if (r.tick >= RESTART_TICK) return { tick: 0, progress: Array<number>(PODS).fill(0), seed: r.seed + 1 }
        if (r.tick >= ACCIDENT_TICK) return { ...r, tick: r.tick + 1 }
        const random = seededRandom(r.seed * 1000 + r.tick)
        const progress = r.progress.map((p) => Math.min(ROUNDS, p + random() * 0.09))
        return { ...r, tick: r.tick + 1, progress }
      })
    },
    90,
    active,
  )

  const crashed = race.tick >= ACCIDENT_TICK

  return (
    <div ref={ref} aria-hidden="true" className="space-y-2">
      {race.progress.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-10 font-mono text-[11px] text-muted">Pod {i + 1}</span>
          <div className="relative h-5 flex-1 overflow-hidden rounded-full bg-paper/[0.05]">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-100 ${crashed ? 'bg-paper/25' : 'bg-gradient-to-r from-ember/20 to-ember'}`}
              style={{ width: `${(p / ROUNDS) * 100}%` }}
            />
          </div>
          <span className="w-12 text-right font-mono text-[11px] text-muted">R{Math.min(ROUNDS, Math.floor(p) + 1)}/{ROUNDS}</span>
        </div>
      ))}
      <p className={`pl-12 font-mono text-[11px] ${crashed ? 'text-honey' : 'text-muted'}`}>
        {crashed ? 'Accident → pod.interrupt() für alle Threads' : 'Threads laufen …'}
      </p>
    </div>
  )
}
