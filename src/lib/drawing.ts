import { Subject } from './observer'

export interface Point {
  kind: 'point'
  id: number
  x: number
  y: number
}

export interface Line {
  kind: 'line'
  id: number
  from: Point
  to: Point
}

export type Shape = Point | Line

export type DrawingEvent = { type: 'added'; shape: Shape } | { type: 'cleared' }

/**
 * Model of the drawing editor (`Zeichenobjekte`). As in the lab, every second
 * point is connected to the point before it by a line. Each change is
 * announced to the observers, which redraw themselves.
 */
export class DrawingModel extends Subject<DrawingEvent> {
  private readonly shapes: Shape[] = []
  private pending: Point | null = null
  private nextId = 1

  /** All shapes in insertion order. */
  get all(): readonly Shape[] {
    return this.shapes
  }

  /**
   * Adds a point and, if it completes a pair, the connecting line.
   * @returns the shapes that were added (one or two)
   */
  addPoint(x: number, y: number): Shape[] {
    const point: Point = { kind: 'point', id: this.nextId++, x, y }
    const added: Shape[] = [point]
    this.add(point)
    if (this.pending) {
      const line: Line = { kind: 'line', id: this.nextId++, from: this.pending, to: point }
      this.add(line)
      added.push(line)
      this.pending = null
    } else {
      this.pending = point
    }
    return added
  }

  /** Removes everything and starts a new pair. */
  clear(): void {
    this.shapes.length = 0
    this.pending = null
    this.notify({ type: 'cleared' })
  }

  private add(shape: Shape): void {
    this.shapes.push(shape)
    this.notify({ type: 'added', shape })
  }
}

/** Human-readable description, like the "Objekte" column of the lab's table. */
export function describeShape(shape: Shape): string {
  return shape.kind === 'point'
    ? `Punkt (${shape.x}, ${shape.y})`
    : `Linie (${shape.from.x}, ${shape.from.y}) → (${shape.to.x}, ${shape.to.y})`
}
