import { useRef, useState } from 'react'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'

const layers = [
  { name: 'REST-Controller', detail: 'POST /lernraeume' },
  { name: 'Facade', detail: 'LernraumFacade' },
  { name: 'Use Case', detail: 'LernraumUseCase' },
  { name: 'Repository', detail: 'Spring Data JPA' },
  { name: 'Datenbank', detail: 'H2' },
]

/** Phases: 0..4 request travels down, 5..9 response travels back up. */
const PHASES = layers.length * 2

/**
 * A request walks down through the layers of the SE1 application and the
 * response ("201 Created") walks back up.
 */
export function LayersDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const [phase, setPhase] = useState(0)

  useInterval(() => setPhase((p) => (p + 1) % (PHASES + 2)), 420, active)

  const goingDown = phase < layers.length
  const litIndex = goingDown ? phase : PHASES - 1 - phase

  return (
    <div ref={ref} aria-hidden="true" className="space-y-1.5">
      {layers.map((layer, i) => {
        const lit = i === litIndex
        return (
          <div
            key={layer.name}
            className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-[11px] transition-colors duration-300 ${
              lit ? (goingDown ? 'border-ember bg-ember/15 text-paper' : 'border-moss bg-moss/15 text-paper') : 'border-line text-muted'
            }`}
          >
            <span>{layer.name}</span>
            <span>{lit ? (goingDown ? '↓ ' : '↑ ') + layer.detail : layer.detail}</span>
          </div>
        )
      })}
      <p className={`pt-1 text-right font-mono text-[11px] ${phase >= PHASES - 1 ? 'text-moss' : 'text-muted'}`}>
        {phase >= PHASES - 1 ? '201 Created' : 'Anfrage läuft …'}
      </p>
    </div>
  )
}
