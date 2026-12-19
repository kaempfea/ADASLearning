/**
 * ADASLearning – Wiederverwendbare Quiz-Engine mit Sofort-Feedback,
 * Tastatursteuerung und Lernziel-Review
 */
(function () {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function mount(selector, config) {
    const container =
      typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!container || !config || !Array.isArray(config.questions)) return;

    const passThreshold = config.passThreshold ?? 0.8;
    const questions = config.questions;

    let state = {
      currentIndex: 0,
      selectedOption: null,
      answered: false,
      results: [] // { questionId, category, prompt, reviewAnchor, reviewLabel, isCorrect }
    };

    function handleKeydown(e) {
      if (state.currentIndex >= questions.length) return;
      if (!container.contains(document.activeElement)) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const q = questions[state.currentIndex];
      const key = e.key.toLowerCase();

      if (!state.answered) {
        const numIdx = ['1', '2', '3', '4', '5'].indexOf(key);
        const letterIdx = ['a', 'b', 'c', 'd', 'e'].indexOf(key);
        const picked = numIdx !== -1 ? numIdx : letterIdx;
        if (picked !== -1 && picked < q.options.length) {
          e.preventDefault();
          state.selectedOption = picked;
          render();
          const btn = container.querySelector(
            `[data-option-index="${picked}"]`
          );
          if (btn) btn.focus();
          return;
        }
      }

      if (key === 'enter') {
        if (!state.answered && state.selectedOption !== null) {
          e.preventDefault();
          submitAnswer();
        } else if (state.answered) {
          e.preventDefault();
          nextQuestion();
        }
      }
    }

    function submitAnswer() {
      if (state.selectedOption === null || state.answered) return;
      const q = questions[state.currentIndex];
      const isCorrect = state.selectedOption === q.correctIndex;
      state.answered = true;
      state.results.push({
        questionId: q.id,
        category: q.category || `Frage ${state.currentIndex + 1}`,
        prompt: q.prompt,
        reviewAnchor: q.reviewAnchor || null,
        reviewLabel: q.reviewLabel || 'Zur Lektion',
        selectedIndex: state.selectedOption,
        isCorrect
      });
      render();
      const nextBtn = container.querySelector('#quiz-next-btn');
      if (nextBtn) nextBtn.focus();
    }

    function nextQuestion() {
      state.currentIndex += 1;
      state.selectedOption = null;
      state.answered = false;
      render();
    }

    function render() {
      if (state.currentIndex >= questions.length) {
        renderSummary();
        return;
      }

      const q = questions[state.currentIndex];
      const stepNum = state.currentIndex + 1;
      const total = questions.length;
      const pct = Math.round(((stepNum - 1) / total) * 100);

      container.innerHTML = `
        <div class="quiz-topbar">
          <span class="quiz-counter">Frage ${stepNum} von ${total}</span>
          <span class="badge badge--active">Bestehensgrenze: ${Math.round(passThreshold * 100)} %</span>
        </div>
        <div class="progress-bar" aria-label="Quiz-Fortschritt">
          <div class="progress-bar__fill" style="width: ${pct}%"></div>
        </div>
        <div class="quiz-card">
          <div class="quiz-card__tag">${escapeHtml(q.category || 'Wissenscheck')}</div>
          <p class="quiz-card__prompt" id="quiz-prompt-${stepNum}">${escapeHtml(q.prompt)}</p>
          <div class="quiz-options" role="radiogroup" aria-labelledby="quiz-prompt-${stepNum}">
            ${q.options
              .map((opt, idx) => {
                const classes = ['quiz-option'];
                if (!state.answered && state.selectedOption === idx) {
                  classes.push('is-selected');
                }
                if (state.answered) {
                  if (idx === q.correctIndex) classes.push('is-correct');
                  else if (idx === state.selectedOption) classes.push('is-wrong');
                }
                return `
                  <button
                    type="button"
                    id="quiz-q${stepNum}-opt-${idx}"
                    class="${classes.join(' ')}"
                    data-option-index="${idx}"
                    role="radio"
                    aria-checked="${state.selectedOption === idx ? 'true' : 'false'}"
                    ${state.answered ? 'disabled' : ''}
                  >
                    <span class="quiz-option__key">${LETTERS[idx] || idx + 1}</span>
                    <span>${escapeHtml(opt.text)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${renderFeedback(q)}
          <div class="quiz-actions">
            <span class="quiz-counter">
              ${
                state.answered
                  ? `Bisher richtig: ${state.results.filter((r) => r.isCorrect).length} / ${state.results.length}`
                  : 'Antwort wählen (Tipp: Tasten A–D & Enter).'
              }
            </span>
            <div>
              ${
                !state.answered
                  ? `<button type="button" id="quiz-check-btn" class="btn btn--primary" ${
                      state.selectedOption === null ? 'disabled' : ''
                    }>Antwort prüfen</button>`
                  : `<button type="button" id="quiz-next-btn" class="btn btn--primary">${
                      stepNum < total ? 'Nächste Frage →' : 'Auswertung anzeigen'
                    }</button>`
              }
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.answered) return;
          state.selectedOption = Number(btn.dataset.optionIndex);
          render();
        });
      });

      const checkBtn = container.querySelector('#quiz-check-btn');
      if (checkBtn) {
        checkBtn.addEventListener('click', submitAnswer);
      }

      const nextBtn = container.querySelector('#quiz-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
      }
    }

    function renderFeedback(q) {
      if (!state.answered || state.selectedOption === null) return '';
      const isCorrect = state.selectedOption === q.correctIndex;
      const chosenOption = q.options[state.selectedOption];
      const explanation = chosenOption.feedback || q.explanation || '';

      return `
        <div
          class="quiz-feedback ${isCorrect ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'}"
          role="status"
          aria-live="polite"
        >
          <strong>${isCorrect ? 'Richtig!' : 'Noch nicht ganz.'}</strong>
          ${escapeHtml(explanation)}
        </div>
      `;
    }

    function renderSummary() {
      const total = questions.length;
      const correctCount = state.results.filter((r) => r.isCorrect).length;
      const ratio = total > 0 ? correctCount / total : 0;
      const pct = Math.round(ratio * 100);
      const passed = ratio >= passThreshold;

      if (window.ADASProgress && config.moduleId) {
        window.ADASProgress.saveQuizResult(
          config.moduleId,
          correctCount,
          total,
          passed
        );
      }

      const reviewRows = state.results
        .map((item, idx) => {
          const icon = item.isCorrect ? '✓' : '✗';
          const statusClass = item.isCorrect
            ? 'quiz-review__item--ok'
            : 'quiz-review__item--miss';
          const linkHtml =
            !item.isCorrect && item.reviewAnchor
              ? `<a class="quiz-review__link" href="${escapeHtml(item.reviewAnchor)}">${escapeHtml(item.reviewLabel)} →</a>`
              : '';
          return `
            <li class="quiz-review__item ${statusClass}">
              <span class="quiz-review__icon" aria-hidden="true">${icon}</span>
              <div class="quiz-review__content">
                <div class="quiz-review__cat">Frage ${idx + 1} · ${escapeHtml(item.category)}</div>
                <div class="quiz-review__status">
                  ${item.isCorrect ? 'Sicher gelöst' : 'Noch einmal auffrischen'}
                  ${linkHtml}
                </div>
              </div>
            </li>
          `;
        })
        .join('');

      container.innerHTML = `
        <div class="progress-bar" aria-label="Quiz abgeschlossen">
          <div class="progress-bar__fill" style="width: 100%"></div>
        </div>
        <div class="quiz-summary ${passed ? 'quiz-summary--passed' : ''}" role="status" aria-live="polite">
          <span class="badge ${passed ? 'badge--done' : 'badge--warning'}">
            ${passed ? 'Modul bestanden' : 'Wiederholung empfohlen'}
          </span>
          <div class="quiz-summary__score">${correctCount} / ${total} richtig (${pct} %)</div>
          <p>
            ${
              passed
                ? 'Stark! Du hast die Kernkonzepte dieses Moduls sicher verstanden. Dein Fortschritt wurde lokal gespeichert.'
                : `Für das Bestehen sind mindestens ${Math.round(passThreshold * 100)} % erforderlich. Über die Direktlinks unten kannst du gezielt in offene Themen springen.`
            }
          </p>

          <ul class="quiz-review" aria-label="Lernziel-Auswertung">
            ${reviewRows}
          </ul>

          <div class="quiz-actions">
            <button type="button" id="quiz-retry-btn" class="btn btn--secondary">
              Wissenscheck wiederholen
            </button>
            <a href="../../index.html" class="btn btn--primary">
              Zur Kursübersicht →
            </a>
          </div>
        </div>
      `;

      const retryBtn = container.querySelector('#quiz-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          state = {
            currentIndex: 0,
            selectedOption: null,
            answered: false,
            results: []
          };
          render();
        });
      }
    }

    container.addEventListener('keydown', handleKeydown);
    render();
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  window.ADASQuiz = { mount };
})();
