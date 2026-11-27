(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let lastModuleId = null;
  let subView = 'topics';

  root.SAC.pages.renderModule = function (container, moduleId) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { modulesData, topicsData, flashcardsData } = data;
    const { completedTopics, masteredCards } = store.state;

    const idNum = Number(moduleId);
    const mod = modulesData.find((m) => m.id === idNum) || modulesData[0];
    if (lastModuleId !== mod.id) {
      lastModuleId = mod.id;
      subView = 'topics';
    }

    const modCards = flashcardsData.filter((f) => f.moduleId === mod.id);
    const masteredCount = modCards.filter((f) => masteredCards.has(f.id)).length;
    const allDone = mod.topicIds.every((tid) => completedTopics.has(tid));

    const switcherHtml = modulesData
      .map(
        (m) => `<button type="button" data-mod="${m.id}" class="nav-pill mod-sw-pill ${m.id === mod.id ? 'active' : ''}" style="border:1px solid var(--border-subtle);">${escapeHtml(m.code)}: ${escapeHtml(m.title)}</button>`
      )
      .join('');

    const miniNavHtml =
      mod.id === 2 || mod.id === 4
        ? `<div class="mini-navbar" role="navigation" aria-label="${escapeHtml(mod.code)} Interactive Tools">
            <button type="button" data-sub="topics" class="mini-nav-btn mod-sub-btn ${subView === 'topics' ? 'active' : ''}">
              ${icon('book-open', 15)}<span>Topics &amp; Notes (${mod.topicIds.length})</span>
            </button>
            ${
              mod.id === 4
                ? `<button type="button" data-sub="lpp" class="mini-nav-btn mod-sub-btn ${subView === 'lpp' ? 'active' : ''}">${icon('line-chart', 15)}<span>LPP Graphical Method Solver</span></button>`
                : ''
            }
            <button type="button" data-sub="functions" class="mini-nav-btn mod-sub-btn ${subView === 'functions' ? 'active' : ''}">
              ${icon('sparkles', 15)}<span>Function &amp; f'(x) Graph Drawer</span>
            </button>
          </div>`
        : '';

    const topicCardsHtml = mod.topicIds
      .map((tid, idx) => {
        const topic = topicsData[tid];
        if (!topic) return '';
        const isDone = completedTopics.has(tid);
        const subs = topic.subtopics
          .map((sub) => `<span class="badge badge-muted" style="font-size:11.5px;font-weight:500;">${renderMathText(sub)}</span>`)
          .join('');
        return `
          <div class="module-bento-card mod-topic-card" data-tid="${tid}" style="cursor:pointer;padding:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
              <div style="flex:1 1 520px;">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                  <span class="section-num-badge">Topic ${String(idx + 1).padStart(2, '0')}</span>
                  <h2 style="margin:0;font-size:19px;">${escapeHtml(topic.title)}</h2>
                </div>
                <p style="margin:0 0 10px;font-size:14px;color:var(--text-secondary);">${renderMathText(topic.summary)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${subs}</div>
              </div>
              <div class="mod-topic-actions" style="display:flex;align-items:center;gap:10px;">
                <button type="button" data-toggle="${tid}" class="btn btn-sm mod-toggle-btn" title="${isDone ? 'Mark as unread' : 'Mark topic completed'}">
                  ${isDone ? icon('check-circle-2', 16, 'color:var(--success);') : icon('circle', 16, 'color:var(--text-muted);')}
                  <span>${isDone ? 'Completed' : 'Mark Read'}</span>
                </button>
                <button type="button" data-study="${tid}" class="btn btn-sm btn-primary mod-study-btn">
                  <span>Study</span>${icon('arrow-right', 14)}
                </button>
              </div>
            </div>
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">${switcherHtml}</div>
        <div class="module-bento-card" style="margin-bottom:20px;background-image:radial-gradient(circle at top right, ${mod.accent}1f, transparent 60%);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;">
            <div style="max-width:720px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span class="module-numeral" style="color:${mod.accent};">0${mod.id}</span>
                <span class="badge" style="color:${mod.accent};">${escapeHtml(mod.code)} · ${escapeHtml(mod.hours)}</span>
              </div>
              <h1 style="margin:0 0 8px;font-size:28px;">${escapeHtml(mod.title)}</h1>
              <p style="margin:0;color:var(--text-secondary);">${escapeHtml(mod.summary)}</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:210px;">
              ${
                mod.videoPlaylistUrl
                  ? `<a href="${escapeHtml(mod.videoPlaylistUrl)}" target="_blank" rel="noreferrer" class="btn btn-sm">${icon('play-circle', 15)}<span>SAC Video Playlist</span>${icon('external-link', 13)}</a>`
                  : ''
              }
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">Flashcards mastered: ${masteredCount}/${modCards.length}</div>
            </div>
          </div>
        </div>
        ${miniNavHtml}
        <div id="mod-sub-content"></div>
      </div>`;

    const contentEl = container.querySelector('#mod-sub-content');
    if (mod.id === 4 && subView === 'lpp') {
      root.SAC.renderGraphLppLab(contentEl, { embedded: true, initialMode: 'lpp' });
    } else if ((mod.id === 2 || mod.id === 4) && subView === 'functions') {
      root.SAC.renderGraphLppLab(contentEl, { embedded: true, initialMode: 'functions' });
    } else {
      contentEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${topicCardsHtml}
          <div class="callout callout-green" style="margin:0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${icon('check-circle-2', 20, 'color:var(--success);flex-shrink:0;')}
              <div>
                <strong style="font-size:14.5px;">End of ${escapeHtml(mod.code)} Topics (${mod.topicIds.length}/${mod.topicIds.length}) ✓</strong>
                <div style="font-size:12.5px;color:var(--text-secondary);">
                  ${allDone ? `All topics in ${escapeHtml(mod.code)} marked completed.` : `Shift through Topics 01–0${mod.topicIds.length} within ${escapeHtml(mod.code)}.`}
                </div>
              </div>
            </div>
            <span class="badge" style="color:var(--success);border-color:rgba(52,211,153,0.35);background:var(--bg-callout-green);">
              ${icon('check-circle-2', 13)}<span>${escapeHtml(mod.code)} Complete Boundary</span>
            </span>
          </div>
        </div>`;

      contentEl.querySelectorAll('.mod-topic-card').forEach((card) => {
        card.onclick = () => store.navigate(`/topic/${card.dataset.tid}`);
      });
      contentEl.querySelectorAll('.mod-topic-actions').forEach((a) => {
        a.onclick = (e) => e.stopPropagation();
      });
      contentEl.querySelectorAll('.mod-toggle-btn').forEach((btn) => {
        btn.onclick = () => store.toggleTopicComplete(btn.dataset.toggle);
      });
      contentEl.querySelectorAll('.mod-study-btn').forEach((btn) => {
        btn.onclick = () => store.navigate(`/topic/${btn.dataset.study}`);
      });
    }

    container.querySelectorAll('.mod-sw-pill').forEach((btn) => {
      btn.onclick = () => store.navigate(`/module/${btn.dataset.mod}`);
    });
    container.querySelectorAll('.mod-sub-btn').forEach((btn) => {
      btn.onclick = () => {
        subView = btn.dataset.sub;
        root.SAC.pages.renderModule(container, mod.id);
      };
    });
  };
})(window);
