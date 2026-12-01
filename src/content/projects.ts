/** Which live demo visual a project card renders. */
export type DemoKind = 'import' | 'observer' | 'threads' | 'layers'

/** A study project shown in the "Weitere Projekte" grid. */
export interface StudyProject {
  id: string
  title: string
  course: string
  term: string
  /** Who built it – honest about team work. */
  team: string
  summary: string
  /** What Viktoria herself contributed. */
  contribution: string
  tech: string[]
  demo: DemoKind
}

export const studyProjects: StudyProject[] = [
  {
    id: 'minishop',
    title: 'MiniShop24: Datenbank mit Integritätstests',
    course: 'Datenbanken',
    term: 'WiSe 2025/26',
    team: 'Zweierteam',
    summary:
      'Ein Online-Shop als relationales Modell in 3. Normalform mit sieben Tabellen. Constraints wehren gezielte Angriffe ab, SQL liefert Kennzahlen wie Umsatz pro Kategorie, ein Python-Skript importiert Lieferantendaten. Die Demo spielt den Import mit den Originaldaten nach.',
    contribution: 'Gemeinsam im Team: Schema, Angriffstests, KPI-Abfragen und der Import mit einer Transaktion pro Zeile.',
    tech: ['MariaDB', 'SQL', 'Python', '3. Normalform'],
    demo: 'import',
  },
  {
    id: 'observer',
    title: 'Zeicheneditor mit Observer-Pattern',
    course: 'Programmiermethodik 2',
    term: 'WiSe 2025/26',
    team: 'Eigene Lösung',
    summary:
      'Ein JavaFX-Editor nach MVC: Das Modell meldet jede Änderung, Zeichenfläche und Tabelle aktualisieren sich als Beobachter von selbst. Zwei nacheinander gesetzte Punkte werden automatisch zur Linie.',
    contribution: 'View, Controller und die Anbindung der Beobachter selbst umgesetzt.',
    tech: ['Java', 'JavaFX', 'MVC', 'Observer'],
    demo: 'observer',
  },
  {
    id: 'threads',
    title: 'Nebenläufigkeit in Java',
    course: 'Betriebssysteme',
    term: 'SoSe 2026',
    team: 'Eigene Lösung',
    summary:
      'Ein Rennen aus Threads, bei dem ein Unfall-Thread alle anderen unterbricht, eine Mensa-Simulation mit Kassen und ein Spiel, das über Condition Queues synchronisiert wird.',
    contribution: 'Alle Aufgaben selbst umgesetzt und dokumentiert.',
    tech: ['Java Threads', 'Monitore', 'Condition Queues'],
    demo: 'threads',
  },
  {
    id: 'layers',
    title: 'Schichtenarchitektur mit Spring Boot',
    course: 'Software Engineering I',
    term: 'SoSe 2026',
    team: 'Zweierteam',
    summary:
      'Eine Lernraum-Verwaltung mit Facade, Use Cases und Repositories über Spring Data JPA. Jede Anfrage läuft sauber durch die Schichten bis in die Datenbank.',
    contribution: 'Use Cases, Paketstruktur und sechs Systemtests.',
    tech: ['Spring Boot', 'Spring Data JPA', 'REST', 'H2'],
    demo: 'layers',
  },
]

/** Facts about Micro Hobbies, counted from the repository (March 2026). */
export const microHobbies = {
  title: 'Micro Hobbies',
  tagline: 'Kleine Hobbys entdecken, per Swipe.',
  period: 'Februar – März 2026',
  role: 'Konzept, Design und Entwicklung – allein',
  pitch:
    'Eine plattformübergreifende Flutter-App, die Lust auf kleine Hobbys macht: Karten wischen, Favoriten sammeln, erledigte Hobbys als Trophäen ins Regal stellen.',
  stats: [
    { value: 36, label: 'Commits' },
    { value: 27, label: 'Dart-Dateien' },
    { value: 6, label: 'Feature-Module' },
  ],
  highlights: [
    {
      title: 'Clean Architecture, Feature-First',
      text: 'Jedes Feature in seinem eigenen Modul. Provider halten den Zustand, Repositories kapseln Firestore und den lokalen Speicher.',
    },
    {
      title: 'Offline-First mit JSON-Cache',
      text: 'Die Hobby-Liste wird lokal zwischengespeichert. Firestore wird nur gefragt, wenn der Cache leer ist. Das spart Lesezugriffe und damit Kosten.',
    },
    {
      title: 'Login und Cloud-Sync',
      text: 'Google-Anmeldung über Firebase Auth. Nach dem Login wird der Fortschritt mit Firestore synchronisiert, abgesichert durch eigene Security Rules.',
    },
    {
      title: 'Barrierefreies Material-3-Theme',
      text: 'Heller und dunkler Modus, einstellbare Schriftgröße und klare Kontraste, damit die App für alle gut lesbar bleibt.',
    },
  ],
  tech: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Cloud Firestore', 'SharedPreferences', 'flutter_card_swiper'],
} as const

/** This website itself, shown as a second project. */
export const portfolioProject = {
  title: 'Dieses Portfolio',
  period: 'November 2026',
  pitch:
    'Eine Bewerbungsseite, die nicht nur erzählt, sondern zeigt: animiert, barrierefrei und ohne Tracking. Gebaut mit React und TypeScript, sauber in Komponenten, Inhalte und Logik getrennt.',
  highlights: [
    'Komponenten-Architektur mit zentral gepflegten, typisierten Inhalten',
    'Animationen mit Framer Motion und CSS, pausierbar und mit „Bewegung reduzieren“',
    'Barrierefreiheit nach WCAG 2.2 AA, geprüft mit ESLint jsx-a11y',
    'Datenschutz: keine Cookies, kein Tracking, Schriften lokal',
  ],
  tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
  repo: 'https://github.com/Viktoria-Wagner/portfolio',
} as const
