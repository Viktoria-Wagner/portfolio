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
    facts: ['Ausbildung um ein Jahr verkürzt', 'Abschlussprüfung 92 / 100 Punkte', 'Zweitbeste Absolventin des Jahrgangs (HWK)'],
  },
  {
    year: '2023',
    period: '09/2023 – 07/2024',
    title: 'Wirtschaftsinformatik',
    place: 'Europäische Fernhochschule Hamburg',
    text: [
      'Umzug nach Hamburg und der erste Schritt in die Informatik. Schnell war klar: Mich reizt weniger die Verwaltung von Systemen als das Programmieren selbst.',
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
      'Programmiermethodik, Software Engineering, Algorithmen und Datenstrukturen, Betriebssysteme, Datenbanken und Data Science. Dazu eigene Projekte wie Micro Hobbies.',
      'Nebenbei Tutorin in der Orientierungseinheit für Erstsemester.',
    ],
    facts: ['4. Fachsemester', '99 von 180 CP', 'Tutorin in der Orientierungseinheit'],
  },
]
