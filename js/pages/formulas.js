(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let moduleFilter = 'all';
  let onlyPinned = false;
  let query = '';
  let copiedId = null;

  root.SAC.pages.renderFormulas = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { formulasData, modulesData } = data;
    const { pinnedFormulas } = store.state;

    container.innerHTML = `
      <div class="container formula-page" style="padding-top:24px;">
        <div class="formula-page-header" style="margin-bottom:20px;">
          <span class="badge" style="margin-bottom:6px;">Quick Revision · KaTeX Rendered</span>
          <h1 class="formula-page-title" style="margin:4px 0 6px;font-size:28px;">Formula &amp; Theorem Cheat Sheet</h1>
          <p class="formula-page-subtitle" style="margin:0;color:var(--text-secondary);">Pin must-know equations for last-minute exam revision or copy LaTeX expressions directly.</p>
        </div>
        <div class="card formula-filter-card" style="margin-bottom:18px;padding:16px;">
          <div class="formula-filter-row" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <div class="formula-filter-search" style="position:relative;flex:1 1 220px;min-width:0;">
              ${icon('search', 15, 'position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--text-muted);pointer-events:none;')}
              <input id="form-search" type="text" class="input" style="padding-left:34px;" placeholder="Filter formulas or theorems..." value="${escapeHtml(query)}" />
            </div>
            <select id="form-mod-sel" class="select formula-filter-select" style="width:210px;">
              <option value="all" ${moduleFilter === 'all' ? 'selected' : ''}>All 4 Modules</option>
              ${modulesData.map((m) => `<option value="${m.id}" ${moduleFilter === String(m.id) ? 'selected' : ''}>${escapeHtml(m.code)}: ${escapeHtml(m.title)}</option>`).join('')}
            </select>
            <button type="button" id="form-pin-btn" class="btn btn-sm formula-pin-btn ${onlyPinned ? 'btn-primary' : ''}">
              ${icon('pin', 14)}<span>Pinned (${pinnedFormulas.size})</span>
            </button>
          </div>
        </div>
        <div id="form-grid"></div>
      </div>`;

    function renderGrid() {
      const q = query.trim().toLowerCase();
      const filtered = formulasData.filter((f) => {
        if (moduleFilter !== 'all' && f.moduleId !== Number(moduleFilter)) return false;
        if (onlyPinned && !pinnedFormulas.has(f.id)) return false;
        if (
          q &&
          !f.title.toLowerCase().includes(q) &&
          !f.category.toLowerCase().includes(q) &&
          !f.note.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      });

      const gridEl = container.querySelector('#form-grid');
      if (filtered.length === 0) {
        gridEl.innerHTML = `<div class="card" style="text-align:center;color:var(--text-secondary);">No formulas match the selected filter.</div>`;
        return;
      }

      gridEl.innerHTML = `<div class="grid-2 formula-grid">${filtered
        .map((f) => {
          const isPinned = pinnedFormulas.has(f.id);
          return `
            <div class="card formula-card" style="display:flex;flex-direction:column;gap:10px;">
              <div class="formula-card-top" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div class="formula-card-badges" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0;flex:1 1 auto;">
                  <span class="badge">Module ${f.moduleId}</span>
                  <span class="badge badge-muted">${escapeHtml(f.category)}</span>
                </div>
                <div class="formula-card-actions" style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" data-copy="${f.id}" class="icon-btn form-copy-btn" title="Copy LaTeX">
                    ${copiedId === f.id ? icon('check', 14, 'color:var(--success);') : icon('copy', 14)}
                  </button>
                  <button type="button" data-pin="${f.id}" class="icon-btn form-pin-toggle" title="Pin formula" style="${isPinned ? 'border-color:var(--accent);color:var(--accent);' : ''}">
                    ${icon('pin', 14)}
                  </button>
                </div>
              </div>
              <h3 style="margin:0;font-size:17px;">${escapeHtml(f.title)}</h3>
              <div class="formula-math-wrap">${renderMathText(`$$${f.latex}$$`)}</div>
              <p class="formula-card-note" style="margin:0;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(f.note)}</p>
            </div>`;
        })
        .join('')}</div>`;

      gridEl.querySelectorAll('.form-copy-btn').forEach((btn) => {
        btn.onclick = async () => {
          const item = formulasData.find((x) => x.id === btn.dataset.copy);
          if (!item) return;
          try {
            await navigator.clipboard.writeText(item.latex);
            copiedId = item.id;
            renderGrid();
            setTimeout(() => {
              copiedId = null;
              renderGrid();
            }, 1500);
          } catch {
            // clipboard fallback
          }
        };
      });
      gridEl.querySelectorAll('.form-pin-toggle').forEach((btn) => {
        btn.onclick = () => store.togglePinFormula(btn.dataset.pin);
      });
    }

    container.querySelector('#form-search').oninput = (e) => {
      query = e.target.value;
      renderGrid();
    };
    container.querySelector('#form-mod-sel').onchange = (e) => {
      moduleFilter = e.target.value;
      renderGrid();
    };
    container.querySelector('#form-pin-btn').onclick = () => {
      onlyPinned = !onlyPinned;
      root.SAC.pages.renderFormulas(container);
    };

    renderGrid();
  };
})(window);
