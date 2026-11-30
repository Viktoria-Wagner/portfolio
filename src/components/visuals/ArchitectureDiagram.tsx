import { motion } from 'framer-motion'
import { useMotion } from '../../hooks/motion'

interface Layer {
  name: string
  role: string
  nodes: string[]
  /** Tailwind classes for the label colour and the chip border. */
  text: string
  border: string
}

// Taken from the lib/ folder structure of the Micro Hobbies repository.
const layers: Layer[] = [
  { name: 'features/', role: 'UI je Feature', nodes: ['discovery', 'favorites', 'trophies', 'community', 'settings', 'home'], text: 'text-ember', border: 'border-ember/40' },
  { name: 'core/providers', role: 'Zustand', nodes: ['HobbyProvider', 'AuthProvider', 'ThemeProvider'], text: 'text-honey', border: 'border-honey/40' },
  { name: 'core/repositories', role: 'Datenzugriff', nodes: ['HobbyRepository', 'AuthRepository'], text: 'text-moss', border: 'border-moss/40' },
  { name: 'Datenquellen', role: 'Speicher & Cloud', nodes: ['SharedPreferences (JSON-Cache)', 'Cloud Firestore', 'Firebase Auth'], text: 'text-sky', border: 'border-sky/40' },
]

/**
 * Clean-Architecture diagram of Micro Hobbies. Pulses run down the
 * connectors to show that dependencies only point inwards/downwards.
 */
export function ArchitectureDiagram() {
  const { paused } = useMotion()
  return (
    <figure aria-label="Architektur von Micro Hobbies in vier Schichten" className="rounded-3xl border border-line bg-ink-2 p-5 sm:p-8">
      <ol className="space-y-0">
        {layers.map((layer, i) => (
          <li key={layer.name}>
            <motion.div
              className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:items-center"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <p className={`font-mono text-sm ${layer.text}`}>{layer.name}</p>
                <p className="text-xs text-muted">{layer.role}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <li key={node} className={`rounded-full border bg-ink px-3 py-1.5 font-mono text-xs text-paper ${layer.border}`}>
                    {node}
                  </li>
                ))}
              </ul>
            </motion.div>
            {i < layers.length - 1 && (
              <div aria-hidden="true" className="relative ml-4 h-10 w-px bg-line sm:ml-[13.5rem]">
                {!paused && (
                  <motion.span
                    className="absolute -left-[3px] size-[7px] rounded-full bg-paper shadow-[0_0_12px_2px_rgb(237_230_218/0.6)]"
                    animate={{ top: ['-10%', '100%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.45, ease: 'easeInOut' }}
                  />
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
