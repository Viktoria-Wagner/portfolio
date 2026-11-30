# Portfolio – Viktoria Wagner

Persönliches Bewerbungs-Portfolio: Werdegang, das Hauptprojekt **Micro Hobbies** (Flutter-App) und Studienprojekte mit Live-Demos im Browser.

## Tech-Stack

| Bereich | Wahl |
|---|---|
| Framework | React 18, TypeScript, Vite 7 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, Lenis (weiches Scrollen), three.js mit React Three Fiber (3D-Hero) |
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
npm test          # Unit-Tests (Import-Logik, Observer, Zeichenmodell)
```

## Struktur

```
src/
  content/      Texte und Daten (Profil, Werdegang, Projekte, Skills) – hier wird Inhalt gepflegt
  lib/          reine Logik ohne UI: CSV-Import, Observer, Zeichenmodell, Zufallsgenerator (+ Tests)
  hooks/        Bewegungs-Einstellungen, Smooth Scroll, Intervalle, Media Queries
  components/
    layout/     Header, Footer, Seitenrahmen mit Intro und Scroll-Fortschritt
    sections/   die Kapitel der Startseite
    visuals/    Live-Demos und Nachbauten der App-Bildschirme
    ui/         wiederverwendbare Bausteine (Buttons, Überschriften, Text-Reveal …)
  pages/        Startseite, Fallstudie Micro Hobbies, 404
```

## Entscheidungen

- **Echte Logik statt Fake-Animation.** Der MiniShop24-Import (mit den Originaldaten) und der Zeicheneditor mit Observer-Pattern laufen als getesteter TypeScript-Code; die Demos zeigen das echte Ergebnis.
- **3D nur im Hero.** Die WebGL-Szene (three.js über React Three Fiber) wird als eigener Chunk nachgeladen, rendert bei Pause oder reduzierter Bewegung nicht weiter und fällt ohne WebGL auf ein stilles Leuchten zurück.
- **Barrierefreiheit (WCAG 2.2 AA).** Semantische Abschnitte mit Überschriften, Skip-Link, sichtbarer Fokus, Tastaturbedienung, Kontraste ≥ 4,5:1. `prefers-reduced-motion` schaltet Animationen und Smooth Scroll ab; zusätzlich gibt es im Header einen Schalter „Animationen pausieren“ (WCAG 2.2.2).
- **Datenschutz.** Keine Cookies, kein Local Storage, kein Tracking, keine externen Requests (Schriften und Icons sind gebündelt). Persönliche Daten sind auf Name, Stadt, E-Mail und GitHub beschränkt.

## Deployment

Der Build in `dist/` ist eine statische Single-Page-App. Beim Hosting muss jede unbekannte URL auf `index.html` umgeleitet werden (z. B. `/projekte/microhobbies`). Vor dem Livegang: Impressums- und Datenschutzpflichten für den gewählten Hoster prüfen.
