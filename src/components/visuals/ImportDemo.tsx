import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { seededProductNames, supplierCsv } from '../../content/minishop'
import { importProducts, parseProductCsv, type ImportStatus } from '../../lib/importer'
import { useInterval } from '../../hooks/useInterval'
import { useLoopActive } from '../../hooks/useLoopActive'
import { cn } from '../../lib/cn'

/** Ticks to hold the finished log before it starts again. */
const HOLD_TICKS = 5

const badge: Record<ImportStatus, { label: string; className: string }> = {
  imported: { label: '✓ importiert', className: 'border-moss/50 text-moss' },
  skipped: { label: '↷ übersprungen', className: 'border-honey/50 text-honey' },
  failed: { label: '✗ abgelehnt', className: 'border-ember/60 text-ember' },
}

/**
 * Replays the MiniShop24 supplier import with the original CSV: every row is
 * its own transaction, the database constraints decide what gets in.
 */
export function ImportDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useLoopActive(ref)
  const report = useMemo(() => importProducts(parseProductCsv(supplierCsv), seededProductNames), [])
  const [shown, setShown] = useState(0)

  useInterval(() => setShown((n) => (n >= report.outcomes.length + HOLD_TICKS ? 0 : n + 1)), 650, active)

  const visible = report.outcomes.slice(0, Math.min(shown, report.outcomes.length))
  // Show the last seven rows; keys use the absolute row index so rows keep their identity.
  const firstShown = Math.max(0, visible.length - 7)
  const tally = (status: ImportStatus) => visible.filter((o) => o.status === status).length

  return (
    <div ref={ref} aria-hidden="true" className="font-mono text-[11px]">
      <p className="mb-2 text-muted">$ python importer.py ../data/products_update.csv</p>
      <ul className="h-44 space-y-1 overflow-hidden">
        <AnimatePresence initial={false}>
          {visible.slice(firstShown).map((outcome, i) => (
            <motion.li
              key={firstShown + i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center justify-between gap-3"
            >
              <span className="truncate text-paper/90">
                {outcome.row.name || '(leere Zeile)'} <span className="text-muted">{outcome.row.price.toFixed(2)} €</span>
              </span>
              <span className={cn('shrink-0 rounded-full border px-2 py-0.5', badge[outcome.status].className)}>
                {outcome.status === 'imported' ? badge.imported.label : outcome.reason}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="mt-3 flex gap-4 border-t border-line pt-3">
        <span className="text-moss">importiert {tally('imported')}</span>
        <span className="text-honey">übersprungen {tally('skipped')}</span>
        <span className="text-ember">abgelehnt {tally('failed')}</span>
      </p>
    </div>
  )
}
