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
