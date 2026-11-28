(function (root) {
  root.SAC = root.SAC || {};

  const STORAGE_KEYS = {
    theme: 'sac_learn_gamat101_theme',
    mastered: 'sac_learn_gamat101_mastered_cards',
    completedTopics: 'sac_learn_gamat101_completed_topics',
    pinnedFormulas: 'sac_learn_gamat101_pinned_formulas',
  };

  function readSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify([...setObj]));
    } catch {
      // ignore storage errors
    }
  }

  const state = {
    theme: (function () {
      try {
        return localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
      } catch {
        return 'dark';
      }
    })(),
    hash: window.location.hash || '#/',
    masteredCards: readSet(STORAGE_KEYS.mastered),
    completedTopics: readSet(STORAGE_KEYS.completedTopics),
    pinnedFormulas: readSet(STORAGE_KEYS.pinnedFormulas),
    searchOpen: false,
    drawerOpen: false,
    graphLabLaunch: null,
    paperLaunch: null,
  };

  const listeners = new Set();
  function emit() {
    listeners.forEach((fn) => fn(state));
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }
  applyTheme();

  window.addEventListener('hashchange', function () {
    state.hash = window.location.hash || '#/';
    state.drawerOpen = false;
    emit();
  });

  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.searchOpen = !state.searchOpen;
      root.SAC.renderSearchModal && root.SAC.renderSearchModal();
    }
    if (e.key === 'Escape' && state.searchOpen) {
      state.searchOpen = false;
      root.SAC.renderSearchModal && root.SAC.renderSearchModal();
    }
  });

  root.SAC.store = {
    state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    navigate(to) {
      const target = to.startsWith('#') ? to : '#' + to;
      state.drawerOpen = false;
      if (window.location.hash === target) {
        emit();
      } else {
        window.location.hash = target;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      } catch {
        // ignore
      }
      emit();
    },
    toggleMastered(cardId) {
      if (state.masteredCards.has(cardId)) state.masteredCards.delete(cardId);
      else state.masteredCards.add(cardId);
      saveSet(STORAGE_KEYS.mastered, state.masteredCards);
      emit();
    },
    toggleTopicComplete(topicId) {
      if (state.completedTopics.has(topicId)) state.completedTopics.delete(topicId);
      else state.completedTopics.add(topicId);
      saveSet(STORAGE_KEYS.completedTopics, state.completedTopics);
      emit();
    },
    togglePinFormula(formulaId) {
      if (state.pinnedFormulas.has(formulaId)) state.pinnedFormulas.delete(formulaId);
      else state.pinnedFormulas.add(formulaId);
      saveSet(STORAGE_KEYS.pinnedFormulas, state.pinnedFormulas);
      emit();
    },
    openGraphLab(launchConfig) {
      state.graphLabLaunch = Object.assign({}, launchConfig, { ts: Date.now() });
      this.navigate('/graph-lab');
    },
    openPaper(paper) {
      state.paperLaunch = { id: paper.id, year: paper.year, ts: Date.now() };
      this.navigate('/pyq');
    },
    setSearchOpen(open) {
      state.searchOpen = Boolean(open);
      root.SAC.renderSearchModal && root.SAC.renderSearchModal();
    },
    toggleDrawer() {
      state.drawerOpen = !state.drawerOpen;
      root.SAC.renderNavbar && root.SAC.renderNavbar();
    },
  };
})(window);
