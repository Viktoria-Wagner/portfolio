/** A callback that is informed about a change; mirrors `Beobachter.update(payload)`. */
export type Observer<T> = (payload: T) => void

/**
 * Observable base class, the TypeScript twin of `Beobachteter` from the
 * PM2 lab: observers register once and are informed on every change.
 */
export class Subject<T> {
  private readonly observers = new Set<Observer<T>>()

  /**
   * Registers an observer (`hinzufuegen`). Registering the same function twice has no effect.
   * @returns a function that removes the observer again
   */
  subscribe(observer: Observer<T>): () => void {
    this.observers.add(observer)
    return () => {
      this.observers.delete(observer)
    }
  }

  /** Number of registered observers – mainly for tests. */
  get observerCount(): number {
    return this.observers.size
  }

  /** Informs every observer (`melden`). */
  protected notify(payload: T): void {
    for (const observer of this.observers) observer(payload)
  }
}
