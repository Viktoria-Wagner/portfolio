import { ActionLink } from '../components/ui/ActionLink'
import { RevealText } from '../components/ui/RevealText'

/** Fallback for unknown routes. */
export function NotFound() {
  return (
    <section aria-labelledby="notfound-title" className="flex min-h-svh items-center py-32">
      <div className="wrap">
        <p className="eyebrow">Fehler 404</p>
        <RevealText as="h1" id="notfound-title" trigger="mount" lines={['Diese Seite', 'gibt es nicht.']} className="display mt-6 text-[clamp(3rem,9vw,7rem)]" />
        <div className="mt-10">
          <ActionLink href="/">Zur Startseite</ActionLink>
        </div>
      </div>
    </section>
  )
}
