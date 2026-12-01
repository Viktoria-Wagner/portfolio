import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { microHobbies } from '../content/projects'
import { ActionLink } from '../components/ui/ActionLink'
import { CodeBlock } from '../components/ui/CodeBlock'
import { RevealText } from '../components/ui/RevealText'
import { SectionHeader } from '../components/ui/SectionHeader'
import { ArchitectureDiagram } from '../components/visuals/ArchitectureDiagram'
import { OfflineFlow } from '../components/visuals/OfflineFlow'
import { SwipeDeck } from '../components/visuals/SwipeDeck'
import { TrophyShelf } from '../components/visuals/TrophyShelf'

const dartKeywords = ['Future', 'async', 'await', 'final', 'return', 'if', 'null', 'const', 'static', 'String', 'class']
const rulesKeywords = ['match', 'allow', 'if', 'true', 'false', 'read', 'write', 'create']

// Excerpt from lib/core/repositories/hobby_repository.dart (shortened).
const repositoryCode = `class HobbyRepository {
  static const String _allHobbiesKey = 'all_hobbies_cache';

  /// Loads the cached hobby list from local storage.
  Future<List<Hobby>> loadHobbiesFromCache() async {
    final prefs = await SharedPreferences.getInstance();
    final jsonString = prefs.getString(_allHobbiesKey);
    if (jsonString != null) {
      final List<dynamic> decoded = jsonDecode(jsonString);
      return decoded.map((item) => Hobby.fromJson(item)).toList();
    }
    return [];
  }
}`

// Excerpt from firestore.rules.
const rulesCode = `match /users/{userId} {
  // Nur die eigene UID darf ihr Dokument lesen und schreiben.
  allow read, write: if request.auth != null
                     && request.auth.uid == userId;
}

match /hobbies/{hobbyId} {
  allow read: if true;   // Katalog auch ohne Login
  allow write: if false; // Pflege nur über die Console
}`

const meta = [
  { label: 'Zeitraum', value: microHobbies.period },
  { label: 'Rolle', value: microHobbies.role },
  { label: 'Plattform', value: 'Android und iOS mit Flutter' },
]

const nextSteps = [
  'Konflikte beim Cloud-Sync zusammenführen statt den lokalen Stand zu überschreiben.',
  'Eingaben der Community-Vorschläge in den Firestore-Regeln validieren.',
  'Widget- und Provider-Tests ergänzen.',
  'Den vorübergehend deaktivierten Apple-Login wieder einschalten.',
]

/** Case study for Micro Hobbies: idea, architecture, offline-first, security. */
export function MicroHobbiesCase() {
  useEffect(() => {
    document.title = 'Micro Hobbies – Fallstudie · Viktoria Wagner'
    return () => {
      document.title = 'Viktoria Wagner – Softwareentwicklung'
    }
  }, [])

  return (
    <>
      <section aria-labelledby="case-title" className="relative overflow-hidden pb-24 pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[34rem] w-[34rem] rounded-full bg-ember/15 blur-[150px]" />
        <div className="wrap relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/#microhobbies" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-paper">
              <span aria-hidden="true">←</span> Zurück zur Übersicht
            </Link>
            <p className="eyebrow mt-8">Fallstudie · Eigenprojekt</p>
            <RevealText as="h1" id="case-title" trigger="mount" lines={['Micro', 'Hobbies']} className="display mt-6 text-[clamp(4rem,12vw,10rem)]" />
            <motion.p
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9 }}
            >
              {microHobbies.pitch}
            </motion.p>
            <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="mt-2 text-sm">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <SwipeDeck />
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="idee-title" className="py-24">
        <div className="wrap">
          <SectionHeader
            index="01"
            label="Die Idee"
            titleId="idee-title"
            title={['Weniger scrollen,', 'mehr ausprobieren.']}
            lead="Viele wollen ein neues Hobby, wissen aber nicht, womit sie anfangen sollen. Micro Hobbies zeigt kleine Aktivitäten von fünf Minuten bis zu einer Stunde als Karten: wischen, merken, ausprobieren, abhaken. Erledigte Hobbys landen als Trophäe im Regal, neue Decks schalten sich frei."
          />
          <div className="grid items-center gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <TrophyShelf />
            </div>
            <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              {microHobbies.highlights.map((item) => (
                <li key={item.title} className="border-t border-line pt-6">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="architektur-title" className="py-24">
        <div className="wrap">
          <SectionHeader
            index="02"
            label="Architektur"
            titleId="architektur-title"
            title={['Feature-First,', 'sauber geschichtet.']}
            lead="Jedes Feature hat seinen eigenen Ordner. Die Oberfläche kennt nur Provider, Provider kennen nur Repositories, und nur Repositories sprechen mit Firestore oder dem lokalen Speicher. So lässt sich eine Datenquelle austauschen, ohne die UI anzufassen."
          />
          <ArchitectureDiagram />
        </div>
      </section>

      <section aria-labelledby="offline-title" className="py-24">
        <div className="wrap">
          <SectionHeader
            index="03"
            label="Offline-First"
            titleId="offline-title"
            title={['Erst der Cache,', 'dann die Cloud.']}
            lead="Firestore rechnet pro Lesezugriff ab. Deshalb lädt die App den Hobby-Katalog zuerst aus einem lokalen JSON-Cache und fragt den Server nur, wenn dort nichts liegt. Die App startet dadurch auch ohne Netz."
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <OfflineFlow />
            <CodeBlock code={repositoryCode} filename="hobby_repository.dart" keywords={dartKeywords} />
          </div>
        </div>
      </section>

      <section aria-labelledby="sicherheit-title" className="py-24">
        <div className="wrap">
          <SectionHeader
            index="04"
            label="Sicherheit"
            titleId="sicherheit-title"
            title={['Jede Person sieht', 'nur ihre Daten.']}
            lead="Der Fortschritt liegt pro Nutzerin in einem eigenen Firestore-Dokument. Die Security Rules erlauben den Zugriff nur, wenn die angemeldete UID zur Dokument-ID passt. Alles, was nicht ausdrücklich erlaubt ist, bleibt gesperrt."
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <CodeBlock code={rulesCode} filename="firestore.rules" keywords={rulesKeywords} />
            <div>
              <h3 className="eyebrow">Nächste Schritte</h3>
              <ol className="mt-6 space-y-4">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4 border-t border-line pt-4">
                    <span className="font-mono text-xs text-ember">0{i + 1}</span>
                    <span className="leading-relaxed text-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="stack-title" className="pb-32 pt-24">
        <div className="wrap">
          <h2 id="stack-title" className="eyebrow">
            Technologien
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {microHobbies.tech.map((tech) => (
              <li key={tech} className="rounded-full border border-line px-4 py-2 font-mono text-sm">
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-16 flex flex-col gap-3 sm:flex-row">
            <ActionLink href="/#portfolio">Weiteres Projekt ansehen</ActionLink>
            <ActionLink href="/#kontakt" variant="ghost">
              Kontakt aufnehmen
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  )
}
