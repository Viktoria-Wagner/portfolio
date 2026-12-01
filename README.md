# Portfolio – Viktoria Wagner

Persönliches Bewerbungs-Portfolio: Werdegang, das Hauptprojekt **Micro Hobbies** (Flutter-App), dieses Portfolio als Projekt, Studienprojekte mit Live-Demos sowie Skills aus Studium und Ausbildung.

## Tech-Stack

| Bereich | Wahl |
|---|---|
| Framework | React 18, TypeScript, Vite 7 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, CSS-Animationen, natives Scrollen |
| Routing | React Router 7 |
| Tests / Lint | Vitest, ESLint (inkl. jsx-a11y) |
| Schriften | Instrument Serif, Inter, JetBrains Mono – lokal über Fontsource |
| Icons | simple-icons (offizielle Marken-Logos) |

## Befehle

```bash
npm install       # Abhängigkeiten installieren
npm run dev       # Entwicklungsserver auf http://localhost:5173
npm run build     # Typprüfung und Produktions-Build nach dist/
npm run lint      # ESLint
npm test          # Unit-Tests (Inhalte, Import-Logik, Observer, Zeichenmodell)
```

## Struktur

```
src/
  content/      Texte und Daten (Profil, Werdegang, Projekte, Skills) – hier wird Inhalt gepflegt
  lib/          reine Logik ohne UI: CSV-Import, Observer, Zeichenmodell (+ Tests)
  hooks/        Bewegungs-Einstellungen, Smooth Scroll, Intervalle, Media Queries
  components/
    layout/     Header, Footer, Seitenrahmen mit Intro und Scroll-Fortschritt
    sections/   die Kapitel der Startseite
    visuals/    Animierte Visualisierungen und Nachbauten der App-Bildschirme
    ui/         wiederverwendbare Bausteine (Buttons, Überschriften, Text-Reveal …)
  pages/        Startseite, Fallstudie Micro Hobbies, 404
```

## Entscheidungen

- **3D ohne WebGL.** Tiefe entsteht über CSS-3D (Buchstaben, Neigung, Rotation) und einen leichten Lichtring. Eine frühere WebGL-Szene wurde zugunsten flüssiger Performance entfernt.
- **Barrierefreiheit (WCAG 2.2 AA).** Semantische Abschnitte mit Überschriften, Skip-Link, sichtbarer Fokus, Tastaturbedienung, Kontraste ≥ 4,5:1. `prefers-reduced-motion` schaltet Animationen und Smooth Scroll ab; zusätzlich gibt es im Header einen Schalter „Animationen pausieren“ (WCAG 2.2.2).
- **Datenschutz.** Keine Cookies, kein Local Storage, kein Tracking, keine externen Requests (Schriften und Icons sind gebündelt). Persönliche Daten sind auf Name, Stadt, E-Mail und GitHub beschränkt.

## Deployment

Der Build in `dist/` ist eine statische Single-Page-App. Beim Hosting muss jede unbekannte URL auf `index.html` umgeleitet werden (z. B. `/projekte/microhobbies`). Vor dem Livegang: Impressums- und Datenschutzpflichten für den gewählten Hoster prüfen.
