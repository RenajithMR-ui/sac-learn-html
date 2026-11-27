(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let lastTopicId = null;
  let activeTab = 'notes';
  let m4LabMode = 'lpp';
  const flippedIds = new Set();

  root.SAC.pages.renderTopic = function (container, topicId) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { modulesData, topicsData, flashcardsData, quizzesData } = data;
    const { completedTopics, masteredCards } = store.state;

    if (lastTopicId !== topicId) {
      lastTopicId = topicId;
      activeTab = 'notes';
    }

    const topic = topicsData[topicId];
    if (!topic) {
      container.innerHTML = `
        <div class="container" style="padding-top:32px;">
          <div class="card">
            <h2>Topic not found</h2>
            <p style="color:var(--text-secondary);">No topic exists for ID <code>${escapeHtml(topicId)}</code>. Check <code>js/data/topics.js</code>.</p>
            <button type="button" id="topic-404-home" class="btn btn-primary">Back to Modules</button>
          </div>
        </div>`;
      container.querySelector('#topic-404-home').onclick = () => store.navigate('/');
      return;
    }

    const mod = modulesData.find((m) => m.id === topic.moduleId);
    const modTopicIds = (mod && mod.topicIds) || [];
    const topicCards = flashcardsData.filter((fc) => fc.topicId === topic.id);
    const topicQuizzes = quizzesData.filter((q) => q.topicId === topic.id);
    const isDone = completedTopics.has(topic.id);

    const currentIdx = modTopicIds.indexOf(topic.id);
    const prevTopicId = currentIdx > 0 ? modTopicIds[currentIdx - 1] : null;
    const nextTopicId =
      currentIdx >= 0 && currentIdx + 1 < modTopicIds.length ? modTopicIds[currentIdx + 1] : null;
    const prevTopic = prevTopicId ? topicsData[prevTopicId] : null;
    const nextTopic = nextTopicId ? topicsData[nextTopicId] : null;

    const topSwitcherHtml = modTopicIds
      .map((tid, idx) => {
        const item = topicsData[tid];
        if (!item) return '';
        const isCurrent = tid === topic.id;
        const itemDone = completedTopics.has(tid);
        return `<button type="button" data-tid="${tid}" class="mini-nav-btn topic-sw-btn ${isCurrent ? 'active' : ''}">
          ${itemDone ? icon('check-circle-2', 14, `color:${isCurrent ? '#ffffff' : 'var(--success)'};flex-shrink:0;`) : ''}
          <span>0${idx + 1}. ${escapeHtml(item.title)}</span>
        </button>`;
      })
      .join('');

    const subtopicBadges = topic.subtopics
      .map((sub) => `<span class="badge badge-muted" style="font-size:12px;font-weight:500;">${renderMathText(sub)}</span>`)
      .join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <button type="button" id="topic-back-mod" class="btn btn-sm">
            ${icon('arrow-left', 14)}<span>${escapeHtml(mod.code)} · ${escapeHtml(mod.title)}</span>
          </button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="topic-mark-btn" class="btn btn-sm">
              ${isDone ? icon('check-circle-2', 15, 'color:var(--success);') : icon('circle', 15, 'color:var(--text-muted);')}
              <span>${isDone ? 'Completed' : 'Mark Topic Read'}</span>
            </button>
            ${
              topic.lppPresetIndex !== undefined
                ? `<button type="button" id="topic-lpp-launch" class="btn btn-sm btn-primary">${icon('line-chart', 15)}<span>${topic.id === 'm4-lpp' ? 'Open LPP Solver Tab' : 'Solve in LPP Graph Lab'}</span></button>`
                : ''
            }
            ${
              topic.graphPreset
                ? `<button type="button" id="topic-graph-launch" class="btn btn-sm btn-primary">${icon('line-chart', 15)}<span>${escapeHtml(topic.graphPreset.label)}</span></button>`
                : ''
            }
          </div>
        </div>

        <div class="mini-navbar" aria-label="${escapeHtml(mod.code)} Topic Switcher">
          ${topSwitcherHtml}
          <span class="badge" style="background:var(--bg-callout-green);color:var(--success);border-color:rgba(52,211,153,0.38);margin-left:2px;" title="End of ${escapeHtml(mod.code)}">
            ${icon('check-circle-2', 14)}<span>End of ${escapeHtml(mod.code)}</span>
          </span>
        </div>

        <div class="card" style="margin-bottom:20px;">
          <h1 style="margin:0 0 8px;font-size:28px;">${escapeHtml(topic.title)}</h1>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:15px;">${renderMathText(topic.summary)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">${subtopicBadges}</div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
          <button type="button" data-tab="notes" class="btn btn-sm topic-tab-btn ${activeTab === 'notes' ? 'btn-primary' : ''}">
            ${icon('book-open', 15)}<span>Study Notes (${topic.sections.length})</span>
          </button>
          <button type="button" data-tab="flashcards" class="btn btn-sm topic-tab-btn ${activeTab === 'flashcards' ? 'btn-primary' : ''}">
            ${icon('layers', 15)}<span>Quick Flashcards (${topicCards.length})</span>
          </button>
          <button type="button" data-tab="practice" class="btn btn-sm topic-tab-btn ${activeTab === 'practice' ? 'btn-primary' : ''}">
            ${icon('help-circle', 15)}<span>Topic Quiz (${topicQuizzes.length})</span>
          </button>
          ${
            topic.id === 'm4-lpp'
              ? `<button type="button" data-tab="lpp" class="btn btn-sm topic-tab-btn ${activeTab === 'lpp' ? 'btn-primary' : ''}">${icon('line-chart', 15)}<span>LPP Graphical Solver</span></button>
                 <button type="button" data-tab="functions" class="btn btn-sm topic-tab-btn ${activeTab === 'functions' ? 'btn-primary' : ''}">${icon('sparkles', 15)}<span>f(x) &amp; f'(x) Graph Drawer</span></button>`
              : ''
          }
        </div>

        <div id="topic-tab-body"></div>

        <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:26px;">
          ${
            prevTopic
              ? `<div id="topic-prev-card" class="card card-interactive" style="flex:1 1 260px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  ${icon('arrow-left', 20, 'color:var(--text-secondary);flex-shrink:0;')}
                  <div style="text-align:right;flex:1;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:600;">PREVIOUS IN ${escapeHtml(mod.code.toUpperCase())}</div>
                    <div style="font-size:16px;font-weight:700;">${escapeHtml(prevTopic.title)}</div>
                  </div>
                </div>`
              : ''
          }
          ${
            nextTopic
              ? `<div id="topic-next-card" class="card card-interactive" style="flex:1 1 260px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="font-size:12px;color:var(--text-muted);font-weight:600;">NEXT TOPIC IN ${escapeHtml(mod.code.toUpperCase())}</div>
                    <div style="font-size:17px;font-weight:700;">${escapeHtml(nextTopic.title)}</div>
                  </div>
                  ${icon('arrow-right', 20, 'color:var(--accent);flex-shrink:0;')}
                </div>`
              : `<div class="callout callout-green" style="flex:1 1 280px;margin:0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    ${icon('check-circle-2', 26, 'color:var(--success);flex-shrink:0;')}
                    <div>
                      <div style="font-size:12px;color:var(--success);font-weight:700;">${escapeHtml(mod.code.toUpperCase())} TOPICS FINISHED</div>
                      <div style="font-size:16px;font-weight:700;">You've reached the end of ${escapeHtml(mod.code)}: ${escapeHtml(mod.title)} ✓</div>
                    </div>
                  </div>
                  <button type="button" id="topic-end-back" class="btn btn-sm">${icon('arrow-left', 14)}<span>Back to ${escapeHtml(mod.code)}</span></button>
                </div>`
          }
        </div>
      </div>`;

    const tabBody = container.querySelector('#topic-tab-body');

    if (activeTab === 'notes') {
      const takeawaysHtml = topic.keyTakeaways
        .map((item) => `<li style="font-size:14.5px;">${renderMathText(item)}</li>`)
        .join('');

      const sectionsHtml = topic.sections
        .map((sec) => {
          const examples = sec.workedExamples || (sec.workedExample ? [sec.workedExample] : []);
          const pHtml = (sec.paragraphs || [])
            .map((p) => `<p style="margin:0 0 10px;color:var(--text-secondary);font-size:15px;">${renderMathText(p)}</p>`)
            .join('');
          const bHtml =
            sec.bullets && sec.bullets.length
              ? `<ul style="margin:8px 0 12px;padding-left:20px;display:flex;flex-direction:column;gap:7px;color:var(--text-secondary);font-size:14.5px;">${sec.bullets.map((b) => `<li>${renderMathText(b)}</li>`).join('')}</ul>`
              : '';
          const probsHtml =
            sec.problems && sec.problems.length
              ? `<div style="display:flex;flex-direction:column;gap:12px;margin-top:8px;">${sec.problems
                  .map((prob, pIdx) => {
                    const qText = typeof prob === 'string' ? prob : prob.question;
                    const steps = typeof prob === 'string' ? null : prob.steps;
                    const ansText = typeof prob === 'string' ? null : prob.answer;
                    const solText = typeof prob === 'string' ? null : prob.solution;
                    let solHtml = '';
                    if (steps && steps.length) {
                      solHtml = `
                        <div class="callout callout-green" style="margin:0;padding:12px 16px;font-size:13.8px;width:100%;">
                          <div style="font-weight:700;font-size:12.5px;color:var(--success);letter-spacing:0.04em;margin-bottom:6px;">SOLUTION</div>
                          <ol style="margin:0 0 8px;padding-left:20px;display:flex;flex-direction:column;gap:6px;color:var(--text-secondary);">
                            ${steps.map((st) => `<li>${renderMathText(st)}</li>`).join('')}
                          </ol>
                          ${ansText ? `<div style="padding-top:8px;border-top:1px solid var(--border-subtle);font-weight:600;color:var(--text-primary);"><span style="color:var(--success);margin-right:6px;">Answer:</span>${renderMathText(ansText)}</div>` : ''}
                        </div>`;
                    } else if (solText) {
                      solHtml = `<div class="callout callout-green" style="margin:0;padding:10px 14px;font-size:13.8px;width:100%;"><strong style="color:var(--success);margin-right:6px;">Solution:</strong>${renderMathText(solText)}</div>`;
                    }
                    return `
                  <div class="exam-q-card" style="flex-direction:column;gap:10px;">
                    <div style="display:flex;gap:10px;align-items:flex-start;width:100%;">
                      <span class="section-num-badge">P${pIdx + 1}</span>
                      <div style="flex:1;font-size:14.5px;font-weight:500;color:var(--text-primary);">${renderMathText(qText)}</div>
                    </div>
                    ${solHtml}
                  </div>`;
                  })
                  .join('')}</div>`
              : '';
          const fHtml = sec.formula ? renderMathText(`$$${sec.formula}$$`) : '';
          const kHtml = sec.keyIdea
            ? `<div class="callout"><div style="font-weight:700;font-size:13px;color:var(--accent);margin-bottom:4px;">KEY IDEA</div><div style="font-size:14.5px;">${renderMathText(sec.keyIdea)}</div></div>`
            : '';
          const tHtml = sec.table
            ? `<div class="data-table-wrap"><table class="data-table"><thead><tr>${sec.table.headers.map((h) => `<th>${renderMathText(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${renderMathText(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
            : '';
          const exHtml = examples
            .map(
              (ex, exIdx) => `
              <div class="callout callout-purple" style="margin-bottom:${exIdx === examples.length - 1 ? '0' : '12px'};">
                <div style="font-weight:700;font-size:13px;color:var(--purple);margin-bottom:6px;">${examples.length > 1 ? `WORKED EXAMPLE ${exIdx + 1}` : 'WORKED EXAMPLE'}</div>
                <div style="font-weight:600;margin-bottom:10px;">${renderMathText(ex.problem)}</div>
                <ol style="margin:0 0 10px;padding-left:20px;display:flex;flex-direction:column;gap:6px;">
                  ${ex.steps.map((st) => `<li style="font-size:14px;color:var(--text-secondary);">${renderMathText(st)}</li>`).join('')}
                </ol>
                <div style="padding-top:8px;border-top:1px solid var(--border-subtle);font-size:14px;font-weight:600;">
                  Result: ${renderMathText(ex.answer)}
                </div>
              </div>`
            )
            .join('');

          return `
            <div class="card">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  <span class="section-num-badge">${escapeHtml(sec.num)}</span>
                  <h2 style="margin:0;font-size:20px;">${escapeHtml(sec.title)}</h2>
                </div>
                ${sec.problems && sec.problems.length ? `<span class="badge">${sec.problems.length} Problems</span>` : ''}
              </div>
              ${pHtml}${bHtml}${probsHtml}${fHtml}${kHtml}${tHtml}${exHtml}
            </div>`;
        })
        .join('');

      tabBody.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:18px;">
          <div class="callout callout-green" style="margin:0;">
            <div style="font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">
              ${icon('check-circle-2', 17, 'color:var(--success);')}<span>Key Takeaways</span>
            </div>
            <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;">${takeawaysHtml}</ul>
          </div>
          ${sectionsHtml}
          ${
            topic.id === 'm4-lpp'
              ? `<div class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
                    <div>
                      <span class="badge" style="margin-bottom:6px;">Interactive Platform · Module 4 Topic 3</span>
                      <h2 style="margin:2px 0 0;font-size:21px;">Graph &amp; LPP Interactive Solver</h2>
                    </div>
                    <div class="mini-navbar" style="margin-bottom:0;">
                      <button type="button" id="m4t3-lpp-btn" class="mini-nav-btn ${m4LabMode === 'lpp' ? 'active' : ''}">${icon('line-chart', 15)}<span>LPP Graphical Solver</span></button>
                      <button type="button" id="m4t3-fn-btn" class="mini-nav-btn ${m4LabMode === 'functions' ? 'active' : ''}">${icon('sparkles', 15)}<span>Function &amp; f'(x) Graph Drawer</span></button>
                    </div>
                  </div>
                  <div id="m4t3-inline-lab"></div>
                </div>`
              : ''
          }
        </div>`;

      if (topic.id === 'm4-lpp') {
        const inlineLab = tabBody.querySelector('#m4t3-inline-lab');
        root.SAC.renderGraphLppLab(inlineLab, { embedded: true, initialMode: m4LabMode });
        tabBody.querySelector('#m4t3-lpp-btn').onclick = () => {
          m4LabMode = 'lpp';
          root.SAC.pages.renderTopic(container, topicId);
        };
        tabBody.querySelector('#m4t3-fn-btn').onclick = () => {
          m4LabMode = 'functions';
          root.SAC.pages.renderTopic(container, topicId);
        };
      }
    } else if (activeTab === 'flashcards') {
      if (topicCards.length === 0) {
        tabBody.innerHTML = `<div class="card">No flashcards mapped to this topic yet.</div>`;
      } else {
        tabBody.innerHTML = `<div class="grid-2">${topicCards
          .map((fc) => {
            const flipped = flippedIds.has(fc.id);
            const mastered = masteredCards.has(fc.id);
            return `
              <div style="display:flex;flex-direction:column;gap:8px;">
                <div class="flashcard-scene topic-fc-scene" data-fc="${fc.id}">
                  <div class="flashcard-inner ${flipped ? 'flipped' : ''}">
                    <div class="flashcard-face">
                      <span class="badge badge-muted" style="align-self:flex-start;">Question · Tap to flip</span>
                      <div style="font-size:16px;font-weight:600;">${renderMathText(fc.front)}</div>
                      <span style="font-size:12px;color:var(--text-muted);">Topic: ${escapeHtml(topic.title)}</span>
                    </div>
                    <div class="flashcard-face flashcard-back">
                      <span class="badge" style="align-self:flex-start;">Answer</span>
                      <div style="font-size:15px;">${renderMathText(fc.back)}</div>
                      <span style="font-size:12px;color:var(--text-muted);">Tap to flip back</span>
                    </div>
                  </div>
                </div>
                <button type="button" data-fc="${fc.id}" class="btn btn-sm topic-fc-master ${mastered ? 'btn-primary' : ''}">
                  ${icon('check-circle-2', 15)}<span>${mastered ? 'Mastered ✓' : 'Mark as Mastered'}</span>
                </button>
              </div>`;
          })
          .join('')}</div>`;

        tabBody.querySelectorAll('.topic-fc-scene').forEach((sc) => {
          sc.onclick = () => {
            const id = sc.dataset.fc;
            if (flippedIds.has(id)) flippedIds.delete(id);
            else flippedIds.add(id);
            root.SAC.pages.renderTopic(container, topicId);
          };
        });
        tabBody.querySelectorAll('.topic-fc-master').forEach((btn) => {
          btn.onclick = () => store.toggleMastered(btn.dataset.fc);
        });
      }
    } else if (activeTab === 'practice') {
      tabBody.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <div>
              <h3 style="margin:0;">Quick Check Questions (${topicQuizzes.length})</h3>
              <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Launch the interactive Quiz Runner filtered to Module ${topic.moduleId}.</p>
            </div>
            <button type="button" id="topic-open-quiz" class="btn btn-primary btn-sm">${icon('sparkles', 15)}<span>Open Full Quiz Mode</span></button>
          </div>
          ${topicQuizzes
            .map(
              (q, idx) => `
              <div class="callout" style="margin-bottom:12px;">
                <div style="font-weight:600;margin-bottom:6px;">Q${idx + 1}. ${renderMathText(q.question)}</div>
                <div style="font-size:13.5px;color:var(--text-secondary);">Answer: ${renderMathText(q.options[q.correctIndex])} — ${renderMathText(q.explanation)}</div>
              </div>`
            )
            .join('')}
        </div>`;
      tabBody.querySelector('#topic-open-quiz').onclick = () => store.navigate('/quiz');
    } else if (topic.id === 'm4-lpp' && (activeTab === 'lpp' || activeTab === 'functions')) {
      root.SAC.renderGraphLppLab(tabBody, { embedded: true, initialMode: activeTab });
    }

    container.querySelector('#topic-back-mod').onclick = () => store.navigate(`/module/${topic.moduleId}`);
    container.querySelector('#topic-mark-btn').onclick = () => store.toggleTopicComplete(topic.id);
    const lppBtn = container.querySelector('#topic-lpp-launch');
    if (lppBtn) {
      lppBtn.onclick = () => {
        if (topic.id === 'm4-lpp') {
          m4LabMode = 'lpp';
          activeTab = 'lpp';
          root.SAC.pages.renderTopic(container, topicId);
        } else {
          store.openGraphLab({ mode: 'lpp', lppPresetIndex: topic.lppPresetIndex });
        }
      };
    }
    const gBtn = container.querySelector('#topic-graph-launch');
    if (gBtn) {
      gBtn.onclick = () => store.openGraphLab({ mode: 'functions', expr: topic.graphPreset.expr });
    }
    container.querySelectorAll('.topic-sw-btn').forEach((btn) => {
      btn.onclick = () => store.navigate(`/topic/${btn.dataset.tid}`);
    });
    container.querySelectorAll('.topic-tab-btn').forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.dataset.tab;
        root.SAC.pages.renderTopic(container, topicId);
      };
    });
    const prevCard = container.querySelector('#topic-prev-card');
    if (prevCard) prevCard.onclick = () => store.navigate(`/topic/${prevTopic.id}`);
    const nextCard = container.querySelector('#topic-next-card');
    if (nextCard) nextCard.onclick = () => store.navigate(`/topic/${nextTopic.id}`);
    const endBack = container.querySelector('#topic-end-back');
    if (endBack) endBack.onclick = () => store.navigate(`/module/${mod.id}`);
  };
})(window);
