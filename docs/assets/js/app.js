/**
 * ADASLearning – Gemeinsame UI-Logik (Kursübersicht, Lesefortschritt, Scroll-Spy)
 */
(function () {
  function initReadingProgress() {
    const fill = document.getElementById('reading-progress-fill');
    if (!fill) return;

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      fill.style.width = `${pct}%`;
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initScrollSpy() {
    const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
    if (!tocLinks.length) return;

    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    if (!sections.length) return;

    const tocList = document.querySelector('.toc-list');
    let lastActiveLink = null;

    function keepChipVisible(link) {
      // Mobile: Inhaltsverzeichnis ist eine horizontal scrollbare Chip-Leiste
      if (!tocList || tocList.scrollWidth <= tocList.clientWidth + 1) return;
      const listRect = tocList.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const delta = linkRect.left - listRect.left - (listRect.width - linkRect.width) / 2;
      tocList.scrollTo({ left: tocList.scrollLeft + delta, behavior: 'smooth' });
    }

    function updateActive() {
      const offset = window.matchMedia('(max-width: 1024px)').matches ? 150 : 120;
      let activeItem = sections[0];

      for (const item of sections) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= offset) {
          activeItem = item;
        }
      }

      tocLinks.forEach((l) => {
        l.classList.remove('is-active');
        l.removeAttribute('aria-current');
      });
      if (activeItem) {
        activeItem.link.classList.add('is-active');
        activeItem.link.setAttribute('aria-current', 'location');
        if (activeItem.link !== lastActiveLink) {
          lastActiveLink = activeItem.link;
          keepChipVisible(activeItem.link);
        }
      }
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  function updateHeaderProgress() {
    if (!window.ADASProgress) return;
    const stats = window.ADASProgress.getOverallStats();

    const headerText = document.getElementById('header-progress-text');
    const headerFill = document.getElementById('header-progress-fill');
    if (headerText) {
      headerText.textContent = `${stats.passedTotal}/${stats.totalModules} Module`;
    }
    if (headerFill) {
      headerFill.style.width = `${stats.percentAll}%`;
    }
  }

  function renderCourseOverview() {
    const grid = document.getElementById('curriculum-grid');
    if (!grid || !window.ADASCurriculum || !window.ADASProgress) return;

    const modules = window.ADASCurriculum;
    const stats = window.ADASProgress.getOverallStats();

    const overviewFill = document.getElementById('overview-progress-fill');
    const overviewLabel = document.getElementById('overview-progress-label');
    const resetBtn = document.getElementById('reset-progress-btn');

    if (overviewFill) {
      overviewFill.style.width = `${stats.percentAll}%`;
    }
    if (overviewLabel) {
      overviewLabel.textContent = `${stats.passedTotal} von ${stats.totalModules} Modulen abgeschlossen (${stats.availableModules} Modul aktuell freigeschaltet)`;
    }
    if (resetBtn && !resetBtn.dataset.bound) {
      resetBtn.dataset.bound = 'true';
      resetBtn.addEventListener('click', () => {
        window.ADASProgress.resetAll();
        renderCourseOverview();
        updateHeaderProgress();
      });
    }

    grid.innerHTML = modules
      .map((mod) => {
        const prog = window.ADASProgress.getModuleProgress(mod.id);
        const isAvailable = mod.status === 'available';
        const isDone = prog.quizPassed;

        let badgeClass = 'badge--planned';
        let badgeLabel = 'In Vorbereitung';
        if (isDone) {
          badgeClass = 'badge--done';
          badgeLabel = `Bestanden (${prog.bestScore} %)`;
        } else if (isAvailable) {
          badgeClass = 'badge--active';
          badgeLabel = prog.visited ? 'Gestartet' : 'Verfügbar';
        }

        const cardModifier = isDone
          ? 'module-card--completed'
          : isAvailable
            ? 'module-card--available'
            : '';

        const ctaLabel = isDone
          ? 'Wiederholen →'
          : isAvailable
            ? 'Modul starten →'
            : 'Gliederung ansehen →';

        return `
          <article class="module-card ${cardModifier}">
            <div class="module-card__top">
              <span class="module-card__num">Modul ${mod.number}</span>
              <span class="badge ${badgeClass}">${badgeLabel}</span>
            </div>
            <h3 class="module-card__title">${mod.title}</h3>
            <p class="module-card__desc">${mod.description}</p>
            <ul class="module-card__topics">
              ${mod.topics.map((t) => `<li>${t}</li>`).join('')}
            </ul>
            <div class="module-card__footer">
              <span>${mod.duration} · ${mod.level}</span>
              <a class="module-card__link" id="open-${mod.id}" href="./modules/${mod.slug}/index.html">
                ${ctaLabel}
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateModuleSidebarStatus() {
    const statusBadge = document.getElementById('sidebar-module-status');
    const scoreEl = document.getElementById('sidebar-module-score');
    const moduleId = document.body.dataset.moduleId;
    if (!moduleId || !window.ADASProgress) return;

    window.ADASProgress.markVisited(moduleId);
    const prog = window.ADASProgress.getModuleProgress(moduleId);

    if (statusBadge) {
      statusBadge.textContent = prog.quizPassed
        ? 'Bestanden'
        : prog.visited
          ? 'In Bearbeitung'
          : 'Offen';
    }
    if (scoreEl) {
      scoreEl.textContent = prog.quizCompleted ? `${prog.bestScore} %` : '—';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReadingProgress();
    initScrollSpy();
    updateHeaderProgress();
    renderCourseOverview();
    updateModuleSidebarStatus();
  });

  window.addEventListener('adas:progress-updated', () => {
    updateHeaderProgress();
    renderCourseOverview();
    updateModuleSidebarStatus();
  });
})();
