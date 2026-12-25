---
name: bmw-automotive-kontext
description: >-
  Expertenwissen zum öffentlichen ADAS/AD-Kontext der BMW Group:
  Fahrerassistenz- und Automatisierungssysteme (Driving Assistant Professional,
  Autobahnassistent, BMW Personal Pilot L3, Parking Assistant), Neue Klasse
  E/E-Architektur, Marken- und Ingenieursphilosophie sowie Leitlinien für
  faktengetreue, rechtssichere Praxisbeispiele. Aktivieren beim Einbauen von
  BMW-Praxisbezügen.
---

# BMW Group – ADAS & Autonomes Fahren Praxis-Kontext

Dieser Skill sorgt dafür, dass Praxisbeispiele aus dem BMW-Umfeld fachlich korrekt, aktuell, realistisch und markenrespektvoll in die Lernmodule eingebunden werden.

---

## 1. Verbindliche Leitlinien für BMW-Beispiele

1. **Nur öffentlich dokumentierte Fakten**: Verwende ausschließlich öffentlich bekannte Produktbezeichnungen, Funktionen und Architekturkonzepte. Erfinde niemals interne Steuergerätenamen, vertrauliche Zahlen oder unveröffentlichte Roadmaps.
2. **Marken- & Urheberrecht respektieren**:
   - Verwende **keine** offiziellen BMW-Logos (Roundel) oder geschützte Marken-SVGs in der HTML-Plattform.
   - Kennzeichne BMW-Praxisbeispiele klar als redaktionelle Einordnung (*„Praxisbeispiel BMW“*).
3. **Präzise Level-Einordnung**: Verwechsle niemals BMW Level-2/2+-Komfortfunktionen mit Level-3-Systemen.

---

## 2. Öffentliches BMW-Systemportfolio als Lernanker (Stand: Dez. 2026)

Nutze diese realen Systeme, um theoretische Konzepte greifbar zu machen:

| Konzept / SAE-Stufe | BMW-Praxisbeispiel (öffentlich dokumentiert) | Didaktischer Mehrwert |
| :--- | :--- | :--- |
| **SAE Level 0** | Frontkollisionswarnung mit Bremseingriff, Spurverlassenswarnung, *Symbiotic Active Safety* | Zeigt klar: Warnen und punktuelles Notbremsen sind aktive Sicherheit, keine dauerhafte Automatisierung. |
| **SAE Level 1** | Active Cruise Control (ACC = Abstandsregeltempomat) mit Stop&Go (nur Längsführung) | Ideal, um die Trennung von Längs- und Querführung zu erklären. |
| **SAE Level 2 / L2+** | **Autobahnassistent** (5er/7er/iX3): Hands-off bis 130 km/h, Spurwechsel per Blickbestätigung (Ende 2026 in 21 Ländern, >200 Mio. freihändige Kundenkilometer) + **Autobahn- & City-Assistent** im neuen **BMW iX3** (erste deutsche **UNECE R171 / DCAS**-Zulassung, Okt./Nov. 2025) | **Perfektes Lernbeispiel gegen Fehlvorstellungen**: Trotz *Hands-off* bleibt es **Level 2**, weil der Fahrer permanent aufmerksam (*Eyes-on* / DMS-Kamera) und verantwortlich bleibt. |
| **SAE Level 3** | **BMW Personal Pilot L3** (im 7er/i7, **2024–2026**, UNECE R157): bis 60 km/h im Stau auf deutschen Autobahnen, 3D-LiDAR *am oberen Rand der Nieren hinter laserdurchlässiger Abdeckung*, Radar, Kameras & HD-Karte; weltweit erste Kombi-Zulassung L2+L3. **Update 2026:** Laut Fachpresse (Feb. 2026) läuft die Option mit der 7er-Modellpflege wegen hoher Kosten (~6.000 € Aufpreis vs. enge 60-km/h-ODD) zugunsten des breiter nutzbaren L2+-Systems aus. | Konkretes Serienbeispiel für Verantwortungswechsel (*Eyes-off*), **ODD**, **MRM** – und ein reales Lehrstück für **Kosten vs. Alltagsnutzen** teurer L3-Hardware! |
| **Automatisches Parken** | **Parking Assistant Professional** & **Manövrierassistent** | Anschauliches Beispiel für Nahbereichssensorik (Ultraschall + Surround-Kameras) bei niedrigen Geschwindigkeiten. |
| **Zonen- & Zentralrechner-Architektur** | **BMW Neue Klasse (ab iX3)**: Vier zentrale Hochleistungsrechner (**„Superbrains“**), darunter *Heart of Joy* (Fahrdynamik) und das *Superbrain of Automated Driving* (~20× Rechenleistung, **Snapdragon Ride Pilot** mit Qualcomm) | Modernes Praxisbeispiel für Software-Defined Vehicles (SDV) und OTA-Fähigkeit. |

---

## 3. Ingenieurs- & HMI-Philosophie (Einordnung)

- **„Smart, Symbiotic, Safe“**: Assistenz- und Sicherheitsfunktionen (*BMW Symbiotic Drive*) sollen kooperativ, unaufdringlich und harmonisch arbeiten – nicht nervig piepsen oder ruckartig gegen den Fahrer lenken.
- **Mode Awareness (Zustandsbewusstsein)**: Fahrerinnen und Fahrer müssen jederzeit eindeutig erkennen (Lenkrad-LEDs, Display, Akustik), **wer gerade die Verantwortung trägt**.
- **Entwicklungsstandort**: Der **BMW Autonomous Driving Campus** in Unterschleißheim bei München bündelt Softwareentwicklung, Simulation, Datenzentren und Absicherung.

---

## 4. Geprüfte öffentliche Quellen (zur Wiederverwendung)

- BMW Group – Automatisiertes Fahren: `https://www.bmwgroup.com/de/innovation/automatisiertes-fahren.html`
- BMW Group – Autobahnassistent im Alltag (2026): `https://www.bmwgroup.com/de/news/allgemein/2026/autobahnassistent.html`
- BMW Group – Erste DCAS-Zulassung / UNECE R171 (2025): `https://www.bmwgroup.com/de/news/allgemein/2025/dcas-zulassung.html`
- BMW Group – Vier „Superbrains“ für die Neue Klasse (2025): `https://www.bmwgroup.com/de/news/allgemein/2025/superbrains.html`
- BMW.de – Personal Pilot L3: `https://www.bmw.de/de/shop/ls/dp/BMW_Personal_Pilot_de`
- Qualcomm – Snapdragon Ride Pilot / BMW iX3 (2025): `https://www.qualcomm.com/news/releases/2025/09/qualcomm-and-bmw-group-unveil-groundbreaking-automated-driving-s`
- auto motor und sport – 7er-Modellpflege / L3-Kurskorrektur (Feb. 2026): `https://www.auto-motor-und-sport.de/tech-zukunft/bmw-streicht-level-3-im-7er-zur-modellpflege-kurskorrektur-im-flaggschiff/`
