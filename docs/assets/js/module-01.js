/**
 * ADASLearning – Interaktive Widgets & Wissenscheck für Modul 01 (Optimierte Version)
 * (SAE J3016 Explorer mit Tastatursteuerung, Quick-Check, Sense-Plan-Act Closed-Loop,
 *  ODD Live-Szene + Simulator, 4-Stufen Übernahme-/MRM-Timeline, 5-Fragen-Quiz mit Review)
 */
(function () {
  const SAE_LEVELS = [
    {
      level: 0,
      code: 'L0',
      short: 'Keine Autom.',
      category: 'Fahrerassistenz (ADAS)',
      title: 'Level 0 – Keine Fahrautomatisierung',
      summary:
        'Du fährst komplett selbst. Punktuelle Helfer wie die automatische Notbremse (AEB = Autonomous Emergency Braking – tritt kurz voll auf die Bremse, wenn du abgelenkt bist und es sonst knallt) zählen laut Norm als aktive Sicherheit, nicht als dauerhafte Fahrautomatisierung.',
      chips: [
        { label: 'Hands-on (Pflicht)', state: 'on' },
        { label: 'Eyes-on (Pflicht)', state: 'on' },
        { label: 'Mind-on (Pflicht)', state: 'on' }
      ],
      control: 'Mensch (Längs- & Querführung)',
      monitoring: 'Mensch (permanent)',
      fallback: 'Mensch · Sicherheitsprinzip: Fail-Safe',
      odd: 'Kein dauerhafter Automatikbetrieb',
      bmwExample:
        'Frontkollisionswarnung mit City-Bremsfunktion, Spurverlassenswarnung oder Speed Limit Info – unterstützen punktuell, fahren aber nicht selbst.'
    },
    {
      level: 1,
      code: 'L1',
      short: 'Assistenz',
      category: 'Fahrerassistenz (ADAS)',
      title: 'Level 1 – Fahrerassistenz (Längs- ODER Querführung)',
      summary:
        'Das System übernimmt dauerhaft genau eine Achse der Fahraufgabe – entweder das Beschleunigen/Bremsen (Längsführung) oder das Lenken (Querführung), aber nicht beides zugleich.',
      chips: [
        { label: 'Hands-on (bei ACC)', state: 'on' },
        { label: 'Eyes-on (Pflicht)', state: 'on' },
        { label: 'Mind-on (Pflicht)', state: 'on' }
      ],
      control: 'System (entweder Längs ODER Quer)',
      monitoring: 'Mensch (permanent)',
      fallback: 'Mensch (sofort) · Fail-Safe',
      odd: 'Begrenzt (z. B. Autobahn/Landstraße)',
      bmwExample:
        'Active Cruise Control (ACC – der Abstandsregeltempomat) mit Stop&Go: Hält automatisch Abstand und Tempo, während du selbst lenkst.'
    },
    {
      level: 2,
      code: 'L2',
      short: 'Teilautom.',
      category: 'Fahrerassistenz (ADAS)',
      title: 'Level 2 – Teilautomatisierung (Längs- UND Querführung)',
      summary:
        'Das System steuert gleichzeitig Tempo/Abstand und hält die Spur. Entscheidend: Trotz hohem Komfort bleibt ausschließlich der Mensch für die Verkehrsbeobachtung verantwortlich.',
      chips: [
        { label: 'Hands-on (L2+ oft Hands-off)', state: 'on' },
        { label: 'Eyes-on (zwingend!)', state: 'on' },
        { label: 'Mind-on (zwingend!)', state: 'on' }
      ],
      control: 'System (Längs UND Quer)',
      monitoring: 'Mensch (permanent!)',
      fallback: 'Mensch (jederzeit sofort) · Fail-Safe',
      odd: 'Definierte Straßen (z. B. markierte Autobahn)',
      bmwExample:
        'BMW Driving Assistant Professional inkl. Autobahnassistent (Hands-off bis 130 km/h + Blickbestätigung beim Spurwechsel): Komfortables Level 2/L2+ (offiziell weiter Level 2), überwacht per Aufmerksamkeitskamera – der Fahrer bleibt verantwortlich.'
    },
    {
      level: 3,
      code: 'L3',
      short: 'Bedingungsaut.',
      category: 'Automatisiertes Fahren (ADS)',
      title: 'Level 3 – Bedingungsautomatisierung (Der Verantwortungswechsel)',
      summary:
        'Innerhalb seines erlaubten Einsatzbereichs (ODD – quasi die „Spielregeln“ des Autos, z. B. nur Stau auf der Autobahn) übernimmt das Fahrzeug erstmals auch die Verkehrsbeobachtung. Du darfst den Blick abwenden (z. B. lesen), musst aber nach einer Vorwarnung wieder übernehmen.',
      chips: [
        { label: 'Hands-off (in ODD)', state: 'off' },
        { label: 'Eyes-off (in ODD)', state: 'off' },
        { label: 'Übernahmebereit (Fallback)', state: 'on' }
      ],
      control: 'System (vollständig in ODD)',
      monitoring: 'System (innerhalb der ODD)',
      fallback: 'Mensch nach Vorwarnung (sonst MRM) · Fail-Operational',
      odd: 'Streng begrenzt (z. B. Stau auf Autobahn ≤ 60 km/h)',
      bmwExample:
        'BMW Personal Pilot L3 (im 7er, 2024–2026): War auf 60 km/h im Stau begrenzt (obwohl die EU-Regel UNECE R157 seit 2023 bis zu 130 km/h inkl. Spurwechsel erlaubt). Sensorik: 3D-LiDAR (Laserscanner), Radar, Kameras, HD-Karte & doppelt abgesicherte Hardware.'
    },
    {
      level: 4,
      code: 'L4',
      short: 'Hochautom.',
      category: 'Automatisiertes Fahren (ADS)',
      title: 'Level 4 – Hochautomatisierung (Kein menschlicher Fallback nötig)',
      summary:
        'Innerhalb seiner definierten ODD meistert das Fahrzeug sämtliche Fahrsituationen vollständig allein. Selbst bei Störungen oder am Ende der ODD bringt es sich ohne menschliche Hilfe in einen sicheren Zustand.',
      chips: [
        { label: 'Hands-off', state: 'off' },
        { label: 'Eyes-off', state: 'off' },
        { label: 'Mind-off (in ODD)', state: 'off' }
      ],
      control: 'System (vollständig in ODD)',
      monitoring: 'System',
      fallback: 'System (selbstständiges MRM) · Fail-Operational',
      odd: 'Definierte Zonen (z. B. Stadtgebiet, Parkhaus, Shuttle-Route)',
      bmwExample:
        'Beispiele aus Industrie & Forschung: Automatisiertes Parken in ausgerüsteten Parkhäusern oder Robotaxis/Shuttles in fest abgesteckten Stadtzonen (Geofencing).'
    },
    {
      level: 5,
      code: 'L5',
      short: 'Vollautom.',
      category: 'Automatisiertes Fahren (ADS)',
      title: 'Level 5 – Vollautomatisierung (Überall & jederzeit)',
      summary:
        'Das Fahrzeug kann unter sämtlichen Straßen-, Verkehrs- und Wetterbedingungen fahren, die auch ein geübter Mensch bewältigt – ohne ODD-Einschränkung. Lenkrad und Pedale wären theoretisch nicht mehr nötig.',
      chips: [
        { label: 'Hands-off (überall)', state: 'off' },
        { label: 'Eyes-off (überall)', state: 'off' },
        { label: 'Mind-off (überall)', state: 'off' }
      ],
      control: 'System (uneingeschränkt)',
      monitoring: 'System',
      fallback: 'System · Vollständig Fail-Operational',
      odd: 'Unbegrenzt (alle Straßen, jedes Wetter)',
      bmwExample:
        'Heute weltweit noch Gegenstand von Forschung und Visionen – im Serienbetrieb liegt der Fokus auf robusten Level-2+-, Level-3- und zielgerichteten Level-4-Systemen.'
    }
  ];

  const PIPELINE_STAGES = {
    sense: {
      title: '1. Sense – Wahrnehmen & Verstehen',
      analogy: 'Wie Augen, Ohren und Gleichgewichtssinn eines Menschen.',
      hardware:
        'Kameras, 77-GHz-Radar, 3D-LiDAR (Laserscanner), Ultraschall (Nahbereich) sowie GNSS/IMU (Satelliten-Ortung wie GPS + Bewegungssensoren) liefern Rohdaten über Umgebung und Eigenbewegung.',
      software:
        'KI-Erkennung (Perception) findet Fahrzeuge, Spuren und Schilder; Sensorfusion kombiniert alle Quellen zu einem stabilen 360°-Umfeldmodell; Lokalisierung bestimmt die genaue Spurposition.',
      scenarioLabel: 'Fallbeispiel (t ≈ 0–40 ms) · Vorausfahrendes Auto bremst plötzlich',
      scenarioText:
        'Das 77-GHz-Radar misst sofort die stark sinkende Relativgeschwindigkeit (Doppler-Effekt wie bei der Sirene), während die Frontkamera die Bremslichter erkennt und den Abstand bestätigt.'
    },
    plan: {
      title: '2. Plan – Vorhersagen & Entscheiden',
      analogy: 'Wie das Gehirn, das vorausschaut und Fahrmanöver plant.',
      hardware:
        'Hochleistungsrechner (Central Compute / SoC – ein Spezial-Computerchip mit Prozessor [CPU] & KI-Einheit) verarbeiten die Umfeldmodelle in Millisekunden.',
      software:
        'Prediction (Vorhersage) schätzt das Verhalten anderer Verkehrsteilnehmer ab; Verhaltens- und Trajektorienplanung berechnen eine kollisionsfreie, komfortable Fahrbahnkurve.',
      scenarioLabel: 'Fallbeispiel (t ≈ 40–90 ms) · Bremskurve statt hektischem Ausweichen',
      scenarioText:
        'Die Prediction erkennt, dass die Nebenspur belegt ist. Der Planer berechnet deshalb eine sanfte, aber sichere Verzögerungstrajektorie in der eigenen Spur mit ausreichend Sicherheitsabstand.'
    },
    act: {
      title: '3. Act – Präzise Ausführen',
      analogy: 'Wie Hände am Lenkrad und Füße auf Gas- und Bremspedal.',
      hardware:
        'Elektrische Servolenkung (teils Steer-by-Wire = Lenken per Signal statt nur Stange), elektronische Bremse und Antrieb – ab Level 3 doppelt abgesichert (Fail-Operational).',
      software:
        'Regelungsalgorithmen (Control, z. B. klassische Regler wie PID oder vorausschauende wie MPC) übersetzen die geplante Fahrkurve hundertmal pro Sekunde in exakte Lenk-, Brems- und Gasbefehle.',
      scenarioLabel: 'Fallbeispiel (t ≈ 90–120 ms) · Geschlossene Regelschleife',
      scenarioText:
        'Der Regler baut kontrolliert Bremsdruck auf und hält das Fahrzeug mittig in der Spur. Im nächsten Takt prüft „Sense“ sofort den neuen Abstand – die Schleife beginnt von vorn.'
    }
  };

  const HANDOVER_STEPS = [
    {
      time: 't = 0 s',
      short: 'L3 aktiv im Stau',
      badge: 'ODD erfüllt · System führt',
      badgeClass: 'badge--done',
      title: 'Schritt 1: Reguläre Level-3-Fahrt im Autobahnstau',
      description:
        'Das Fahrzeug bewegt sich mit 45 km/h im Stau auf einer baulich getrennten Autobahn. Sensoren, HD-Karte und Rechner arbeiten innerhalb der ODD. Du darfst den Blick von der Straße abwenden (Eyes-off). Im Cockpit signalisieren klare Licht- und Display-Anzeigen (Mode Awareness), dass das System aktiv führt.',
      showBranch: false
    },
    {
      time: 't = +2 s (Start)',
      short: 'ODD-Ende erkannt',
      badge: 'Vorausblickende Planung',
      badgeClass: 'badge--active',
      title: 'Schritt 2: System erkennt vorausliegende ODD-Grenze',
      description:
        'Kombiniert aus HD-Karte, Frontkamera und LiDAR erkennt das Fahrzeug rechtzeitig voraus eine Baustelle mit gelben Behelfsmarkierungen (oder das Ende der Autobahn). Die Übernahmeaufforderung (Transition Demand) startet – und wird im Datenspeicher (DSSAD, „Black Box“) protokolliert.',
      showBranch: false
    },
    {
      time: 'bis +4 s Eskalation',
      short: 'Übernahmeaufforderung',
      badge: 'Transition Demand (R157)',
      badgeClass: 'badge--warning',
      title: 'Schritt 3: Mehrstufige Übernahmeaufforderung (mind. 10 s vor MRM)',
      description:
        'Nach UNECE R157 eskaliert die Aufforderung spätestens 4 Sekunden nach dem Start: Erst klare Hinweise im Display, Head-up-Display und per Lenkrad-LEDs plus Ton; reagiert niemand, folgen dringlichere Töne und haptische Impulse (z. B. kurzer Bremsruck). Das Auto führt dabei noch mindestens 10 Sekunden sicher weiter.',
      showBranch: false
    },
    {
      time: 'ab +10 s nach Start',
      short: 'Übernahme oder MRM',
      badge: 'Sicherheits-Entscheidung',
      badgeClass: 'badge--warning',
      title: 'Schritt 4: Zwei klar definierte Pfade',
      description:
        'Erst frühestens 10 Sekunden nach Beginn der Übernahmeaufforderung darf das MRM anlaufen (UNECE R157 § 5.4.4.1). Je nach Reaktion greift einer von zwei abgesicherten Abläufen – ebenfalls lückenlos im DSSAD protokolliert:',
      showBranch: true
    }
  ];

  function initSAEExplorer() {
    const tabs = Array.from(document.querySelectorAll('.sae-tab'));
    const detail = document.getElementById('sae-detail-panel');
    if (!tabs.length || !detail) return;

    let currentLevel = 2;

    function renderLevel(levelIndex, shouldFocus = false) {
      const data = SAE_LEVELS[levelIndex];
      if (!data) return;
      currentLevel = levelIndex;

      tabs.forEach((tab) => {
        const isSelected = Number(tab.dataset.saeLevel) === levelIndex;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected && shouldFocus) {
          tab.focus();
        }
      });

      const isADS = data.level >= 3;

      detail.innerHTML = `
        <div class="sae-detail__head">
          <div>
            <span class="badge ${isADS ? 'badge--active' : 'badge--planned'}">${data.category}</span>
            <h3 class="sae-detail__title">${data.title}</h3>
          </div>
          <span class="badge ${isADS ? 'badge--done' : 'badge--warning'}">
            ${isADS ? 'System überwacht Umfeld' : 'Mensch überwacht Umfeld'}
          </span>
        </div>

        <p class="sae-detail__summary">${data.summary}</p>

        <div class="sae-driver-state" aria-label="Anforderungen an die fahrende Person">
          ${data.chips
            .map(
              (chip) =>
                `<span class="state-chip state-chip--${chip.state}">${chip.label}</span>`
            )
            .join('')}
        </div>

        <div class="sae-matrix">
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Fahrzeugführung (Längs / Quer)</div>
            <div class="sae-matrix__value">${data.control}</div>
          </div>
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Umfeldüberwachung (OEDR)</div>
            <div class="sae-matrix__value">${data.monitoring}</div>
          </div>
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Rückfallebene &amp; Redundanz</div>
            <div class="sae-matrix__value">${data.fallback}</div>
          </div>
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Einsatzbereich (ODD)</div>
            <div class="sae-matrix__value">${data.odd}</div>
          </div>
        </div>

        <div class="sae-bmw-note">
          <strong>Praxisbeispiel BMW &amp; Branche:</strong> ${data.bmwExample}
        </div>
      `;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        renderLevel(Number(tab.dataset.saeLevel));
      });

      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderLevel((currentLevel + 1) % SAE_LEVELS.length, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderLevel(
            (currentLevel - 1 + SAE_LEVELS.length) % SAE_LEVELS.length,
            true
          );
        } else if (e.key === 'Home') {
          e.preventDefault();
          renderLevel(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          renderLevel(SAE_LEVELS.length - 1, true);
        }
      });
    });

    renderLevel(2);
  }

  function initQuickCheck() {
    const buttons = Array.from(document.querySelectorAll('[data-qc-answer]'));
    const feedback = document.getElementById('qc-sae-feedback');
    if (!buttons.length || !feedback) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.qcAnswer;
        const isCorrect = answer === 'l2';

        buttons.forEach((b) => b.classList.remove('btn--primary'));
        btn.classList.add('btn--primary');

        feedback.className = `quick-check__feedback is-visible ${
          isCorrect ? 'quick-check__feedback--ok' : 'quick-check__feedback--no'
        }`;

        if (isCorrect) {
          feedback.innerHTML =
            '<strong>Genau richtig (SAE Level 2 / L2+)!</strong> Auch wenn die Hände vom Lenkrad genommen werden dürfen, überwacht eine Kamera die Aufmerksamkeit: Der Mensch bleibt dauerhaft für das Verkehrsgeschehen verantwortlich. Erst bei Level 3 übernimmt das System diese Verantwortung.';
        } else {
          feedback.innerHTML =
            '<strong>Achtung – typische Stolperfalle!</strong> „Hände weg vom Lenkrad“ allein macht noch kein Level-3-System. Solange die fahrende Person die Straße dauerhaft beobachten und sofort eingreifen muss (Eyes-on), handelt es sich nach SAE J3016 um <strong>Level 2 (oft L2+ genannt)</strong>.';
        }
      });
    });
  }

  function initPipelineExplorer() {
    const buttons = Array.from(document.querySelectorAll('.pipeline-btn'));
    const svgNodes = Array.from(document.querySelectorAll('.pipeline-svg-node'));
    const panel = document.getElementById('pipeline-detail-panel');
    if (!buttons.length || !panel) return;

    function renderStage(key) {
      const stage = PIPELINE_STAGES[key];
      if (!stage) return;

      buttons.forEach((btn) => {
        btn.setAttribute(
          'aria-pressed',
          btn.dataset.stage === key ? 'true' : 'false'
        );
      });

      svgNodes.forEach((node) => {
        const isActive = node.dataset.stage === key;
        const rect = node.querySelector('rect');
        const titleText = node.querySelector('.svg-node-title');
        const subText = node.querySelector('.svg-node-sub');
        if (rect) {
          rect.setAttribute('fill', isActive ? '#0B2545' : '#FFFFFF');
          rect.setAttribute('stroke', isActive ? '#0B2545' : '#1C69D4');
          rect.setAttribute('stroke-width', isActive ? '2.5' : '1.5');
        }
        if (titleText) {
          titleText.setAttribute('fill', isActive ? '#FFFFFF' : '#0B2545');
        }
        if (subText) {
          subText.setAttribute('fill', isActive ? '#BFDBFE' : '#52627A');
        }
      });

      panel.innerHTML = `
        <h3 style="margin-top:0">${stage.title}</h3>
        <div class="pipeline-panel__cols">
          <div class="pipeline-panel__col">
            <h4>Mensch-Analogie</h4>
            <p>${stage.analogy}</p>
          </div>
          <div class="pipeline-panel__col">
            <h4>Hardware (Module 2–3)</h4>
            <p>${stage.hardware}</p>
          </div>
          <div class="pipeline-panel__col">
            <h4>Software (Modul 4)</h4>
            <p>${stage.software}</p>
          </div>
        </div>
        <div class="pipeline-scenario-bar">
          <strong>${stage.scenarioLabel}</strong>
          ${stage.scenarioText}
        </div>
      `;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => renderStage(btn.dataset.stage));
    });

    svgNodes.forEach((node) => {
      node.addEventListener('click', () => renderStage(node.dataset.stage));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          renderStage(node.dataset.stage);
        }
      });
    });

    renderStage('sense');
  }

  function initODDSimulator() {
    const toggles = Array.from(document.querySelectorAll('.odd-toggle'));
    const resultBox = document.getElementById('odd-sim-result');
    const cockpitPill = document.getElementById('odd-cockpit-pill');
    const cockpitSpeed = document.getElementById('odd-cockpit-speed');
    const sceneSvg = document.getElementById('odd-scene-svg');
    if (!toggles.length || !resultBox) return;

    const simState = {
      road: 'autobahn',
      speed: '50',
      traffic: 'stau',
      weather: 'klar'
    };

    function renderScene(isInsideODD) {
      if (!sceneSvg) return;
      const isHighway = simState.road === 'autobahn';
      const hasTraffic = simState.traffic === 'stau';
      const hasFog = simState.weather === 'nebel';
      const coneFill = isInsideODD
        ? 'rgba(21, 128, 61, 0.14)'
        : 'rgba(185, 28, 28, 0.12)';
      const coneStroke = isInsideODD ? '#15803D' : '#B91C1C';

      sceneSvg.innerHTML = `
        <rect x="0" y="0" width="660" height="168" rx="8" fill="${hasFog ? '#E2E8F0' : '#F8FAFC'}" />

        ${
          isHighway
            ? `
              <!-- Autobahn mit baulicher Trennung (Leitplanke oben) -->
              <rect x="0" y="28" width="660" height="112" fill="#E9EEF5" />
              <rect x="0" y="24" width="660" height="7" fill="#64748B" />
              <line x1="0" y1="84" x2="660" y2="84" stroke="#94A3B8" stroke-width="2" stroke-dasharray="14 12" />
              <line x1="0" y1="140" x2="660" y2="140" stroke="#94A3B8" stroke-width="2" />
              <text x="16" y="18" font-family="JetBrains Mono, monospace" font-size="10" fill="#475569">
                AUTOBAHN · BAULICH GETRENNT
              </text>
            `
            : `
              <!-- Stadtstraße mit Gebäuden & Zebrastreifen -->
              <rect x="18" y="6" width="76" height="22" rx="3" fill="#CBD5E1" />
              <rect x="112" y="6" width="92" height="22" rx="3" fill="#CBD5E1" />
              <rect x="470" y="6" width="110" height="22" rx="3" fill="#CBD5E1" />
              <rect x="0" y="34" width="660" height="104" fill="#E9EEF5" />
              <!-- Zebrastreifen -->
              <g fill="#FFFFFF" opacity="0.9">
                <rect x="415" y="42" width="26" height="10" rx="2" />
                <rect x="415" y="60" width="26" height="10" rx="2" />
                <rect x="415" y="78" width="26" height="10" rx="2" />
                <rect x="415" y="96" width="26" height="10" rx="2" />
                <rect x="415" y="114" width="26" height="10" rx="2" />
              </g>
              <circle cx="428" cy="24" r="6" fill="#B91C1C" />
              <text x="16" y="156" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#B91C1C">
                STADTSTRASSE · KREUZUNG / FUSSGÄNGER
              </text>
            `
        }

        <!-- Sensor-Kegel -->
        <path d="M 196 112 L ${hasFog ? '330' : '460'} 70 L ${hasFog ? '330' : '460'} 150 Z" fill="${coneFill}" stroke="${coneStroke}" stroke-width="1.3" />

        <!-- Ego-Fahrzeug -->
        <g transform="translate(104, 94)">
          <rect x="0" y="0" width="92" height="36" rx="10" fill="#0B2545" />
          <rect x="24" y="5" width="44" height="26" rx="5" fill="${isInsideODD ? '#15803D' : '#1C69D4'}" />
          <text x="46" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">
            EGO
          </text>
        </g>

        ${
          hasTraffic
            ? `
              <!-- Vorausfahrende Kolonne (Stau) -->
              <g transform="translate(320, 94)">
                <rect x="0" y="0" width="84" height="36" rx="9" fill="#FFFFFF" stroke="#475569" stroke-width="1.8" />
                <text x="42" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#334155">
                  VORDERMANN
                </text>
              </g>
              <g transform="translate(476, 94)">
                <rect x="0" y="0" width="84" height="36" rx="9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5" />
              </g>
            `
            : `
              <text x="390" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#64748B">
                FREIE FAHRBAHN · KEINE STAUKOLONNE
              </text>
            `
        }

        ${
          hasFog
            ? `
              <!-- Nebelschleier -->
              <rect x="260" y="24" width="400" height="122" fill="rgba(226, 232, 240, 0.72)" />
              <text x="470" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#B91C1C">
                DICHTER NEBEL · SICHTWEITE STARK REDUZIERT
              </text>
            `
            : ''
        }
      `;
    }

    function evaluate() {
      const violations = [];
      if (simState.road !== 'autobahn') {
        violations.push(
          'Straßentyp: Eine Stadtstraße mit Kreuzungen, Fußgängern und Radfahrern liegt außerhalb der Autobahn-ODD.'
        );
      }
      if (simState.speed !== '50') {
        violations.push(
          'Geschwindigkeit: 110 km/h überschreitet das zulässige ODD-Limit (≤ 60 km/h) eines L3-Stauassistenten.'
        );
      }
      if (simState.traffic !== 'stau') {
        violations.push(
          'Verkehrssituation: Ein Stauassistent benötigt ein vorausfahrendes Fahrzeug bzw. zähfließenden Kolonnenverkehr.'
        );
      }
      if (simState.weather !== 'klar') {
        violations.push(
          'Sichtbedingungen: Dichter Nebel schränkt Kamera- und LiDAR-Sichtweite stark ein – das System kann keine sichere Umfeldüberwachung garantieren.'
        );
      }

      const isInsideODD = violations.length === 0;
      renderScene(isInsideODD);

      if (cockpitPill) {
        cockpitPill.className = `odd-cockpit-pill ${
          isInsideODD ? 'odd-cockpit-pill--ok' : 'odd-cockpit-pill--blocked'
        }`;
        cockpitPill.textContent = isInsideODD
          ? 'HMI MODE: L3 AKTIV · EYES-OFF ZULÄSSIG'
          : 'HMI MODE: L3 NICHT VERFÜGBAR · FAHRER VERANTWORTLICH';
      }

      if (cockpitSpeed) {
        cockpitSpeed.textContent = `Tempo: ${simState.speed} km/h`;
      }

      resultBox.className = `odd-result ${
        isInsideODD ? 'odd-result--ok' : 'odd-result--blocked'
      }`;

      if (isInsideODD) {
        resultBox.innerHTML = `
          <div class="odd-result__status">Innerhalb der ODD · Level 3 aktivierbar</div>
          <h3 class="odd-result__title">Alle Bedingungen für den L3-Stauassistenten sind erfüllt</h3>
          <ul class="odd-result__reasons">
            <li>Baulich getrennte Autobahn ohne Gegenverkehr oder Querverkehr.</li>
            <li>Geschwindigkeit ≤ 60 km/h im zähfließenden Stau mit klarem Umfeldmodell.</li>
            <li>Das System übernimmt Fahraufgabe &amp; Umfeldüberwachung (Eyes-off zulässig).</li>
          </ul>
        `;
      } else {
        resultBox.innerHTML = `
          <div class="odd-result__status">Außerhalb der ODD · Level 3 nicht verfügbar / Übernahme nötig</div>
          <h3 class="odd-result__title">Mindestens eine ODD-Grenze ist verletzt</h3>
          <ul class="odd-result__reasons">
            ${violations.map((v) => `<li>${v}</li>`).join('')}
          </ul>
        `;
      }
    }

    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.oddGroup;
        const val = btn.dataset.oddValue;
        simState[group] = val;

        toggles
          .filter((t) => t.dataset.oddGroup === group)
          .forEach((t) =>
            t.setAttribute('aria-pressed', t === btn ? 'true' : 'false')
          );

        evaluate();
      });
    });

    evaluate();
  }

  function initHandoverTimeline() {
    const stepButtons = Array.from(
      document.querySelectorAll('.timeline-step-btn')
    );
    const detailPanel = document.getElementById('handover-detail-panel');
    if (!stepButtons.length || !detailPanel) return;

    function renderStep(idx) {
      const step = HANDOVER_STEPS[idx];
      if (!step) return;

      stepButtons.forEach((btn) => {
        btn.setAttribute(
          'aria-pressed',
          Number(btn.dataset.timelineStep) === idx ? 'true' : 'false'
        );
      });

      const branchHtml = step.showBranch
        ? `
          <div class="timeline-branch">
            <div class="timeline-branch__card timeline-branch__card--human">
              <strong>Pfad A · Fahrer übernimmt rechtzeitig</strong><br />
              Hände ans Lenkrad oder Pedalbetätigung → Das System übergibt sauber
              die Kontrolle. Die Verantwortung liegt wieder vollständig beim Menschen.
            </div>
            <div class="timeline-branch__card timeline-branch__card--mrm">
              <strong>Pfad B · Keine Reaktion → Minimal Risk Maneuver (MRM)</strong><br />
              Das Fahrzeug schaltet sich <em>nicht</em> einfach ab, sondern aktiviert
              den Warnblinker und bremst kontrolliert in der Spur (oder auf dem
              Standstreifen) bis zum sicheren Stillstand ab.
            </div>
          </div>
        `
        : '';

      detailPanel.innerHTML = `
        <div class="timeline-detail__head">
          <h4>${step.title}</h4>
          <span class="badge ${step.badgeClass}">${step.badge}</span>
        </div>
        <p>${step.description}</p>
        ${branchHtml}
      `;
    }

    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderStep(Number(btn.dataset.timelineStep));
      });
    });

    renderStep(0);
  }

  function initModuleQuiz() {
    if (!window.ADASQuiz) return;

    window.ADASQuiz.mount('#modul-01-quiz', {
      moduleId: 'modul-01',
      passThreshold: 0.8,
      questions: [
        {
          id: 'm1-q1',
          category: 'Lernziel 1 · Verantwortungswechsel',
          reviewAnchor: '#lektion-1',
          reviewLabel: 'Lektion 1.1 ansehen',
          prompt:
            'Zwischen welchen beiden SAE-Stufen wechselt die Verantwortung für die permanente Umfeldüberwachung erstmals vom Menschen auf das Fahrzeugsystem?',
          correctIndex: 1,
          options: [
            {
              text: 'Zwischen Level 1 und Level 2, weil dort erstmals Lenkung und Tempo kombiniert werden.',
              feedback:
                'Bei Level 2 übernimmt das System zwar Längs- und Querführung gleichzeitig, aber der Mensch bleibt vollständig für die Umfeldüberwachung verantwortlich.'
            },
            {
              text: 'Zwischen Level 2 und Level 3, weil ab Level 3 das System innerhalb seiner ODD das Umfeld überwacht.',
              feedback:
                'Ab SAE Level 3 findet der entscheidende Sprung von der Fahrerassistenz (ADAS) zum automatisierten Fahren (ADS) statt: Das System überwacht innerhalb der ODD selbst das Verkehrsgeschehen.'
            },
            {
              text: 'Zwischen Level 3 und Level 4, weil erst ab Level 4 Sensoren wie Radar und Kamera genutzt werden.',
              feedback:
                'Sensoren kommen bereits ab Level 0 zum Einsatz, und die Umfeldüberwachung wechselt schon bei Level 3 auf das System. Ab Level 4 entfällt zusätzlich der menschliche Fallback.'
            },
            {
              text: 'Zwischen Level 0 und Level 1, sobald ein Tempomat mit Abstandsregelung aktiv ist.',
              feedback:
                'Level 1 ist reine Fahrerassistenz auf einer Achse – die volle Überwachungs- und Eingriffspflicht liegt weiterhin beim Menschen.'
            }
          ]
        },
        {
          id: 'm1-q2',
          category: 'Lernziel 2 · Praxisbeispiel BMW',
          reviewAnchor: '#lektion-2',
          reviewLabel: 'Lektion 1.2 ansehen',
          prompt:
            'Ein modernes Autobahn-Assistenzsystem (z. B. BMW Autobahnassistent) hält auf geeigneten Autobahnen bis 130 km/h Spur und Abstand und erlaubt dauerhaftes „Hands-off“. Eine Innenraumkamera prüft jedoch ständig, ob du aufmerksam auf die Straße schaust. Welcher SAE-Stufe entspricht dieses System?',
          correctIndex: 0,
          options: [
            {
              text: 'SAE Level 2 (oft als Level 2+ bezeichnet)',
              feedback:
                'Richtig! Entscheidend ist nicht, ob die Hände am Lenkrad liegen, sondern wer die Umfeldüberwachung trägt. Solange „Eyes-on“ gilt und du jederzeit sofort eingreifen musst, ist es SAE Level 2.'
            },
            {
              text: 'SAE Level 3, weil die Hände nicht mehr am Lenkrad liegen müssen',
              feedback:
                'Ein klassischer Irrtum: „Hands-off“ allein bedeutet noch kein Level 3. Erst wenn das System auch „Eyes-off“ erlaubt und die Verantwortung für die Umfeldüberwachung übernimmt, liegt Level 3 vor.'
            },
            {
              text: 'SAE Level 4, da es bis 130 km/h selbstständig fahren kann',
              feedback:
                'Die Höchstgeschwindigkeit bestimmt nicht das SAE-Level. Bei Level 4 dürfte die fahrende Person sogar schlafen – ohne dauerhafte Aufmerksamkeitsüberwachung.'
            },
            {
              text: 'SAE Level 1, da es nur auf der Autobahn funktioniert',
              feedback:
                'Da das System sowohl Längs- (Tempo/Abstand) als auch Querführung (Spur) gleichzeitig übernimmt, geht es über Level 1 hinaus.'
            }
          ]
        },
        {
          id: 'm1-q3',
          category: 'Lernziel 3 · System-Pipeline',
          reviewAnchor: '#lektion-3',
          reviewLabel: 'Lektion 1.3 ansehen',
          prompt:
            'Ein vorausfahrender Lkw schert plötzlich auf deine Spur aus. Welche Phase der Sense–Plan–Act-Pipeline berechnet daraufhin eine sichere, komfortable Brems- und Ausweichkurve?',
          correctIndex: 2,
          options: [
            {
              text: 'Sense – hier werden die elektrischen Bremsaktoren direkt angesteuert.',
              feedback:
                'Sense ist für Wahrnehmung, Sensorfusion und Lokalisierung zuständig – nicht für das Planen von Manövern oder Ansteuern der Bremsen.'
            },
            {
              text: 'Act – hier werden die Rohdaten der Kameras in 3D-Objekte umgewandelt.',
              feedback:
                'Act setzt die bereits geplante Trajektorie über Lenkung, Bremse und Antrieb um. Die Objekterkennung gehört zu Sense.'
            },
            {
              text: 'Plan – hier werden Bewegungen vorhergesagt und eine kollisionsfreie Soll-Trajektorie berechnet.',
              feedback:
                'Genau! In der Plan-Phase verarbeitet der Rechner das Umfeldmodell aus Sense, prognostiziert das Verhalten des Lkw (Prediction) und plant die passende Fahr- und Bremskurve.'
            },
            {
              text: 'ODD – sie steuert als eigener Chip die Bremsscheiben.',
              feedback:
                'ODD ist keine Hardware-Komponente, sondern beschreibt den zulässigen Betriebsbereich (Operational Design Domain) eines Systems.'
            }
          ]
        },
        {
          id: 'm1-q4',
          category: 'Lernziel 4 · ODD-Verständnis',
          reviewAnchor: '#lektion-4',
          reviewLabel: 'Lektion 1.4 ansehen',
          prompt:
            'Was beschreibt der Fachbegriff „ODD“ (Operational Design Domain) im autonomen Fahren am treffendsten?',
          correctIndex: 1,
          options: [
            {
              text: 'Die maximale Rechenleistung eines Hochleistungsrechners im Kofferraum.',
              feedback:
                'Rechenleistung gehört zur Compute-Hardware (Modul 3), nicht zur Definition der ODD.'
            },
            {
              text: 'Die exakt definierten Einsatzbedingungen (z. B. Straßentyp, Tempo, Wetter, Sicht), unter denen das System sicher arbeiten darf.',
              feedback:
                'Korrekt! Jedes Level-3- und Level-4-System wird für eine genau festgelegte ODD entwickelt, getestet und zugelassen.'
            },
            {
              text: 'Die gesetzliche Höchstgeschwindigkeit für alle Elektrofahrzeuge in Europa.',
              feedback:
                'Die ODD gilt antriebsunabhängig für automatisierte Fahrfunktionen und umfasst neben Tempo auch Straße, Wetter, Licht und Infrastruktur.'
            },
            {
              text: 'Den Sicherheitsabstand, den ein Ultraschallsensor beim Einparken einhält.',
              feedback:
                'Das ist lediglich eine einzelne Funktionsregel beim Parken, nicht die Operational Design Domain des Gesamtsystems.'
            }
          ]
        },
        {
          id: 'm1-q5',
          category: 'Lernziel 4 · Übergabe & Rückfallebene',
          reviewAnchor: '#lektion-4',
          reviewLabel: 'Lektion 1.4 ansehen',
          prompt:
            'Ein Fahrzeug fährt im SAE-Level-3-Modus (z. B. im Autobahnstau) und nähert sich einer unübersichtlichen Baustelle (Ende der ODD). Das System fordert die fahrende Person rechtzeitig zur Übernahme auf – diese reagiert jedoch nicht. Wie muss ein sicheres Level-3-System reagieren?',
          correctIndex: 3,
          options: [
            {
              text: 'Es schaltet sich sofort kommentarlos ab und lässt das Fahrzeug ungebremst weiterrollen.',
              feedback:
                'Das wäre lebensgefährlich und widerspricht der Zulassung (z. B. UNECE R157). Sofortiges Abschalten gibt es nur bei einfachen L1/L2-Systemen mit ständig aufmerksamem Fahrer.'
            },
            {
              text: 'Es fährt einfach im Level-3-Modus ungebremst durch die Baustelle weiter.',
              feedback:
                'Außerhalb seiner ODD darf ein automatisiertes System nicht einfach regulär weiterfahren, da es für diese Bedingungen nicht abgesichert ist.'
            },
            {
              text: 'Es beschleunigt auf 130 km/h, um die Baustelle möglichst schnell hinter sich zu lassen.',
              feedback:
                'Erhöhen der Geschwindigkeit in einer nicht abgesicherten Situation vergrößert das Risiko drastisch.'
            },
            {
              text: 'Es leitet eigenständig ein Minimal Risk Maneuver (MRM) ein und bringt das Fahrzeug kontrolliert in einen sicheren Zustand (z. B. Stillstand mit Warnblinker).',
              feedback:
                'Exakt! Wenn die Übernahmeaufforderung unbeantwortet bleibt, überführt das Fahrzeug sich selbstständig per Minimal Risk Maneuver (MRM) in einen risikominimalen Zustand.'
            }
          ]
        },
        {
          id: 'm1-q6',
          category: 'Lernziel 2 · Level 2 vs. Level 2+',
          reviewAnchor: '#l2-vs-l2plus',
          reviewLabel: 'Vergleich L2 vs. L2+ ansehen',
          prompt:
            'Was unterscheidet ein „Level-2+“-System (z. B. mit freihändigem Fahren und Spurwechsel per Blickbestätigung) rechtlich und nach der Norm SAE J3016 von einem klassischen Level-2-System?',
          correctIndex: 2,
          options: [
            {
              text: 'Level 2+ ist eine eigene offizielle SAE-Stufe zwischen Level 2 und Level 3, bei der das Auto die Haftung übernimmt.',
              feedback:
                'Nein – „Level 2+“ ist ein Branchen- und Marketingbegriff, aber keine eigene offizielle Stufe in der Norm SAE J3016. Die Haftung bleibt beim Menschen.'
            },
            {
              text: 'Bei Level 2+ darfst du auf der Autobahn dauerhaft Filme schauen, weil es wie Level 3 funktioniert.',
              feedback:
                'Falsch: „Eyes-off“ (den Blick von der Straße abwenden) ist erst ab echtem Level 3 erlaubt. Bei Level 2+ überwacht eine Kamera dauerhaft deine Aufmerksamkeit.'
            },
            {
              text: 'Rechtlich ist beides SAE Level 2 – Level 2+ bietet aber deutlich mehr Komfort (z. B. Hands-off mit Blicküberwachung, HD-Karte, assistierter Spurwechsel).',
              feedback:
                'Genau! Merkregel: „L2+ = mehr Komfort für die Hände, null weniger Verantwortung für die Augen.“ Beides bleibt Fahrerassistenz (ADAS) unter deiner Aufsicht.'
            },
            {
              text: 'Level 2+ funktioniert im Gegensatz zu Level 2 ausschließlich beim Einparken im Parkhaus.',
              feedback:
                'Level 2+ bezeichnet vor allem fortschrittliche Assistenz auf Langstrecken (z. B. Autobahnen), teils ergänzt um Funktionen im Stadtverkehr – nicht bloß Parken.'
            }
          ]
        }
      ]
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSAEExplorer();
    initQuickCheck();
    initPipelineExplorer();
    initODDSimulator();
    initHandoverTimeline();
    initModuleQuiz();
  });
})();
