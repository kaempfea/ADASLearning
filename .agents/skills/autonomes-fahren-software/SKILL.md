---
name: autonomes-fahren-software
description: >-
  Fachliche Expertise zur Software-Architektur für ADAS und Autonomes Fahren:
  SAE J3016, Sense-Plan-Act-Pipeline, Perception, Sensor Fusion, Lokalisierung
  & HD-Karten, Prediction, Planning, Control, End-to-End-Trends, Middleware
  (AUTOSAR/ROS 2), Simulation, ISO 26262, SOTIF (ISO 21448) und ODD. Aktivieren
  beim Erstellen oder Prüfen von Software-, System- und Sicherheitsinhalten.
---

# Autonomes Fahren – Software- & System-Expertise

Dieser Skill sichert fachliche Genauigkeit bei allen Software-, Architektur-, Normen- und Sicherheitsinhalten in **ADASLearning**.

---

## 1. SAE J3016 (Revision Sept. 2026: `J3016_202609`) – Verbindliche Abgrenzung

Schreibe *SAE* beim ersten Auftreten aus (*ursprünglich „Society of Automotive Engineers“, heute SAE International*). Erkläre **DDT** (*Dynamic Driving Task* = eigentliche Fahraufgabe aus Lenken, Gas/Bremse und Verkehrsbeobachtung). Halte die Terminologie strikt ein:

- **Level 0 (Keine Fahrautomatisierung)**: Warnungen oder kurzfristige Notfalleingriffe (z. B. AEB). *Normative Feinheit:* Laut SAE J3016 zählen diese eigentlich als **aktive Sicherheit**, nicht als dauerhafte Fahrautomatisierung (werden didaktisch aber oft bei L0 eingeordnet).
- **Level 1 (Fahrerassistenz)**: Dauerhafte Übernahme **entweder** Längs- **oder** Querführung (z. B. ACC = *Abstandsregeltempomat* *oder* Spurhalteassistent). Fahrer überwacht permanent.
- **Level 2 (Teilautomatisierung)**: Gleichzeitige Übernahme von **Längs- und Querführung** (z. B. ACC + aktive Spurführung). **Entscheidend**: Der Fahrer bleibt *jederzeit* für die Umfeldüberwachung (**OEDR**) und sofortige Übernahme verantwortlich!
  - **Abgrenzung „Level 2+“:** *L2+ ist keine offizielle SAE-Stufe*, sondern ein Branchenbegriff für komfortable L2-Systeme (z. B. *Hands-off* mit Blicküberwachung, HD-Karte, Spurwechsel per Blickbestätigung). Merkspruch: *„L2+ = mehr Komfort für die Hände – null weniger Verantwortung für die Augen.“*
- **Level 3 (Bedingungsautomatisierung)**: Innerhalb der definierten **ODD** übernimmt das System die gesamte dynamische Fahraufgabe **inklusive Umfeldüberwachung**. Der Fahrer darf den Blick abwenden (*Eyes-off*), muss aber nach einer rechtzeitigen Übernahmeaufforderung (*Transition Demand*) wieder übernehmen.
- **Level 4 (Hochautomatisierung)**: Innerhalb der definierten **ODD** benötigt das System keinen menschlichen Fallback. Bei Systemgrenzen überführt das Fahrzeug sich selbstständig in einen risikominimalen Zustand (*Minimal Risk Condition / MRM*).
- **Level 5 (Vollautomatisierung)**: Vollständig automatisiertes Fahren unter allen Bedingungen (ohne ODD-Begrenzung, theoretisch ohne Lenkrad/Pedale). Aktuell Gegenstand von Forschung, nicht im Serienbetrieb.

> **Wichtigste Grenze für Einsteiger**: Zwischen **Level 2 und Level 3** wechselt die Verantwortung für die Umfeldüberwachung vom Menschen zum System.
> **Haftungshinweis**: Formuliere rechtliche Aussagen präzise (*Führungsverantwortung* statt pauschal *„100 % Haftung“*, da bei Technikdefekten Produkthaftung greifen kann) und ergänze *„technische Einordnung, keine Rechtsberatung“*.

---

## 2. Die Software-Pipeline: Sense → Plan → Act

*(Hinweis zur Taktfrequenz: Immer als Größenordnung **je Teilaufgabe** kennzeichnen – z. B. ca. 10–100× / Sek., nicht die gesamte Kette starr im gleichen Takt.)*

