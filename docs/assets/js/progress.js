/**
 * ADASLearning – Lernfortschritt-Speicherung (localStorage)
 */
(function () {
  const STORAGE_KEY = 'adaslearning_progress_v1';

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { modules: {} };
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && parsed.modules
        ? parsed
        : { modules: {} };
    } catch {
      return { modules: {} };
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorieren, falls Storage im Browser gesperrt ist
    }
  }

  function getModuleProgress(moduleId) {
    const state = loadState();
    return (
      state.modules[moduleId] || {
        visited: false,
        quizCompleted: false,
        quizPassed: false,
        bestScore: 0,
        totalQuestions: 0,
        updatedAt: null
      }
    );
  }

  function markVisited(moduleId) {
    const state = loadState();
    const prev = getModuleProgress(moduleId);
    state.modules[moduleId] = {
      ...prev,
      visited: true,
      updatedAt: new Date().toISOString()
    };
    saveState(state);
  }

  function saveQuizResult(moduleId, correctCount, totalQuestions, passed) {
    const state = loadState();
    const prev = getModuleProgress(moduleId);
    const pct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    state.modules[moduleId] = {
      ...prev,
      visited: true,
      quizCompleted: true,
      quizPassed: prev.quizPassed || passed,
      bestScore: Math.max(prev.bestScore || 0, pct),
      lastScore: pct,
      correctCount,
      totalQuestions,
      updatedAt: new Date().toISOString()
    };
    saveState(state);
    window.dispatchEvent(new CustomEvent('adas:progress-updated'));
  }

  function getOverallStats() {
    const modules = (window.ADASCurriculum || []).filter((m) => !m.excludeFromProgress);
    const available = modules.filter((m) => m.status === 'available');
    const state = loadState();

    const passedAvailable = available.filter(
      (m) => state.modules[m.id] && state.modules[m.id].quizPassed
    ).length;

    const passedTotal = modules.filter(
      (m) => state.modules[m.id] && state.modules[m.id].quizPassed
    ).length;

    return {
      totalModules: modules.length,
      availableModules: available.length,
      passedAvailable,
      passedTotal,
      percentAvailable:
        available.length > 0 ? Math.round((passedAvailable / available.length) * 100) : 0,
      percentAll:
        modules.length > 0 ? Math.round((passedTotal / modules.length) * 100) : 0
    };
  }

  function resetAll() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorieren
    }
    window.dispatchEvent(new CustomEvent('adas:progress-updated'));
  }

  window.ADASProgress = {
    getModuleProgress,
    markVisited,
    saveQuizResult,
    getOverallStats,
    resetAll
  };
})();
