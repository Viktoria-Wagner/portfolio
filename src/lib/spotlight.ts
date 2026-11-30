import type { PointerEvent } from 'react'

/**
 * Sets `--mx` / `--my` on the element to the pointer position, so a CSS
 * radial gradient (class `spotlight`) can follow the mouse. No React state,
 * no re-render – only two custom properties change.
 */
export function spotlightMove(event: PointerEvent<HTMLElement>): void {
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  element.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
