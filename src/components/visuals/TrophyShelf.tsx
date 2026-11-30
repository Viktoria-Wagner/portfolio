import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'
import { PhoneFrame } from './PhoneFrame'

// Completed hobbies become trophies on the shelf (illustrative selection).
const trophies = ['🎨', '🌱', '📷', '🧘', '✍️', '🧩', '🎸', '🚲', '🍳']
const perShelf = 3

/**
 * Re-creation of the trophy screen: trophies drop onto wooden shelves one by
 * one, each with a small confetti burst – like the app's `confetti` effect.
 */
export function TrophyShelf() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const [count, setCount] = useState(1)

  useInterval(() => setCount((c) => (c >= trophies.length ? 1 : c + 1)), 1100, active)

  const shelves = [0, 1, 2].map((row) => trophies.slice(row * perShelf, row * perShelf + perShelf))

  return (
    <div ref={ref}>
      <PhoneFrame label="Nachbau des Trophäen-Bildschirms von Micro Hobbies: erledigte Hobbys erscheinen als Trophäen im Holzregal.">
        <div className="flex h-full flex-col px-4 pb-6 pt-10">
          <div className="flex items-baseline justify-between">
            <p className="text-[11px] font-semibold">Trophäen</p>
            <p className="text-[10px] font-semibold text-[#5b4d42]">
              {count} / {trophies.length}
            </p>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#2d2621]/10">
            <motion.div className="h-full rounded-full bg-[#f4a896]" animate={{ width: `${(count / trophies.length) * 100}%` }} />
          </div>

          <div className="mt-6 flex flex-1 flex-col justify-around">
            {shelves.map((shelf, row) => (
              <div key={row}>
                <div className="flex h-14 items-end justify-around px-2">
                  {shelf.map((emoji, col) => {
                    const number = row * perShelf + col + 1
                    return (
                      <div key={emoji} className="relative grid w-12 place-items-center">
                        <AnimatePresence>
                          {number <= count && (
                            <motion.span
                              className="text-3xl"
                              initial={{ y: -40, opacity: 0, scale: 0.6 }}
                              animate={{ y: 0, opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, transition: { duration: 0.2 } }}
                              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                            >
                              {emoji}
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {number === count && <Confetti key={count} />}
                      </div>
                    )
                  })}
                </div>
                {/* Wooden board */}
                <div className="h-3 rounded-sm bg-gradient-to-b from-[#b07a4f] to-[#7a4f2e] shadow-[0_6px_10px_-4px_rgb(45_38_33/0.5)]" />
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>
    </div>
  )
}

const confettiColours = ['#f4a896', '#f8d364', '#81c784', '#64b5f6']

function Confetti() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 size-1.5 rounded-[1px]"
            style={{ background: confettiColours[i % confettiColours.length] }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: Math.cos(angle) * 34, y: Math.sin(angle) * 34 - 10, opacity: 0, rotate: 180 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        )
      })}
    </span>
  )
}
