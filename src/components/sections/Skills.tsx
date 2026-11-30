import { motion } from 'framer-motion'
import { iconColor, practices, skillGroups, type Skill } from '../../content/skills'
import { cn } from '../../lib/cn'
import { spotlightMove } from '../../lib/spotlight'
import { Marquee } from '../ui/Marquee'
import { SectionHeader } from '../ui/SectionHeader'

/** Tech stack grouped by area, with official logos and an honest level. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-28 md:py-36">
      <div className="wrap">
        <SectionHeader
          index="04"
          label="Skills"
          titleId="skills-title"
          title={['Werkzeuge,', 'die ich benutze.']}
          lead="Am sichersten bin ich in Dart und Flutter. Java mit Spring Boot ist mein zweites Standbein aus dem Studium. Die Einstufung ist ehrlich gemeint."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, g) => (
            <motion.div
              key={group.title}
              className="spotlight rounded-3xl border border-line bg-ink-2 p-6 sm:p-8"
              onPointerMove={spotlightMove}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: (g % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="eyebrow">{group.title}</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} />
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

function SkillRow({ skill }: { skill: Skill }) {
  return (
    <li className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-paper/[0.04]">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-ink transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:rotate-[8deg] group-hover:scale-110 group-hover:shadow-[0_0_24px_-4px_rgb(242_160_123/0.6)]">
        {skill.icon ? (
          <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill={iconColor(skill.icon)}>
            <path d={skill.icon.path} />
          </svg>
        ) : (
          <span aria-hidden="true" className="font-mono text-[10px] text-muted">
            {skill.name.slice(0, 3)}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium">{skill.name}</span>
        <span className={cn('block text-xs', skill.level === 'fortgeschritten' ? 'text-ember' : 'text-muted')}>{skill.level}</span>
      </span>
    </li>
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
