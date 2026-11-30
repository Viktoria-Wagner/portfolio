import {
  siAndroidstudio,
  siC,
  siDart,
  siDatagrip,
  siFirebase,
  siFlutter,
  siGit,
  siH2database,
  siIntellijidea,
  siJunit5,
  siMariadb,
  siNumpy,
  siOpenjdk,
  siPycharm,
  siPython,
  siScikitlearn,
  siSpringboot,
  siUbuntu,
  siUnity,
  type SimpleIcon,
} from 'simple-icons'

/** How confident the self-assessment is; mirrors the wording of the CV. */
export type SkillLevel = 'fortgeschritten' | 'sicher' | 'Grundkenntnisse'

export interface Skill {
  name: string
  level: SkillLevel
  /** Official brand icon, if one exists. Concepts (e.g. patterns) have none. */
  icon?: SimpleIcon
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Sprachen',
    skills: [
      { name: 'Dart', level: 'fortgeschritten', icon: siDart },
      { name: 'Java', level: 'sicher', icon: siOpenjdk },
      { name: 'C', level: 'Grundkenntnisse', icon: siC },
      { name: 'Python', level: 'Grundkenntnisse', icon: siPython },
      { name: 'Assembler', level: 'Grundkenntnisse' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'Flutter', level: 'fortgeschritten', icon: siFlutter },
      { name: 'Spring Boot', level: 'sicher', icon: siSpringboot },
      { name: 'JavaFX', level: 'sicher' },
      { name: 'JUnit', level: 'sicher', icon: siJunit5 },
    ],
  },
  {
    title: 'Daten & Cloud',
    skills: [
      { name: 'Firebase', level: 'sicher', icon: siFirebase },
      { name: 'MariaDB / SQL', level: 'sicher', icon: siMariadb },
      { name: 'H2', level: 'sicher', icon: siH2database },
      { name: 'scikit-learn', level: 'Grundkenntnisse', icon: siScikitlearn },
      { name: 'NumPy', level: 'Grundkenntnisse', icon: siNumpy },
    ],
  },
  {
    title: 'Werkzeuge',
    skills: [
      { name: 'Git', level: 'sicher', icon: siGit },
      { name: 'IntelliJ IDEA', level: 'sicher', icon: siIntellijidea },
      { name: 'Android Studio', level: 'sicher', icon: siAndroidstudio },
      { name: 'DataGrip', level: 'sicher', icon: siDatagrip },
      { name: 'PyCharm', level: 'sicher', icon: siPycharm },
      { name: 'Unity', level: 'Grundkenntnisse', icon: siUnity },
      { name: 'Ubuntu', level: 'sicher', icon: siUbuntu },
    ],
  },
]

/** Architecture and process knowledge – shown as text, these have no logos. */
export const practices: string[] = [
  'Clean Architecture',
  'Feature-First',
  'Repository-Pattern',
  'Entwurfsmuster',
  'REST-APIs',
  'Nebenläufigkeit',
  'Teststufen & TDD-Grundlagen',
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
