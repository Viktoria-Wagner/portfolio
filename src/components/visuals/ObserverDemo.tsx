import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { DrawingModel, describeShape, type Shape } from '../../lib/drawing'
import { seededRandom } from '../../lib/random'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'

const WIDTH = 220
const HEIGHT = 140
/** After this many points the editor starts with an empty canvas again. */
const POINTS_PER_ROUND = 6

/**
 * Hook for one observer view: subscribes to the model and keeps its own copy
 * of the shapes, exactly like `Zeichenflaeche implements Beobachter`.
 * `flash` increments on every update so the view can blink.
 */
function useObservedShapes(model: DrawingModel) {
  const [shapes, setShapes] = useState<readonly Shape[]>([])
  const [flash, setFlash] = useState(0)
  useEffect(
    () =>
      model.subscribe(() => {
        setShapes([...model.all])
        setFlash((f) => f + 1)
      }),
    [model],
  )
  return { shapes, flash }
}

/**
 * The drawing editor from PM2: a model with two observers – the canvas and
 * the table. The demo only talks to the model; both views update themselves.
 */
export function ObserverDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const [model] = useState(() => new DrawingModel())
  const random = useRef(seededRandom(11))
  const points = useRef(0)

  useInterval(
    () => {
      if (points.current >= POINTS_PER_ROUND) {
        points.current = 0
        model.clear()
        return
      }
      points.current += 1
      model.addPoint(Math.round(16 + random.current() * (WIDTH - 32)), Math.round(16 + random.current() * (HEIGHT - 32)))
    },
    1000,
    active,
  )

  return (
    <div ref={ref} aria-hidden="true" className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
      <CanvasView model={model} />
      <TableView model={model} />
    </div>
  )
}

function ViewLabel({ name, flash }: { name: string; flash: number }) {
  return (
    <p className="mb-2 flex items-center justify-between font-mono text-[10px] text-muted">
      <span>{name}</span>
      <motion.span key={flash} className="text-honey" initial={{ opacity: 1 }} animate={{ opacity: 0.25 }} transition={{ duration: 0.8 }}>
        update()
      </motion.span>
    </p>
  )
}

function lineLength(line: Extract<Shape, { kind: 'line' }>): number {
  return Math.hypot(line.to.x - line.from.x, line.to.y - line.from.y)
}

function CanvasView({ model }: { model: DrawingModel }) {
  const { shapes, flash } = useObservedShapes(model)
  return (
    <div>
      <ViewLabel name="Zeichenflaeche" flash={flash} />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full rounded-lg border border-line bg-paper/[0.03]">
        {shapes.map((shape) =>
          shape.kind === 'line' ? (
            <motion.path
              key={shape.id}
              d={`M ${shape.from.x} ${shape.from.y} L ${shape.to.x} ${shape.to.y}`}
              fill="none"
              stroke="var(--color-ember)"
              strokeWidth={2}
              strokeLinecap="round"
              // Line draws itself via dash offset; works for SVG lines of any length.
              strokeDasharray={lineLength(shape)}
              initial={{ strokeDashoffset: lineLength(shape) }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ) : (
            <motion.circle
              key={shape.id}
              cx={shape.x}
              cy={shape.y}
              r={4}
              fill="var(--color-honey)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            />
          ),
        )}
      </svg>
    </div>
  )
}

function TableView({ model }: { model: DrawingModel }) {
  const { shapes, flash } = useObservedShapes(model)
  return (
    <div>
      <ViewLabel name="TableView" flash={flash} />
      <ul className="h-[7.2rem] space-y-1 overflow-hidden rounded-lg border border-line p-2 font-mono text-[10px]">
        <AnimatePresence initial={false}>
          {shapes.slice(-6).map((shape) => (
            <motion.li
              key={shape.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={shape.kind === 'line' ? 'text-ember' : 'text-paper/85'}
            >
              {describeShape(shape)}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
