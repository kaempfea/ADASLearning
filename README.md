# ADASLearning

Ein modulares Repository für interaktive Online-Schulungen zum Einstieg in **Fahrerassistenzsysteme (ADAS)** und **Autonomes Fahren (AD)** – bestehend aus einem spezialisierten Projekt-Agenten mit Experten-Skills sowie einer statischen HTML/CSS/JS-Lernplattform.

---

## 1. Projektstruktur

```text
ADASLearning/
├── AGENTS.md                                      # Zentraler Kurs-Architekt- & Fach-Agent
├── README.md                                      # Projektübersicht & Schnellstart
├── .agents/
│   └── skills/
│       ├── didaktik-elearning/                    # Didaktik, Bloom-Lernziele, Quiz-Design
│       ├── autonomes-fahren-hardware/             # Sensorik, Compute, E/E, Aktorik, Redundanz
│       ├── autonomes-fahren-software/             # SAE J3016, Sense-Plan-Act, ISO 26262, SOTIF
│       ├── bmw-automotive-kontext/                # Öffentliche BMW-Praxisbeispiele & HMI-Kontext
│       └── ui-online-schulungen/                  # Design-System, Komponenten, Barrierefreiheit
└── docs/                                          # Statische HTML-Lernplattform (GitHub Pages)
    ├── index.html                                 # Kursübersicht, Lehrplan & Fortschrittsanzeige
    ├── assets/
    │   ├── css/
    │   │   ├── tokens.css                         # Design-System-Tokens
    │   │   └── main.css                           # Layout, Widgets & Quiz-UI
    │   └── js/
    │       ├── curriculum.js                      # Modul-Registry (Module 1–6)
    │       ├── progress.js                        # Fortschrittsspeicherung (localStorage)
    │       ├── app.js                             # Navigation, Scroll-Spy & Übersichts-Rendering
    │       ├── quiz-engine.js                     # Wiederverwendbare Quiz-Engine mit Sofort-Feedback
    │       └── module-01.js                       # Interaktive Widgets & Quiz für Modul 1
    └── modules/
        ├── modul-01-grundlagen-sae/               # Modul 1 (vollständig ausgebaut)
        ├── modul-02-sensorik-hardware/            # Modul 2 (Gliederung / in Vorbereitung)
        ├── modul-03-compute-architektur/          # Modul 3 (Gliederung / in Vorbereitung)
        ├── modul-04-software-stack/               # Modul 4 (Gliederung / in Vorbereitung)
        ├── modul-05-sicherheit-odd-sotif/         # Modul 5 (Gliederung / in Vorbereitung)
        └── modul-06-praxis-bmw-systeme/           # Modul 6 (Gliederung / in Vorbereitung)
```

---

## 2. Teil 1: Agent & Experten-Skills

Das Repository enthält eine direkt nutzbare Agenten-Konfiguration:

- **[AGENTS.md](./AGENTS.md)** definiert die Rolle, Qualitätskriterien und den 5-Schritte-Workflow zur Erstellung und Optimierung neuer Lernmodule.
- **5 Experten-Skills** in `.agents/skills/` bündeln das jeweilige Fach- und Methodenwissen (mit *Progressive Disclosure* über `references/`):
  1. `didaktik-elearning` – Aufbau verständlicher Lektionen, Analogien, Fehlvorstellungen & Wissenschecks.
  2. `autonomes-fahren-hardware` – Kamera, Radar, LiDAR, Ultraschall, SoCs, Zonenarchitektur, Redundanz.
  3. `autonomes-fahren-software` – SAE J3016, Sense-Plan-Act, Sensorfusion, Planung, ISO 26262, SOTIF, ODD.
  4. `bmw-automotive-kontext` – Faktengetreue Praxisbeispiele (z. B. Autobahnassistent, Personal Pilot L3, Neue Klasse).
  5. `ui-online-schulungen` – Design-Tokens, wiederverwendbare Komponenten, Barrierefreiheit und Zero-Build-Frontend.

---

## 3. Teil 2: HTML-Lernplattform (Start & aktueller Stand)

Die Plattform benötigt **keinen Build-Prozess** und keine externen Abhängigkeiten.

### Online öffnen (GitHub Pages)

- **Kursübersicht**: https://kaempfea.github.io/ADASLearning/
- **Modul 01 direkt**: https://kaempfea.github.io/ADASLearning/modules/modul-01-grundlagen-sae/

### Lokal starten

```bash
python3 -m http.server 8080 --directory docs
```

Anschließend im Browser öffnen: `http://localhost:8080/`

### Aktueller Ausbaustand

- **Kursübersicht (`docs/index.html`)**: 6-Modul-Lehrplan mit lokaler Fortschrittsspeicherung (`localStorage`).
- **Modul 01 – Grundlagen & SAE-Stufen 0–5** *(vollständig ausgebaut)*:
  - Lektion 1.1: ADAS vs. Autonomes Fahren & Verantwortungswechsel
  - Lektion 1.2: Interaktiver SAE-J3016-Explorer (L0–L5 mit BMW-Praxisbeispielen) + Quick-Check
  - Lektion 1.3: Interaktive Sense → Plan → Act Regelschleife mit Fallbeispiel
  - Lektion 1.4: ODD-Szenario-Simulator mit Live-Fahrszene & 4-stufiger MRM-Übergabe-Timeline
  - Aufklappbares Fachbegriffe-Glossar & Abschluss-Wissenscheck (5 Fragen mit Lernziel-Review)
- **Module 02–06**: Als klickbare Gliederungsseiten vorbereitet – bereit für den schrittweisen Ausbau.