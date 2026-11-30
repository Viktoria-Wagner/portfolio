import type { CSSProperties } from 'react'
import { siDart, siFirebase, siFlutter } from 'simple-icons'
import { BrandLogo } from '../ui/BrandLogo'

// Small badges for the stack behind the app, placed around the phone.
const badges = [
  { label: 'Flutter', icon: siFlutter, position: 'left-[-6%] top-[18%]', delay: '0s' },
  { label: 'Dart', icon: siDart, position: 'right-[-8%] top-[42%]', delay: '-1.4s' },
  { label: 'Firebase', icon: siFirebase, position: 'left-[-2%] bottom-[14%]', delay: '-2.8s' },
]

/**
 * Lightweight stage behind the hero phone: a slowly turning light ring and
 * three floating stack badges. CSS only – no WebGL – so it stays smooth on
 * every laptop; it pauses with the global switch and under reduced motion.
 */
export function PhoneHalo() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-1/2 aspect-square w-[118%] max-w-[28rem] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-[18%] rounded-full bg-ember/20 blur-3xl" />
        <div
          className="orbit absolute inset-0 rounded-full opacity-70 [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-1px))]"
          style={{ '--duration': '14s', background: 'conic-gradient(from 0deg, transparent 0deg, var(--color-ember) 70deg, var(--color-honey) 110deg, transparent 180deg, transparent 360deg)' } as CSSProperties}
        />
        <div className="absolute inset-[9%] rounded-full border border-paper/10" />
      </div>

      {badges.map((badge) => (
        <span key={badge.label} className={`absolute z-10 hidden sm:block ${badge.position}`}>
          <span
            className="float flex items-center gap-2 rounded-full border border-line bg-ink-2/90 px-3 py-2 text-xs text-paper shadow-[0_12px_30px_-12px_rgb(0_0_0/0.9)] backdrop-blur"
            style={{ '--delay': badge.delay } as CSSProperties}
          >
            <BrandLogo logo={{ kind: 'glyph', icon: badge.icon }} className="size-4" />
            {badge.label}
          </span>
        </span>
      ))}
    </div>
  )
}
