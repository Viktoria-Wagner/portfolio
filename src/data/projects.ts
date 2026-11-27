export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  tech: string[]
  status: 'Live' | 'In Entwicklung' | 'Geplant'
  accentHex: string
  year: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'microhobbies',
    title: 'MicroHobbies',
    subtitle: 'Mobile App',
    description:
      'Eine Flutter-App, die Menschen hilft, kleine Hobbys für entspannte Stunden zu entdecken – von Origami bis Aquarellmalen.',
    longDescription:
      'MicroHobbies hilft dabei, zugängliche Hobbys ohne großen Aufwand auszuprobieren. Die App kuratiert Mikro-Aktivitäten und begleitet Nutzende Schritt für Schritt. Das Projekt entstand aus der Überzeugung, dass jedes Hobby klein anfängt – und das völlig okay ist.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    status: 'In Entwicklung',
    accentHex: '#c77dff',
    year: '2024',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    subtitle: 'Web App',
    description:
      'Mein persönliches Portfolio und die digitale Visitenkarte von Vinf – Viktorias Informatik.',
    longDescription:
      'Dieses Portfolio entstand mit einem modernen React-Stack: Vite als Build-Tool, TypeScript für Typsicherheit, Tailwind CSS v4 für das Styling und Framer Motion für flüssige Animationen. Das mystische Dark-Design orientiert sich an biolumineszenten Farben aus einer Welt, die noch entdeckt werden will.',
    tech: ['React 18', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Vite'],
    status: 'Live',
    accentHex: '#00ffc8',
    year: '2024–2025',
  },
]
