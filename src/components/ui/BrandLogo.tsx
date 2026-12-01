import { iconColor, type Logo } from '../../content/skills'
import { cn } from '../../lib/cn'

interface BrandLogoProps {
  logo: Logo
  className?: string
}

/**
 * Renders a brand logo: simple-icons glyphs in their brand colour (lightened
 * when too dark for the page), multi-colour logos as bundled SVG files.
 * Decorative – the name is always written next to it.
 */
export function BrandLogo({ logo, className }: BrandLogoProps) {
  if (logo.kind === 'text') {
    return (
      <span aria-hidden="true" className={cn('grid place-items-center rounded-md bg-paper/10 font-mono text-[9px] font-bold leading-none text-paper', className)}>
        {logo.text}
      </span>
    )
  }
  if (logo.kind === 'glyph') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill={iconColor(logo.icon)}>
        <path d={logo.icon.path} />
      </svg>
    )
  }
  return <img src={logo.src} alt="" aria-hidden="true" className={cn('object-contain', className)} draggable={false} />
}
