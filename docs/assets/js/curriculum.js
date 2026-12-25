/**
 * ADASLearning – Zentrale Modul-Metadaten (Curriculum Registry)
 * Quelle für Kursübersicht, Fortschrittsberechnung und Modul-Navigation.
 */
window.ADASCurriculum = [
  {
    id: 'modul-00',
    number: '00',
    slug: 'modul-00-begriffe-karteikarten',
    title: 'Begriffstrainer (Karteikarten)',
    subtitle: 'Alle Abkürzungen & Fachbegriffe randomisiert üben',
    duration: 'Flexibel',
    level: 'Trainer',
    status: 'available',
    excludeFromProgress: true,
    description:
      '46 zentrale Begriffe (AEB, ODD, ACC, LiDAR, SoC, CAN-FD u. v. m.) aus den Modulen 1–3 als gemischte 3D-Karteikarten mit Alltagsbeispielen und eigenem Lernstand.',
    topics: [
      'Zufällig gemischte Karteikarten zum Umdrehen',
      'Filter nach Modul & „Nur offene Begriffe“',
      'Alltagsbeispiele statt trockenem Fachjargon',
      'Spickzettel-Liste zum schnellen Nachschlagen'
    ]
  },
  {
    id: 'modul-01',
    number: '01',
    slug: 'modul-01-grundlagen-sae',
    title: 'Grundlagen & SAE-Stufen 0–5',
    subtitle: 'Von der Fahrerassistenz (ADAS) zum automatisierten Fahren (AD)',
    duration: '20–25 Min.',
    level: 'Einstieg',
    status: 'available',
    description:
      'Verstehe den zentralen Unterschied zwischen Assistenz und Automatisierung, die sechs SAE-Stufen, Level 2 vs. 2+, Sense–Plan–Act, ODD und den aktuellen Stand bei BMW.',
    topics: [
      'ADAS vs. Autonomes Fahren & Verantwortungswechsel',
      'SAE J3016 (Level 0–5), Level 2 vs. 2+ & BMW-Überblick',
      'Sense → Plan → Act als System-Überblick',
      'ODD (Operational Design Domain) & Wissenscheck'
    ]
  },
  {
    id: 'modul-02',
    number: '02',
    slug: 'modul-02-sensorik-hardware',
    title: 'Umfeldsensorik & Hardware-Basis',
    subtitle: 'Wie ein Fahrzeug seine Umgebung „sieht“',
    duration: '20–25 Min.',
    level: 'Grundlagen',
    status: 'available',
    description:
      'Kamera, 77-GHz-Radar, 3D-LiDAR, Ultraschall und GNSS/IMU im direkten Vergleich: Messprinzipien, Stärken, Wettergrenzen und warum Kombination Pflicht ist.',
    topics: [
      'Kamera, Radar, LiDAR & Ultraschall im Vergleich',
      'Physikalische Grenzen (Regen, Nebel, Gegenlicht)',
      'Sichtfelder & 360°-Sensor-Abdeckung am Fahrzeug',
      'Sensor-Redundanz für SAE Level 3+'
    ]
  },
  {
    id: 'modul-03',
    number: '03',
    slug: 'modul-03-compute-architektur',
    title: 'Compute, E/E-Architektur & Aktorik',
    subtitle: 'Das digitale Gehirn und Nervensystem im Fahrzeug',
    duration: '20–25 Min.',
    level: 'Grundlagen',
    status: 'available',
    description:
      'Vom verteilten Steuergerät zur Zonenarchitektur mit zentralen „Superbrains“ (z. B. Neue Klasse), Automotive Ethernet, SoC-Bausteinen und Fail-Operational-Redundanz.',
    topics: [
      'Steuergeräte → Domänen → Zonenarchitektur',
      'SoC-Aufbau: CPU, GPU/NPU, ISP & Safety Island',
      'CAN-FD, Automotive Ethernet & Kamera-Datenlinks',
      'Fail-Safe vs. Fail-Operational bei Lenkung & Bremse'
    ]
  },
  {
    id: 'modul-04',
    number: '04',
    slug: 'modul-04-software-stack',
    title: 'Software-Stack: Sense → Plan → Act',
    subtitle: 'Wie aus Rohdaten eine sichere Fahrtrajektorie entsteht',
    duration: '25 Min.',
    level: 'Aufbau',
    status: 'planned',
    description:
      'Blick in die AD-Software: Neuronale Netze für Perception, Sensorfusion, HD-Karten & Lokalisierung, Verhaltensvorhersage, Trajektorienplanung und Regelung.',
    topics: [
      'Perception, Tracking & Sensorfusion (BEV)',
      'Lokalisierung & HD-Karten vs. Online-Kartierung',
      'Prediction, Verhaltens- & Trajektorienplanung',
      'Regelung (Control) & hybride End-to-End-Trends'
    ]
  },
  {
    id: 'modul-05',
    number: '05',
    slug: 'modul-05-sicherheit-odd-sotif',
    title: 'Sicherheit, Absicherung & Zulassung',
    subtitle: 'ISO 26262, SOTIF, Simulation und Minimal Risk Maneuver',
    duration: '20 Min.',
    level: 'Aufbau',
    status: 'planned',
    description:
      'Wie weist man nach, dass ein automatisiertes Fahrzeug sicher ist? Funktionale Sicherheit, SOTIF, virtuelle Simulation (SIL/HIL), Edge Cases und UNECE R157.',
    topics: [
      'ISO 26262 (ASIL) vs. SOTIF (ISO 21448)',
      'Absicherungspyramide: Simulation, HIL & Realfahrt',
      'Übernahmeaufforderung & Minimal Risk Maneuver',
      'Regulatorik: UNECE R157 & KBA-Freigaben'
    ]
  },
  {
    id: 'modul-06',
    number: '06',
    slug: 'modul-06-praxis-bmw-systeme',
    title: 'Praxis & HMI am Beispiel BMW',
    subtitle: 'Systemarchitektur, Kunden-UX und Mode Awareness im Alltag',
    duration: '20 Min.',
    level: 'Vertiefung',
    status: 'planned',
    description:
      'Zusammenführung aller Module an realen Seriensystemen: Driving Assistant Professional, Autobahnassistent, BMW Personal Pilot L3, HMI-Signalisierung und Neue Klasse.',
    topics: [
      'Systemvergleich: Autobahnassistent vs. Personal Pilot L3',
      'HMI & Mode Awareness: Klare Übergabe zwischen Mensch & Auto',
      'Einordnung Neue Klasse: Zentrale Superbrains',
      'Abschluss-Praxisfall über alle Ebenen'
    ]
  }
];
