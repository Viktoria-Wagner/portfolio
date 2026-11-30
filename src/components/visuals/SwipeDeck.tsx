import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'
import { PhoneFrame } from './PhoneFrame'

type Difficulty = 'Leicht' | 'Mittel' | 'Schwer'

interface HobbyCard {
  emoji: string
  title: string
  time: string
  difficulty: Difficulty
  description: string
  /** Shown like the "Materialien" list on the back of the real card. */
  materials: string[]
}

// Illustrative cards in the style of the app. The real hobby catalogue lives
// in Firestore and is not part of this repository.
const cards: HobbyCard[] = [
  { emoji: '🎨', title: 'Aquarell-Postkarte', time: '30 min', difficulty: 'Leicht', description: 'Eine kleine Landschaft im Postkartenformat malen.', materials: ['Aquarellfarben', 'Pinsel', 'Postkarte'] },
  { emoji: '📷', title: 'Fotowalk ums Haus', time: '45 min', difficulty: 'Mittel', description: 'Zehn Fotos von Dingen, an denen du sonst vorbeiläufst.', materials: ['Smartphone', 'Neugier'] },
  { emoji: '🌱', title: 'Kräuter ziehen', time: '20 min', difficulty: 'Leicht', description: 'Basilikum und Kresse auf der Fensterbank aussäen.', materials: ['Samen', 'Erde', 'Topf'] },
  { emoji: '🧩', title: 'Zauberwürfel lösen', time: '60 min', difficulty: 'Schwer', description: 'Die Anfängermethode lernen, Schicht für Schicht.', materials: ['Zauberwürfel', 'Geduld'] },
  { emoji: '✍️', title: 'Handlettering', time: '25 min', difficulty: 'Mittel', description: 'Ein Zitat in drei verschiedenen Schriftstilen setzen.', materials: ['Brush Pen', 'Papier'] },
]

// Text colours stay dark enough on their tinted chips for 4.5:1 contrast.
const difficultyStyle: Record<Difficulty, string> = {
  Leicht: 'bg-[#81c784]/35 text-[#1b5e20]',
  Mittel: 'bg-[#ffb74d]/35 text-[#8a4b00]',
  Schwer: 'bg-[#e57373]/35 text-[#8e1b1b]',
}

/** Top card flies out to the side given by `custom` (1 = right, -1 = left). */
const swipeVariants: Variants = {
  enter: { scale: 0.94, opacity: 0.7 },
  center: { scale: 1, opacity: 1, x: 0, rotate: 0 },
  exit: (direction: number) => ({
    x: direction * 340,
    rotate: direction * 18,
    opacity: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
  }),
}

/**
 * Live re-creation of the Micro Hobbies discovery deck: a card is swiped
 * every ~3 seconds, alternating "merken" (right) and "weiter" (left).
 */
export function SwipeDeck() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const [index, setIndex] = useState(0)
  const direction = index % 2 === 0 ? 1 : -1

  useInterval(() => setIndex((i) => i + 1), 3000, active)

  const top = cards[index % cards.length]
  const next = cards[(index + 1) % cards.length]

  return (
    <div ref={ref}>
      <PhoneFrame label="Nachbau des Entdecken-Bildschirms von Micro Hobbies: Hobby-Karten werden nach links oder rechts gewischt.">
        <div className="flex h-full flex-col px-4 pb-5 pt-10">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>Entdecken</span>
            <span className="rounded-full bg-[#2d2621] px-2.5 py-1 text-[10px] text-[#ffead1]">Starterdeck</span>
          </div>

          <div className="relative mt-4 flex-1">
            {/* Card underneath, waiting its turn. */}
            <div className="absolute inset-0 scale-[0.94] rounded-3xl bg-[#fff6eb] opacity-70 shadow-md" aria-hidden="true">
              <CardFace card={next} />
            </div>
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                className="absolute inset-0 rounded-3xl bg-[#fff6eb] shadow-[0_12px_30px_-10px_rgb(45_38_33/0.35)]"
                variants={swipeVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <CardFace card={top} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-center gap-6" aria-hidden="true">
            <ActionDot symbol="✕" activeColor="#e57373" active={direction === -1} pulseKey={index} />
            <ActionDot symbol="♥" activeColor="#f4a896" active={direction === 1} pulseKey={index} />
          </div>
        </div>
      </PhoneFrame>
    </div>
  )
}

function CardFace({ card }: { card: HobbyCard }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
      <span className="text-5xl" aria-hidden="true">
        {card.emoji}
      </span>
      <p className="mt-4 text-base font-bold leading-tight">{card.title}</p>
      <div className="mt-3 flex gap-1.5 text-[10px] font-semibold">
        <span className="rounded-full bg-[#64b5f6]/30 px-2 py-0.5 text-[#0d47a1]">◷ {card.time}</span>
        <span className={`rounded-full px-2 py-0.5 ${difficultyStyle[card.difficulty]}`}>ϟ {card.difficulty}</span>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-[#5b4d42]">{card.description}</p>
      <div className="mt-5 w-full border-t border-[#2d2621]/10 pt-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#7c6a5c]">Materialien</p>
        <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
          {card.materials.map((material) => (
            <li key={material} className="rounded-full bg-[#ffead1] px-2 py-0.5 text-[10px] text-[#5b4d42]">
              {material}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-auto pb-1 text-[10px] text-[#7c6a5c]">Tippe für Details</p>
    </div>
  )
}

function ActionDot({ symbol, activeColor, active, pulseKey }: { symbol: string; activeColor: string; active: boolean; pulseKey: number }) {
  return (
    <motion.span
      key={active ? pulseKey : `idle-${symbol}`}
      className="grid size-11 place-items-center rounded-full bg-[#fff6eb] text-lg shadow-md"
      style={{ color: activeColor }}
      animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }}
      transition={{ duration: 0.45 }}
    >
      {symbol}
    </motion.span>
  )
}
