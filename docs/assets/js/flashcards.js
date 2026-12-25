/**
 * ADASLearning – Modul 00: Randomisierter Karteikarten-Begriffstrainer
 * Enthält alle Schlüsselbegriffe & Abkürzungen aus Modul 01, 02 und 03
 * (erweiterbar beim Ausbau der Module 04–06).
 */
(function () {
  const STORAGE_KEY = 'adaslearning_flashcards_v1';

  const FLASHCARDS = [
    /* ===================== MODUL 01 · GRUNDLAGEN & SAE ===================== */
    {
      id: 'm1-aeb',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'AEB',
      title: 'Autonomous Emergency Braking (Automatische Notbremse)',
      simple: 'Erkennt einen drohenden Aufprall und tritt für dich voll auf die Bremse.',
      example: 'Alltag: Du schaust kurz weg, vor dir bremst ein Auto scharf – AEB bremst automatisch ab, danach fährst sofort wieder du.'
    },
    {
      id: 'm1-odd',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'ODD',
      title: 'Operational Design Domain (Erlaubter Einsatzbereich)',
      simple: 'Die „Spielregeln“ bzw. Komfortzone, in der ein automatisiertes Auto sicher fahren darf.',
      example: 'Wie ein Saugroboter, der drinnen fahren darf – aber nicht auf Treppen. Beim Auto z. B.: nur Autobahn, nur Stau, ≤ 60 km/h, kein dichter Nebel.'
    },
    {
      id: 'm1-acc',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'ACC',
      title: 'Adaptive / Active Cruise Control (Abstandsregeltempomat)',
      simple: 'Hält automatisch dein Wunschtempo und den Abstand zum Vordermann.',
      example: 'Du lenkst selbst, das Auto bremst und beschleunigt allein – klassisches SAE Level 1.'
    },
    {
      id: 'm1-lka',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'LKA',
      title: 'Lane Keeping Assist (Spurhalteassistent)',
      simple: 'Lenkt sanft zurück, wenn du unbeabsichtigt eine Spurmarkierung überfährst.',
      example: 'Bei kurzer Unachtsamkeit verhindert LKA, dass du nach rechts oder links aus der Spur driftest.'
    },
    {
      id: 'm1-sae',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'SAE J3016',
      title: 'SAE International · Stufen 0 bis 5',
      simple: 'Die weltweite Norm (ursprünglich Society of Automotive Engineers), die Automatisierungsstufen einteilt.',
      example: 'Trennt klar zwischen Assistenz (L0–L2: Mensch überwacht) und automatisiertem Fahren (L3–L5: System überwacht). Revision: Sep. 2026.'
    },
    {
      id: 'm1-l2plus',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'L2 vs. L2+',
      title: 'Level 2+ („Hands-off“, aber „Eyes-on“)',
      simple: 'Keine offizielle SAE-Stufe, sondern ein besonders komfortables Level-2-System.',
      example: 'Merkspruch: „Mehr Komfort für deine Hände – null weniger Verantwortung für deine Augen.“ Beispiel: BMW Autobahnassistent bis 130 km/h.'
    },
    {
      id: 'm1-adas',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'ADAS',
      title: 'Advanced Driver Assistance Systems',
      simple: 'Fahrerassistenzsysteme (SAE Level 0–2), die dich unterstützen – aber die Verantwortung bei dir lassen.',
      example: 'Wie ein aufmerksamer Co-Pilot: Du musst immer auf die Straße schauen und sofort eingreifen können.'
    },
    {
      id: 'm1-ads',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'ADS',
      title: 'Automated Driving System',
      simple: 'Automatisiertes Fahrsystem (SAE Level 3–5), das innerhalb seiner ODD komplett selbst fährt.',
      example: 'Wie ein ausgebildeter Chauffeur: Das Auto übernimmt Fahren und Verkehrsbeobachtung.'
    },
    {
      id: 'm1-ddt',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'DDT',
      title: 'Dynamic Driving Task (Eigentliche Fahraufgabe)',
      simple: 'Alles, was zum aktiven Fahren gehört: Lenken, Gas/Bremse und Verkehr beobachten.',
      example: 'Ab Level 3 übernimmt das Auto innerhalb seiner ODD die komplette DDT.'
    },
    {
      id: 'm1-oEDR',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'OEDR',
      title: 'Object & Event Detection and Response',
      simple: 'Hindernisse und Ereignisse erkennen und richtig darauf reagieren.',
      example: 'Genau diese Aufgabe wechselt zwischen Level 2 und Level 3 vom Menschen auf das Auto.'
    },
    {
      id: 'm1-mrm',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'MRM',
      title: 'Minimal Risk Maneuver (Sicherheits-Notmanöver)',
      simple: 'Das Auto bremst sich selbst sicher bis zum Stillstand mit Warnblinker ab.',
      example: 'Greift bei Level 3, wenn die ODD endet und der Fahrer trotz Warnung nicht rechtzeitig übernimmt.'
    },
    {
      id: 'm1-dssad',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'DSSAD',
      title: 'Data Storage System for Automated Driving',
      simple: 'Die gesetzlich vorgeschriebene „Black Box“ für Level-3+-Fahrzeuge.',
      example: 'Protokolliert, wann das System aktiv war und wann eine Übernahmeaufforderung gestartet wurde.'
    },
    {
      id: 'm1-failop',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'Fail-Op',
      title: 'Fail-Safe vs. Fail-Operational',
      simple: 'Fail-Safe = bei Fehler abschalten. Fail-Operational = trotz Fehler sicher weiterlenken und bremsen.',
      example: 'Bei Level 2 darf es piepen und abschalten; bei Level 3+ müssen wichtige Systeme doppelt abgesichert sein.'
    },
    {
      id: 'm1-r157',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'UNECE R157',
      title: 'ALKS-Zulassungsregel (Level 3)',
      simple: 'Die europäische Zulassungsregel für automatisierte Spurhaltesysteme (Level 3) auf Autobahnen.',
      example: 'Erlaubt seit 2023 bis 130 km/h (inkl. Spurwechsel); Eskalation ≤ 4 s, MRM frühestens 10 s nach Start der Aufforderung.'
    },
    {
      id: 'm1-dcas',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'DCAS (R171)',
      title: 'Driver Control Assistance Systems',
      simple: 'Europäische Sicherheitsregel für fortschrittliche Level-2/2+-Assistenten.',
      example: 'Regelt z. B. freihändiges Fahren (Hands-off) bis 130 km/h mit Aufmerksamkeitskontrolle (wie im neuen BMW iX3).'
    },
    {
      id: 'm1-hdmap',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'HD-Karte',
      title: 'High-Definition Map (3D-Straßenkarte)',
      simple: 'Eine extrem genaue 3D-Karte, die jede Spur, Leitplanke und jedes Schild auf Zentimeter kennt.',
      example: 'Viel präziser als eine normale Navi-Karte – hilft dem Auto zu wissen, wo es genau fährt.'
    },
    {
      id: 'm1-hmi',
      module: '01',
      moduleLabel: 'Modul 01 · Grundlagen',
      tag: 'HMI',
      title: 'Human-Machine Interface (Mensch-Maschine-Schnittstelle)',
      simple: 'Alle Displays, Lichter und Töne im Cockpit, die dir klar zeigen, wer gerade fährt.',
      example: 'Mode Awareness: Ein leuchtender Ring am Lenkrad verhindert Missverständnisse zwischen L2 und L3.'
    },

    /* ===================== MODUL 02 · SENSORIK & HARDWARE ===================== */
    {
      id: 'm2-cmos',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'CMOS / HDR',
      title: 'Bildsensor & High Dynamic Range',
      simple: 'CMOS ist der Licht-Chip in der Kamera; HDR gleicht extreme Helligkeitsunterschiede aus.',
      example: 'Verhindert, dass die Kamera an einer sonnigen Tunnelausfahrt kurzzeitig nur noch Weiß sieht.'
    },
    {
      id: 'm2-mono',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'Mono / Stereo',
      title: 'Ein- vs. Zwei-Linsen-Kamera',
      simple: 'Mono (1 Linse) schätzt Tiefe per KI; Stereo (2 Linsen) misst Tiefe über den Bildversatz.',
      example: 'Genau wie bei unseren zwei Augen: Mit einem zugekniffenen Auge schätzt man Abstände schlechter.'
    },
    {
      id: 'm2-77ghz',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: '77 GHz',
      title: 'Standard-Frequenz für Pkw-Radar',
      simple: 'Die Funkfrequenz moderner Autoradare (Millimeterwellen).',
      example: 'Kommt deutlich besser durch Regen, Nebel und Dunkelheit als sichtbares Licht oder Laser.'
    },
    {
      id: 'm2-fmcw',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'FMCW',
      title: 'Frequency-Modulated Continuous Wave',
      simple: 'Das Messverfahren moderner Autoradare, das Abstand und Tempo gleichzeitig berechnet.',
      example: 'Sendet eine stetig veränderte Funkwelle aus und vergleicht das zurückgeworfene Echo.'
    },
    {
      id: 'm2-doppler',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'Doppler',
      title: 'Doppler-Effekt',
      simple: 'Frequenzverschiebung bewegter Wellen – verrät direkt die Relativgeschwindigkeit.',
      example: 'Wie beim Krankenwagen: Kommt er auf dich zu, klingt die Sirene höher; fährt er weg, tiefer.'
    },
    {
      id: 'm2-4dradar',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: '4D-Radar',
      title: 'Imaging Radar mit Höheninformation',
      simple: 'Erweitert klassisches Radar (Abstand, Winkel, Tempo) um die Höhe eines Objekts.',
      example: 'Hilft zu unterscheiden, ob ein Echo von einer Brücke über dir oder einem stehenden Auto vor dir stammt.'
    },
    {
      id: 'm2-lidar',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'LiDAR',
      title: 'Light Detection and Ranging (Laserscanner)',
      simple: 'Erzeugt per Laserimpulsen eine zentimetergenaue 3D-Punktwolke der Umgebung.',
      example: 'Arbeitet ohne Umgebungslicht – dunkle/matte Objekte, nasser Asphalt und dichter Nebel senken aber die Reichweite.'
    },
    {
      id: 'm2-tof',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'ToF',
      title: 'Time-of-Flight (Laufzeitmessung)',
      simple: 'Die „Stoppuhr-Methode“: misst, wie lange Licht oder Schall hin und zurück braucht.',
      example: 'Aus der gemessenen Zeit folgt sofort die exakte Entfernung zum Hindernis.'
    },
    {
      id: 'm2-wavelength',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: '905 / 1550 nm',
      title: 'Gängige LiDAR-Wellenlängen',
      simple: 'Zwei Laser-Typen: 905 nm ist günstiger; 1550 nm erlaubt bei Augensicherheit höhere Sendeleistung.',
      example: 'Nachteil von 1550 nm: stärkere Wasserabsorption bei Regen/Schnee, teurere InGaAs-Detektoren und mehr Wärme.'
    },
    {
      id: 'm2-uss',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'USS',
      title: 'Ultrasonic Sensor (Ultraschallsensor)',
      simple: 'Funktioniert wie eine Fledermaus per unhörbarem Schall – ideal für den Nahbereich (ca. 0,1–5 m).',
      example: 'Die runden „Knöpfe“ in den Stoßfängern fürs Piepen beim Einparken.'
    },
    {
      id: 'm2-gnss',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'GNSS',
      title: 'Global Navigation Satellite System',
      simple: 'Sammelbegriff für Satellitenortungssysteme wie GPS (USA) oder Galileo (EU).',
      example: 'Bestimmt die grobe Position auf der Karte – fällt aber in Tunneln und tiefen Häuserschluchten aus.'
    },
    {
      id: 'm2-imu',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'IMU',
      title: 'Inertial Measurement Unit',
      simple: 'Misst Beschleunigung und Drehraten hundertmal pro Sekunde – wie der Lagesensor im Smartphone.',
      example: 'Überbrückt zusammen mit Raddrehzahlsensoren kurze GPS-Ausfälle im Tunnel.'
    },
    {
      id: 'm2-dms',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'DMS',
      title: 'Driver Monitoring System (Innenraumkamera)',
      simple: 'Prüft, ob deine Augen auf der Straße sind – und erkennt Blicke in den Seitenspiegel.',
      example: 'Pflicht bei modernen Level-2+-Systemen wie dem BMW Autobahnassistenten.'
    },
    {
      id: 'm2-redundanz',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'Redundanz / Div.',
      title: 'Redundanz vs. Diversität',
      simple: 'Redundanz = doppelt vorhanden. Diversität = unterschiedliche Technik/Physik.',
      example: 'Zwei gleiche Taschenlampen = Redundanz. Taschenlampe + Fledermaus-Echo = Diversität (hilft im Nebel!).'
    },
    {
      id: 'm2-okklusion',
      module: '02',
      moduleLabel: 'Modul 02 · Sensorik',
      tag: 'Okklusion',
      title: 'Verdeckung (Sichtlinie blockiert)',
      simple: 'Kein Sensor kann durch einen Lkw oder um eine Häuserecke sehen.',
      example: 'Wenn ein parkender Transporter den Zebrastreifen verdeckt, muss das Auto vorsichtig bremsen.'
    },

    /* ===================== MODUL 03 · COMPUTE & ARCHITEKTUR ===================== */
    {
      id: 'm3-ecu',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'ECU',
      title: 'Electronic Control Unit (Steuergerät)',
      simple: 'Ein kleiner Einzelcomputer im Auto, der traditionell genau eine Aufgabe übernimmt.',
      example: 'In klassischen Autos stecken oft 70–100+ solcher Kästchen (z. B. für Airbag, Fenster, Motor).'
    },
    {
      id: 'm3-ee',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'E/E-Architektur',
      title: 'Elektrik-/Elektronik-Architektur',
      simple: 'Der gesamte „Schaltplan“ des Autos: Rechner, Zonen, Kabel, Strom und Datenleitungen.',
      example: 'Entwickelt sich von vielen Einzelboxen über Domänen hin zur Zonenarchitektur mit Superbrains.'
    },
    {
      id: 'm3-hpc',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'HPC',
      title: 'High-Performance Computer („Superbrain“)',
      simple: 'Ein zentraler Hochleistungsrechner, der dutzende frühere Einzel-Steuergeräte bündelt.',
      example: 'In der BMW Neuen Klasse übernimmt ein eigenes „Superbrain of Automated Driving“ Assistenz & Parken.'
    },
    {
      id: 'm3-sdv',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'SDV',
      title: 'Software-Defined Vehicle',
      simple: 'Ein Auto, dessen Funktionen maßgeblich per Software-Update erweitert und verbessert werden.',
      example: 'Ähnlich wie beim Smartphone – neue Assistenz-Skills kommen per Update statt nur im Neuwagen.'
    },
    {
      id: 'm3-soc',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'SoC',
      title: 'System-on-Chip',
      simple: 'Ein ganzer Spezialcomputer auf einem einzigen Chip (CPU, GPU/NPU, ISP & Safety Island).',
      example: 'Gebaut für −40 °C bis +125 °C, Erschütterungen und jahrelangen Dauerbetrieb im Auto.'
    },
    {
      id: 'm3-npu',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'GPU / NPU',
      title: 'KI-Beschleuniger auf dem Chip',
      simple: 'Das „KI-Fließband“: erledigt Millionen einfache Rechenschritte parallel für neuronale Netze.',
      example: 'Erkennt auf vielen Kamerabildern gleichzeitig Autos, Radfahrer, Spuren und Verkehrsschilder.'
    },
    {
      id: 'm3-isp',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'ISP',
      title: 'Image Signal Processor (Kamera-Labor)',
      simple: 'Bereitet rohe Kamerabilder direkt auf dem Chip blitzschnell auf.',
      example: 'Gleicht Gegenlicht aus, entfernt Bildrauschen und entzerrt Weitwinkel-Linsen.'
    },
    {
      id: 'm3-safety-island',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'Safety Island',
      title: 'ASIL-D Lockstep-Überwachung',
      simple: 'Der „Schutzengel“ auf dem Chip: Zwei Kerne rechnen doppelt und vergleichen jedes Ergebnis.',
      example: 'Schlägt sofort Alarm, falls ein Bitfehler oder Rechendefekt auftritt.'
    },
    {
      id: 'm3-asild',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'ASIL-D',
      title: 'Automotive Safety Integrity Level D',
      simple: 'Die höchste Sicherheitsklasse im Auto nach ISO 26262 (für Lenkung, Bremse & Co.).',
      example: 'Sorgt dafür, dass gefährliche Elektronikfehler extrem unwahrscheinlich sind.'
    },
    {
      id: 'm3-can',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'CAN / CAN-FD',
      title: 'Controller Area Network',
      simple: 'Der bewährte, sehr robuste Datenbus für kleine Steuer- und Statussignale.',
      example: 'Super für „Blinker an“ oder „Bremspedal gedrückt“ – aber zu langsam für rohe HD-Kamerabilder.'
    },
    {
      id: 'm3-ethernet',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'Ethernet / TSN',
      title: 'Automotive Ethernet (Time-Sensitive Networking)',
      simple: 'Die schnelle Daten-Autobahn zwischen Zonen-Knoten und Zentralrechnern.',
      example: 'TSN garantiert, dass sicherheitswichtige Pakete pünktlich und ohne Stau ankommen.'
    },
    {
      id: 'm3-serdes',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'SerDes',
      title: 'Serializer / Deserializer (z. B. GMSL)',
      simple: 'Punkt-zu-Punkt-Direktleitung für rohe, unkomprimierte Kamera- und LiDAR-Daten.',
      example: 'Leitet Bilder praktisch ohne Verzögerung vom Sensor direkt zum Rechner.'
    },
    {
      id: 'm3-latenz',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'Latenz',
      title: 'Verzögerungszeit',
      simple: 'Die Zeit vom Erkennen einer Gefahr bis zur echten Reaktion an Bremse oder Lenkung.',
      example: 'Bei 100 km/h legt ein Auto in nur 0,1 Sekunden fast 2,8 Meter zurück!'
    },
    {
      id: 'm3-ota',
      module: '03',
      moduleLabel: 'Modul 03 · Compute',
      tag: 'OTA',
      title: 'Over-the-Air-Update',
      simple: 'Drahtloses Software-Update über das Mobilfunknetz – wie beim Smartphone.',
      example: 'Verbessert Assistenzsysteme oder schaltet neue Länder/Strecken ohne Werkstattbesuch frei.'
    }
  ];

  function loadKnownIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveKnownIds(set) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // Ignorieren, falls Storage gesperrt ist
    }
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initFlashcards() {
    const cardBtn = document.getElementById('flashcard-stage');
    if (!cardBtn) return;

    const frontTag = document.getElementById('fc-front-tag');
    const frontMod = document.getElementById('fc-front-mod');
    const backTag = document.getElementById('fc-back-tag');
    const backTitle = document.getElementById('fc-back-title');
    const backSimple = document.getElementById('fc-back-simple');
    const backExample = document.getElementById('fc-back-example');
    const counter = document.getElementById('fc-counter');
    const progressFill = document.getElementById('fc-mastery-fill');
    const masteryText = document.getElementById('fc-mastery-text');
    const sidebarStatus = document.getElementById('sidebar-module-status');
    const sidebarScore = document.getElementById('sidebar-module-score');
    const emptyState = document.getElementById('fc-empty');
    const deckControls = document.getElementById('fc-controls');
    const cheatsheet = document.getElementById('fc-cheatsheet');

    const prevBtn = document.getElementById('fc-prev-btn');
    const nextBtn = document.getElementById('fc-next-btn');
    const flipBtn = document.getElementById('fc-flip-btn');
    const shuffleBtn = document.getElementById('fc-shuffle-btn');
    const knowBtn = document.getElementById('fc-know-btn');
    const againBtn = document.getElementById('fc-again-btn');
    const resetBtn = document.getElementById('fc-reset-btn');
    const onlyOpenToggle = document.getElementById('fc-only-open');
    const filterButtons = Array.from(document.querySelectorAll('[data-fc-filter]'));

    let activeFilter = 'all';
    let onlyOpen = false;
    let knownIds = loadKnownIds();
    let deck = [];
    let currentIndex = 0;
    let isFlipped = false;

    function buildDeck() {
      const filtered = FLASHCARDS.filter((c) => {
        const modMatch = activeFilter === 'all' || c.module === activeFilter;
        const openMatch = !onlyOpen || !knownIds.has(c.id);
        return modMatch && openMatch;
      });
      deck = shuffle(filtered);
      currentIndex = 0;
      isFlipped = false;
      render();
      renderCheatsheet(filtered);
    }

    function updateMastery() {
      const total = FLASHCARDS.length;
      const done = FLASHCARDS.filter((c) => knownIds.has(c.id)).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      if (progressFill) progressFill.style.width = `${pct}%`;
      if (masteryText) masteryText.textContent = `${done} von ${total} Begriffen sitzen (${pct} %)`;
      if (sidebarScore) sidebarScore.textContent = `${done} / ${total}`;
      if (sidebarStatus) {
        sidebarStatus.textContent =
          done === total ? 'Alle sitzen!' : done > 0 ? 'In Übung' : 'Offen';
      }
    }

    function setFlipped(next) {
      isFlipped = Boolean(next);
      cardBtn.classList.toggle('is-flipped', isFlipped);
      cardBtn.setAttribute('aria-pressed', String(isFlipped));
    }

    function render() {
      updateMastery();

      if (!deck.length) {
        cardBtn.hidden = true;
        if (deckControls) deckControls.hidden = true;
        if (emptyState) emptyState.hidden = false;
        if (counter) counter.textContent = '0 / 0';
        return;
      }

      cardBtn.hidden = false;
      if (deckControls) deckControls.hidden = false;
      if (emptyState) emptyState.hidden = true;

      const card = deck[currentIndex];
      frontTag.textContent = card.tag;
      frontMod.textContent = `${card.moduleLabel}${knownIds.has(card.id) ? ' · Sitzt ✓' : ''}`;
      backTag.textContent = `${card.tag} · ${card.moduleLabel}`;
      backTitle.textContent = card.title;
      backSimple.textContent = card.simple;
      backExample.textContent = card.example;
      counter.textContent = `Karte ${currentIndex + 1} / ${deck.length}`;
      setFlipped(false);
    }

    function renderCheatsheet(cards) {
      if (!cheatsheet) return;
      const list = activeFilter === 'all' && !onlyOpen ? FLASHCARDS : cards;
      cheatsheet.innerHTML = list
        .map(
          (c) => `
          <details class="glossary-item">
            <summary><span><span class="glossary-item__tag">${c.tag}</span>${c.title}</span></summary>
            <p><strong>Einfach erklärt:</strong> ${c.simple}<br /><span>${c.example}</span></p>
          </details>
        `
        )
        .join('');
    }

    function goNext() {
      if (!deck.length) return;
      currentIndex = (currentIndex + 1) % deck.length;
      render();
    }

    function goPrev() {
      if (!deck.length) return;
      currentIndex = (currentIndex - 1 + deck.length) % deck.length;
      render();
    }

    cardBtn.addEventListener('click', () => setFlipped(!isFlipped));
    if (flipBtn) flipBtn.addEventListener('click', () => setFlipped(!isFlipped));
    if (nextBtn) nextBtn.addEventListener('click', goNext);
    if (prevBtn) prevBtn.addEventListener('click', goPrev);
    if (shuffleBtn) shuffleBtn.addEventListener('click', buildDeck);

    if (knowBtn) {
      knowBtn.addEventListener('click', () => {
        if (!deck.length) return;
        const card = deck[currentIndex];
        knownIds.add(card.id);
        saveKnownIds(knownIds);

        if (onlyOpen) {
          deck.splice(currentIndex, 1);
          if (currentIndex >= deck.length) currentIndex = 0;
          render();
        } else {
          goNext();
        }
      });
    }

    if (againBtn) {
      againBtn.addEventListener('click', () => {
        if (!deck.length) return;
        const card = deck[currentIndex];
        knownIds.delete(card.id);
        saveKnownIds(knownIds);

        // Karte weiter hinten erneut einsortieren
        if (deck.length > 1) {
          const [removed] = deck.splice(currentIndex, 1);
          const insertAt = Math.min(deck.length, currentIndex + Math.max(2, Math.floor(deck.length / 2)));
          deck.splice(insertAt, 0, removed);
          if (currentIndex >= deck.length) currentIndex = 0;
        }
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        knownIds = new Set();
        saveKnownIds(knownIds);
        onlyOpen = false;
        if (onlyOpenToggle) onlyOpenToggle.checked = false;
        buildDeck();
      });
    }

    if (onlyOpenToggle) {
      onlyOpenToggle.addEventListener('change', () => {
        onlyOpen = onlyOpenToggle.checked;
        buildDeck();
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.fcFilter;
        filterButtons.forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.fcFilter === activeFilter))
        );
        buildDeck();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(e.target.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped(!isFlipped);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    });

    // Zähler-Beschriftung aktualisieren
    const allBtn = filterButtons.find((b) => b.dataset.fcFilter === 'all');
    if (allBtn) allBtn.textContent = `Alle (${FLASHCARDS.length})`;
    ['01', '02', '03'].forEach((m) => {
      const btn = filterButtons.find((b) => b.dataset.fcFilter === m);
      if (btn) {
        const cnt = FLASHCARDS.filter((c) => c.module === m).length;
        btn.textContent = `Modul ${m} (${cnt})`;
      }
    });

    buildDeck();
  }

  document.addEventListener('DOMContentLoaded', initFlashcards);
})();
