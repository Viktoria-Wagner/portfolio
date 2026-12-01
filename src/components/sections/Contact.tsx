import { motion } from 'framer-motion'
import { useState } from 'react'
import { siGithub } from 'simple-icons'
import { profile } from '../../content/profile'
import { ActionLink } from '../ui/ActionLink'
import { RevealText } from '../ui/RevealText'
import { RotatingSeal } from '../visuals/RotatingSeal'
import linkedinLogo from '../../assets/icons/linkedin.svg'

type CopyState = 'idle' | 'copied' | 'failed'

/**
 * Closing screen: the e-mail address set large, with copy and mail actions.
 * No contact form – nothing is stored or sent through this site.
 */
export function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle')
  const [user, domain] = profile.email.split('@')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('copied')
    } catch {
      // Clipboard can be blocked (permissions, insecure context) – say so instead of failing silently.
      setCopy('failed')
    }
    window.setTimeout(() => setCopy('idle'), 2500)
  }

  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="relative flex min-h-svh items-center overflow-hidden py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/15 blur-[160px]" />
      <div className="wrap relative">
        <RotatingSeal className="absolute right-[clamp(1rem,4vw,3rem)] top-0 hidden size-44 lg:block" />
        <p className="eyebrow flex items-center gap-3">
          <span className="text-ember">08</span> Kontakt
        </p>
        <RevealText
          as="h2"
          id="kontakt-title"
          lines={['Lassen Sie uns', 'sprechen.']}
          className="display mt-8 text-[clamp(3.5rem,10vw,9rem)]"
        />
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Ich suche eine {profile.lookingFor} in {profile.city} oder remote, mit 10 Stunden pro Woche neben dem Studium. Am schnellsten erreichen Sie mich per E-Mail.
        </p>

        <motion.a
          href={`mailto:${profile.email}`}
          className="group mt-12 inline-block max-w-full break-all text-[clamp(1.6rem,4.5vw,3.5rem)] font-light tracking-tight text-paper"
          whileHover={{ x: 6 }}
        >
          {user}
          <span className="text-ember">@</span>
          {domain}
          <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-500 group-hover:scale-x-100" />
        </motion.a>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-medium text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-honey active:scale-[0.97]"
          >
            E-Mail-Adresse kopieren
          </button>
          <ActionLink href={profile.github} variant="ghost">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d={siGithub.path} />
            </svg>
            GitHub ansehen
          </ActionLink>
          <ActionLink href={profile.linkedin} variant="ghost">
            <img src={linkedinLogo} alt="" aria-hidden="true" className="size-4" />
            LinkedIn ansehen
          </ActionLink>
          <p role="status" className="text-sm text-moss sm:ml-2">
            {copy === 'copied' && 'Adresse kopiert.'}
            {copy === 'failed' && <span className="text-honey">Kopieren nicht möglich, bitte manuell markieren.</span>}
          </p>
        </div>
      </div>
    </section>
  )
}
