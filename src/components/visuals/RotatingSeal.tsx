import { motion } from 'framer-motion'
import { useMotion } from '../../hooks/motion'

const TEXT = 'OFFEN FÜR EINE WERKSTUDENTENSTELLE ✦ HAMBURG ✦ REMOTE ✦ '

/** Slowly turning round badge with text on a circle; rests when paused. */
export function RotatingSeal({ className }: { className?: string }) {
  const { paused } = useMotion()
  return (
    <div aria-hidden="true" className={className}>
      <motion.svg
        viewBox="0 0 200 200"
        className="size-full"
        animate={paused ? { rotate: 0 } : { rotate: 360 }}
        transition={paused ? { duration: 0 } : { duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-paper font-mono text-[12.4px] tracking-[0.18em]">
          <textPath href="#seal-circle">{TEXT}</textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-ember text-2xl text-ink">✦</span>
    </div>
  )
}
