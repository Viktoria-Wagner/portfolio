import { useRef, useState } from 'react'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'
import { cn } from '../../lib/cn'

// Mirrors HobbyProvider._initProvider() and fetchHobbiesFromFirestore().
const steps = [
  { title: 'App startet', detail: 'HobbyProvider wird erzeugt' },
  { title: 'Cache lesen', detail: 'SharedPreferences → JSON → List<Hobby>' },
  { title: 'Cache leer?', detail: 'Nur dann wird Firestore gefragt' },
  { title: 'Firestore lesen', detail: "collection('hobbies').get()" },
  { title: 'Cache schreiben', detail: 'saveHobbiesToCache(hobbies)' },
  { title: 'Eingeloggt?', detail: 'syncWithCloud(uid) gleicht Fortschritt ab' },
]

/**
 * Walks through the offline-first start-up sequence of Micro Hobbies,
 * highlighting one step at a time.
 */
export function OfflineFlow() {
  const ref = useRef<HTMLOListElement>(null)
  const active = useLoopActive(ref)
  const [current, setCurrent] = useState(0)

  useInterval(() => setCurrent((c) => (c + 1) % (steps.length + 1)), 1100, active)

  return (
    <ol ref={ref} className="relative space-y-3">
      {steps.map((step, i) => {
        const done = i < current
        const now = i === current
        return (
          <li
            key={step.title}
            className={cn(
              'flex items-start gap-4 rounded-2xl border p-4 transition-colors duration-500',
              now ? 'border-ember bg-ember/10' : done ? 'border-paper/20' : 'border-line',
            )}
          >
            <span
              className={cn(
                'grid size-8 shrink-0 place-items-center rounded-full border font-mono text-xs transition-colors duration-500',
                now ? 'border-ember bg-ember text-ink' : done ? 'border-paper/30 text-paper' : 'border-line text-muted',
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="block font-medium">{step.title}</span>
              <span className="mt-0.5 block font-mono text-xs text-muted">{step.detail}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
