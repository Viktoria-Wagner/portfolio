import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { useMotion } from '../../hooks/motion'
import { SectionHeader } from '../ui/SectionHeader'

const statement = 'Kaufmännisch gedacht. Technisch gebaut. Mit Menschen im Blick.'

const items = [
  {
    title: 'Tutorin an der HAW',
    text: 'In der Orientierungseinheit begleite ich Erstsemester durch die ersten Wochen im Studium.',
  },
  {
    title: 'Kundenkontakt seit Jahren',
    text: 'Im Service in der Hamburger Gastronomie: freundlich bleiben, wenn es voll und schnell wird.',
  },
  {
    title: 'Ehrenamt',
    text: 'Social-Media-Inhalte für einen Tierschutzverein. In der Berufsschule eine Spendenaktion für ein Kinderhospiz organisiert.',
  },
  {
    title: 'Abseits des Rechners',
    text: 'BMX, Calisthenics, Motorräder und Fahrzeugtechnik. Und Computer zusammenbauen, schon seit der Schulzeit.',
  },
]

/**
 * Soft skills and person. The statement lights up word by word as it
 * scrolls through the screen – the page's second type moment.
 */
export function Beyond() {
  return (
    <section id="mehr" aria-labelledby="mehr-title" className="py-28 md:py-36">
      <div className="wrap">
        <SectionHeader index="06" label="Mehr als Code" titleId="mehr-title" title={['Was ich', 'mitbringe.']} />
        <ScrollLitStatement />
        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ScrollLitStatement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { reduced } = useMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = statement.split(' ')

  if (reduced) {
    return <p className="display text-[clamp(2.5rem,7vw,6rem)] text-paper">{statement}</p>
  }
  return (
    <p ref={ref} className="display text-[clamp(2.5rem,7vw,6rem)]" aria-label={statement}>
      {words.map((word, i) => (
        <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span aria-hidden="true" className="mr-[0.25em] inline-block text-paper" style={{ opacity }}>
      {word}
    </motion.span>
  )
}
