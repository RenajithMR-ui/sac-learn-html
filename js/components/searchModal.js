(function (root) {
  root.SAC = root.SAC || {};

  let currentQuery = '';

  root.SAC.renderSearchModal = function () {
    const mount = document.getElementById('search-modal-root');
    if (!mount) return;

    const { store, data, icon, escapeHtml } = root.SAC;
    if (!store.state.searchOpen) {
      mount.innerHTML = '';
      return;
    }

    mount.innerHTML = `
      <div id="search-backdrop" class="modal-backdrop">
        <div id="search-panel" class="modal-panel">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
            ${icon('search', 18, 'color:var(--accent);flex-shrink:0;')}
            <input id="search-modal-input" type="text" class="input" placeholder="Search topics, theorems, LPP, Lagrange, gradients, flashcards..." value="${escapeHtml(currentQuery)}" />
            <button type="button" id="search-close-btn" class="icon-btn">${icon('x', 16)}</button>
          </div>
          <div id="search-results-body" style="display:flex;flex-direction:column;gap:16px;"></div>
        </div>
      </div>`;

    const inputEl = document.getElementById('search-modal-input');
    inputEl.focus();
    inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);

    document.getElementById('search-backdrop').onclick = function () {
      store.setSearchOpen(false);
    };
    document.getElementById('search-panel').onclick = function (e) {
      e.stopPropagation();
    };
    document.getElementById('search-close-btn').onclick = function () {
      store.setSearchOpen(false);
    };

    function renderResults() {
      const q = currentQuery.trim().toLowerCase();
      const allTopics = Object.values(data.topicsData);
      const topics = !q
        ? allTopics.slice(0, 5)
        : allTopics.filter(
            (t) =>
              t.title.toLowerCase().includes(q) ||
              t.summary.toLowerCase().includes(q) ||
              t.subtopics.some((s) => s.toLowerCase().includes(q))
          );
      const formulas = !q
        ? data.formulasData.slice(0, 4)
        : data.formulasData.filter(
            (f) =>
              f.title.toLowerCase().includes(q) ||
              f.category.toLowerCase().includes(q) ||
              f.note.toLowerCase().includes(q)
          );
      const flashcards = !q
        ? []
        : data.flashcardsData
            .filter((fc) => fc.front.toLowerCase().includes(q) || fc.back.toLowerCase().includes(q))
            .slice(0, 5);

      const resBody = document.getElementById('search-results-body');
      let html = '';

      if (topics.length > 0) {
        html += `<div><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">TOPICS</div><div style="display:flex;flex-direction:column;gap:6px;">${topics
          .map(
            (t) => `<button type="button" data-route="/topic/${t.id}" class="btn search-go-btn" style="justify-content:space-between;text-align:left;padding:10px 12px;"><span style="display:flex;align-items:center;gap:8px;">${icon('book-open', 15, 'color:var(--accent);')}<span>${escapeHtml(t.title)}</span></span><span class="badge badge-muted">Module ${t.moduleId}</span></button>`
          )
          .join('')}</div></div>`;
      }
      if (formulas.length > 0) {
        html += `<div><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">FORMULAS &amp; THEOREMS</div><div style="display:flex;flex-direction:column;gap:6px;">${formulas
          .map(
            (f) => `<button type="button" data-route="/formulas" class="btn search-go-btn" style="justify-content:space-between;text-align:left;padding:10px 12px;"><span style="display:flex;align-items:center;gap:8px;">${icon('file-text', 15, 'color:var(--purple);')}<span>${escapeHtml(f.title)}</span></span><span class="badge badge-muted">Module ${f.moduleId}</span></button>`
          )
          .join('')}</div></div>`;
      }
      if (flashcards.length > 0) {
        html += `<div><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">FLASHCARDS</div><div style="display:flex;flex-direction:column;gap:6px;">${flashcards
          .map(
            (fc) => `<button type="button" data-route="/flashcards" class="btn search-go-btn" style="justify-content:space-between;text-align:left;padding:10px 12px;"><span style="display:flex;align-items:center;gap:8px;">${icon('layers', 15, 'color:var(--success);')}<span>${escapeHtml(fc.front.slice(0, 72))}${fc.front.length > 72 ? '…' : ''}</span></span><span class="badge badge-muted">M${fc.moduleId}</span></button>`
          )
          .join('')}</div></div>`;
      }
      if (!topics.length && !formulas.length && !flashcards.length) {
        html = `<div style="padding:20px;text-align:center;color:var(--text-secondary);">No matching study items found for "${escapeHtml(currentQuery)}".</div>`;
      }

      resBody.innerHTML = html;
      resBody.querySelectorAll('.search-go-btn').forEach((btn) => {
        btn.onclick = function () {
          currentQuery = '';
          store.setSearchOpen(false);
          store.navigate(btn.dataset.route);
        };
      });
    }

    inputEl.oninput = function () {
      currentQuery = inputEl.value;
      renderResults();
    };
    renderResults();
  };
})(window);
