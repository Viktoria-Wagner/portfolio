import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { languages, levelSteps, practices, toolGroups, type Language } from '../../content/skills'
import { cn } from '../../lib/cn'
import { spotlightMove } from '../../lib/spotlight'
import { BrandLogo } from '../ui/BrandLogo'
import { Marquee } from '../ui/Marquee'
import { SectionHeader } from '../ui/SectionHeader'
import { LogoOrbit } from '../visuals/LogoOrbit'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Skills from the studies: programming languages with animated logos and an
 * honest level, a logo orbit, frameworks and tools, and the methods band.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-28 md:py-36">
      <div className="wrap">
        <SectionHeader
          index="05"
          label="Skills aus dem Studium"
          titleId="skills-title"
          title={['Sprachen,', 'die ich spreche.']}
          lead="Was ich an der HAW Hamburg und in eigenen Projekten gelernt habe. Am sichersten bin ich in Dart und Java."
        />

        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LogoOrbit />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {languages.map((language, i) => (
              <LanguageCard key={language.name} language={language} index={i} />
            ))}
          </ul>
        </div>

        <h3 className="eyebrow mt-24">Frameworks, Daten und Werkzeuge</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {toolGroups.map((group, g) => (
            <motion.div
              key={group.title}
              className="spotlight rounded-3xl border border-line bg-ink-2 p-6"
              onPointerMove={spotlightMove}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: g * 0.1, ease }}
            >
              <h4 className="flex items-center gap-2 font-semibold">
                {group.title}
                {group.note && <span className="rounded-full bg-ember/15 px-2 py-0.5 text-[10px] font-semibold text-ember">{group.note}</span>}
              </h4>
              <ul className="mt-5 flex flex-wrap gap-3">
                {group.tools.map((tool, t) => (
                  <li
                    key={tool.name}
                    className="group flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-2 text-sm transition-colors hover:border-paper/30"
                  >
                    <span className="float inline-flex" style={{ '--delay': `${(t % 5) * -0.7}s` } as CSSProperties}>
                      <BrandLogo logo={tool.logo} className="size-5 transition-transform duration-300 group-hover:rotate-[12deg] group-hover:scale-125" />
                    </span>
                    {tool.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-20 space-y-4" aria-label="Methoden und Konzepte">
        <Marquee speed={2}>
          {practices.slice(0, 5).map((p) => (
            <PracticeWord key={p} word={p} />
          ))}
        </Marquee>
        <Marquee speed={1.6} reverse>
          {practices.slice(5).map((p) => (
            <PracticeWord key={p} word={p} outlined />
          ))}
        </Marquee>
      </div>
    </section>
  )
}

function LanguageCard({ language, index }: { language: Language; index: number }) {
  const steps = levelSteps[language.level]
  return (
    <motion.li
      className="spotlight group relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-5 transition-colors duration-500 hover:border-paper/25"
      onPointerMove={spotlightMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease }}
    >
      <div className="flex items-center gap-4">
        {/* The logo spins in once, then floats; on hover it jumps. */}
        <motion.span
          className="shrink-0"
          initial={{ rotateY: -180, scale: 0.6 }}
          whileInView={{ rotateY: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.15 + index * 0.06 }}
        >
          <span className="shine grid size-14 place-items-center rounded-2xl border border-line bg-ink" style={{ '--delay': `${index * 0.6}s` } as CSSProperties}>
            <span className="float inline-flex" style={{ '--delay': `${index * -0.6}s` } as CSSProperties}>
              <BrandLogo logo={language.logo} className="size-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-125" />
            </span>
          </span>
        </motion.span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight">{language.name}</h3>
          <p className={cn('text-xs', language.level === 'fortgeschritten' ? 'text-ember' : 'text-muted')}>{language.level}</p>
        </div>
      </div>

      {/* Level meter: three segments fill one after another. */}
      <div className="mt-4 flex gap-1.5" role="img" aria-label={`Kenntnisstand: ${language.level}`}>
        {[1, 2, 3].map((segment) => (
          <span key={segment} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-paper/10">
            {segment <= steps && (
              <motion.span
                className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-ember to-honey"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + segment * 0.15, ease }}
              />
            )}
          </span>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-paper/90">{language.uses}</p>
      <p className="mt-2 text-xs text-muted">Gelernt in: {language.learnedIn}</p>
    </motion.li>
  )
}

function PracticeWord({ word, outlined = false }: { word: string; outlined?: boolean }) {
  return (
    <span className="flex items-center gap-12 whitespace-nowrap">
      <span
        className={cn('display text-5xl italic sm:text-7xl', outlined ? 'text-transparent [-webkit-text-stroke:1px_var(--color-muted)]' : 'text-paper')}
      >
        {word}
      </span>
      <span aria-hidden="true" className="text-2xl text-ember">
        ✦
      </span>
    </span>
  )
}
