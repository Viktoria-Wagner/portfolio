import { describe, expect, it, vi } from 'vitest'
import { seededProductNames, supplierCsv } from '../content/minishop'
import { DrawingModel, describeShape, type DrawingEvent } from './drawing'
import { importProducts, parseProductCsv } from './importer'
import { Subject } from './observer'
import { seededRandom } from './random'

describe('Subject', () => {
  class Counter extends Subject<number> {
    bump(value: number) {
      this.notify(value)
    }
  }

  it('informs every observer and stops after unsubscribe', () => {
    const subject = new Counter()
    const first = vi.fn()
    const second = vi.fn()
    const unsubscribe = subject.subscribe(first)
    subject.subscribe(second)
    subject.bump(1)
    unsubscribe()
    subject.bump(2)
    expect(first.mock.calls).toEqual([[1]])
    expect(second.mock.calls).toEqual([[1], [2]])
    expect(subject.observerCount).toBe(1)
  })

  it('registers the same observer only once', () => {
    const subject = new Counter()
    const observer = vi.fn()
    subject.subscribe(observer)
    subject.subscribe(observer)
    subject.bump(7)
    expect(observer).toHaveBeenCalledTimes(1)
  })
})

describe('DrawingModel', () => {
  it('connects every second point with a line, like the lab', () => {
    const model = new DrawingModel()
    expect(model.addPoint(1, 1)).toHaveLength(1)
    const [, line] = model.addPoint(4, 5)
    expect(line).toMatchObject({ kind: 'line', from: { x: 1, y: 1 }, to: { x: 4, y: 5 } })
    expect(model.addPoint(9, 9)).toHaveLength(1)
    expect(model.all.map((s) => s.kind)).toEqual(['point', 'point', 'line', 'point'])
  })

  it('notifies observers about every added shape and about clearing', () => {
    const model = new DrawingModel()
    const events: DrawingEvent['type'][] = []
    model.subscribe((event) => events.push(event.type))
    model.addPoint(0, 0)
    model.addPoint(1, 1)
    model.clear()
    expect(events).toEqual(['added', 'added', 'added', 'cleared'])
    expect(model.all).toHaveLength(0)
  })

  it('starts a new pair after clearing', () => {
    const model = new DrawingModel()
    model.addPoint(0, 0)
    model.clear()
    expect(model.addPoint(2, 2)).toHaveLength(1)
  })

  it('describes shapes like the table column', () => {
    const model = new DrawingModel()
    model.addPoint(100, 100)
    const [, line] = model.addPoint(300, 300)
    expect(describeShape(model.all[0])).toBe('Punkt (100, 100)')
    expect(describeShape(line)).toBe('Linie (100, 100) → (300, 300)')
  })
})

describe('importProducts', () => {
  it('reproduces the original import log: 5 imported, 2 skipped, 2 failed', () => {
    const report = importProducts(parseProductCsv(supplierCsv), seededProductNames)
    expect(report).toMatchObject({ imported: 5, skipped: 2, failed: 2 })
    expect(report.outcomes.map((o) => o.status)).toEqual([
      'imported',
      'imported',
      'imported',
      'failed',
      'skipped',
      'imported',
      'failed',
      'skipped',
      'imported',
    ])
  })

  it('skips a duplicate inside the same file', () => {
    const rows = [
      { name: 'A', description: '', ingredients: '', price: 1 },
      { name: 'A', description: '', ingredients: '', price: 1 },
    ]
    expect(importProducts(rows, []).skipped).toBe(1)
  })

  it('treats a missing price as a failed CHECK', () => {
    const [row] = parseProductCsv('bezeichnung,beschreibung,inhaltsstoffe,preis\nX,y,z,')
    expect(importProducts([row], []).outcomes[0]).toMatchObject({ status: 'failed', reason: 'CHECK chk_preis_positiv' })
  })

  it('rejects an unexpected header', () => {
    expect(() => parseProductCsv('name,preis\nA,1')).toThrow(/header/)
  })
})

describe('seededRandom', () => {
  it('is reproducible and stays in [0, 1)', () => {
    const a = seededRandom(7)
    const b = seededRandom(7)
    for (let i = 0; i < 500; i++) {
      const value = a()
      expect(value).toBe(b())
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })
})
