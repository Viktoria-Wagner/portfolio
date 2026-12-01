/**
 * Personal facts shown on the site.
 *
 * Deliberately minimal (data minimisation, Art. 5 GDPR): name, city, a
 * contact e-mail and GitHub. No street address, phone number or birth date.
 */
export const profile = {
  name: 'Viktoria Wagner',
  role: 'Softwareentwicklung',
  city: 'Hamburg',
  email: 'viktoria.wagner03@web.de',
  github: 'https://github.com/Viktoria-Wagner',
  githubHandle: 'Viktoria-Wagner',
  linkedin: 'https://www.linkedin.com/in/viktoria-barbara-wagner-3040422ba/',
  study: {
    degree: 'Angewandte Informatik (B.Sc.)',
    school: 'HAW Hamburg',
    semester: 4,
    creditsEarned: 99,
    creditsTotal: 180,
  },
  lookingFor: 'Werkstudentenstelle in der Softwareentwicklung',
} as const

/** A single stage of the career story told in the "Werdegang" section. */
export interface Chapter {
  /** Period shown as the large background figure, e.g. "2021". */
  year: string
  period: string
  title: string
  place: string
  /** Short paragraphs; the first is the lead. */
  text: string[]
  /** Hard facts rendered as small chips. */
  facts: string[]
}

export const chapters: Chapter[] = [
  {
    year: '2021',
    period: '08/2021 – 07/2023',
    title: 'Kauffrau für Büromanagement',
    place: 'Ausbildung, Mecklenburg-Vorpommern',
    text: [
      'Auftragsbearbeitung, Fakturierung, Reklamationen, Kundenkommunikation. Und jeden Tag Unternehmenssoftware, die mehr bremst als hilft: verschachtelte Oberflächen, fehlende Funktionen, Daten in Excel statt in einer Datenbank.',
      'Dort ist die Entscheidung gefallen: Ich will diese Software nicht nur benutzen, sondern selbst bauen.',
    ],
    facts: ['Ausbildung um ein Jahr verkürzt', 'Abschlussprüfung 92 / 100 Punkte', 'Zweitbeste Absolventin des Jahrgangs in Mecklenburg-Vorpommern'],
  },
  {
    year: '2023',
    period: '09/2023 – 07/2024',
    title: 'Wirtschaftsinformatik',
    place: 'Europäische Fernhochschule Hamburg',
    text: [
      'Der erste Schritt in die Informatik, als Fernstudium. Im Laufe des Studiums folgte der Umzug nach Hamburg. Schnell war klar: Mich reizt weniger die Verwaltung von Systemen als das Programmieren selbst.',
      'Also der bewusste Wechsel an die HAW, zur Angewandten Informatik.',
    ],
    facts: ['Fachhochschulreife 1,8', 'Studienwechsel mit klarem Ziel'],
  },
  {
    year: '2025',
    period: '04/2025 – heute',
    title: 'Angewandte Informatik (B.Sc.)',
    place: 'HAW Hamburg',
    text: [
      'Von Diskreter Mathematik bis Data Science: 17 Module habe ich bereits abgeschlossen, die meisten mit Praktikum. Dazu eigene Projekte wie Micro Hobbies und dieses Portfolio.',
      'Nebenbei Tutorin in der Orientierungseinheit für Erstsemester.',
    ],
    facts: ['4. Fachsemester', '99 von 180 CP', 'Tutorin in der Orientierungseinheit'],
  },
]

/** Grade band shown on a module chip. Only top results are highlighted. */
export type ModuleNote = 'sehr gut' | 'ausgezeichnet'

export interface StudyModule {
  name: string
  /** Optional highlight for very good results (13+ of 15 points). */
  note?: ModuleNote
}

export interface ModuleArea {
  area: string
  modules: StudyModule[]
}

/** Passed modules from the HAW transcript (as of 10/2026), grouped by area. */
export const passedModules: ModuleArea[] = [
  {
    area: 'Programmierung & Software Engineering',
    modules: [
      { name: 'Programmiermethodik I', note: 'sehr gut' },
      { name: 'Programmiermethodik II', note: 'sehr gut' },
      { name: 'Programmiertechnik', note: 'sehr gut' },
      { name: 'Software Engineering I' },
      { name: 'Algorithmen und Datenstrukturen' },
    ],
  },
  {
    area: 'Daten',
    modules: [
      { name: 'Data Science', note: 'sehr gut' },
      { name: 'Datenkompetenz', note: 'ausgezeichnet' },
      { name: 'Datenbanken' },
    ],
  },
  {
    area: 'Systeme',
    modules: [{ name: 'Rechnerstrukturen und maschinennahe Programmierung' }, { name: 'Betriebssysteme' }, { name: 'Grundlagen der Informatik' }],
  },
  {
    area: 'Theorie & Mathematik',
    modules: [
      { name: 'Diskrete Mathematik' },
      { name: 'Logik und Berechenbarkeit' },
      { name: 'Automatentheorie und Formale Sprachen' },
      { name: 'Graphentheoretische Konzepte und Algorithmen' },
    ],
  },
  {
    area: 'Wirtschaft & Methodik',
    modules: [{ name: 'Betriebswirtschaftslehre' }, { name: 'Wissenschaftliches Arbeiten' }],
  },
]
