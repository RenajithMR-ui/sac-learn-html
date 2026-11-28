(function (root) {
  root.SAC = root.SAC || {};

  const NAV_ITEMS = [
    { label: 'Modules', route: '#/', match: (h) => h === '#/' || h.startsWith('#/module') || h.startsWith('#/topic'), icon: 'book-open' },
    { label: 'Graph & LPP', route: '#/graph-lab', match: (h) => h.startsWith('#/graph-lab'), icon: 'line-chart' },
    { label: 'Question Papers', route: '#/pyq', match: (h) => h.startsWith('#/pyq'), icon: 'calculator' },
    { label: 'Formulas', route: '#/formulas', match: (h) => h.startsWith('#/formulas'), icon: 'file-text' },
    { label: 'Mind Map', route: '#/mindmap', match: (h) => h.startsWith('#/mindmap'), icon: 'git-branch' },
    { label: 'Flashcards', route: '#/flashcards', match: (h) => h.startsWith('#/flashcards'), icon: 'layers' },
    { label: 'Mock Test', route: '#/mock-test', match: (h) => h.startsWith('#/mock-test') || h.startsWith('#/quiz'), icon: 'help-circle' },
  ];

  root.SAC.renderNavbar = function () {
    const header = document.getElementById('site-header');
    if (!header) return;
    const { store, data, icon, escapeHtml } = root.SAC;
    const { theme, hash, drawerOpen } = store.state;
    const { courseConfig } = data;

    const ksucetSrc = theme === 'dark' ? 'assets/ksucet-dark.png' : 'assets/ksucet-light.png';
    const sacLogoSrc = theme === 'dark' ? 'assets/logo-dark.png' : 'assets/logo-light.png';

    const navHtml = NAV_ITEMS.map(
      (item) => `<button type="button" data-route="${item.route}" class="nav-pill nav-go ${item.match(hash) ? 'active' : ''}">${icon(item.icon, 13.5)}<span>${item.label}</span></button>`
    ).join('');

    const drawerHtml = drawerOpen
      ? `<div class="mobile-drawer">${NAV_ITEMS.map(
          (item) => `<button type="button" data-route="${item.route}" class="nav-pill nav-go ${item.match(hash) ? 'active' : ''}">${icon(item.icon, 14)}<span>${item.label}</span></button>`
        ).join('')}</div>`
      : '';

    header.innerHTML = `
      <div class="container header-inner">
        <a href="#/" id="brand-home-link" class="brand-link">
          <div class="brand-logos">
            <img src="${ksucetSrc}" alt="KSU CET" class="brand-logo-img" />
            <span class="brand-divider" aria-hidden="true"></span>
            <img src="${sacLogoSrc}" alt="SAC LEARN logo" class="brand-logo-img" />
          </div>
          <div class="brand-text-wrap">
            <span class="brand-title">${escapeHtml(courseConfig.brandName)}</span>
            <span class="brand-subtitle">${escapeHtml(courseConfig.brandSubtitle)}</span>
          </div>
        </a>
        <nav class="nav-links" aria-label="Main Navigation">${navHtml}</nav>
        <div class="header-actions">
          <button type="button" id="nav-search-btn" class="icon-btn search-trigger-btn" title="Search topics, formulas, flashcards (Ctrl+K)" aria-label="Open search">
            <span class="search-trigger-left">${icon('search', 14, 'color:var(--accent);flex-shrink:0;')}<span class="search-placeholder-text">Search topics, formulas...</span></span>
            <span class="kbd-hint">Ctrl+K</span>
          </button>
          <button type="button" id="nav-theme-btn" class="icon-btn theme-toggle-btn" title="${theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}" aria-label="${theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}">
            ${theme === 'dark' ? icon('sun', 15) : icon('moon', 15)}
          </button>
          <button type="button" id="nav-drawer-btn" class="icon-btn mobile-menu-btn" aria-label="Toggle navigation drawer">
            ${drawerOpen ? icon('x', 17) : icon('menu', 17)}
          </button>
        </div>
      </div>
      ${drawerHtml}`;

    header.querySelector('#brand-home-link').onclick = (e) => {
      e.preventDefault();
      store.navigate('#/');
    };
    header.querySelectorAll('.nav-go').forEach((btn) => {
      btn.onclick = () => store.navigate(btn.dataset.route);
    });
    header.querySelector('#nav-search-btn').onclick = () => store.setSearchOpen(true);
    header.querySelector('#nav-theme-btn').onclick = () => store.toggleTheme();
    header.querySelector('#nav-drawer-btn').onclick = () => store.toggleDrawer();
  };

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const { courseConfig } = root.SAC.data;
    const { escapeHtml } = root.SAC;
    footer.innerHTML = `
      <div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <span>${escapeHtml(courseConfig.footer.copyright)}</span>
        <span class="footer-credit"><span>Developed by</span><strong class="footer-credit-name">Renajith M R</strong></span>
      </div>`;
  }

  function renderView() {
    root.SAC.renderNavbar();
    const main = document.getElementById('main-view');
    const route = (root.SAC.store.state.hash || '#/').replace(/^#/, '') || '/';
    const pages = root.SAC.pages;

    if (route === '/' || route === '') {
      pages.renderHome(main);
    } else if (route.startsWith('/module/')) {
      pages.renderModule(main, route.replace('/module/', ''));
    } else if (route.startsWith('/topic/')) {
      pages.renderTopic(main, route.replace('/topic/', ''));
    } else if (route.startsWith('/graph-lab')) {
      root.SAC.renderGraphLppLab(main, { embedded: false });
    } else if (route.startsWith('/formulas')) {
      pages.renderFormulas(main);
    } else if (route.startsWith('/mindmap')) {
      pages.renderMindMap(main);
    } else if (route.startsWith('/flashcards')) {
      pages.renderFlashcards(main);
    } else if (route.startsWith('/quiz') || route.startsWith('/mock-test')) {
      pages.renderQuiz(main);
    } else if (route.startsWith('/pyq')) {
      pages.renderPyq(main);
    } else if (route.startsWith('/about')) {
      pages.renderAbout(main);
    } else {
      pages.renderHome(main);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderFooter();
    renderView();
    root.SAC.store.subscribe(renderView);
  });
})(window);
