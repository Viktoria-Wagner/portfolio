import {
  siAndroidstudio,
  siClaude,
  siConfluence,
  siCplusplus,
  siCss,
  siDart,
  siDocker,
  siGitlab,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siJira,
  siJupyter,
  siDatagrip,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siH2database,
  siIntellijidea,
  siJunit5,
  siMariadb,
  siNumpy,
  siPycharm,
  siPython,
  siScikitlearn,
  siSpringboot,
  siUbuntu,
  siUnity,
  type SimpleIcon,
} from 'simple-icons'
import assemblerLogo from '../assets/icons/assembler.svg'
import geminiLogo from '../assets/icons/gemini.svg'
import javaLogo from '../assets/icons/java.svg'
import sqlLogo from '../assets/icons/sql.svg'
import vscodeLogo from '../assets/icons/vscode.svg'

/** How confident the self-assessment is; mirrors the wording of the CV. */
export type SkillLevel = 'fortgeschritten' | 'sicher' | 'Grundkenntnisse'

/** Number of filled segments in the level meter (out of 3). */
export const levelSteps: Record<SkillLevel, number> = {
  Grundkenntnisse: 1,
  sicher: 2,
  fortgeschritten: 3,
}

/**
 * A logo is a simple-icons glyph, a bundled multi-colour SVG file, or – for
 * tools without a freely usable logo – a short text mark.
 */
export type Logo = { kind: 'glyph'; icon: SimpleIcon } | { kind: 'file'; src: string } | { kind: 'text'; text: string }

export interface Language {
  name: string
  level: SkillLevel
  logo: Logo
  /** Where it was learned (modules or project). */
  learnedIn: string
  /** What I can do with it, in a few words. */
  uses: string
}

export const languages: Language[] = [
  {
    name: 'Java',
    level: 'fortgeschritten',
    logo: { kind: 'file', src: javaLogo },
    learnedIn: 'Programmiermethodik I + II, Software Engineering, Betriebssysteme',
    uses: 'Entwurfsmuster, Generics, Nebenläufigkeit, JUnit-Tests, JavaFX und Spring Boot',
  },
  {
    name: 'Dart',
    level: 'fortgeschritten',
    logo: { kind: 'glyph', icon: siDart },
    learnedIn: 'Eigenprojekt Micro Hobbies',
    uses: 'Flutter-Apps mit Provider, async/await, Streams und Clean Architecture',
  },
  {
    name: 'SQL',
    level: 'sicher',
    logo: { kind: 'file', src: sqlLogo },
    learnedIn: 'Datenbanken',
    uses: 'Modellierung in 3. Normalform, Joins, Subqueries, Views, Constraints, Transaktionen',
  },
  {
    name: 'Python',
    level: 'sicher',
    logo: { kind: 'glyph', icon: siPython },
    learnedIn: 'Data Science, Datenbanken',
    uses: 'NumPy, scikit-learn, Matplotlib und Datenbank-Anbindung',
  },
  {
    name: 'C/C++',
    level: 'sicher',
    logo: { kind: 'glyph', icon: siCplusplus },
    learnedIn: 'Rechnerstrukturen und maschinennahe Programmierung',
    uses: 'Zeiger, Speicherverwaltung und hardwarenahe Abläufe',
  },
  {
    name: 'Assembler',
    level: 'Grundkenntnisse',
    logo: { kind: 'file', src: assemblerLogo },
    learnedIn: 'Rechnerstrukturen und maschinennahe Programmierung',
    uses: 'Register, Befehlssatz und Debugging in Keil µVision',
  },
  {
    name: 'HTML',
    level: 'sicher',
    logo: { kind: 'glyph', icon: siHtml5 },
    learnedIn: 'Webentwicklung, eigene Projekte',
    uses: 'Semantisches, barrierefreies Markup für Webseiten',
  },
  {
    name: 'CSS',
    level: 'Grundkenntnisse',
    logo: { kind: 'glyph', icon: siCss },
    learnedIn: 'Webentwicklung, dieses Portfolio',
    uses: 'Layouts mit Flexbox und Grid, Animationen, Tailwind CSS',
  },
  {
    name: 'JavaScript',
    level: 'Grundkenntnisse',
    logo: { kind: 'glyph', icon: siJavascript },
    learnedIn: 'Webentwicklung, dieses Portfolio',
    uses: 'Interaktive Oberflächen, React mit TypeScript',
  },
]

