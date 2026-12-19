# Referenz: Design-Tokens & HTML-Komponentenmuster

Alle Tokens sind in `docs/assets/css/tokens.css` definiert und dürfen in neuen Modulen nicht durch willkürliche Hex-Farben umgangen werden.

## 1. Farbpalette

| Token | Wert | Verwendung |
| :--- | :--- | :--- |
| `--color-bg` | `#f6f8fb` | Seitenhintergrund |
| `--color-surface` | `#ffffff` | Karten, Lektionscontainer, Widgets |
| `--color-surface-subtle` | `#eef2f7` | Sekundäre Panels, Tabellenköpfe, Code-Flächen |
| `--color-border` | `#dde4ee` | Feine Trennlinien & Kartenrahmen |
| `--color-text` | `#0f172a` | Primärer Fließtext & Überschriften |
| `--color-text-muted` | `#475569` | Begleittext, Metadaten, Captions |
| `--color-accent` | `#1c69d4` | Primärer Ingenieur-Blau-Akzent (Buttons, aktive Zustände) |
| `--color-accent-dark` | `#124da3` | Hover-Zustand primär |
| `--color-accent-soft` | `#e8f1fd` | Sanfte Hervorhebung (aktive Tabs, Info-Flächen) |
| `--color-navy` | `#0b2545` | Kontrast-Header, technische Diagramm-Basis |
| `--color-success` | `#15803d` | Richtiges Quiz-Feedback, bestandene Module |
| `--color-warning` | `#b45309` | Fehlvorstellungen, ODD-Grenzen, Hinweise |
| `--color-danger` | `#b91c1c` | Falsches Quiz-Feedback, System-Abschaltung |

## 2. Typografie

- **Sans-Serif**: `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif`
- **Monospace**: `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (für SAE-Level-Codes, Normen wie `ISO 26262`, Modulnummern)

## 3. Standard-Callout-HTML

```html
<aside class="callout callout--bmw" aria-label="Praxisbeispiel BMW">
  <div class="callout__title">Praxisbeispiel BMW</div>
  <p>Inhalt ...</p>
</aside>
```

Varianten: `callout--note`, `callout--bmw`, `callout--warning`.

## 4. Einbindung der Quiz-Engine

```html
<div id="modul-quiz" class="quiz-shell" data-module-id="modul-01"></div>
```

Initialisierung in `module-XX.js` über `window.ADASQuiz.mount('#modul-quiz', { moduleId: 'modul-01', passThreshold: 0.8, questions: [...] })`.
