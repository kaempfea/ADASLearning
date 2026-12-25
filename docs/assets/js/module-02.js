/**
 * ADASLearning – Interaktive Widgets & Wissenscheck für Modul 02
 * (Umfeldsensorik & Hardware-Basis: Sensor-Explorer, Quick-Check,
 *  Wetter-Simulator, 360°-Sensor-Layer-Toggle, 6-Fragen-Quiz mit Review)
 */
(function () {
  const SENSORS = {
    camera: {
      code: 'Kamera',
      badge: 'Passiv optisch · Mono / Stereo / Surround',
      title: 'Kamerasysteme – die „Augen“ des Autos',
      analogy: 'Wie deine eigenen Augen: erkennt Farben, Texte und Gesichter – sieht aber schlecht bei Blendung oder Nebel. Mono (1 Linse) schätzt Tiefe; Stereo (2 Linsen) misst Tiefe über den Versatz wie zwei Augen.',
      principle:
        'Misst passiv das vorhandene Licht über CMOS-Bildsensoren mit HDR (High Dynamic Range – hoher Kontrastumfang für Tunnelausfahrten und Gegenlicht).',
      range: 'ca. 30–250 m (je nach Linse: Weitwinkel bis Tele)',
      strengths: [
        'Erkennt Farben (Ampeln, Bremslichter) und Texte (Verkehrsschilder)',
        'Sieht Fahrstreifenmarkierungen, Fußgänger & Radfahrer sehr detailliert',
        'Kompakt und vergleichsweise günstig in Serie zu verbauen'
      ],
      limits: [
        'Empfindlich bei Gegenlicht, Dunkelheit, Regen, Gischt und dichtem Nebel',
        'Einzelkamera (Mono) misst Tiefe nicht direkt, sondern schätzt sie per KI'
      ],
      useCases: 'Verkehrszeichenerkennung, Ampelassistent, Spurführung, Objektklassifikation, 360°-Parkansicht.'
    },
    radar: {
      code: 'Radar',
      badge: 'Aktiv elektromagnetisch · meist 77 GHz',
      title: '77-GHz-Radar – der „Allwetter-Geschwindigkeitsmesser“',
      analogy: 'Wie eine Taschenlampe aus unsichtbaren Funkwellen: durchdringt Regen und Nebel deutlich besser als Licht und merkt sofort, wie schnell sich etwas bewegt.',
      principle:
        'Sendet Funkwellen (FMCW = kontinuierlich frequenzmodulierte Wellen) aus und wertet das Echo aus. Über den Doppler-Effekt wird die Relativgeschwindigkeit direkt gemessen.',
      range: 'ca. 0,5–250 m (Nah-, Mittel- und Fernbereichsradar)',
      strengths: [
        'Sehr robust bei Regen, Nebel, Dunkelheit und Gegenlicht',
        'Misst Abstand und Relativgeschwindigkeit direkt in einem Schritt',
        'Neuere 4D-Imaging-Radare erfassen zusätzlich auch die Objekthöhe'
      ],
      limits: [
        'Gröbere Winkelauflösung als Kamera oder LiDAR (auch bei 4D-Radar) – keine Farben/Texte',
        'Metallteile (Leitplanken, Brücken, Kanaldeckel) erzeugen Fehlechos (Clutter)',
        'Sehr starker Regen dämpft auch Funkwellen leicht; stehende Hindernisse sind historisch anspruchsvoll'
      ],
      useCases: 'Abstandsregeltempomat (ACC), Notbremsassistent (AEB), Totwinkel- & Querverkehrswarner.'
    },
    lidar: {
      code: 'LiDAR',
      badge: 'Aktiv optisch · Laser (905 / 1550 nm)',
      title: '3D-LiDAR – der „Laser-Zollstock“ für Level 3+',
      analogy: 'Wie Millionen unsichtbare Maßbänder pro Sekunde: baut ein exaktes 3D-Modell der Straße – selbst ohne Straßenlaternen.',
      principle:
        'Sendet kurze, augensichere Laserimpulse aus und misst per Laufzeit (ToF = Time-of-Flight), wie lange das Licht bis zum Hindernis und zurück braucht.',
      range: 'ca. 0,5–200+ m (stark abhängig von Objektfarbe & Wetter)',
      strengths: [
        'Zentimetergenaue 3D-Punktwolke von Autos, Bordsteinen und Hindernissen',
        'Unabhängig vom Umgebungslicht (bringt sein eigenes Laserlicht mit)',
        'Erkennt auch unerwartete Objekte ohne bekanntes Aussehen (Freiraumerkennung)'
      ],
      limits: [
        'Deutlich teurer und anspruchsvoller zu integrieren als Kameras oder Radar',
        'Dichter Nebel, Starkregen, Schmutz oder Eis dämpfen bzw. streuen den Laserstrahl',
        'Dunkle/matte Objekte & nasser Asphalt schlucken viel Licht (geringere Reichweite)',
        'Liefert keine Farbinformationen (Ampelfarben müssen Kameras erkennen)'
      ],
      useCases: 'Hochautomatisiertes Fahren ab SAE Level 3 (z. B. erste Generation BMW Personal Pilot L3) und Level-4-Robotaxis.'
    },
    uss: {
      code: 'Ultraschall',
      badge: 'Aktiv akustisch · Schallwellen',
      title: 'Ultraschall (USS) – die „Fledermaus“ beim Einparken',
      analogy: 'Genau wie bei Fledermäusen: kurze Schallimpulse verraten auf wenige Zentimeter, wie nah die Garage oder der Bordstein ist.',
      principle:
        'Sendet für Menschen unhörbare Schallwellen aus den Stoßfängern und misst die Zeit bis zum Echo.',
      range: 'ca. 0,1–5 m (reiner Nahbereich)',
      strengths: [
        'Sehr günstig, robust und präzise im direkten Nahbereich',
        'Unabhängig von Licht, Dunkelheit und Farbe des Hindernisses'
      ],
      limits: [
        'Sehr kurze Reichweite – für Autobahn-Tempo ungeeignet',
        'Eis, dicker Schmutz oder starker Wind können die Messung stören'
      ],
      useCases: 'Einparkhilfen (Park Distance Control), automatisches Einparken und Manövrierassistenten.'
    },
    gnss: {
      code: 'GNSS/IMU',
      badge: 'Ortung & Eigenbewegung (Odometrie)',
      title: 'GNSS, IMU & Raddrehzahl – der „Gleichgewichtssinn“',
      analogy: 'Wie Navi + Lagesensor im Smartphone: Das Navi kennt die Straße, der Bewegungssensor merkt sofort, wie stark sich dein Auto dreht oder bremst.',
      principle:
        'GNSS (Satellitenortung wie GPS/Galileo) bestimmt die grobe Position; die IMU (Beschleunigungs- & Drehratensensoren) und Raddrehzahlsensoren berechnen die Eigenbewegung (Odometrie = „Wegmessung“) zwischen zwei Satellitensignalen.',
      range: 'Global (GNSS) bzw. kontinuierlich im Millisekunden-Takt (IMU)',
      strengths: [
        'Unverzichtbar zum Abgleich der Fahrzeugposition mit HD-Karten',
        'Überbrückt kurze Funklöcher (z. B. Brücken, kurze Tunnel)'
      ],
      limits: [
        'GNSS-Signal bricht in Tunneln und Häuserschluchten ab',
        'Eine IMU allein „driftet“ (weicht) über längere Strecken langsam ab und braucht Korrekturen'
      ],
      useCases: 'Spurgenaue Lokalisierung, Korrektur der Eigenbewegung (Ego-Motion), Navigation & ODD-Prüfung.'
    }
  };

  const WEATHER_SCENARIOS = {
    sonne: {
      label: 'Sonnenschein / Tag',
      summary: 'Optimale Bedingungen: Alle Sensoren arbeiten zuverlässig zusammen und bestätigen sich gegenseitig.',
      fusion: 'Maximale Sicherheit & Redundanz – perfekte Referenzbedingungen für Kamera, Radar und LiDAR.',
      status: {
        camera: { level: 'ok', text: 'Sehr gut – klare Farben, Schilder & Spuren' },
        radar: { level: 'ok', text: 'Sehr gut – Tempo & Abstand präzise' },
        lidar: { level: 'ok', text: 'Sehr gut – scharfe 3D-Punktwolke' },
        uss: { level: 'ok', text: 'Gut (nur Nahbereich ≤ 5 m)' },
        gnss: { level: 'ok', text: 'Sehr gut – freie Sicht zu Satelliten' }
      }
    },
    nacht: {
      label: 'Nacht / Dunkelheit',
      summary: 'Kameras verlieren im Dunkeln Kontrast und Reichweite – aktive Sensoren (Radar & LiDAR) gleichen das weitgehend aus.',
      fusion: 'Sensorfusion bleibt stabil: LiDAR & Radar senden eigene Signale, während die Kamera Scheinwerfer und Bremslichter liest. Dunkle/matte Objekte schlucken allerdings Laserlicht.',
      status: {
        camera: { level: 'warn', text: 'Eingeschränkt – weniger Details im Schatten' },
        radar: { level: 'ok', text: 'Sehr gut – völlig lichtunabhängig' },
        lidar: { level: 'ok', text: 'Gut – eigenes Laserlicht (schwächer bei dunklen/nassen Zielen)' },
        uss: { level: 'ok', text: 'Gut (nur Nahbereich ≤ 5 m)' },
        gnss: { level: 'ok', text: 'Sehr gut – lichtunabhängig' }
      }
    },
    gegenlicht: {
      label: 'Tiefstehende Sonne / Gegenlicht',
      summary: 'Starke Blendung kann selbst die beste HDR-Kamera kurzzeitig „blind“ machen.',
      fusion: 'Radar und LiDAR übernehmen die Abstands- und Hinderniserkennung, bis die Kamera wieder klar sieht.',
      status: {
        camera: { level: 'bad', text: 'Stark eingeschränkt – Gefahr von Blendung' },
        radar: { level: 'ok', text: 'Sehr gut – nicht blendbar' },
        lidar: { level: 'ok', text: 'Gut – deutlich weniger blendanfällig als Kameras' },
        uss: { level: 'ok', text: 'Gut (nur Nahbereich ≤ 5 m)' },
        gnss: { level: 'ok', text: 'Sehr gut' }
      }
    },
    regen: {
      label: 'Starkregen & Gischt',
      summary: 'Regentropfen auf der Scheibe, Wasserfilm und Spritzwasser dämpfen optische Sensoren deutlich.',
      fusion: 'Das 77-GHz-Radar wird hier zum wichtigsten Rückgrat für Abstand und Tempo (auch bei leichter Dämpfung). Erkennt das Auto Schmutz/Wasser, meldet die Selbstüberwachung (Blockage Detection) die Grenze.',
      status: {
        camera: { level: 'warn', text: 'Eingeschränkt – Tropfen, Gischt & Spiegelungen' },
        radar: { level: 'ok', text: 'Robust – leichte Dämpfung nur bei Wolkenbruch' },
        lidar: { level: 'warn', text: 'Eingeschränkt – Streuung an Gischt & nassem Asphalt' },
        uss: { level: 'warn', text: 'Eingeschränkt bei starkem Wasserfilm' },
        gnss: { level: 'ok', text: 'Gut' }
      }
    },
    nebel: {
      label: 'Dichter Nebel',
      summary: 'Dichter Nebel streut sichtbares Licht UND Laserlicht stark – die Reichweite optischer Sensoren schrumpft rapide.',
      fusion: 'Nur Radar bleibt weitreichend stabil. Weil die doppelte Absicherung (Kamera/LiDAR) fehlt, endet hier typischerweise die Level-3-ODD!',
      status: {
        camera: { level: 'bad', text: 'Stark eingeschränkt – kaum Sichtweite' },
        radar: { level: 'ok', text: 'Robust – durchdringt Nebel weitgehend' },
        lidar: { level: 'bad', text: 'Stark eingeschränkt – Nebel streut Laserstrahl' },
        uss: { level: 'ok', text: 'Gut (nur Nahbereich ≤ 5 m)' },
        gnss: { level: 'ok', text: 'Gut' }
      }
    },
    tunnel: {
      label: 'Langer Tunnel',
      summary: 'Im Tunnel fehlt das Satellitensignal (GNSS), Metallwände spiegeln Funkwellen und an Ein-/Ausfahrten gibt es extreme Hell-Dunkel-Wechsel.',
      fusion: 'IMU + Raddrehzahl rechnen den Weg ohne Satelliten weiter (Odometrie), HDR-Kameras & Radar halten sicher die Spur.',
      status: {
        camera: { level: 'warn', text: 'OK – starker Kontrast an Ein-/Ausfahrt' },
        radar: { level: 'ok', text: 'Gut (Echo von Tunnelwänden muss herausgerechnet werden)' },
        lidar: { level: 'ok', text: 'Sehr gut – exakte Wand- & Spurkonturen' },
        uss: { level: 'ok', text: 'Gut (nur Nahbereich ≤ 5 m)' },
        gnss: { level: 'bad', text: 'Ausgefallen – IMU & Radimpulse übernehmen!' }
      }
    }
  };

  function initSensorExplorer() {
    const tabs = Array.from(document.querySelectorAll('[data-sensor-key]'));
    const panel = document.getElementById('sensor-detail-panel');
    if (!tabs.length || !panel) return;

    function render(key) {
      const s = SENSORS[key];
      if (!s) return;

      tabs.forEach((btn) => {
        const active = btn.dataset.sensorKey === key;
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('tabindex', active ? '0' : '-1');
      });

      panel.innerHTML = `
        <div class="sae-detail__head">
          <div>
            <div class="sae-detail__badges">
              <span class="badge badge--active">${s.code}</span>
              <span class="badge badge--planned">${s.badge}</span>
            </div>
            <h4 class="sae-detail__title">${s.title}</h4>
          </div>
          <span class="badge badge--done">Reichweite: ${s.range}</span>
        </div>
        <p class="sae-detail__summary"><strong>Alltags-Analogie:</strong> ${s.analogy}</p>
        <p class="sae-detail__summary"><strong>Messprinzip:</strong> ${s.principle}</p>
        <div class="pipeline-panel__cols">
          <div class="pipeline-col sensor-col--pro">
            <strong>Stärken</strong>
            <ul class="sensor-bullet-list">${s.strengths.map((i) => `<li>${i}</li>`).join('')}</ul>
          </div>
          <div class="pipeline-col sensor-col--con">
            <strong>Physikalische Grenzen</strong>
            <ul class="sensor-bullet-list">${s.limits.map((i) => `<li>${i}</li>`).join('')}</ul>
          </div>
        </div>
        <p class="sae-detail__bmw"><strong>Typischer Einsatz:</strong> ${s.useCases}</p>
      `;
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => render(btn.dataset.sensorKey));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          render(next.dataset.sensorKey);
          next.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          render(prev.dataset.sensorKey);
          prev.focus();
        }
      });
    });

    render('camera');
  }

  function initQuickCheck() {
    const buttons = Array.from(document.querySelectorAll('[data-m2-qc]'));
    const feedback = document.getElementById('qc-sensor-feedback');
    if (!buttons.length || !feedback) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.m2Qc;
        buttons.forEach((b) => b.classList.remove('btn--primary'));
        btn.classList.add('btn--primary');

        feedback.classList.add('is-visible');
        if (answer === 'radar') {
          feedback.className = 'quick-check__feedback is-visible is-correct';
          feedback.innerHTML =
            '<strong>Richtig (77-GHz-Radar)!</strong> Funkwellen durchdringen Starkregen fast ungehindert und messen über den Doppler-Effekt sofort die genaue Relativgeschwindigkeit des bremsenden Lkw.';
        } else if (answer === 'camera') {
          feedback.className = 'quick-check__feedback is-visible is-wrong';
          feedback.innerHTML =
            '<strong>Knapp daneben:</strong> Eine Kamera erkennt Farben und Bremslichter super, wird aber bei Starkregen, Gischt und Gegenlicht stark beeinträchtigt – sie braucht hier Hilfe vom Radar.';
        } else {
          feedback.className = 'quick-check__feedback is-visible is-wrong';
          feedback.innerHTML =
            '<strong>Nicht geeignet:</strong> Ultraschall hat nur rund 5 m Reichweite und ist für Geschwindigkeiten beim Einparken gedacht – auf der Autobahn wäre er viel zu langsam und zu kurz.';
        }
      });
    });
  }

  function initWeatherSimulator() {
    const buttons = Array.from(document.querySelectorAll('[data-weather]'));
    const list = document.getElementById('weather-matrix-body');
    const summary = document.getElementById('weather-summary');
    if (!buttons.length || !list || !summary) return;

    const sensorNames = {
      camera: 'Kamera (Optisch)',
      radar: '77-GHz-Radar (Funk)',
      lidar: '3D-LiDAR (Laser)',
      uss: 'Ultraschall (Schall)',
      gnss: 'GNSS / IMU (Ortung)'
    };

    const badgeText = {
      ok: 'Stabil',
      warn: 'Eingeschränkt',
      bad: 'Kritisch'
    };

    function render(key) {
      const sc = WEATHER_SCENARIOS[key];
      if (!sc) return;

      buttons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.weather === key));
      });

      list.innerHTML = Object.keys(sensorNames)
        .map((sKey) => {
          const st = sc.status[sKey];
          return `
            <div class="weather-row">
              <span class="weather-row__name">${sensorNames[sKey]}</span>
              <span class="weather-pill weather-pill--${st.level}">${badgeText[st.level]}</span>
              <span class="weather-row__desc">${st.text}</span>
            </div>
          `;
        })
        .join('');

      summary.innerHTML = `
        <strong>${sc.label}:</strong> ${sc.summary}<br />
        <span><strong>Was die Sensorfusion daraus macht:</strong> ${sc.fusion}</span>
      `;
    }

    buttons.forEach((b) => {
      b.addEventListener('click', () => render(b.dataset.weather));
    });

    render('sonne');
  }

  function initCoverageWidget() {
    const checkboxes = Array.from(document.querySelectorAll('[data-layer-toggle]'));
    const statusBox = document.getElementById('coverage-status-text');
    if (!checkboxes.length || !statusBox) return;

    function update() {
      const active = [];
      checkboxes.forEach((cb) => {
        const layerName = cb.dataset.layerToggle;
        const svgGroup = document.getElementById(`layer-${layerName}`);
        if (svgGroup) {
          svgGroup.style.opacity = cb.checked ? '1' : '0';
        }
        if (cb.checked) active.push(layerName);
      });

      const count = active.length;
      if (count === 4) {
        statusBox.className = 'odd-result odd-result--ok';
        statusBox.innerHTML =
          '<div class="odd-result__status">Vollständiges 360°-Umfeldmodell (L3-taugliche Basis)</div><p style="margin:0.35rem 0 0;">Alle vier Messprinzipien überlappen sich: Optik (Farben/Schilder), Funk (Wetter/Tempo), Laser (3D-Tiefe) und Schall (Park-Nahbereich). Fällt ein Prinzip aus, fangen die anderen es auf.</p>';
      } else if (count >= 2 && active.includes('camera') && active.includes('radar')) {
        statusBox.className = 'odd-result odd-result--ok';
        statusBox.innerHTML =
          `<div class="odd-result__status">${count} Sensortypen aktiv · Solide Level-2/L2+-Basis</div><p style="margin:0.35rem 0 0;">Kamera + Radar ergänzen sich bereits sehr gut für Autobahn-Assistenz. Für echtes Level 3 (Eyes-off) kommt meist <strong>3D-LiDAR</strong> als redundantes drittes Hauptprinzip dazu.</p>`;
      } else if (count === 0) {
        statusBox.className = 'odd-result odd-result--blocked';
        statusBox.innerHTML =
          '<div class="odd-result__status">Blindflug · Keine Sensorik aktiv</div><p style="margin:0.35rem 0 0;">Aktiviere mindestens eine Sensorschicht, um die Abdeckung rund ums Fahrzeug zu sehen.</p>';
      } else {
        statusBox.className = 'odd-result odd-result--blocked';
        statusBox.innerHTML =
          `<div class="odd-result__status">Lückenhafte Abdeckung (${count} Sensortyp aktiv)</div><p style="margin:0.35rem 0 0;">Mit nur einem Messprinzip entstehen gefährliche tote Winkel oder Wetterlücken. Kombiniere verschiedene Sensoren (<strong>Sensorfusion</strong>)!</p>`;
      }
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', update));
    update();
  }

  function initModuleQuiz() {
    if (!window.ADASQuiz) return;

    window.ADASQuiz.mount('#modul-02-quiz', {
      moduleId: 'modul-02',
      passThreshold: 0.8,
      questions: [
        {
          id: 'm2-q1',
          category: 'Lernziel 1 · Messprinzipien',
          reviewAnchor: '#lektion-1',
          reviewLabel: 'Lektion 2.1 ansehen',
          prompt:
            'Welcher Fahrzeugsensor misst die Relativgeschwindigkeit eines vorausfahrenden Autos direkt mithilfe von Funkwellen und dem Doppler-Effekt?',
          correctIndex: 1,
          options: [
            {
              text: 'Die Mono-Frontkamera, indem sie Farben analysiert.',
              feedback:
                'Kameras analysieren Licht und Farben. Geschwindigkeiten können sie nur indirekt aus mehreren Einzelbildern schätzen.'
            },
            {
              text: 'Der 77-GHz-Radarsensor.',
              feedback:
                'Richtig! Radar sendet Funkwellen aus und erkennt an der Frequenzverschiebung des Echos (Doppler-Effekt) sofort die Relativgeschwindigkeit.'
            },
            {
              text: 'Der Ultraschallsensor im Stoßfänger.',
              feedback:
                'Ultraschall nutzt Schallwellen im Nahbereich bis ca. 5 m (z. B. beim Einparken), nicht für Fernbereichs-Geschwindigkeiten.'
            },
            {
              text: 'Die IMU (Inertial Measurement Unit).',
              feedback:
                'Die IMU misst nur die Eigenbewegung des eigenen Autos (Beschleunigung & Drehrate), nicht andere Fahrzeuge.'
            }
          ]
        },
        {
          id: 'm2-q2',
          category: 'Lernziel 2 · Kamera-Stärken',
          reviewAnchor: '#lektion-2',
          reviewLabel: 'Lektion 2.2 ansehen',
          prompt:
            'Warum kann man selbst in einem hochautomatisierten Fahrzeug mit Radar und 3D-LiDAR nicht auf Kameras verzichten?',
          correctIndex: 0,
          options: [
            {
              text: 'Weil nur Kameras Farben (z. B. rote Ampeln, Bremslichter) und Text auf Verkehrsschildern erkennen können.',
              feedback:
                'Exakt! Weder Radar noch LiDAR sehen Farben oder Schrift – deshalb sind Kameras für Schilder, Ampeln und Spurmarkierungen unverzichtbar.'
            },
            {
              text: 'Weil Kameras bei dichtem Nebel weiter sehen als jedes Radar.',
              feedback:
                'Umgekehrt: Bei Nebel versagen optische Kameras zuerst, während Radar-Funkwellen den Nebel weitgehend durchdringen.'
            },
            {
              text: 'Weil Kameras die einzige Sensorart sind, die überhaupt Strom spart.',
              feedback:
                'Der Stromverbrauch ist nicht der Grund – entscheidend ist die einzigartige Information über Farben, Text und hohe Detailauflösung.'
            },
            {
              text: 'Weil Radar und LiDAR nur beim Rückwärtsfahren funktionieren.',
              feedback:
                'Im Gegenteil: Frontradar und Front-LiDAR sind vor allem für die Vorausschau bei hohen Geschwindigkeiten gebaut.'
            }
          ]
        },
        {
          id: 'm2-q3',
          category: 'Lernziel 2 · Wettergrenzen',
          reviewAnchor: '#lektion-3',
          reviewLabel: 'Lektion 2.3 ansehen',
          prompt:
            'Du fährst nachts in dichtem Nebel auf der Autobahn. Welcher Effekt beschreibt die Sensorik in dieser Situation am treffendsten?',
          correctIndex: 2,
          options: [
            {
              text: '3D-LiDAR funktioniert bei dichtem Nebel völlig uneingeschränkt wie bei Sonnenschein.',
              feedback:
                'Ein häufiger Irrtum: LiDAR arbeitet zwar bei Dunkelheit perfekt, aber dichter Nebel streut den Laserstrahl stark und verkürzt die Reichweite deutlich.'
            },
            {
              text: 'Kameras sehen im dichten Nebel besonders scharf, weil die Scheinwerfer reflektieren.',
              feedback:
                'Die Eigenblendung der Scheinwerfer im Nebel verschlechtert die Kamerasicht sogar zusätzlich.'
            },
            {
              text: 'Kamera und LiDAR verlieren stark an Reichweite, während das 77-GHz-Radar weitgehend stabil bleibt.',
              feedback:
                'Genau! Funkwellen (Radar) sind viel langwelliger als Licht/Laser und kommen daher deutlich besser durch Nebeltröpfchen. Da die optische Absicherung fehlt, endet hier oft eine Level-3-ODD.'
            },
            {
              text: 'Ultraschallsensoren übernehmen die Fernbereichserkennung bis 150 Meter.',
              feedback:
                'Ultraschall hat physikalisch nur wenige Meter Reichweite und eignet sich nicht für Autobahnfahrten.'
            }
          ]
        },
        {
          id: 'm2-q4',
          category: 'Lernziel 3 · Sensorfusion',
          reviewAnchor: '#lektion-4',
          reviewLabel: 'Lektion 2.4 ansehen',
          prompt:
            'Was versteht man unter „Sensorfusion“ in einem automatisierten Fahrzeug?',
          correctIndex: 3,
          options: [
            {
              text: 'Das Abschalten aller Sensoren bis auf den teuersten, um Rechenzeit zu sparen.',
              feedback:
                'Im Gegenteil: Sensorfusion nutzt gerade mehrere unterschiedliche Sensoren gleichzeitig, um Sicherheitslücken zu schließen.'
            },
            {
              text: 'Das Zusammenschrauben von Kamera und Stoßfänger in einem Gehäuse.',
              feedback:
                'Es geht um die intelligente Datenverarbeitung in der Software, nicht um eine rein mechanische Verbindung.'
            },
            {
              text: 'Die Umwandlung eines Level-2-Autos in ein Level-5-Auto per GPS-Antenne.',
              feedback:
                'Eine GPS-Antenne allein liefert nur eine grobe Position, keine Hinderniserkennung.'
            },
            {
              text: 'Die Kombination der Daten verschiedener Messprinzipien (z. B. Kamera + Radar + LiDAR) zu einem verlässlichen gemeinsamen 360°-Umfeldmodell.',
              feedback:
                'Richtig! Durch die Verschmelzung physikalisch unterschiedlicher Sensoren (Diversität) entsteht ein deutlich genaueres und ausfallsicheres Bild der Umgebung.'
            }
          ]
        },
        {
          id: 'm2-q5',
          category: 'Lernziel 1 · Ortung im Tunnel',
          reviewAnchor: '#lektion-1',
          reviewLabel: 'Lektion 2.1 ansehen',
          prompt:
            'Im langen Autobahntunnel fällt plötzlich das Satellitensignal (GNSS) aus. Wie weiß das Fahrzeug trotzdem, wie weit es gefahren ist?',
          correctIndex: 1,
          options: [
            {
              text: 'Es rät seine Position anhand der Außentemperatur.',
              feedback:
                'Die Temperatur liefert keinerlei Information über gefahrene Strecken oder Kurven.'
            },
            {
              text: 'Über IMU (Beschleunigungs-/Drehratensensoren) und Raddrehzahlsensoren, unterstützt durch Kamera und Radar.',
              feedback:
                'Genau! Dieses Überbrücken mithilfe der Eigenbewegung (Odometrie) hält die Lokalisierung im Tunnel stabil, bis wieder Satellitensignale verfügbar sind.'
            },
            {
              text: 'Über den Ultraschallsensor, der nach oben zur Tunneldecke misst.',
              feedback:
                'Ultraschall misst nur kurze Abstände im Nahbereich beim Parken.'
            },
            {
              text: 'Es hält sofort mitten im Tunnel an.',
              feedback:
                'Ein guter Fahrzeugverbund darf durch einen kurzen Satellitenausfall niemals abrupt auf der Fahrbahn stehen bleiben.'
            }
          ]
        },
        {
          id: 'm2-q6',
          category: 'Lernziel 4 · Kausalität Level & Hardware',
          reviewAnchor: '#lektion-5',
          reviewLabel: 'Lektion 2.5 ansehen',
          prompt:
            'Warum setzen echte Level-3-Seriensysteme (wie der BMW Personal Pilot L3) typischerweise zusätzlich auf einen 3D-LiDAR-Sensor und redundante Hardware?',
          correctIndex: 0,
          options: [
            {
              text: 'Weil ab Level 3 das Auto allein das Umfeld überwacht („Eyes-off“) und trotz Einzelfehler oder Dunkelheit sicher weiterfahren können muss.',
              feedback:
                'Absolut richtig! Sobald der Mensch nicht mehr dauerhaft hinschaut, reicht ein einzelnes Messprinzip oder bloßes Abschalten nicht mehr aus – man braucht Diversität (z. B. LiDAR) und Redundanz (Fail-Operational).'
            },
            {
              text: 'Weil ein LiDAR-Sensor für die Anzeige der Uhrzeit im Cockpit vorgeschrieben ist.',
              feedback:
                'Das ist Unsinn – der LiDAR dient ausschließlich der präzisen 3D-Umfelderfassung und zusätzlichen Absicherung.'
            },
            {
              text: 'Weil Level-3-Fahrzeuge gesetzlich keine Kameras mehr haben dürfen.',
              feedback:
                'Level-3-Fahrzeuge nutzen selbstverständlich weiterhin viele Kameras (z. B. für Schilder, Spuren und Bremslichter) – der LiDAR ergänzt sie.'
            },
            {
              text: 'Weil LiDAR deutlich günstiger ist als eine einfache Rückfahrkamera.',
              feedback:
                'Tatsächlich ist 3D-LiDAR derzeit die teuerste einzelne Sensorkomponente im Fahrzeugverbund.'
            }
          ]
        }
      ]
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSensorExplorer();
    initQuickCheck();
    initWeatherSimulator();
    initCoverageWidget();
    initModuleQuiz();
  });
})();
