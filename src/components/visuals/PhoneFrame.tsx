import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface PhoneFrameProps {
  children: ReactNode
  /** Accessible description of what the mock screen shows. */
  label: string
  className?: string
}

/**
 * A device frame for live HTML re-creations of Micro Hobbies screens.
 * The inner screen uses the app's own light palette (#FFEAD1 ground).
 */
export function PhoneFrame({ children, label, className }: PhoneFrameProps) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn(
        'relative mx-auto aspect-[9/19] w-full max-w-[18rem] rounded-[2.6rem] border border-paper/15 bg-[#1a1714] p-2.5 shadow-[0_40px_120px_-30px_rgb(242_160_123/0.35)]',
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-[#ffead1] text-[#2d2621]">
        <div aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1a1714]" />
        {children}
      </div>
    </figure>
  )
}
