---
name: ui-online-schulungen
description: >-
  Expertenwissen zu UI/UX-Design und Frontend-Umsetzung für interaktive
  HTML-Online-Schulungen im Repo ADASLearning. Aktivieren beim Erstellen,
  Gestalten oder Optimieren von HTML-Seiten, CSS-Komponenten, interaktiven
  Lern-Widgets, Diagrammen und der Quiz-Oberfläche.
---

# UI & UX für Online-Schulungen (ADASLearning)

Dieser Skill definiert die gestalterischen und technischen Standards für alle HTML-Lernseiten unter `docs/` (direkt über GitHub Pages auslieferbar).

---

## 1. Technische Prinzipien

- **Zero-Build-Architektur**: Reines semantisches HTML5, Vanilla CSS (`tokens.css`, `main.css`) und Vanilla ES6-JavaScript (`docs/assets/js/`). Jede Seite muss ohne Bundler über jeden statischen Webserver (oder GitHub Pages) sofort laufen.
- **Trennung von Struktur, Stil und Daten**:
  - Modul-Metadaten zentral in `docs/assets/js/curriculum.js`.
  - Fortschritts- und Quiz-Speicherung zentral in `docs/assets/js/progress.js` (`localStorage`).
  - Quiz-Rendering und -Auswertung wiederverwendbar über `docs/assets/js/quiz-engine.js`.
- **Relative Pfade**: Alle Links zwischen `docs/index.html` und `docs/modules/<modul>/index.html` immer sauber relativ setzen (`../../assets/...`), damit die Plattform auch in Unterverzeichnissen (z. B. GitHub Pages `/ADASLearning/`) funktioniert.

---

## 2. Gestaltungsphilosophie („German Engineering Clarity“)

- **Ruhige, helle Leseoberfläche**: Lerninhalte erfordern hohe Lesbarkeit und geringe visuelle Ermüdung. Helle Flächen (`#F6F8FB` Hintergrund, `#FFFFFF` Karten, `#0F172A` Text), dezente Haarlinien (`#E2E8F0`) und präzises Ingenieur-Blau (`#1C69D4`) als primärer Akzent.
- **Keine ablenkenden Deko-Klischees**: Kein dunkler Neon-Lila-Stil, keine pulsierenden Deko-Badges über Überschriften, keine Text-Farbverläufe, keine überladenen Bento-Raster, keine dreifach verschachtelten Karten.
- **Optimale Leselänge**: Fließtext in Lernabschnitten auf ca. `65–72ch` begrenzen, klare Zwischenüberschriften, großzügige Abstände zwischen Lektionen.
- **Präzise Vektorgrafiken**: Technische Schaubilder als saubere Inline-SVGs mit exakt denselben Design-Tokens (scharf auf jedem Display, blitzschnell geladen, barrierefrei beschriftet).

---

## 3. Pflichtkomponenten jeder Modulseite

1. **Sticky Top-Navigation**: Zurück zur Kursübersicht, Modultitel, Live-Lesefortschrittsbalken oben am Viewport.
2. **Zweispaltiges Desktop-Layout** (einspaltig auf Mobile/Tablet):
   - **Links (Sticky Sidebar)**: Inhaltsverzeichnis der Lektionen mit aktivem Abschnitt (*Scroll-Spy*) + aktueller Modul-Status.
   - **Rechts (Lernspalte)**: Modul-Hero (Lernziele, Dauer, Leitfrage) → Lektionen → interaktive Widgets → Zusammenfassung → Abschluss-Wissenscheck → Nächstes-Modul-Navigation.
3. **Semantische Callout-Typen**:
   - `.callout--note` (**Merke / Kernkonzept**)
   - `.callout--bmw` (**Praxisbeispiel BMW**)
   - `.callout--warning` (**Häufiger Irrtum / Achtung**)
4. **Interaktive Komponenten**:
   - Jedes Widget besitzt klare Zustände (`aria-pressed` / `aria-selected` / `aria-live="polite"`), volle Tastaturbedienbarkeit und sofortige visuelle Rückmeldung.
