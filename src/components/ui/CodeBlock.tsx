import { Fragment } from 'react'

interface CodeBlockProps {
  code: string
  /** Shown in the window bar, e.g. "hobby_repository.dart". */
  filename: string
  /** Words to colour as keywords. */
  keywords: string[]
}

/**
 * Minimal, dependency-free code view: keywords, strings and comments are
 * coloured with one regex pass. Enough for short excerpts; no full parser.
 */
export function CodeBlock({ code, filename, keywords }: CodeBlockProps) {
  const pattern = new RegExp(`(//.*$|'[^']*'|\\b(?:${keywords.join('|')})\\b)`, 'gm')
  const parts = code.split(pattern)

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-ink-2">
      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-xs text-muted">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-paper/15" />
          <span className="size-2.5 rounded-full bg-paper/15" />
          <span className="size-2.5 rounded-full bg-paper/15" />
        </span>
        <span className="ml-2">{filename}</span>
      </figcaption>
      {/* Scrollable region must be reachable by keyboard (WCAG 2.1.1). */}
      <pre tabIndex={0} role="region" aria-label={`Code: ${filename}`} className="overflow-x-auto p-5 text-[13px] leading-relaxed">
        <code className="font-mono">
          {parts.map((part, i) => {
            if (part.startsWith('//')) return <span key={i} className="text-muted italic">{part}</span>
            if (part.startsWith("'")) return <span key={i} className="text-moss">{part}</span>
            if (keywords.includes(part)) return <span key={i} className="text-ember">{part}</span>
            return <Fragment key={i}>{part}</Fragment>
          })}
        </code>
      </pre>
    </figure>
  )
}
