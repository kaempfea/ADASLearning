/**
 * ADASLearning – Interaktive Widgets & Wissenscheck für Modul 01
 * (SAE J3016 Explorer, Quick-Check, Sense-Plan-Act Explorer, ODD Simulator, Quiz)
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
        'Du führst das Fahrzeug vollständig selbst. Systeme können warnen oder in akuten Notsituationen kurzfristig eingreifen, übernehmen aber keine dauerhafte Lenk- oder Geschwindigkeitsregelung.',
      chips: [
        { label: 'Hands-on (Pflicht)', state: 'on' },
        { label: 'Eyes-on (Pflicht)', state: 'on' },
        { label: 'Mind-on (Pflicht)', state: 'on' }
      ],
      control: 'Mensch (Längs- & Querführung)',
      monitoring: 'Mensch (permanent)',
      fallback: 'Mensch',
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
      fallback: 'Mensch (sofort)',
      odd: 'Begrenzt (z. B. Autobahn/Landstraße)',
      bmwExample:
        'Active Cruise Control (ACC) mit Stop&Go-Funktion: Hält Abstand und Geschwindigkeit automatisch, während du selbst lenkst.'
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
        { label: 'Hands-on (oder L2+ Hands-off)', state: 'on' },
        { label: 'Eyes-on (zwingend!)', state: 'on' },
        { label: 'Mind-on (zwingend!)', state: 'on' }
      ],
      control: 'System (Längs UND Quer)',
      monitoring: 'Mensch (permanent!)',
      fallback: 'Mensch (jederzeit sofort)',
      odd: 'Definierte Straßen (z. B. markierte Autobahn)',
      bmwExample:
        'BMW Driving Assistant Professional inkl. Autobahnassistent (Hands-off bis 130 km/h + Blickbestätigung beim Spurwechsel): Komfortables Level 2/L2+, überwacht per Aufmerksamkeitskamera – der Fahrer bleibt verantwortlich.'
    },
    {
      level: 3,
      code: 'L3',
      short: 'Bedingungsaut.',
      category: 'Automatisiertes Fahren (ADS)',
      title: 'Level 3 – Bedingungsautomatisierung (Der Verantwortungswechsel)',
      summary:
        'Innerhalb einer klar definierten ODD übernimmt das Fahrzeug erstmals auch die Umfeldüberwachung. Du darfst den Blick abwenden (z. B. lesen), musst aber nach einer Vorwarnung innerhalb von Sekunden übernehmen.',
      chips: [
        { label: 'Hands-off (in ODD)', state: 'off' },
        { label: 'Eyes-off (in ODD)', state: 'off' },
        { label: 'Übernahmebereit (Fallback)', state: 'on' }
      ],
      control: 'System (vollständig in ODD)',
      monitoring: 'System (innerhalb der ODD)',
      fallback: 'Mensch nach rechtzeitiger Aufforderung (sonst MRM)',
      odd: 'Streng begrenzt (z. B. Stau auf Autobahn ≤ 60 km/h)',
      bmwExample:
        'BMW Personal Pilot L3 (z. B. im 7er, Zulassung nach UNECE R157): Fährt im Stau auf baulich getrennten Autobahnen bis 60 km/h hochautomatisiert – mit 3D-LiDAR, Radar, Kameras, HD-Karte und redundanter Architektur.'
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
      fallback: 'System (führt selbstständig MRM aus)',
      odd: 'Definierte Zonen (z. B. Stadtgebiet, Parkhaus, Shuttle-Route)',
      bmwExample:
        'Beispiele aus Industrie & Forschung: Automated Valet Parking in ausgerüsteten Parkhäusern oder Robotaxis/Shuttles in abgegrenzten Stadtzonen (Geofencing).'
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
      fallback: 'System',
      odd: 'Unbegrenzt (alle Straßen, jedes Wetter)',
      bmwExample:
        'Heute weltweit noch Gegenstand von Forschung und Visionen – im Serienbetrieb liegt der industrielle Fokus auf robusten Level-2+-, Level-3- und zielgerichteten Level-4-Systemen.'
    }
  ];

  const PIPELINE_STAGES = {
    sense: {
      title: '1. Sense – Wahrnehmen & Verstehen',
      analogy: 'Wie Augen, Ohren und Gleichgewichtssinn eines Menschen.',
      hardware:
        'Kameras, 77-GHz-Radar, 3D-LiDAR, Ultraschall sowie GNSS/IMU liefern kontinuierlich Rohdaten über Umgebung und Eigenbewegung.',
      software:
        'Perception-Netze erkennen Fahrzeuge, Spuren und Schilder; Sensorfusion kombiniert alle Quellen zu einem stabilen 360°-Umfeldmodell; Lokalisierung bestimmt die genaue Spurposition.'
    },
    plan: {
      title: '2. Plan – Vorhersagen & Entscheiden',
      analogy: 'Wie das Gehirn, das vorausschaut und Fahrmanöver plant.',
      hardware:
        'Hochleistungsrechner (Central Compute / SoC mit CPU & KI-Beschleunigern) verarbeiten die Umfeldmodelle in Millisekunden unter Echtzeitbedingungen.',
      software:
        'Prediction schätzt das Verhalten anderer Verkehrsteilnehmer ab; Verhaltens- und Trajektorienplanung berechnen eine kollisionsfreie, komfortable und gesetzeskonforme Fahrbahnkurve.'
    },
    act: {
      title: '3. Act – Präzise Ausführen',
      analogy: 'Wie Hände am Lenkrad und Füße auf Gas- und Bremspedal.',
      hardware:
        'Elektrische Servolenkung (Steer-by-Wire), elektronisches Bremssystem und Antriebssteuerung – bei SAE Level 3+ redundant abgesichert (Fail-Operational).',
      software:
        'Regelungsalgorithmen (Control, z. B. PID oder MPC) übersetzen die geplante Soll-Trajektorie hundertmal pro Sekunde in exakte Lenkwinkel-, Brems- und Beschleunigungsbefehle.'
    }
  };

  function initSAEExplorer() {
    const tabs = Array.from(document.querySelectorAll('.sae-tab'));
    const detail = document.getElementById('sae-detail-panel');
    if (!tabs.length || !detail) return;

    function renderLevel(levelIndex) {
      const data = SAE_LEVELS[levelIndex];
      if (!data) return;

      tabs.forEach((tab) => {
        const isSelected = Number(tab.dataset.saeLevel) === levelIndex;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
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
            <div class="sae-matrix__label">Rückfallebene (Fallback)</div>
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
    });

    // Mit Level 2 starten, da dort der Übergang zu Level 3 besonders spannend ist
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
      `;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => renderStage(btn.dataset.stage));
    });

    renderStage('sense');
  }

  function initODDSimulator() {
    const toggles = Array.from(document.querySelectorAll('.odd-toggle'));
    const resultBox = document.getElementById('odd-sim-result');
    if (!toggles.length || !resultBox) return;

    const simState = {
      road: 'autobahn',
      speed: '50',
      traffic: 'stau',
      weather: 'klar'
    };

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
            <li>Das System kann die Fahraufgabe und Umfeldüberwachung übernehmen (Eyes-off zulässig).</li>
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

  function initModuleQuiz() {
    if (!window.ADASQuiz) return;

    window.ADASQuiz.mount('#modul-01-quiz', {
      moduleId: 'modul-01',
      passThreshold: 0.8,
      questions: [
        {
          id: 'm1-q1',
          category: 'Lernziel 1 · Verantwortungswechsel',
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
        }
      ]
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSAEExplorer();
    initQuickCheck();
    initPipelineExplorer();
    initODDSimulator();
    initModuleQuiz();
  });
})();
