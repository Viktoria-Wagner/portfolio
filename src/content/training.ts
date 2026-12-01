import excelLogo from '../assets/icons/excel.svg'
import outlookLogo from '../assets/icons/outlook.svg'
import powerpointLogo from '../assets/icons/powerpoint.svg'
import teamsLogo from '../assets/icons/teams.svg'
import wordLogo from '../assets/icons/word.svg'

// Facts from the HWK exam certificate. Only results, no personal identifiers.

export interface TrainingFact {
  value: number
  /** Shown after the number, e.g. "/ 100". */
  suffix: string
  label: string
  /** Digits after the decimal comma. */
  decimals?: number
}

export const trainingFacts: TrainingFact[] = [
  { value: 92.06, decimals: 2, suffix: '/ 100', label: 'Punkte in der Abschlussprüfung, Note „sehr gut“' },
  { value: 23.33, decimals: 2, suffix: '/ 25', label: 'Punkte in „Informationstechnisches Büromanagement“' },
  { value: 1, suffix: 'Jahr', label: 'früher fertig – Ausbildung wegen sehr guter Leistungen verkürzt' },
]

export interface OfficeTool {
  name: string
  logo: string
  /** What I used it for in the training. */
  inTraining: string
  /** Why that helps in software development. */
  inIT: string
}

export const officeTools: OfficeTool[] = [
  {
    name: 'Excel',
    logo: excelLogo,
    inTraining: 'Tabellen für Aufträge, Bestellungen und Auswertungen gepflegt und berechnet.',
    inIT: 'Ich sehe, wo Fachabteilungen an Tabellen an Grenzen stoßen, und weiß, wann daraus eine Datenbank werden sollte.',
  },
  {
    name: 'Word',
    logo: wordLogo,
    inTraining: 'Internen und externen Schriftverkehr formuliert, gegliedert und normgerecht erstellt.',
    inIT: 'Saubere Dokumentation, verständliche READMEs und Spezifikationen, die andere gern lesen.',
  },
  {
    name: 'PowerPoint',
    logo: powerpointLogo,
    inTraining: 'Inhalte für Besprechungen und Präsentationen aufbereitet.',
    inIT: 'Ergebnisse im Sprint-Review oder vor Kundinnen und Kunden klar und kurz vorstellen.',
  },
  {
    name: 'Teams',
    logo: teamsLogo,
    inTraining: 'Besprechungen, Chats und gemeinsame Dateien im Team genutzt.',
    inIT: 'Remote-Meetings, Pair-Programming per Bildschirmfreigabe und schnelle Abstimmung im verteilten Team.',
  },
  {
    name: 'Outlook',
    logo: outlookLogo,
    inTraining: 'Betriebliche Kommunikation, Termine und Kundenanfragen organisiert.',
    inIT: 'Strukturierte Abstimmung im Team und mit Stakeholdern, auch wenn viel gleichzeitig passiert.',
  },
]

export interface Bridge {
  training: string
  it: string
}

/** Skills from the training (left) and what they bring to IT work (right). */
export const bridges: Bridge[] = [
  {
    training: 'Auftragsbearbeitung und Fakturierung',
    it: 'Ich kenne Geschäftsprozesse von innen. Das hilft bei Anforderungen und bei Software für Unternehmen.',
  },
  {
    training: 'Kundenkommunikation und Reklamationen',
    it: 'Ich höre zu, übersetze Wünsche in Anforderungen und beschreibe Fehler aus Sicht der Nutzerinnen und Nutzer.',
  },
  {
    training: 'Dokumente pflegen und archivieren',
    it: 'Ordnung und Nachvollziehbarkeit, wie bei Versionskontrolle und Ticket-Systemen.',
  },
]
