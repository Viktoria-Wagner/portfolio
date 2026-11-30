import { motion, useScroll, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef } from 'react'
import { profile } from '../../content/profile'
import { useMotion } from '../../hooks/motion'
import { useTilt } from '../../hooks/useTilt'
import { ActionLink } from '../ui/ActionLink'
import { RevealText } from '../ui/RevealText'
import { SplitLetters } from '../ui/SplitLetters'
import { SwipeDeck } from '../visuals/SwipeDeck'

// three.js is large – load the scene in its own chunk after the first paint.
const HeroScene = lazy(() => import('../visuals/HeroScene'))

/** Delay so the hero starts while the intro curtain lifts. */
const ENTER = 1.05

/**
 * First screen of the 3D variant: a WebGL particle sphere behind the text,
 * the live swipe deck tilting with the pointer. Enters once on load.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { reduced, paused } = useMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The scene drifts and the phone sinks slightly as the hero leaves the screen.
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 120])
  // Leaving the hero, the name drifts apart and fades like an end credit.
  const nameSpacing = useTransform(scrollYProgress, [0, 0.8], ['-0.02em', '0.18em'])
  const nameOpacity = useTransform(scrollYProgress, [0.2, 0.8], [1, 0])
  const delay = reduced ? 0 : ENTER
  const tilt = useTilt(10)

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      <motion.div className="absolute inset-0" style={{ y: glowY }}>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </motion.div>

      <div className="wrap relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            className="eyebrow mb-8 flex items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.8 }}
          >
            <span className="relative flex size-2">
              {!paused && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60" />}
              <span className="relative inline-flex size-2 rounded-full bg-moss" />
            </span>
            Offen für eine {profile.lookingFor}
          </motion.p>

          <motion.h1 id="hero-title" className="display text-[clamp(3.6rem,11vw,9.5rem)]" style={{ letterSpacing: nameSpacing, opacity: nameOpacity }}>
            <SplitLetters text="Viktoria" delay={delay} className="block" />
            <span className="sr-only"> </span>
            <SplitLetters text="Wagner" delay={delay + 0.2} className="block" />
            <span className="sr-only"> – </span>
            <RevealText
              as="span"
              trigger="mount"
              delay={delay + 0.25}
              lines={['entwickelt Software.']}
              className="block text-[0.42em] italic text-ember"
            />
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.5, duration: 0.9 }}
          >
            Ich studiere {profile.study.degree} an der {profile.study.school} im {profile.study.semester}. Semester und entwickle mit{' '}
            <span className="text-paper">Flutter, Java und Spring Boot</span>. Vorher: Ausbildung zur Kauffrau, Abschluss mit 92 von 100 Punkten.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.65, duration: 0.9 }}
          >
            <ActionLink href="#microhobbies">Projekt ansehen</ActionLink>
            <ActionLink href="#kontakt" variant="ghost">
              Kontakt aufnehmen
            </ActionLink>
          </motion.div>
        </div>

        <motion.div className="lg:col-span-5 [perspective:1200px]" style={{ y: phoneY }}>
          <motion.div
            style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: delay + 0.3, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <SwipeDeck />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 1.2 }}
      >
        <span className="eyebrow">Scrollen</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          {!paused && <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-paper" />}
        </span>
      </motion.div>
    </section>
  )
}
