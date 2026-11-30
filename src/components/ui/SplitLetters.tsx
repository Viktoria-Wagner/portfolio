import { motion } from 'framer-motion'

interface SplitLettersProps {
  text: string
  /** Seconds before the first letter moves. */
  delay?: number
  className?: string
}

/**
 * Letters flip up one after another out of a 3D rotation. The plain text is
 * read by screen readers; the animated letters are hidden from them.
 */
export function SplitLetters({ text, delay = 0, className }: SplitLettersProps) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block [perspective:800px]">
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            className="inline-block origin-bottom"
            initial={{ rotateX: -95, y: '35%', opacity: 0 }}
            animate={{ rotateX: 0, y: '0%', opacity: 1 }}
            transition={{ delay: delay + i * 0.045, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        ))}
      </span>
    </span>
  )
}
