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

## 2. Öffentliches BMW-Systemportfolio als Lernanker

Nutze diese realen Systeme, um theoretische Konzepte greifbar zu machen:

| Konzept / SAE-Stufe | BMW-Praxisbeispiel (öffentlich dokumentiert) | Didaktischer Mehrwert |
| :--- | :--- | :--- |
| **SAE Level 0** | Frontkollisionswarnung mit Bremseingriff, Spurverlassenswarnung | Zeigt klar: Warnen und punktuelles Notbremsen sind noch keine dauerhafte Automatisierung. |
| **SAE Level 1** | Active Cruise Control (ACC) mit Stop&Go (nur Längsführung) | Ideal, um die Trennung von Längs- und Querführung zu erklären. |
| **SAE Level 2 / L2+** | **Driving Assistant Professional** & **Autobahnassistent** (z. B. im 5er/i5, 7er/i7): dauerhaftes Hands-off bis 130 km/h auf geeigneten Autobahnen + Aktiver Spurwechselassistent mit Blickbestätigung | **Perfektes Lernbeispiel gegen Fehlvorstellungen**: Trotz *Hands-off* bleibt es **Level 2**, weil der Fahrer permanent aufmerksam (*Eyes-on*) und verantwortlich bleibt (Fahreraufmerksamkeitskamera). |
| **SAE Level 3** | **BMW Personal Pilot L3** (im 7er, Zulassung u. a. in Deutschland nach UNECE R157 / KBA): automatisiertes Fahren bis 60 km/h im Stau auf baulich getrennten Autobahnen, inkl. 3D-LiDAR, Radar, Kameras & HD-Karte | Konkretes Serienbeispiel für den Verantwortungswechsel (*Eyes-off / Mind-off*), klare **ODD**-Grenzen (Autobahn, Stau, ≤ 60 km/h) und **MRM** bei ausbleibender Übernahme. |
| **Automatisches Parken** | **Parking Assistant Professional** & **Manövrierassistent** (aufgezeichnete Parkmanöver, Steuerung per Smartphone) | Anschauliches Beispiel für Nahbereichssensorik (Ultraschall + Surround-Kameras) und lokale Bahnplanung bei niedrigen Geschwindigkeiten. |
| **Zonen- & Zentralrechner-Architektur** | **BMW Neue Klasse**: Zentrale Hochleistungsrechner („Superbrains“, u. a. *Heart of Joy* für Fahrdynamik sowie dedizierter Hochleistungsrechner für Automatisiertes Fahren) + Zonen-Kabelbaum | Modernes Praxisbeispiel für den Wandel von verteilten ECUs zu zentralisierter Software-Defined-Vehicle-(SDV-)Architektur. |

---

## 3. Ingenieurs- & HMI-Philosophie (Einordnung)

- **„Freude am Fahren“ + Sicherheit**: Assistenz- und Automatisierungssysteme sollen sich natürlich, berechenbar und harmonisch anfühlen – nicht ruckartig oder bevormundend.
- **Mode Awareness (Zustandsbewusstsein)**: Ein zentrales UX-Thema im Fahrzeug ist, dass Fahrerinnen und Fahrer jederzeit eindeutig erkennen (z. B. über klare Lichtsignale im Lenkrad, Head-up-Display und Kombiinstrument), **wer gerade die Verantwortung trägt** (Mensch vs. System).
- **Ökosystem & Entwicklungsstandort**: Der **BMW Autonomous Driving Campus** in Unterschleißheim bei München bündelt Softwareentwicklung, Simulation, Datenzentren und Absicherung; in der Industrie entstehen AD-Plattformen in enger Partnerschaft mit Halbleiter- und Sensor-Partnern (z. B. SoC-Plattformen, LiDAR- und Radar-Zulieferer).
