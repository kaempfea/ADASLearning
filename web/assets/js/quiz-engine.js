/**
 * ADASLearning – Wiederverwendbare Quiz-Engine mit Sofort-Feedback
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
      results: [] // { questionId, selectedIndex, isCorrect }
    };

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
                  : 'Wähle eine Antwortoption aus.'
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

      // Events binden
      container.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.answered) return;
          state.selectedOption = Number(btn.dataset.optionIndex);
          render();
        });
      });

      const checkBtn = container.querySelector('#quiz-check-btn');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          if (state.selectedOption === null || state.answered) return;
          const isCorrect = state.selectedOption === q.correctIndex;
          state.answered = true;
          state.results.push({
            questionId: q.id,
            selectedIndex: state.selectedOption,
            isCorrect
          });
          render();
        });
      }

      const nextBtn = container.querySelector('#quiz-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          state.currentIndex += 1;
          state.selectedOption = null;
          state.answered = false;
          render();
        });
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
                : `Für das Bestehen sind mindestens ${Math.round(passThreshold * 100)} % erforderlich. Schau dir die markierten Themen oben kurz an und probiere den Wissenscheck noch einmal.`
            }
          </p>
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