### 2.1 Sense (Wahrnehmen & Verstehen)
- **Perception (Umfelderkennung)**: Neuronale Netze erkennen aus Kamera-, Radar- und LiDAR-Daten 2D/3D-Objekte (Fahrzeuge, Fußgänger, Radfahrer), Fahrspuren, Freiraum (*Occupancy*), Verkehrszeichen und Ampeln.
- **Sensor Fusion & Tracking**: Kombiniert die Einzelmessungen zu einem konsistenten, zeitlich stabilen Umfeldmodell (z. B. mittels Kalman-Filter, Objekt-Tracking über Zeit, Bird's-Eye-View / BEV-Repräsentationen).
- **Localization & Mapping**: Bestimmt die zentimetergenaue Eigenposition relativ zur Straße (Kombination aus GNSS/IMU, Odometrie, Merkmalsabgleich mit HD-Karten oder Online-Kartierung).

### 2.2 Plan (Vorhersagen & Entscheiden)
- **Prediction (Verhaltensvorhersage)**: Schätzt ab, wie sich andere Verkehrsteilnehmer in den nächsten Sekunden wahrscheinlich bewegen (z. B. Einscherer auf der Autobahn, Fußgänger am Zebrastreifen).
- **Route / Mission Planning**: Globale Navigation von A nach B (ähnlich Navigationsgerät).
- **Behavioral Planning**: Taktische Fahrentscheidung (*Spur halten, Spur wechseln, verzögern, anhalten*).
- **Motion / Trajectory Planning**: Berechnet eine kollisionsfreie, physikalisch fahrbare und komfortable Bahn (Ort + Zeit / Geschwindigkeitsprofil).

### 2.3 Act (Ausführen & Regeln)
- **Control (Regelung)**: Übersetzt die Soll-Trajektorie in präzise Lenkwinkel-, Antriebs- und Bremsvorgaben (z. B. PID, Pure Pursuit, Model Predictive Control / MPC) unter Berücksichtigung der Fahrzeugdynamik.

### 2.4 Moderne Entwicklung: Modulare Pipeline vs. End-to-End (E2E)
- **Klassisch modular**: Gut erklärbar, einzeln test- und absicherbar (wichtig für Homologation), aber Informationsverlust an Schnittstellen möglich.
- **Hybride / End-to-End-Ansätze**: Große neuronale Modelle lernen direkt von Sensordaten zu Trajektorien – hohe Generalisierung in komplexen Szenen, aber anspruchsvolle Absicherung (Safety Guardrails / hybride Sicherheitsarchitekturen bleiben zentral).

---

## 3. Plattform, Absicherung & Regulatorik

- **Betriebssysteme & Middleware**: Echtzeitfähigkeit und Determinismus sind Pflicht (z. B. QNX, RT-Linux, AUTOSAR Classic für zeitkritische ECUs, AUTOSAR Adaptive / DDS / ROS 2 für HPC und Entwicklung).
- **Absicherungspyramide**: Virtuelle Simulation (SIL – Software-in-the-Loop, OpenSCENARIO, Millionen virtueller Kilometer für seltene *Edge Cases*) → Prüfstand (HIL – Hardware-in-the-Loop) → Testgelände → Realfahrt / Flottendaten.
- **Funktionale Sicherheit (ISO 26262)**: Schützt vor Risiken durch **elektrische/elektronische Fehlfunktionen** (Hardwaredefekte, Softwarebugs). Risikoklassen **ASIL A bis D** (D = höchste Sicherheitsanforderung).
- **SOTIF (ISO 21448 – Safety of the Intended Functionality)**: Schützt vor Risiken **ohne technischen Defekt**, z. B. durch Sensor-Grenzen (tiefstehende Sonne), Wahrnehmungsfehler oder ungewöhnliche Verkehrsszenen (*Unknown Unsafe Scenarios*).
- **ODD (Operational Design Domain)**: Die exakt definierte Menge an Betriebsbedingungen (Straßentyp, Tempo, Wetter, Licht, Geografie), unter denen ein automatisiertes System sicher arbeiten darf.
- **MRM (Minimal Risk Maneuver)**: Kontrolliertes Manöver in einen sicheren Zustand (z. B. Abbremsen bis zum Stillstand mit Warnblinker), falls die ODD endet und keine Übernahme erfolgt.
- **UNECE R157 (ALKS, Level 3)**: Erlaubt seit der Erweiterung 2023 auf Autobahnen bis **130 km/h** (inkl. Spurwechsel; einzelne Systeme können enger begrenzt sein). *Exaktes Timing:* Eskalation der Übernahmeaufforderung **spätestens nach 4 s** (§ 5.4.3.2), Start des MRM **frühestens 10 s** nach Beginn der Aufforderung (§ 5.4.4.1).
- **DSSAD (*Data Storage System for Automated Driving*)**: Die gesetzlich vorgeschriebene **„Black Box“ für Level 3+**, die u. a. Aktivierungszeiten, Übernahmeaufforderungen und MRM-Starts protokolliert.
- **UNECE R171 (DCAS – *Driver Control Assistance Systems*)**: Europäischer Rechtsrahmen für erweiterte **Level-2/2+-Assistenten** (z. B. freihändiges Fahren mit Aufmerksamkeitsüberwachung).
