(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let moduleFilter = 'all';
  let statusFilter = 'all';
  let index = 0;
  let flipped = false;

  root.SAC.pages.renderFlashcards = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { flashcardsData, modulesData, topicsData } = data;
    const { masteredCards } = store.state;

    const deck = flashcardsData.filter((fc) => {
      if (moduleFilter !== 'all' && fc.moduleId !== Number(moduleFilter)) return false;
      if (statusFilter === 'mastered' && !masteredCards.has(fc.id)) return false;
      if (statusFilter === 'unmastered' && masteredCards.has(fc.id)) return false;
      return true;
    });

    const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
    const current = deck[safeIndex];
    const masteredPct = Math.round((masteredCards.size / flashcardsData.length) * 100);

    const cardHtml = !current
      ? `<div class="card" style="text-align:center;padding:36px;"><p style="color:var(--text-secondary);">No flashcards match this filter.</p></div>`
      : `<div>
          <div id="fc-scene" class="flashcard-scene">
            <div class="flashcard-inner ${flipped ? 'flipped' : ''}" style="min-height:270px;">
              <div class="flashcard-face">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-muted">Module ${current.moduleId} · ${escapeHtml((topicsData[current.topicId] && topicsData[current.topicId].title) || '')}</span>
                  <span style="font-size:12px;color:var(--text-muted);">Card ${safeIndex + 1} / ${deck.length}</span>
                </div>
                <div style="font-size:20px;font-weight:600;text-align:center;padding:14px 8px;">${renderMathText(current.front)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);text-align:center;">Click card to reveal answer</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge">Answer</span>
                  <span style="font-size:12px;color:var(--text-muted);">Card ${safeIndex + 1} / ${deck.length}</span>
                </div>
                <div style="font-size:17px;text-align:center;padding:14px 8px;">${renderMathText(current.back)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);text-align:center;">Click card to flip back</div>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px;">
            <div style="display:flex;gap:8px;">
              <button type="button" id="fc-prev" class="btn">${icon('arrow-left', 16)}<span>Previous</span></button>
              <button type="button" id="fc-flip" class="btn">${icon('rotate-cw', 16)}<span>Flip</span></button>
              <button type="button" id="fc-next" class="btn"><span>Next</span>${icon('arrow-right', 16)}</button>
            </div>
            <button type="button" id="fc-master" class="btn ${masteredCards.has(current.id) ? 'btn-primary' : ''}">
              ${icon('check-circle-2', 16)}<span>${masteredCards.has(current.id) ? 'Mastered ✓' : 'Mark as Mastered'}</span>
            </button>
          </div>
        </div>`;

    container.innerHTML = `
      <div class="container" style="padding-top:24px;max-width:880px;">
        <div style="margin-bottom:18px;">
          <span class="badge" style="margin-bottom:6px;">Active Recall · ${masteredCards.size}/${flashcardsData.length} Mastered (${masteredPct}%)</span>
          <h1 style="margin:4px 0 6px;font-size:28px;">Mathematics Flashcards</h1>
          <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${masteredPct}%;"></div></div>
        </div>
        <div class="card" style="padding:14px;margin-bottom:18px;">
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <select id="fc-mod-sel" class="select" style="width:240px;">
              <option value="all" ${moduleFilter === 'all' ? 'selected' : ''}>All 4 Modules</option>
              ${modulesData.map((m) => `<option value="${m.id}" ${moduleFilter === String(m.id) ? 'selected' : ''}>${escapeHtml(m.code)}: ${escapeHtml(m.title)}</option>`).join('')}
            </select>
            <select id="fc-stat-sel" class="select" style="width:180px;">
              <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All Cards</option>
              <option value="unmastered" ${statusFilter === 'unmastered' ? 'selected' : ''}>Needs Review</option>
              <option value="mastered" ${statusFilter === 'mastered' ? 'selected' : ''}>Mastered Only</option>
            </select>
          </div>
        </div>
        ${cardHtml}
      </div>`;

    container.querySelector('#fc-mod-sel').onchange = (e) => {
      moduleFilter = e.target.value;
      index = 0;
      flipped = false;
      root.SAC.pages.renderFlashcards(container);
    };
    container.querySelector('#fc-stat-sel').onchange = (e) => {
      statusFilter = e.target.value;
      index = 0;
      flipped = false;
      root.SAC.pages.renderFlashcards(container);
    };

    if (current) {
      const go = (delta) => {
        flipped = false;
        index = (safeIndex + delta + deck.length) % deck.length;
        root.SAC.pages.renderFlashcards(container);
      };
      container.querySelector('#fc-scene').onclick = () => {
        flipped = !flipped;
        root.SAC.pages.renderFlashcards(container);
      };
      container.querySelector('#fc-flip').onclick = () => {
        flipped = !flipped;
        root.SAC.pages.renderFlashcards(container);
      };
      container.querySelector('#fc-prev').onclick = () => go(-1);
      container.querySelector('#fc-next').onclick = () => go(1);
      container.querySelector('#fc-master').onclick = () => store.toggleMastered(current.id);
    }
  };
})(window);
