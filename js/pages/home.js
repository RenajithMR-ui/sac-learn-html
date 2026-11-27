(function (root) {
  root.SAC = root.SAC || {};

  let yearFilter = '2024';

  root.SAC.pages = root.SAC.pages || {};
  root.SAC.pages.renderHome = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { courseConfig, modulesData, topicsData, formulasData, flashcardsData, quizzesData, pyqData } = data;
    const { masteredCards, completedTopics } = store.state;

    const totalTopics = Object.keys(topicsData).length;
    const count2024 = pyqData.questionPapers.filter((p) => p.year === '2024').length;
    const count2025 = pyqData.questionPapers.filter((p) => p.year === '2025').length;
    const filteredPapers = pyqData.questionPapers.filter((p) => p.year === yearFilter).slice(0, 6);

    const modulesHtml = modulesData
      .map((mod) => {
        const modFlashcards = flashcardsData.filter((f) => f.moduleId === mod.id);
        const masteredCount = modFlashcards.filter((f) => masteredCards.has(f.id)).length;
        const cardPct = modFlashcards.length ? Math.round((masteredCount / modFlashcards.length) * 100) : 0;
        const doneTopics = mod.topicIds.filter((tid) => completedTopics.has(tid)).length;

        const topicPills = mod.topicIds
          .map((tid) => {
            const topic = topicsData[tid];
            if (!topic) return '';
            return `<span class="badge badge-muted topic-pill-nav" data-topic="${tid}" style="font-size:11px;font-weight:500;">${escapeHtml(topic.title)}</span>`;
          })
          .join('');

        return `
          <div class="module-bento-card mod-card-nav" data-mod="${mod.id}" style="cursor:pointer;background-image:radial-gradient(circle at top right, ${mod.accent}18, transparent 58%);">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <span class="module-numeral" style="color:${mod.accent};">0${mod.id}</span>
                <div>
                  <div style="font-size:12px;font-weight:700;color:${mod.accent};">${escapeHtml(mod.code)} · ${escapeHtml(mod.hours)}</div>
                  <h3 style="margin:2px 0 0;font-size:19px;">${escapeHtml(mod.title)}</h3>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                ${mod.id === 2 ? `<span class="badge" style="font-size:11px;">f(x) &amp; f'(x) Grapher</span>` : ''}
                ${mod.id === 4 ? `<span class="badge" style="font-size:11px;">LPP &amp; Graph Solver</span>` : ''}
                <span style="font-size:11.5px;color:var(--text-muted);">${doneTopics}/${mod.topicIds.length} topics read</span>
              </div>
            </div>
            <p style="margin:0;font-size:14px;color:var(--text-secondary);">${escapeHtml(mod.summary)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${topicPills}</div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);margin-bottom:6px;">
                <span>Flashcard mastery</span>
                <span>${masteredCount}/${modFlashcards.length} (${cardPct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${cardPct}%;"></div></div>
            </div>
            <div class="mod-footer-stop" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border-subtle);">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${
                  mod.videoPlaylistUrl
                    ? `<a href="${escapeHtml(mod.videoPlaylistUrl)}" target="_blank" rel="noreferrer" class="btn btn-sm">${icon('play-circle', 14)}<span>SAC Videos</span></a>`
                    : ''
                }
              </div>
              <button type="button" class="btn btn-sm btn-primary mod-open-btn" data-mod="${mod.id}">
                <span>Open Module</span>${icon('arrow-right', 14)}
              </button>
            </div>
          </div>`;
      })
      .join('');

    const papersHtml = filteredPapers
      .map((qp) => {
        const is2025 = qp.year === '2025';
        const accentColor = is2025 ? 'var(--success)' : 'var(--accent)';
        return `
        <div class="qp-card ${is2025 ? 'qp-card-2025' : 'qp-card-2024'} home-paper-card" data-paperid="${escapeHtml(qp.id)}" style="cursor:pointer;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
              <span class="badge" style="color:${accentColor};">${icon('calendar', 12)}<span>${escapeHtml(qp.year)} · ${escapeHtml(qp.session)}</span></span>
              <span class="badge badge-muted" style="font-size:11px;">${escapeHtml(qp.examType)}</span>
            </div>
            <h3 style="margin:0 0 4px;font-size:16.5px;">${escapeHtml(qp.title)}</h3>
            <div style="font-size:13px;color:var(--text-secondary);">${escapeHtml(qp.scope)}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-subtle);">
            <span style="font-size:11.5px;color:var(--text-muted);">${qp.isQuestionBank ? 'Module Question Bank' : 'Part A &amp; Part B Questions'}</span>
            <button type="button" class="btn btn-sm btn-primary home-paper-btn" data-paperid="${escapeHtml(qp.id)}">
              <span>View Paper</span>${icon('arrow-right', 13)}
            </button>
          </div>
        </div>`;
      })
      .join('');

    const highlightsHtml = pyqData.ascSelectiveNotes
      .map(
        (item) => `
        <div class="callout highlight-nav" data-mod="${item.moduleId}" style="margin:0;cursor:pointer;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge" style="font-size:11px;">${escapeHtml(item.tag)}</span>
            <span style="font-size:12px;color:var(--text-muted);">Module ${item.moduleId} →</span>
          </div>
          <div style="font-weight:700;font-size:15.5px;margin-bottom:4px;">${escapeHtml(item.title)}</div>
          <div style="font-size:13.5px;color:var(--text-secondary);">${renderMathText(item.note)}</div>
        </div>`
      )
      .join('');

    const endSemPartsHtml = courseConfig.examPattern.endSem.parts
      .map(
        (p) => `
        <div class="callout" style="margin:0;">
          <div style="display:flex;justify-content:space-between;font-weight:700;">
            <span>${escapeHtml(p.name)}</span>
            <span style="color:var(--accent);">${p.marks} Marks</span>
          </div>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${escapeHtml(p.detail)}</div>
        </div>`
      )
      .join('');

    const internalHtml = courseConfig.examPattern.internal.breakdown
      .map(
        (item) => `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
            <span>${escapeHtml(item.label)}</span><strong>${item.marks} Marks</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${(item.marks / courseConfig.examPattern.internal.totalMarks) * 100}%;"></div></div>
        </div>`
      )
      .join('');

    const cosHtml = courseConfig.courseOutcomes
      .map(
        (co) => `
        <div style="display:flex;gap:10px;align-items:flex-start;padding-bottom:10px;border-bottom:1px solid var(--border-subtle);">
          <span class="badge" style="flex-shrink:0;">${escapeHtml(co.code)} · ${escapeHtml(co.level)}</span>
          <span style="font-size:13.5px;color:var(--text-secondary);">${escapeHtml(co.text)}</span>
        </div>`
      )
      .join('');

    const booksHtml = courseConfig.textbooks
      .map(
        (tb) => `
        <div class="callout callout-green" style="margin:0;padding:10px 14px;">
          <div style="font-weight:700;font-size:14px;">${escapeHtml(tb.title)}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);">${escapeHtml(tb.authors)} — ${escapeHtml(tb.scope)}</div>
        </div>`
      )
      .join('');

    container.innerHTML = `
      <div class="container">
        <section class="bento-hero">
          <div class="hero-main-panel">
            <div style="position:relative;z-index:1;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                <span class="badge">${icon('sparkles', 13)}<span>${escapeHtml(courseConfig.heroBadge)}</span></span>
                <span class="badge badge-muted">${escapeHtml(courseConfig.courseCode)} · ${courseConfig.credits} Credits</span>
              </div>
              <h1 class="hero-title">Master Mathematics for <span class="hero-title-accent">Information Science.</span></h1>
              <p class="hero-desc">${escapeHtml(courseConfig.heroDescription)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <button type="button" id="home-start-m1" class="btn btn-primary">
                  ${icon('book-open', 16)}<span>Start Module 1</span>${icon('arrow-right', 15)}
                </button>
                <button type="button" id="home-graph-lab" class="btn">
                  ${icon('line-chart', 16, 'color:var(--accent);')}<span>Graph &amp; LPP Lab</span>
                </button>
                <button type="button" id="home-question-paper" class="btn">
                  ${icon('file-text', 16, 'color:var(--success);')}<span>Question Paper</span>
                </button>
                <button type="button" id="home-mock-test" class="btn">
                  ${icon('help-circle', 16, 'color:var(--warning);')}<span>Mock Test</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="stats-strip" aria-label="Course Overview">
          <div class="stat-box"><div class="stat-value">${modulesData.length}</div><div class="stat-label">Syllabus Modules</div></div>
          <div class="stat-box"><div class="stat-value">${totalTopics}</div><div class="stat-label">GAMAT101 Topics</div></div>
          <div class="stat-box"><div class="stat-value">${pyqData.questionPapers.length}</div><div class="stat-label">SAC Question Papers</div></div>
          <div class="stat-box"><div class="stat-value">${formulasData.length}</div><div class="stat-label">KaTeX Formulas</div></div>
          <div class="stat-box"><div class="stat-value">${flashcardsData.length + quizzesData.length}</div><div class="stat-label">Cards &amp; Quiz Items</div></div>
        </section>

        <div class="section-heading">
          <div>
            <h2>${modulesData.length}-Module Learning Track</h2>
            <p>Structured mathematics study notes with embedded graph tools inside Modules 2 &amp; 4.</p>
          </div>
          <button type="button" id="home-about-btn" class="btn btn-sm">${icon('sparkles', 14)}<span>Customize Base Model</span></button>
        </div>

        <section class="bento-modules">${modulesHtml}</section>

        <div class="section-heading">
          <div>
            <h2>University Question Papers &amp; Year Archive</h2>
            <p>Official SAC KSU CET Mathematics question papers organized by exam year with full web content &amp; interactive KaTeX formatting.</p>
          </div>
          <div class="mini-navbar" style="margin-bottom:0;">
            <button type="button" data-year="2024" class="mini-nav-btn year-btn ${yearFilter === '2024' ? 'active' : ''}">2024 (${count2024})</button>
            <button type="button" data-year="2025" class="mini-nav-btn year-btn ${yearFilter === '2025' ? 'active' : ''}">2025 (${count2025})</button>
          </div>
        </div>

        <section class="grid-3">${papersHtml}</section>

        <div class="section-heading">
          <div>
            <h2>Selective Exam Highlights</h2>
            <p>Curated high-yield takeaways distilled from important topics &amp; practice sets.</p>
          </div>
        </div>

        <section class="grid-2">${highlightsHtml}</section>

        <div class="section-heading">
          <div>
            <h2>Revision Tools &amp; Practice Suite</h2>
            <p>Everything needed for Part A conceptual checks and Part B problem solving.</p>
          </div>
        </div>

        <section class="grid-4">
          <div class="card card-interactive home-tool-nav" data-route="/formulas" style="cursor:pointer;">
            ${icon('file-text', 22, 'color:var(--accent);margin-bottom:10px;')}
            <h3 style="margin:0 0 6px;font-size:16px;">Formula Cheat Sheet</h3>
            <p style="margin:0;font-size:13px;color:var(--text-secondary);">Pin must-know theorems &amp; copy LaTeX expressions in one click.</p>
          </div>
          <div class="card card-interactive home-tool-nav" data-route="/mindmap" style="cursor:pointer;">
            ${icon('git-branch', 22, 'color:var(--purple);margin-bottom:10px;')}
            <h3 style="margin:0 0 6px;font-size:16px;">Syllabus Mind Map</h3>
            <p style="margin:0;font-size:13px;color:var(--text-secondary);">Visual hierarchy linking all ${modulesData.length} modules and ${totalTopics} topics.</p>
          </div>
          <div class="card card-interactive home-tool-nav" data-route="/flashcards" style="cursor:pointer;">
            ${icon('layers', 22, 'color:var(--success);margin-bottom:10px;')}
            <h3 style="margin:0 0 6px;font-size:16px;">LaTeX Flashcards</h3>
            <p style="margin:0;font-size:13px;color:var(--text-secondary);">Active-recall flip cards with persistent mastery tracking.</p>
          </div>
          <div class="card card-interactive home-tool-nav" data-route="/mock-test" style="cursor:pointer;">
            ${icon('help-circle', 22, 'color:var(--warning);margin-bottom:10px;')}
            <h3 style="margin:0 0 6px;font-size:16px;">Mock Test</h3>
            <p style="margin:0;font-size:13px;color:var(--text-secondary);">20-question randomized Mock Test (5 per module) with explained solutions.</p>
          </div>
        </section>

        <div class="section-heading">
          <div>
            <h2>KTU Exam Blueprint &amp; Course Outcomes</h2>
            <p>Assessment weightage and reference textbooks for ${escapeHtml(courseConfig.courseCode)}.</p>
          </div>
        </div>

        <section class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:17px;">End Semester Exam (${courseConfig.examPattern.endSem.totalMarks} Marks · ${escapeHtml(courseConfig.examPattern.endSem.duration)})</h3>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">${endSemPartsHtml}</div>
            <h4 style="margin:0 0 10px;font-size:15px;">Internal Evaluation (${courseConfig.examPattern.internal.totalMarks} Marks)</h4>
            <div style="display:flex;flex-direction:column;gap:10px;">${internalHtml}</div>
          </div>
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:17px;">Course Outcomes &amp; Textbooks</h3>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">${cosHtml}</div>
            <h4 style="margin:0 0 8px;font-size:15px;">Prescribed Textbooks</h4>
            <div style="display:flex;flex-direction:column;gap:8px;">${booksHtml}</div>
          </div>
        </section>
      </div>`;

    container.querySelector('#home-start-m1').onclick = () => store.navigate('/module/1');
    container.querySelector('#home-graph-lab').onclick = () => store.navigate('/graph-lab');
    container.querySelector('#home-question-paper').onclick = () => store.navigate('/pyq');
    container.querySelector('#home-mock-test').onclick = () => store.navigate('/mock-test');
    container.querySelector('#home-about-btn').onclick = () => store.navigate('/about');
    container.querySelectorAll('.mod-card-nav').forEach((card) => {
      card.onclick = () => store.navigate(`/module/${card.dataset.mod}`);
    });
    container.querySelectorAll('.mod-footer-stop').forEach((f) => {
      f.onclick = (e) => e.stopPropagation();
    });
    container.querySelectorAll('.mod-open-btn').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        store.navigate(`/module/${btn.dataset.mod}`);
      };
    });
    container.querySelectorAll('.topic-pill-nav').forEach((pill) => {
      pill.onclick = (e) => {
        e.stopPropagation();
        store.navigate(`/topic/${pill.dataset.topic}`);
      };
    });
    container.querySelectorAll('.year-btn').forEach((btn) => {
      btn.onclick = () => {
        yearFilter = btn.dataset.year;
        root.SAC.pages.renderHome(container);
      };
    });
    container.querySelectorAll('.home-paper-card').forEach((card) => {
      card.onclick = () => {
        const paper = pyqData.questionPapers.find((p) => p.id === card.dataset.paperid);
        if (paper && store.openPaper) store.openPaper(paper);
        else store.navigate('/pyq');
      };
    });
    container.querySelectorAll('.home-paper-btn').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const paper = pyqData.questionPapers.find((p) => p.id === btn.dataset.paperid);
        if (paper && store.openPaper) store.openPaper(paper);
        else store.navigate('/pyq');
      };
    });
    container.querySelectorAll('.highlight-nav').forEach((el) => {
      el.onclick = () => store.navigate(`/module/${el.dataset.mod}`);
    });
    container.querySelectorAll('.home-tool-nav').forEach((el) => {
      el.onclick = () => store.navigate(el.dataset.route);
    });
  };
})(window);
