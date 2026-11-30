import { Beyond } from '../components/sections/Beyond'
import { Contact } from '../components/sections/Contact'
import { Hero } from '../components/sections/Hero'
import { MoreProjects } from '../components/sections/MoreProjects'
import { Showcase } from '../components/sections/Showcase'
import { Skills } from '../components/sections/Skills'
import { Story } from '../components/sections/Story'
import { Training } from '../components/sections/Training'

/** The one-page story: who, where from, the main project, more work, skills, training, person, contact. */
export function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Showcase />
      <MoreProjects />
      <Skills />
      <Training />
      <Beyond />
      <Contact />
    </>
  )
}
