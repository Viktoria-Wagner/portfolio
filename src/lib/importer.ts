/**
 * The MiniShop24 product import (python/importer.py) as pure TypeScript.
 * One row = one transaction: a broken row is rolled back, the others stay.
 */

export interface ProductRow {
  name: string
  description: string
  ingredients: string
  price: number
}

export type ImportStatus = 'imported' | 'skipped' | 'failed'

export interface ImportOutcome {
  row: ProductRow
  status: ImportStatus
  /** Why a row was not imported, phrased like the database error. */
  reason?: string
}

export interface ImportReport {
  outcomes: ImportOutcome[]
  imported: number
  skipped: number
  failed: number
}

const HEADER = ['bezeichnung', 'beschreibung', 'inhaltsstoffe', 'preis']

/**
 * Parses the supplier CSV (comma-separated, no quoted fields).
 * @throws Error when the header does not match the expected columns
 */
export function parseProductCsv(text: string): ProductRow[] {
  const [header, ...lines] = text.trim().split(/\r?\n/)
  if (header.split(',').join() !== HEADER.join()) {
    throw new Error(`Unexpected CSV header: ${header}`)
  }
  return lines.map((line) => {
    const [name = '', description = '', ingredients = '', price = ''] = line.split(',')
    return { name: name.trim(), description: description.trim(), ingredients: ingredients.trim(), price: Number(price) }
  })
}

/**
 * Imports rows against the existing catalogue, applying the same rules as
 * the MariaDB schema: CHECK `chk_preis_positiv` (price > 0) and UNIQUE on
 * the product name (error 1062 → skipped, not failed).
 *
 * @param rows parsed CSV rows
 * @param existingNames product names already in the database
 */
export function importProducts(rows: ProductRow[], existingNames: Iterable<string>): ImportReport {
  const names = new Set(existingNames)
  const outcomes: ImportOutcome[] = rows.map((row) => {
    if (!(row.price > 0)) return { row, status: 'failed', reason: 'CHECK chk_preis_positiv' }
    if (names.has(row.name)) return { row, status: 'skipped', reason: 'UNIQUE Bezeichnung' }
    names.add(row.name)
    return { row, status: 'imported' }
  })
  const count = (status: ImportStatus) => outcomes.filter((o) => o.status === status).length
  return { outcomes, imported: count('imported'), skipped: count('skipped'), failed: count('failed') }
}
