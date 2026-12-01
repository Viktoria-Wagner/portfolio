import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'
import { chapters, type Chapter } from '../../content/profile'
import { useMotion } from '../../hooks/motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/cn'
import { SectionHeader } from '../ui/SectionHeader'
import { ModuleGrid } from '../visuals/ModuleGrid'

const title = ['Vom Büro', 'in die Informatik.']
const lead =
  'Ich kenne Software von beiden Seiten: als Anwenderin, die sich über umständliche Programme ärgert, und als Entwicklerin, die es besser machen will.'

/**
 * The career story. On large screens a pinned stage: the year changes as you
 * scroll through three chapters. On small screens or with reduced motion the
 * chapters simply stack.
 */
export function Story() {
  // Pinning needs room: wide screens with at least 600px of height.
  const wide = useMediaQuery('(min-width: 1024px) and (min-height: 600px)')
  const { reduced } = useMotion()
  return wide && !reduced ? <PinnedStory /> : <StackedStory />
}

function PinnedStory() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(chapters.length - 1, Math.floor(p * chapters.length)))
  })

  return (
    <section id="werdegang" aria-labelledby="werdegang-title" className="relative pt-28">
      {/* The heading scrolls normally; only the chapter stage is pinned, so it
          always fits below the fixed header – whatever the screen height. */}
      <div className="wrap">
        <SectionHeader index="01" label="Werdegang" title={title} lead={lead} titleId="werdegang-title" />
      </div>

      <div ref={track} className="relative" style={{ height: `${chapters.length * 90}vh` }}>
        <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
          <div className="wrap">
            <div className="grid grid-cols-12 gap-8">
              {/* Year figure – flips over like a split-flap display. */}
              <div className="relative col-span-5 h-44 [perspective:900px]" aria-hidden="true">
                {chapters.map((chapter, i) => (
                  <motion.p
                    key={chapter.year}
                    className="display absolute inset-0 origin-center text-[9rem] text-paper/90 [backface-visibility:hidden]"
                    initial={false}
                    animate={{
                      opacity: i === active ? 1 : 0,
                      rotateX: i === active ? 0 : i < active ? 90 : -90,
                      y: i === active ? 0 : i < active ? -40 : 40,
                    }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {chapter.year}
                  </motion.p>
                ))}
              </div>

              <div className="relative col-span-7 min-h-[22rem]">
                {chapters.map((chapter, i) => (
                  <motion.div
                    key={chapter.year}
                    className={cn('absolute inset-0', i !== active && 'pointer-events-none')}
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : 30, filter: i === active ? 'blur(0px)' : 'blur(8px)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i === active ? 0.1 : 0 }}
                  >
                    <ChapterBody chapter={chapter} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Progress rail */}
            <div aria-hidden="true" className="mt-6 flex items-center gap-4">
              {chapters.map((chapter, i) => (
                <div key={chapter.year} className="flex flex-1 items-center gap-3">
                  <span className={cn('font-mono text-xs transition-colors', i === active ? 'text-ember' : 'text-muted')}>{chapter.period}</span>
                  <span className="relative h-px flex-1 bg-line">
                    <motion.span
                      className="absolute inset-0 origin-left bg-ember"
                      animate={{ scaleX: i <= active ? 1 : 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap pb-12">
        <ModuleGrid />
      </div>
    </section>
  )
}

function StackedStory() {
  return (
    <section id="werdegang" aria-labelledby="werdegang-title" className="py-28">
      <div className="wrap">
        <SectionHeader index="01" label="Werdegang" title={title} lead={lead} titleId="werdegang-title" />
        <ol className="space-y-16">
          {chapters.map((chapter) => (
            <li key={chapter.year} className="grid gap-4 border-t border-line pt-8 md:grid-cols-12">
              <p className="display text-7xl text-paper/90 md:col-span-4" aria-hidden="true">
                {chapter.year}
              </p>
              <div className="md:col-span-8">
                <ChapterBody chapter={chapter} />
              </div>
            </li>
          ))}
        </ol>
        <ModuleGrid />
      </div>
    </section>
  )
}

function ChapterBody({ chapter }: { chapter: Chapter }) {
  return (
    <article>
      <p className="font-mono text-xs text-ember">{chapter.period}</p>
      <h3 className="mt-2 text-3xl font-semibold tracking-tight">{chapter.title}</h3>
      <p className="mt-1 text-sm text-muted">{chapter.place}</p>
      {chapter.text.map((paragraph, i) => (
        <p key={i} className={cn('mt-4 max-w-xl leading-relaxed', i === 0 ? 'text-paper/90' : 'text-muted')}>
          {paragraph}
        </p>
      ))}
      <ul className="mt-6 flex flex-wrap gap-2">
        {chapter.facts.map((fact) => (
          <li key={fact} className="rounded-full border border-line px-3 py-1.5 text-xs text-paper/90">
            {fact}
          </li>
        ))}
      </ul>
    </article>
  )
}
