import { motion } from 'framer-motion'
import { siFramer, siReact, siTailwindcss, siTypescript, siVite, siVitest, type SimpleIcon } from 'simple-icons'
import { portfolioProject } from '../../content/projects'
import { useTilt } from '../../hooks/useTilt'
import { ActionLink } from '../ui/ActionLink'
import { BrandLogo } from '../ui/BrandLogo'
import { SectionHeader } from '../ui/SectionHeader'

const stackLogos: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  'Framer Motion': siFramer,
  Vitest: siVitest,
}

// Labels of this page's own sections, scrolling inside the miniature browser.
const miniSections = ['Hero', 'Werdegang', 'Micro Hobbies', 'Portfolio', 'Skills', 'Ausbildung', 'Kontakt']

const ease = [0.22, 1, 0.36, 1] as const

/** This website as a project: what it is, how it is built, link to the code. */
export function PortfolioProject() {
  const tilt = useTilt(6)
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="py-28 md:py-36">
      <div className="wrap">
        <SectionHeader
          index="03"
          label="Projekt"
          titleId="portfolio-title"
          title={['Diese Seite', 'ist auch ein Projekt.']}
          lead={portfolioProject.pitch}
        />

        <div className="grid items-center gap-16 lg:grid-cols-12">
          {/* Miniature browser showing this page scrolling by itself. */}
          <motion.div
            aria-hidden="true"
            className="lg:col-span-6"
            style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1000 }}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-[0_40px_100px_-40px_rgb(242_160_123/0.35)]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="size-2.5 rounded-full bg-paper/15" />
                <span className="size-2.5 rounded-full bg-paper/15" />
                <span className="size-2.5 rounded-full bg-paper/15" />
                <span className="ml-3 flex-1 truncate rounded-full bg-ink px-3 py-1 font-mono text-[11px] text-muted">github.com/Viktoria-Wagner/portfolio</span>
              </div>
              <div className="relative h-72 overflow-hidden">
                <div className="float-up absolute inset-x-0 top-0 space-y-3 p-5">
                  {[...miniSections, ...miniSections].map((label, i) => (
                    <div key={i} className="rounded-xl border border-line bg-ink p-4">
                      <p className="display text-2xl text-paper">{label}</p>
                      <div className="mt-3 space-y-1.5">
                        <span className="block h-1.5 w-3/4 rounded-full bg-paper/10" />
                        <span className="block h-1.5 w-1/2 rounded-full bg-paper/10" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-2 to-transparent" />
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <ul className="space-y-4">
              {portfolioProject.highlights.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex gap-3 leading-relaxed text-paper/90"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                >
                  <span aria-hidden="true" className="mt-2.5 h-px w-6 shrink-0 bg-ember" />
                  {item}
                </motion.li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Technologien">
              {portfolioProject.tech.map((tech) => (
                <li key={tech} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm">
                  {tech in stackLogos && <BrandLogo logo={{ kind: 'glyph', icon: stackLogos[tech] }} className="size-4" />}
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ActionLink href={portfolioProject.repo} variant="ghost">
                Code auf GitHub ansehen
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
