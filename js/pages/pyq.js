(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let yearFilter = '2024';
  let activePaperId = null;
  let moduleFilter = 'all';
  const openHints = new Set();

  root.SAC.pages.renderPyq = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { pyqData } = data;

    let launchedFromHome = false;
    if (store.state.paperLaunch) {
      yearFilter = store.state.paperLaunch.year || 'all';
      activePaperId = store.state.paperLaunch.id || null;
      store.state.paperLaunch = null;
      launchedFromHome = Boolean(activePaperId);
    }

    const allPapers = pyqData.questionPapers;
    const count2024 = allPapers.filter((p) => p.year === '2024').length;
    const count2025 = allPapers.filter((p) => p.year === '2025').length;

    const papers = allPapers.filter((p) =>
      yearFilter === 'all' ? true : p.year === yearFilter
    );
    const activePaper = papers.find((p) => p.id === activePaperId) || null;

    const questions =
      moduleFilter === 'all'
        ? pyqData.sampleQuestions
        : pyqData.sampleQuestions.filter((q) => q.moduleId === Number(moduleFilter));

    const papersHtml = papers
      .map((qp) => {
        const is2025 = qp.year === '2025';
        const isActive = qp.id === activePaperId;
        const accentColor = is2025 ? 'var(--success)' : 'var(--accent)';
        const cardCls = `qp-card${is2025 ? ' qp-card-2025' : ' qp-card-2024'}${isActive ? (is2025 ? ' qp-card-active-2025' : ' qp-card-active-2024') : ''}`;
        return `
        <div class="${cardCls}" data-paperid="${escapeHtml(qp.id)}" style="cursor:pointer;">
          <div>
            <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:8px;">
              <span class="badge" style="color:${accentColor};">${icon('calendar', 12)}<span>${escapeHtml(qp.year)} · ${escapeHtml(qp.session)}</span></span>
              <span class="badge badge-muted" style="font-size:11px;">${escapeHtml(qp.examType)}</span>
            </div>
            <div style="font-weight:700;font-size:15.5px;margin-bottom:3px;">${escapeHtml(qp.title)}</div>
            <div style="font-size:13px;color:var(--text-secondary);">${escapeHtml(qp.scope)}</div>
          </div>
          <div style="margin-top:10px;font-size:12.5px;color:${accentColor};font-weight:600;">
            ${isActive ? '▲ Close Paper' : '▼ View Full Paper'}
          </div>
        </div>`;
      })
      .join('');

    const paperViewerHtml = activePaper && root.SAC.renderExamPaperHtml
      ? root.SAC.renderExamPaperHtml(activePaper)
      : '';

    const heatHtml = pyqData.topicHeatmap
      .map(
        (row) => `
        <tr>
          <td><span class="badge badge-muted">Module ${row.moduleId}</span></td>
          <td>${escapeHtml(row.topic)}</td>
          <td>${escapeHtml(row.part)}</td>
          <td>${row.avgMarks}</td>
          <td><span class="badge" style="color:${row.heat === 'high' ? 'var(--warning)' : 'var(--accent)'};">${icon('flame', 12)}<span>${row.heat === 'high' ? 'Very High' : 'Medium'}</span></span></td>
        </tr>`
      )
      .join('');

    const qsHtml = questions
      .map((q) => {
        const isOpen = openHints.has(q.id);
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <span class="badge">Module ${q.moduleId}</span>
                <span class="badge badge-muted">${escapeHtml(q.part)} · ${q.marks} Marks</span>
              </div>
              ${
                q.id === 'pyq-8'
                  ? `<button type="button" id="pyq-lpp-launch" class="btn btn-sm btn-primary">${icon('line-chart', 14)}<span>Solve in LPP Graph Lab</span></button>`
                  : ''
              }
            </div>
            <div style="font-size:15.5px;font-weight:500;margin-bottom:10px;">${renderMathText(q.question)}</div>
            <button type="button" data-qid="${q.id}" class="btn btn-sm pyq-hint-btn">
              ${isOpen ? icon('chevron-up', 14) : icon('chevron-down', 14)}
              <span>${isOpen ? 'Hide Solution Hint' : 'Show Solution Hint'}</span>
            </button>
            ${isOpen ? `<div class="callout callout-green" style="margin-bottom:0;">${renderMathText(q.hint)}</div>` : ''}
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;">
        <div style="margin-bottom:20px;">
          <span class="badge" style="margin-bottom:6px;">${escapeHtml(pyqData.summary.examFormat)}</span>
          <h1 style="margin:4px 0 6px;font-size:28px;">University Question Papers &amp; PYQ Analyzer</h1>
          <p style="margin:0;color:var(--text-secondary);">Year-wise SAC KSU CET question papers with full content, topic weightage heatmap, and model practice problems.</p>
        </div>
        <div class="card" style="margin-bottom:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <h2 style="margin:0;font-size:19px;">Official Question Papers by Year</h2>
            <div class="mini-navbar" style="margin-bottom:0;">
              <button type="button" data-year="all" class="mini-nav-btn pyq-year-btn ${yearFilter === 'all' ? 'active' : ''}">All Years</button>
              <button type="button" data-year="2024" class="mini-nav-btn pyq-year-btn ${yearFilter === '2024' ? 'active' : ''}">2024 (${count2024})</button>
              <button type="button" data-year="2025" class="mini-nav-btn pyq-year-btn ${yearFilter === '2025' ? 'active' : ''}">2025 (${count2025})</button>
            </div>
          </div>
          <div class="grid-3" style="${activePaper ? 'margin-bottom:20px;' : ''}">${papersHtml}</div>
          ${paperViewerHtml ? `<div id="pyq-paper-viewer" style="scroll-margin-top:84px;">${paperViewerHtml}</div>` : ''}
        </div>
        <div class="card" style="margin-bottom:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h2 style="margin:0;font-size:19px;">High-Yield Topic Heatmap</h2>
          </div>
          <div class="data-table-wrap" style="margin:0;">
            <table class="data-table">
              <thead><tr><th>Module</th><th>Topic / Pattern</th><th>Exam Part</th><th>Avg Marks</th><th>Priority</th></tr></thead>
              <tbody>${heatHtml}</tbody>
            </table>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;font-size:20px;">Model &amp; PYQ Practice Set</h2>
          <select id="pyq-mod-sel" class="select pyq-filter-select" style="width:200px;">
            <option value="all" ${moduleFilter === 'all' ? 'selected' : ''}>All 4 Modules</option>
            <option value="1" ${moduleFilter === '1' ? 'selected' : ''}>Module 1</option>
            <option value="2" ${moduleFilter === '2' ? 'selected' : ''}>Module 2</option>
            <option value="3" ${moduleFilter === '3' ? 'selected' : ''}>Module 3</option>
            <option value="4" ${moduleFilter === '4' ? 'selected' : ''}>Module 4</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">${qsHtml}</div>
      </div>`;

    container.querySelectorAll('.pyq-year-btn').forEach((btn) => {
      btn.onclick = () => {
        yearFilter = btn.dataset.year;
        activePaperId = null;
        root.SAC.pages.renderPyq(container);
      };
    });
    container.querySelectorAll('[data-paperid]').forEach((card) => {
      card.onclick = () => {
        const pid = card.dataset.paperid;
        activePaperId = activePaperId === pid ? null : pid;
        root.SAC.pages.renderPyq(container);
        if (activePaperId) {
          setTimeout(() => {
            const viewer = container.querySelector('#pyq-paper-viewer');
            if (viewer && viewer.scrollIntoView) {
              viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 60);
        }
      };
    });
    const closeBtn = container.querySelector('.exam-close-btn');
    if (closeBtn) {
      closeBtn.onclick = () => {
        activePaperId = null;
        root.SAC.pages.renderPyq(container);
      };
    }
    container.querySelector('#pyq-mod-sel').onchange = (e) => {
      moduleFilter = e.target.value;
      root.SAC.pages.renderPyq(container);
    };
    container.querySelectorAll('.pyq-hint-btn').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.qid;
        if (openHints.has(id)) openHints.delete(id);
        else openHints.add(id);
        root.SAC.pages.renderPyq(container);
      };
    });
    const lppBtn = container.querySelector('#pyq-lpp-launch');
    if (lppBtn) {
      lppBtn.onclick = () => store.openGraphLab({ mode: 'lpp', lppPresetIndex: 0 });
    }
    if (launchedFromHome) {
      setTimeout(() => {
        const viewer = container.querySelector('#pyq-paper-viewer');
        if (viewer && viewer.scrollIntoView) {
          viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  };
})(window);
