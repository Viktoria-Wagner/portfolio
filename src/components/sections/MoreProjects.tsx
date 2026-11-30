import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import { studyProjects, type DemoKind, type StudyProject } from '../../content/projects'
import { useTilt } from '../../hooks/useTilt'
import { spotlightMove } from '../../lib/spotlight'
import { SectionHeader } from '../ui/SectionHeader'
import { ImportDemo } from '../visuals/ImportDemo'
import { LayersDemo } from '../visuals/LayersDemo'
import { ObserverDemo } from '../visuals/ObserverDemo'
import { ThreadRaceDemo } from '../visuals/ThreadRaceDemo'

const demos: Record<DemoKind, ComponentType> = {
  import: ImportDemo,
  observer: ObserverDemo,
  threads: ThreadRaceDemo,
  layers: LayersDemo,
}

/** Four study projects, each with a live demo of what the code does. */
export function MoreProjects() {
  return (
    <section id="projekte" aria-labelledby="projekte-title" className="py-28 md:py-36">
      <div className="wrap">
        <SectionHeader
          index="03"
          label="Weitere Projekte"
          titleId="projekte-title"
          title={['Aus dem Studium,', 'live im Browser.']}
          lead="Praktika aus Datenbanken, Programmiermethodik, Betriebssystemen und Software Engineering. Die Demos laufen mit echter Logik: Der Import nutzt die Originaldaten, der Zeicheneditor ein echtes Observer-Pattern. Beides ist für diese Seite in TypeScript nachgebaut und getestet."
        />
        <ul className="grid gap-5 md:grid-cols-2">
          {studyProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: StudyProject; index: number }) {
  const Demo = demos[project.demo]
  const tilt = useTilt(5)
  return (
    <motion.li
      className="spotlight group flex flex-col rounded-3xl border border-line bg-ink-2 p-6 transition-[border-color] duration-500 hover:border-paper/25 sm:p-8"
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1000 }}
      onPointerMove={(event) => {
        tilt.onPointerMove(event)
        spotlightMove(event)
      }}
      onPointerLeave={tilt.onPointerLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Equal stage height keeps both columns of cards aligned. */}
      <div className="flex min-h-64 flex-col justify-center rounded-2xl border border-line bg-ink p-4 sm:p-5">
        <Demo />
      </div>
      <p className="eyebrow mt-6">
        {project.course} · {project.term} · {project.team}
      </p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
      <p className="mt-3 text-sm leading-relaxed text-paper/85">
        <span className="text-ember">Mein Teil: </span>
        {project.contribution}
      </p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologien">
        {project.tech.map((tech) => (
          <li key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
            {tech}
          </li>
        ))}
      </ul>
    </motion.li>
  )
}
