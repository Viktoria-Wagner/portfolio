import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useScramble } from '../../hooks/useScramble'
import { RevealText } from './RevealText'

interface SectionHeaderProps {
  /** Chapter number, e.g. "02". */
  index: string
  label: string
  /** Heading lines; rendered as the section's h2. */
  title: string[]
  lead?: string
  /** Id of the h2, referenced by the section's aria-labelledby. */
  titleId: string
}

/**
 * Numbered chapter heading used by every section: a label that "decodes"
 * itself, the h2 with a masked line reveal and an optional lead.
 */
export function SectionHeader({ index, label, title, lead, titleId }: SectionHeaderProps) {
  const labelRef = useRef<HTMLParagraphElement>(null)
  const inView = useInView(labelRef, { once: true, amount: 1 })
  const scrambled = useScramble(label, inView)

  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
      <div className="md:col-span-3 md:pt-3">
        <p ref={labelRef} className="eyebrow flex items-center gap-3">
          <span className="text-ember">{index}</span>
          <motion.span
            aria-hidden="true"
            className="h-px w-10 origin-left bg-paper/30"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="sr-only">{label}</span>
          <span aria-hidden="true">{scrambled}</span>
        </p>
      </div>
      <div className="md:col-span-9">
        <RevealText as="h2" id={titleId} lines={title} className="display text-5xl sm:text-6xl lg:text-7xl" />
        {lead && (
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </header>
  )
}
