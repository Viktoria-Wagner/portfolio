import { motion } from 'framer-motion'
import type { ElementType } from 'react'
import { cn } from '../../lib/cn'

interface RevealTextProps {
  /** One entry per visual line; each line slides up out of its own mask. */
  lines: string[]
  id?: string
  as?: ElementType
  className?: string
  lineClassName?: string
  /** Seconds before the first line starts. */
  delay?: number
  /** "mount" plays once on load (hero), "view" when scrolled into view. */
  trigger?: 'mount' | 'view'
}

/**
 * Cinematic masked line reveal. The full text stays in the DOM at all times,
 * so screen readers and search engines read it normally.
 */
export function RevealText({ lines, id, as: Tag = 'p', className, lineClassName, delay = 0, trigger = 'view' }: RevealTextProps) {
  const play =
    trigger === 'mount' ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.5 } }
  return (
    <Tag id={id} className={className}>
      <motion.span className="block" initial="hidden" {...play}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.1em]">
            <motion.span
              className={cn('block', lineClassName)}
              variants={{ hidden: { y: '110%' }, shown: { y: '0%' } }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: delay + i * 0.09 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
