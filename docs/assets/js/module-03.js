/**
 * ADASLearning – Interaktive Widgets & Wissenscheck für Modul 03
 * (Compute, E/E-Architektur & Aktorik: Architektur-Zeitreise, SoC-Explorer,
 *  Quick-Check, Fail-Safe vs. Fail-Operational Ausfall-Simulator, 6-Fragen-Quiz)
 */
(function () {
  const ARCH_STAGES = {
    distributed: {
      code: 'Generation 1',
      badge: 'Klassisch · viele Einzelboxen',
      title: 'Verteilte Steuergeräte (ECUs)',
      analogy: 'Wie ein Büro, in dem jeder Mitarbeiter seinen eigenen kleinen Drucker, sein eigenes Kabel und ein eigenes Stromnetz auf dem Schreibtisch hat.',
      cables: 'Sehr lang & schwer (dicker Kabelbaum durch das ganze Auto)',
      compute: 'Stark verteilt (oft 70–100+ kleine Boxen mit begrenzter Leistung)',
      updates: 'Schwierig – jedes Steuergerät muss einzeln gepflegt werden',
      summary:
        'Eine Funktion = ein eigenes Steuergerät (ECU = Electronic Control Unit). Einfach zu bauen, solange es nur Fensterheber und Radio gibt – für vernetzte ADAS- und KI-Funktionen aber unübersichtlich und schwer.',
      svg: `
        <svg viewBox="0 0 640 190" role="img" aria-label="Schema verteilter Steuergeräte mit vielen Einzelleitungen">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="#F1F5F9"/>
          <rect x="135" y="34" width="370" height="122" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <line x1="185" y1="62" x2="320" y2="95" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="185" y1="128" x2="320" y2="95" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="455" y1="62" x2="320" y2="95" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="455" y1="128" x2="320" y2="95" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="185" y1="62" x2="455" y2="128" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="185" y1="128" x2="455" y2="62" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="255" y1="54" x2="395" y2="136" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="255" y1="136" x2="395" y2="54" stroke="#CBD5E1" stroke-width="1.2"/>
          <rect x="160" y="50" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="230" y="42" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="300" y="44" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="370" y="42" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="430" y="50" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="160" y="116" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="230" y="124" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="300" y="122" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="370" y="124" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="430" y="116" width="52" height="24" rx="5" fill="#475569"/>
          <rect x="294" y="83" width="52" height="24" rx="5" fill="#9A5108"/>
          <text x="320" y="99" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF">GATEWAY</text>
          <text x="320" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#475569">Viele kleine Einzel-Steuergeräte + dichter Kabelbaum</text>
        </svg>
      `
    },
    domain: {
      code: 'Generation 2',
      badge: 'Übergang · Bündelung nach Fachbereich',
      title: 'Domänen-Architektur',
      analogy: 'Wie Abteilungen in einer Firma: Eine IT-Abteilung, eine Buchhaltung und eine Logistik – jeweils mit eigenem Abteilungsrechner.',
      cables: 'Etwas kürzer, aber Kabel kreuzen sich noch zwischen den Fachbereichen',
      compute: 'Bündelung auf wenige Domänenrechner (z. B. ADAS, Infotainment, Antrieb)',
      updates: 'Deutlich besser – Updates lassen sich je Domäne einspielen',
      summary:
        'Funktionen werden nach Thema gebündelt (z. B. alles rund um Assistenz in einem ADAS-Domänenrechner). Nachteil: Ein Frontscheinwerfer-Signal muss oft trotzdem quer durch das Auto zum zuständigen Fachrechner.',
      svg: `
        <svg viewBox="0 0 640 190" role="img" aria-label="Schema einer Domänen-Architektur nach Fachbereichen">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="#F1F5F9"/>
          <rect x="135" y="34" width="370" height="122" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <line x1="255" y1="95" x2="385" y2="95" stroke="#1C69D4" stroke-width="3"/>
          <rect x="165" y="54" width="96" height="36" rx="7" fill="#1C69D4"/>
          <text x="213" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">ADAS / AD</text>
          <rect x="165" y="102" width="96" height="36" rx="7" fill="#0B2545"/>
          <text x="213" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">ANTRIEB</text>
          <rect x="379" y="54" width="96" height="36" rx="7" fill="#0F766E"/>
          <text x="427" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">INFOTAIN.</text>
          <rect x="379" y="102" width="96" height="36" rx="7" fill="#334155"/>
          <text x="427" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">KAROSSERIE</text>
          <line x1="213" y1="90" x2="213" y2="102" stroke="#1C69D4" stroke-width="2"/>
          <line x1="427" y1="90" x2="427" y2="102" stroke="#1C69D4" stroke-width="2"/>
          <line x1="261" y1="72" x2="379" y2="72" stroke="#1C69D4" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="261" y1="120" x2="379" y2="120" stroke="#1C69D4" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="320" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#475569">Fach-Rechner (Domänen) + schneller Backbone-Ring</text>
        </svg>
      `
    },
    zonal: {
      code: 'Generation 3',
      badge: 'Modern · z. B. BMW Neue Klasse',
      title: 'Zonenarchitektur + Central Compute („Superbrains“)',
      analogy: 'Wie ein modernes Rechenzentrum mit lokalen Steckdosenleisten: Alles in der Nähe wird lokal eingesammelt und über wenige schnelle Hauptleitungen ans zentrale „Gehirn“ geschickt.',
      cables: 'Deutlich kürzer & leichter (einige hundert Meter weniger Kabelbaum möglich)',
      compute: 'Wenige extrem starke Zentralrechner („Superbrains“) + Zonen-Controller',
      updates: 'Optimal – echte Software-Defined-Vehicle-(SDV-) & OTA-Fähigkeit',
      summary:
        'Zonen-Controller sitzen an den Ecken des Autos und sammeln Sensoren/Aktoren mit kurzen Kabeln ein. Die eigentliche Intelligenz läuft zentral auf wenigen Hochleistungsrechnern (HPC), verbunden per Automotive Ethernet.',
      svg: `
        <svg viewBox="0 0 640 190" role="img" aria-label="Schema einer Zonenarchitektur mit Zentralrechner und vier Zonen-Knoten">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="#F1F5F9"/>
          <rect x="135" y="34" width="370" height="122" rx="22" fill="#FFFFFF" stroke="#1C69D4" stroke-width="2"/>
          <line x1="215" y1="68" x2="320" y2="95" stroke="#1C69D4" stroke-width="3.5"/>
          <line x1="215" y1="122" x2="320" y2="95" stroke="#1C69D4" stroke-width="3.5"/>
          <line x1="425" y1="68" x2="320" y2="95" stroke="#1C69D4" stroke-width="3.5"/>
          <line x1="425" y1="122" x2="320" y2="95" stroke="#1C69D4" stroke-width="3.5"/>
          <rect x="160" y="52" width="76" height="32" rx="6" fill="#0F766E"/>
          <text x="198" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF">ZONE VL</text>
          <rect x="160" y="106" width="76" height="32" rx="6" fill="#0F766E"/>
          <text x="198" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF">ZONE HL</text>
          <rect x="404" y="52" width="76" height="32" rx="6" fill="#0F766E"/>
          <text x="442" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF">ZONE VR</text>
          <rect x="404" y="106" width="76" height="32" rx="6" fill="#0F766E"/>
          <text x="442" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFFFFF">ZONE HR</text>
          <rect x="266" y="71" width="108" height="48" rx="9" fill="#0B2545" stroke="#60A5FA" stroke-width="2"/>
          <text x="320" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">SUPERBRAIN</text>
          <text x="320" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#BFDBFE">Central Compute</text>
          <text x="320" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#124DA3">Kurze lokale Kabel + Automotive Ethernet zum Zentralrechner</text>
        </svg>
      `
    }
  };

  const SOC_BLOCKS = {
    cpu: {
      tag: 'CPU · Central Processing Unit',
      title: 'Der „Chef-Planer“ (Steuerlogik & Planung)',
      analogy: 'Wie ein Dirigent im Orchester: Erledigt viele unterschiedliche Einzelaufgaben sehr schnell nacheinander.',
      job: 'Führt das Betriebssystem aus, plant Fahrmanöver (z. B. Spurwechsel oder Bremskurve) und koordiniert alle anderen Chip-Blöcke.',
      example: 'Entscheidet in Millisekunden: „Lücke auf der linken Spur ist groß genug → Überholmanöver freigeben.“'
    },
    npu: {
      tag: 'GPU / NPU / DLA · KI-Beschleuniger',
      title: 'Das „KI-Fließband“ (neuronale Netze)',
      analogy: 'Wie tausend fleißige Helfer gleichzeitig: perfekt für Millionen einfache Rechenschritte parallel (Matrix-Rechnungen).',
      job: 'Wertet Kamera-, Radar- und LiDAR-Daten mithilfe Künstlicher Intelligenz aus, um Autos, Fußgänger, Schilder und Spuren zu erkennen.',
      example: 'Erkennt auf 10+ Kamerabildern gleichzeitig, ob vor dir ein Fahrradfahrer abbiegen will.'
    },
    isp: {
      tag: 'ISP · Image Signal Processor',
      title: 'Das „Kamera-Labor“ (Rohbild-Aufbereitung)',
      analogy: 'Wie der eingebaute Fotofilter im Smartphone – nur viel schneller und absolut zuverlässig.',
      job: 'Verarbeitet die rohen Lichtdaten der Bildsensoren: gleicht Gegenlicht und Tunnelausfahrten aus (HDR), reduziert Bildrauschen und entzerrt Weitwinkel-Linsen.',
      example: 'Sorgt dafür, dass die KI an einer sonnigen Tunnelausfahrt sofort das nächste Auto klar erkennt.'
    },
    safety: {
      tag: 'Safety Island · ASIL-D Lockstep',
      title: 'Der „Schutzengel“ (Sicherheitsüberwachung)',
      analogy: 'Wie zwei Prüfer, die dieselbe Rechnung unabhängig machen und sofort Alarm schlagen, falls ein Ergebnis abweicht.',
      job: 'Prüft laufend, ob die anderen Rechenkerne fehlerfrei arbeiten (Lockstep-Kerne), und löst bei einem Chip-Defekt sofort die sichere Rückfallreaktion aus.',
      example: 'Merkt in Sekundenbruchteilen, wenn ein Bitfehler auftritt, und übergibt kontrolliert an den redundanten Pfad.'
    }
  };

  const FAILURE_SCENARIOS = {
    ok: {
      l2Title: 'Normalbetrieb (Level 2 / L2+)',
      l2State: 'ok',
      l2Badge: 'Alles aktiv',
      l2Text: 'Kamera, Radar und Rechner führen Spur & Tempo. Du beobachtest weiterhin aufmerksam den Verkehr (Eyes-on).',
      l3Title: 'Normalbetrieb (Level 3 / L4)',
      l3State: 'ok',
      l3Badge: 'Alles aktiv',
      l3Text: 'Beide Sicherheits-Pfade laufen synchron mit. Das Auto überwacht das Umfeld selbst (Eyes-off innerhalb der ODD zulässig).'
    },
    compute: {
      l2Title: 'Hauptrechner fällt aus (Fail-Safe)',
      l2State: 'warn',
      l2Badge: 'Abschaltung + Warnung',
      l2Text: 'Das Assistenzsystem schaltet sich sofort ab und piept. Da deine Augen ohnehin auf der Straße sind, übernimmst du sofort selbst Lenkung und Bremse.',
      l3Title: 'Hauptrechner fällt aus (Fail-Operational)',
      l3State: 'ok',
      l3Badge: 'Redundanter Pfad übernimmt!',
      l3Text: 'Ein bloßes Abschalten wäre lebensgefährlich (Mensch schaut nicht hin!). Der zweite, unabhängige Rechenpfad übernimmt nahtlos und fordert dich kontrolliert zur Übernahme auf (bzw. führt ein MRM durch).'
    },
    power: {
      l2Title: 'Bordnetz / Bremskreis gestört (Fail-Safe)',
      l2State: 'warn',
      l2Badge: 'Mensch muss bremsen/lenken',
      l2Text: 'Komfort-Assistenz deaktiviert sich. Mechanische Rückfallebenen und du am Steuer bringen das Auto zum Stehen.',
      l3Title: '1. Strom- oder Bremskreis fällt aus (Fail-Operational)',
      l3State: 'ok',
      l3Badge: '2. Zweig hält das Auto sicher',
      l3Text: 'Ein zweites unabhängiges Teil-Bordnetz (Batterie/Versorgung) sowie redundante Lenk- und Bremsaktoren halten das Fahrzeug weiter lenk- und bremsbar bis in den sicheren Stillstand.'
    }
  };

  function initArchExplorer() {
    const tabs = Array.from(document.querySelectorAll('[data-arch-key]'));
    const panel = document.getElementById('arch-detail-panel');
    if (!tabs.length || !panel) return;

    function render(key) {
      const s = ARCH_STAGES[key];
      if (!s) return;

      tabs.forEach((btn) => {
        const active = btn.dataset.archKey === key;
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
        </div>
        <p class="scroll-hint" aria-hidden="true">← Grafik seitlich wischen →</p>
        <div class="odd-stage" style="margin-bottom: 1rem;">
          <div class="diagram-scroll">${s.svg}</div>
        </div>
        <p class="sae-detail__summary"><strong>Alltags-Analogie:</strong> ${s.analogy}</p>
        <p class="sae-detail__summary">${s.summary}</p>
        <div class="sae-matrix">
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Kabelbaum</div>
            <div class="sae-matrix__value">${s.cables}</div>
          </div>
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Rechenleistung</div>
            <div class="sae-matrix__value">${s.compute}</div>
          </div>
          <div class="sae-matrix__cell">
            <div class="sae-matrix__label">Software-Updates</div>
            <div class="sae-matrix__value">${s.updates}</div>
          </div>
        </div>
      `;
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => render(btn.dataset.archKey));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          render(next.dataset.archKey);
          next.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          render(prev.dataset.archKey);
          prev.focus();
        }
      });
    });

    render('zonal');
  }

  function initSoCExplorer() {
    const blocks = Array.from(document.querySelectorAll('[data-soc-key]'));
    const panel = document.getElementById('soc-detail-panel');
    if (!blocks.length || !panel) return;

    function render(key) {
      const b = SOC_BLOCKS[key];
      if (!b) return;

      blocks.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.socKey === key));
      });

      panel.innerHTML = `
        <span class="badge badge--active">${b.tag}</span>
        <h4 class="sae-detail__title" style="margin-top:0.5rem;">${b.title}</h4>
        <p class="sae-detail__summary"><strong>Alltags-Analogie:</strong> ${b.analogy}</p>
        <p class="sae-detail__summary"><strong>Aufgabe im Auto:</strong> ${b.job}</p>
        <p class="sae-detail__bmw"><strong>Konkretes Beispiel:</strong> ${b.example}</p>
      `;
    }

    blocks.forEach((btn) => {
      btn.addEventListener('click', () => render(btn.dataset.socKey));
    });

    render('npu');
  }

  function initQuickCheck() {
    const buttons = Array.from(document.querySelectorAll('[data-m3-qc]'));
    const feedback = document.getElementById('qc-bus-feedback');
    if (!buttons.length || !feedback) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.m3Qc;
        buttons.forEach((b) => b.classList.remove('btn--primary'));
        btn.classList.add('btn--primary');

        feedback.classList.add('is-visible');
        if (answer === 'ethernet') {
          feedback.className = 'quick-check__feedback is-visible is-correct';
          feedback.innerHTML =
            '<strong>Richtig (Automotive Ethernet / SerDes)!</strong> Für rohe Kamerabilder und 3D-LiDAR-Daten braucht es Gigabit-Geschwindigkeit. Der klassische CAN-Bus ist extrem zuverlässig, aber viel zu schmalbandig dafür.';
        } else if (answer === 'can') {
          feedback.className = 'quick-check__feedback is-visible is-wrong';
          feedback.innerHTML =
            '<strong>Zu langsam für Videodaten:</strong> CAN / CAN-FD ist super für kleine Steuersignale (z. B. „Blinker an“, „Bremspedal gedrückt“), schafft aber keine großen hochauflösenden Kameraströme.';
        } else {
          feedback.className = 'quick-check__feedback is-visible is-wrong';
          feedback.innerHTML =
            '<strong>Noch langsamer:</strong> LIN ist für ganz einfache Nebenfunktionen gedacht (z. B. Sitzverstellung oder Regensensor) – meilenweit entfernt von Kamera-Datenraten.';
        }
      });
    });
  }

  function initFailureSim() {
    const buttons = Array.from(document.querySelectorAll('[data-fault-key]'));
    const output = document.getElementById('failure-sim-output');
    if (!buttons.length || !output) return;

    function render(key) {
      const f = FAILURE_SCENARIOS[key];
      if (!f) return;

      buttons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.faultKey === key));
      });

      output.innerHTML = `
        <div class="compare-grid" style="margin:0;">
          <div class="compare-panel ${f.l2State === 'warn' ? 'fault-panel--warn' : 'fault-panel--ok'}">
            <div class="compare-panel__tag">SAE Level 2 / L2+ · Fail-Safe</div>
            <h4 style="margin:0.2rem 0 0.4rem;color:var(--color-navy);">${f.l2Title}</h4>
            <span class="badge ${f.l2State === 'warn' ? 'badge--warning' : 'badge--done'}">${f.l2Badge}</span>
            <p style="margin:0.65rem 0 0;font-size:var(--text-sm);color:var(--color-text-secondary);">${f.l2Text}</p>
          </div>
          <div class="compare-panel compare-panel--accent fault-panel--ok">
            <div class="compare-panel__tag">SAE Level 3 / L4 · Fail-Operational</div>
            <h4 style="margin:0.2rem 0 0.4rem;color:var(--color-navy);">${f.l3Title}</h4>
            <span class="badge badge--done">${f.l3Badge}</span>
            <p style="margin:0.65rem 0 0;font-size:var(--text-sm);color:var(--color-text-secondary);">${f.l3Text}</p>
          </div>
        </div>
      `;
    }

    buttons.forEach((b) => {
      b.addEventListener('click', () => render(b.dataset.faultKey));
    });

    render('compute');
  }

  function initModuleQuiz() {
    if (!window.ADASQuiz) return;

    window.ADASQuiz.mount('#modul-03-quiz', {
      moduleId: 'modul-03',
      passThreshold: 0.8,
      questions: [
        {
          id: 'm3-q1',
          category: 'Lernziel 1 · Zonenarchitektur',
          reviewAnchor: '#lektion-1',
          reviewLabel: 'Lektion 3.1 ansehen',
          prompt:
            'Welcher praktische Vorteil ist einer der Hauptgründe, warum moderne Elektro- und AD-Fahrzeuge von vielen verteilten Steuergeräten auf eine Zonenarchitektur mit zentralen „Superbrains“ umstellen?',
          correctIndex: 1,
          options: [
            {
              text: 'Weil man dadurch gar keine Kabel mehr zwischen Sensoren und Rechnern braucht.',
              feedback:
                'Kabel gibt es weiterhin – aber die Leitungen von Sensoren/Aktoren zum nächsten Zonen-Controller sind viel kürzer und leichter.'
            },
            {
              text: 'Kürzerer/leichterer Kabelbaum, gebündelte Rechenleistung und einfachere Software-Updates (OTA) über das gesamte Auto.',
              feedback:
                'Richtig! Zonen-Controller sammeln Signale lokal ein, wenige Zentralrechner (HPC) führen die Software aus – das spart Gewicht und ermöglicht echte SDV-Updates.'
            },
            {
              text: 'Weil Zonen-Controller keine Stromversorgung benötigen.',
              feedback:
                'Auch Zonen-Controller brauchen natürlich Strom (und verteilen ihn sogar intelligent weiter).'
            },
            {
              text: 'Weil dadurch alle Kameras und Radare überflüssig werden.',
              feedback:
                'Die Umfeldsensorik wird genauso gebraucht – die Architektur regelt nur, wie Daten gesammelt und verarbeitet werden.'
            }
          ]
        },
        {
          id: 'm3-q2',
          category: 'Lernziel 2 · SoC-Aufbau',
          reviewAnchor: '#lektion-2',
          reviewLabel: 'Lektion 3.2 ansehen',
          prompt:
            'Welcher Baustein auf einem modernen ADAS-/AD-Chip (SoC) ist speziell dafür optimiert, neuronale Netze für die Bilderkennung millionenfach parallel zu berechnen?',
          correctIndex: 2,
          options: [
            {
              text: 'Die klassische LIN-Bus-Schnittstelle.',
              feedback:
                'LIN ist eine einfache Datenleitung für Nebenverbraucher (z. B. Sitzheizung), kein KI-Rechenkern.'
            },
            {
              text: 'Der Kühlkörper aus Aluminium.',
              feedback:
                'Der Kühlkörper führt nur Abwärme ab – er führt keine Berechnungen durch.'
            },
            {
              text: 'GPU / NPU (KI-Beschleuniger).',
              feedback:
                'Genau! GPUs und spezialisierte NPUs/DLAs verarbeiten tausende parallele Matrix-Operationen gleichzeitig und sind deshalb ideal für neuronale Wahrnehmungsnetze.'
            },
            {
              text: 'Die 12-V-Starterbatterie.',
              feedback:
                'Die Batterie liefert Energie, übernimmt aber keine KI-Berechnungen.'
            }
          ]
        },
        {
          id: 'm3-q3',
          category: 'Lernziel 2 · Sicherheit auf dem Chip',
          reviewAnchor: '#lektion-2',
          reviewLabel: 'Lektion 3.2 ansehen',
          prompt:
            'Was ist die Hauptaufgabe der sogenannten „Safety Island“ (mit Lockstep-Kernen nach ASIL-D) auf einem Fahrzeug-SoC?',
          correctIndex: 0,
          options: [
            {
              text: 'Sie überwacht fortlaufend die korrekte Ausführung und erkennt Rechenfehler sofort, um eine sichere Reaktion auszulösen.',
              feedback:
                'Richtig! Durch doppelte Ausführung und Vergleich (Lockstep) dient die Safety Island als unabhängiger Schutzengel auf dem Chip.'
            },
            {
              text: 'Sie speichert Musik-Playlists und Navigationsfavoriten.',
              feedback:
                'Das gehört ins Infotainment, nicht in die sicherheitskritische Überwachung.'
            },
            {
              text: 'Sie schaltet automatisch das WLAN in Parkhäusern ein.',
              feedback:
                'Mit drahtloser Kommunikation hat die Safety Island nichts zu tun.'
            },
            {
              text: 'Sie ersetzt alle Bremsbeläge an den Vorderrädern.',
              feedback:
                'Physische Bremsen bleiben natürlich nötig – die Safety Island überwacht die Elektronik.'
            }
          ]
        },
        {
          id: 'm3-q4',
          category: 'Lernziel 3 · Fahrzeugvernetzung',
          reviewAnchor: '#lektion-3',
          reviewLabel: 'Lektion 3.3 ansehen',
          prompt:
            'Warum reicht ein klassischer CAN-Bus heute nicht mehr aus, um alle Rohdaten von hochauflösenden Kameras und LiDAR zum Zentralrechner zu schicken?',
          correctIndex: 3,
          options: [
            {
              text: 'Weil CAN-Kabel nur bei Sonnenschein funktionieren.',
              feedback:
                'CAN ist sehr robust und wetterunabhängig – sein Limit ist nicht das Wetter, sondern die Datenrate.'
            },
            {
              text: 'Weil CAN nur für Elektroautos verboten ist.',
              feedback:
                'CAN wird auch in modernen Elektroautos weiter für viele Steuersignale eingesetzt.'
            },
            {
              text: 'Weil CAN die Daten automatisch löscht.',
              feedback:
                'CAN überträgt Nachrichten zuverlässig – nur eben viel kleinere Datenmengen.'
            },
            {
              text: 'Weil seine Bandbreite zu gering ist – moderne Kameras und LiDAR benötigen schnelle Punkt-zu-Punkt-Links (SerDes) und Automotive Ethernet.',
              feedback:
                'Exakt! CAN bleibt ideal für kompakte Steuer- und Statussignale, während Automotive Ethernet (inkl. TSN) und SerDes das schnelle Datenrückgrat bilden.'
            }
          ]
        },
        {
          id: 'm3-q5',
          category: 'Lernziel 4 · Fail-Safe vs. Fail-Operational',
          reviewAnchor: '#lektion-4',
          reviewLabel: 'Lektion 3.4 ansehen',
          prompt:
            'Bei einem Level-3-Fahrzeug im aktiven Stau-Modus fällt plötzlich ein Teil der Stromversorgung aus. Warum reicht „einfach abschalten“ (Fail-Safe) hier nicht aus?',
          correctIndex: 1,
          options: [
            {
              text: 'Weil Level-3-Autos keinen Warnblinker haben.',
              feedback:
                'Natürlich haben sie einen Warnblinker – der allein lenkt und bremst das Auto aber nicht.'
            },
            {
              text: 'Weil der Mensch im Level 3 nicht auf die Straße schaut und Sekunden zur Übernahme braucht – ein zweiter Pfad muss weiter sicher lenken und bremsen (Fail-Operational).',
              feedback:
                'Genau! Erst ab Level 3+ sind redundante Bordnetze, Rechenpfade, Lenk- und Bremsaktoren zwingend erforderlich.'
            },
            {
              text: 'Weil man im Stau niemals bremsen muss.',
              feedback:
                'Gerade im Stau wird ständig angefahren und gebremst.'
            },
            {
              text: 'Weil ein Level-3-Auto per Gesetz gar nicht abschalten darf, selbst wenn es steht.',
              feedback:
                'Nach erfolgter Übernahme oder sicherem Stillstand kann das System selbstverständlich deaktiviert werden.'
            }
          ]
        },
        {
          id: 'm3-q6',
          category: 'Lernziel 1 · Praxisbeispiel BMW Neue Klasse',
          reviewAnchor: '#lektion-5',
          reviewLabel: 'Lektion 3.5 ansehen',
          prompt:
            'Welche Aussage beschreibt das Rechner-Konzept („Superbrains“) der BMW Neuen Klasse (ab dem neuen BMW iX3) am treffendsten?',
          correctIndex: 0,
          options: [
            {
              text: 'Vier zentrale Hochleistungsrechner bündeln Kernfunktionen – das „Superbrain of Automated Driving“ bietet laut BMW rund die 20-fache Rechenleistung der Vorgängergeneration.',
              feedback:
                'Richtig! Die Konzentration auf vier zentrale Superbrains (inkl. Heart of Joy für Fahrdynamik und dem AD-Superbrain) ist ein Kernmerkmal der Neuen Klasse.'
            },
            {
              text: 'Es gibt 150 einzelne Steuergeräte ohne jede Datenverbindung untereinander.',
              feedback:
                'Das wäre genau das Gegenteil der neuen Zonen- und Zentralrechner-Architektur.'
            },
            {
              text: 'Alle Fahrfunktionen laufen vollständig im Smartphone des Fahrers.',
              feedback:
                'Sicherheitskritische Echtzeit-Fahrfunktionen laufen niemals auf einem privaten Smartphone, sondern auf abgesicherter Fahrzeug-Hardware.'
            },
            {
              text: 'Das Auto verzichtet komplett auf Bremsen und nutzt nur Software-Updates.',
              feedback:
                'Software steuert die Hardware – ohne sichere Brems- und Lenkaktoren fährt kein Auto.'
            }
          ]
        }
      ]
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initArchExplorer();
    initSoCExplorer();
    initQuickCheck();
    initFailureSim();
    initModuleQuiz();
  });
})();
