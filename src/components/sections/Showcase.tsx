import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { microHobbies } from '../../content/projects'
import { ActionLink } from '../ui/ActionLink'
import { CountUp } from '../ui/CountUp'
import { SectionHeader } from '../ui/SectionHeader'
import { TrophyShelf } from '../visuals/TrophyShelf'

/** The main project: Micro Hobbies, with live trophy screen and key facts. */
export function Showcase() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // The phone turns from left to right while the section passes by.
  const rotateY = useTransform(scrollYProgress, [0, 1], [-28, 28])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -10])
  return (
    <section ref={ref} id="microhobbies" aria-labelledby="microhobbies-title" className="relative overflow-hidden py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/3 h-[30rem] w-[30rem] rounded-full bg-ember/10 blur-[150px]" />
      <div className="wrap relative">
        <SectionHeader
          index="02"
          label="Hauptprojekt"
          titleId="microhobbies-title"
          title={['Micro Hobbies.', microHobbies.tagline]}
          lead={microHobbies.pitch}
        />

        <div className="grid items-center gap-16 lg:grid-cols-12">
          <motion.div className="lg:col-span-5" style={{ rotateY, rotateX, transformPerspective: 1100 }}>
            <TrophyShelf />
          </motion.div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-3 gap-4 border-y border-line py-8">
              {microHobbies.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="eyebrow">{stat.label}</dt>
                  <dd className="display mt-2 text-5xl text-paper sm:text-6xl">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {microHobbies.highlights.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="flex items-center gap-3 font-semibold">
                    <span aria-hidden="true" className="h-px w-6 bg-ember" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ActionLink href="/projekte/microhobbies">Fallstudie lesen</ActionLink>
              <p className="font-mono text-xs text-muted">{microHobbies.period} · allein entwickelt</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