5. **Quiz-Oberfläche (`quiz-engine.js`)**:
   - Nummerierte Fragen, klare Auswahlzustände, „Antwort prüfen“-Button, erklärende Feedback-Box in semantischen Farben (Grün = korrekt, Rot = Hinweis auf Denkfehler), Gesamtauswertung mit Bestehens-Status (≥ 80 %) und „Quiz wiederholen“.

---

## 4. Medien-Assets, Mobile-First & Cache-Busting (Pflicht!)

- **Bild-Assets (`docs/assets/images/`)**:
  - Nur markenneutrale, lizenzfreie bzw. KI-generierte Illustrationen (keine Logos, kein eingebetteter Text im Bild).
  - Immer **WebP + JPG-Fallback** in zwei Größen (`<name>.webp/.jpg` + `<name>-800.webp/.jpg`) per `<picture>` und `srcset`/`sizes` einbinden.
  - **Natürliches Seitenverhältnis erhalten**: `figure { margin: 0; }` und `img { height: auto; }` im globalen CSS-Reset; **kein** erzwungenes `aspect-ratio: 16 / 9`, das beschnittene Bilder verzerrt oder beschneidet.
- **Mobile-First & Grid-Schutz (`≤ 1024 px` / `≤ 720 px`)**:
  - Einspaltiges `.module-layout` immer mit **`minmax(0, 1fr)`** (niemals bare `1fr`!), plus **`min-width: 0`** auf `.module-main` und `.toc-box`, damit breite SVGs/Tabellen das Grid nicht sprengen.
  - **Sticky horizontale Chip-TOC** auf `≤ 1024 px` (`app.js` scrollt den aktiven Chip automatisch in den sichtbaren Bereich).
  - **Einzeiliger Mobile-Header** (`white-space: nowrap`, `#`-Ankerlinks im Header auf `≤ 720 px` ausblenden – sie liegen in der Chip-TOC).
  - **Tipphöhe ≥ `44 px`** für alle Buttons, Tabs, Toggles und Quiz-Antworten.
  - **Breite Diagramme/Tabellen**: In `.diagram-scroll` / `.diff-table-wrap` einwickeln (`overflow-x: auto`, SVG auf Mobile `max-width: none; width: 580px;`) + `.scroll-hint` darüber.
  - **Lange deutsche Wörter** in schmalen Chips: `overflow-wrap: anywhere; hyphens: auto;` (ggf. `&shy;`).
  - `prefers-reduced-motion` respektieren.
- **GitHub Pages Cache-Busting**:
  - GitHub Pages liefert CSS/JS mit **`cache-control: max-age=600`**. Nach jeder Änderung an `main.css`, `app.js` oder `module-XX.js` den Query-Parameter erhöhen (z. B. `main.css?v=5`, `module-02.js?v=2`), damit wiederkehrende Smartphones sofort die neue Version laden!

---

## 5. Wiederverwendbare CSS-Komponenten (`main.css`)

- `.media-figure`, `.media-chip`, `.media-legend` (Bildkarten mit Overlays & Legenden)
- `.diff-card` / `.diff-table` (mobile-scrollbare Vergleichstabellen)
- `.bmw-grid` / `.bmw-card` (Praxis-, Alltags- und Technologiekarten)
- `.sources-box` / `.sources-list` (geprüfte Quellen- & Linkbox)
- `.level-strip` (responsive Hands–Eyes–Mind-Matrix)
- `.sensor-tabs`, `.weather-matrix`, `.layer-toggles` (Modul-02-Widgets)

---

## 6. Barrierefreiheit & QA-Checkliste

- Kontrastverhältnis mindestens WCAG AA (4,5:1 für Fließtext).
- Eindeutige `<h1>`-Überschrift pro Seite, logische `<h2>`/`<h3>`-Hierarchie.
- Sichtbare `:focus-visible`-Ringe für Tastaturnavigation.
- Eindeutige, sprechende `id`-Attribute an allen interaktiven Elementen.
- Bruchfreie Darstellung bei `375px` (Mobile), `768px` (Tablet) und `1280px+` (Desktop) – **kein** horizontaler Überlauf (`scrollWidth <= innerWidth`).
- Alle JS-Dateien mit `node --check` validieren; 0 Konsolenfehler im Browser.

Die exakten CSS-Variablen und Klassenmuster sind in [design-tokens.md](./references/design-tokens.md) dokumentiert.
