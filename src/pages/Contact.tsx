import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import Particles from '../components/Particles'

type FormState = 'idle' | 'sent'

export default function Contact() {
  const [state, setState] = useState<FormState>('idle')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Kein Backend vorhanden – öffnet den Standard-Mail-Client als Fallback.
    const subject = encodeURIComponent(`Kontakt von ${name}`)
    const body = encodeURIComponent(message)
    window.location.href = `mailto:viktoria.wagner03@web.de?subject=${subject}&body=${body}`
    setState('sent')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-28 pb-24 px-6"
    >
      {/* Atmosphärischer Glow links unten */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 10% 90%, rgba(0,255,200,0.04) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />
      <Particles count={14} />

      <div className="relative z-10 max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: 'var(--color-bio-teal)' }}
        >
          Schreib mir
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Kontakt
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm leading-relaxed mb-10"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Interesse an einer Zusammenarbeit? Eine Frage zu meinen Projekten? Ich freue mich über
          jede Nachricht.
        </motion.p>

        {/* E-Mail direkt */}
        <motion.a
          href="mailto:viktoria.wagner03@web.de"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="inline-flex items-center gap-3 text-sm mb-12 transition-opacity hover:opacity-75"
          style={{ color: 'var(--color-bio-teal)' }}
        >
          <span
            className="flex items-center justify-center w-8 h-8 rounded-full text-base"
            style={{
              background: 'rgba(0,255,200,0.08)',
              border: '1px solid rgba(0,255,200,0.2)',
            }}
            aria-hidden="true"
          >
            ✉
          </span>
          viktoria.wagner03@web.de
        </motion.a>

        {/* Formular */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative rounded-2xl p-8"
          style={{
            background: 'rgba(10,26,18,0.6)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
          aria-label="Kontaktformular"
        >
          <div
            className="absolute top-0 left-8 right-8 h-px"
            style={{
              background: 'linear-gradient(to right, transparent, rgba(0,255,200,0.5), transparent)',
            }}
            aria-hidden="true"
          />

          <div className="mb-5">
            <label
              htmlFor="contact-name"
              className="block text-xs uppercase tracking-widest mb-2"
              style={{ color: 'var(--color-text-dim)' }}
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--color-text-primary)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,255,200,0.3)'
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,255,200,0.07)'
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              placeholder="Dein Name"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="contact-message"
              className="block text-xs uppercase tracking-widest mb-2"
              style={{ color: 'var(--color-text-dim)' }}
            >
              Nachricht
            </label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-all duration-200 resize-none"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--color-text-primary)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,255,200,0.3)'
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,255,200,0.07)'
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              placeholder="Was möchtest du mir mitteilen?"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              background: 'rgba(0,255,200,0.1)',
              border: '1px solid rgba(0,255,200,0.25)',
              color: 'var(--color-bio-teal)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,200,0.16)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,200,0.12)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,200,0.1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {state === 'sent' ? '✓ Mail-Client geöffnet' : 'Nachricht senden →'}
          </button>

          <p className="text-xs text-center mt-4" style={{ color: 'var(--color-text-dim)' }}>
            Öffnet deinen Mail-Client mit der vorausgefüllten Nachricht.
          </p>
        </motion.form>
      </div>
    </motion.div>
  )
}