export interface Tool {
  name: string
  logo: Logo
}

export interface ToolGroup {
  title: string
  /** Optional level for the whole group, e.g. for AI tools. */
  note?: string
  tools: Tool[]
}

const glyph = (icon: SimpleIcon): Logo => ({ kind: 'glyph', icon })

export const toolGroups: ToolGroup[] = [
  {
    title: 'Frameworks',
    tools: [
      { name: 'Flutter', logo: glyph(siFlutter) },
      { name: 'Spring Boot', logo: glyph(siSpringboot) },
      { name: 'JUnit', logo: glyph(siJunit5) },
    ],
  },
  {
    title: 'Daten & Cloud',
    tools: [
      { name: 'Firebase', logo: glyph(siFirebase) },
      { name: 'NoSQL (Cloud Firestore)', logo: glyph(siFirebase) },
      { name: 'Google Cloud', logo: glyph(siGooglecloud) },
      { name: 'MariaDB', logo: glyph(siMariadb) },
      { name: 'H2', logo: glyph(siH2database) },
    ],
  },
  {
    title: 'Data Science',
    tools: [
      { name: 'Jupyter Notebooks', logo: glyph(siJupyter) },
      { name: 'marimo Notebooks', logo: { kind: 'text', text: 'mo' } },
      { name: 'scikit-learn', logo: glyph(siScikitlearn) },
      { name: 'NumPy', logo: glyph(siNumpy) },
    ],
  },
  {
    title: 'Werkzeuge',
    tools: [
      { name: 'Git', logo: glyph(siGit) },
      { name: 'GitHub', logo: glyph(siGithub) },
      { name: 'GitLab', logo: glyph(siGitlab) },
      { name: 'Jira', logo: glyph(siJira) },
      { name: 'Confluence', logo: glyph(siConfluence) },
      { name: 'Docker', logo: glyph(siDocker) },
      { name: 'VS Code', logo: { kind: 'file', src: vscodeLogo } },
      { name: 'IntelliJ IDEA', logo: glyph(siIntellijidea) },
      { name: 'Android Studio', logo: glyph(siAndroidstudio) },
      { name: 'DataGrip', logo: glyph(siDatagrip) },
      { name: 'PyCharm', logo: glyph(siPycharm) },
      { name: 'Unity', logo: glyph(siUnity) },
      { name: 'Ubuntu', logo: glyph(siUbuntu) },
    ],
  },
  {
    title: 'KI-Werkzeuge',
    note: 'sehr fortgeschritten',
    tools: [
      { name: 'Claude', logo: glyph(siClaude) },
      { name: 'Gemini', logo: { kind: 'file', src: geminiLogo } },
    ],
  },
]

/** Logos shown on the orbit: languages inside, frameworks and tools outside. */
export const orbitInner: Logo[] = languages.map((language) => language.logo)
export const orbitOuter: Logo[] = [siFlutter, siSpringboot, siFirebase, siGooglecloud, siMariadb, siGit, siDocker, siIntellijidea, siAndroidstudio, siJupyter].map(glyph)

/** Architecture and process knowledge – shown as text, these have no logos. */
export const practices: string[] = [
  'Clean Architecture',
  'Feature-First',
  'Repository-Pattern',
  'Entwurfsmuster',
  'REST-APIs',
  'Nebenläufigkeit',
  'Teststufen',
  'Agile Vorgehensmodelle',
  'Relationale Modellierung',
  'Statistik & Klassifikation',
]

/**
 * Brand colours that are too dark to see on the near-black page are
 * lightened. Returns a CSS colour for the icon fill.
 */
export function iconColor(icon: SimpleIcon): string {
  const hex = icon.hex
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  // Relative luminance approximation (sRGB weights); below ~0.18 it vanishes on #0c0b0a.
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance < 0.18 ? 'var(--color-paper)' : `#${hex}`
}
