import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import { Link } from 'react-router'
import { useMotion } from '../../hooks/motion'
import { useScrollTo } from '../../hooks/smoothScroll'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'ghost'

interface ActionLinkProps {
  /** "#id" scrolls on the page, "/path" routes, "http…"/"mailto:" leaves the site. */
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
}

const variants: Record<Variant, string> = {
  primary: 'bg-ember text-ink hover:bg-honey',
  ghost: 'border border-line text-paper hover:border-paper/60',
}

const MotionLink = motion.create(Link)
/** How strongly the button follows the pointer (share of the distance). */
const PULL = 0.3

/**
 * The site's one button pair. Magnetic: it leans towards the mouse and
 * springs back; presses on click. At least 44px tall for touch.
 */
export function ActionLink({ href, children, variant = 'primary', className }: ActionLinkProps) {
  const scrollTo = useScrollTo()
  const { paused } = useMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 })

  const magnet = {
    style: { x, y },
    whileTap: { scale: 0.96 },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (paused || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      x.set((event.clientX - rect.left - rect.width / 2) * PULL)
      y.set((event.clientY - rect.top - rect.height / 2) * PULL)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
  }

  const classes = cn(
    'group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300',
    variants[variant],
    className,
  )
  const content = (
    <>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  )

  if (href.startsWith('#')) {
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      scrollTo(href)
      history.replaceState(null, '', href)
    }
    return (
      <motion.a href={href} onClick={onClick} className={classes} {...magnet}>
        {content}
      </motion.a>
    )
  }
  if (href.startsWith('/')) {
    return (
      <MotionLink to={href} className={classes} {...magnet}>
        {content}
      </MotionLink>
    )
  }
  return (
    <motion.a href={href} className={classes} rel="noopener noreferrer" {...magnet}>
      {content}
    </motion.a>
  )
}
