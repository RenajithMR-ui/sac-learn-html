(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  let moduleFilter = 'all';
  let countLimit = 'all';
  let started = false;
  let qIndex = 0;
  let selected = null;
  let score = 0;
  let streak = 0;
  let finished = false;

  root.SAC.pages.renderQuiz = function (container) {
    const { data, icon, renderMathText, escapeHtml } = root.SAC;
    const { quizzesData, modulesData } = data;

    const filtered =
      moduleFilter === 'all'
        ? quizzesData
        : quizzesData.filter((q) => q.moduleId === Number(moduleFilter));
    const questions = countLimit === 'all' ? filtered : filtered.slice(0, Number(countLimit));

    function startQuiz() {
      started = true;
      qIndex = 0;
      selected = null;
      score = 0;
      streak = 0;
      finished = false;
      root.SAC.pages.renderQuiz(container);
    }

    if (!started) {
      container.innerHTML = `
        <div class="container" style="padding-top:24px;max-width:760px;">
          <div class="card">
            <span class="badge" style="margin-bottom:8px;">Self Assessment · Instant Explanations</span>
            <h1 style="margin:4px 0 8px;font-size:28px;">Mathematics Practice Quiz</h1>
            <p style="margin:0 0 18px;color:var(--text-secondary);">Test concepts from Differential Calculus, Multivariable Calculus, Extrema, Lagrange Multipliers, and LPP.</p>
            <div class="grid-2" style="margin-bottom:18px;">
              <label style="font-size:13.5px;font-weight:600;">Filter by Module
                <select id="quiz-mod-sel" class="select" style="margin-top:6px;">
                  <option value="all" ${moduleFilter === 'all' ? 'selected' : ''}>All 4 Modules (${quizzesData.length} questions)</option>
                  ${modulesData.map((m) => `<option value="${m.id}" ${moduleFilter === String(m.id) ? 'selected' : ''}>${escapeHtml(m.code)}: ${escapeHtml(m.title)}</option>`).join('')}
                </select>
              </label>
              <label style="font-size:13.5px;font-weight:600;">Question Count
                <select id="quiz-cnt-sel" class="select" style="margin-top:6px;">
                  <option value="5" ${countLimit === '5' ? 'selected' : ''}>5 Questions</option>
                  <option value="10" ${countLimit === '10' ? 'selected' : ''}>10 Questions</option>
                  <option value="all" ${countLimit === 'all' ? 'selected' : ''}>All Available (${filtered.length})</option>
                </select>
              </label>
            </div>
            <button type="button" id="quiz-start-btn" class="btn btn-primary" ${questions.length === 0 ? 'disabled' : ''}>Start Quiz (${questions.length} Questions)</button>
          </div>
        </div>`;

      container.querySelector('#quiz-mod-sel').onchange = (e) => {
        moduleFilter = e.target.value;
        root.SAC.pages.renderQuiz(container);
      };
      container.querySelector('#quiz-cnt-sel').onchange = (e) => {
        countLimit = e.target.value;
        root.SAC.pages.renderQuiz(container);
      };
      container.querySelector('#quiz-start-btn').onclick = startQuiz;
      return;
    }

    if (finished) {
      const pct = Math.round((score / questions.length) * 100);
      container.innerHTML = `
        <div class="container" style="padding-top:24px;max-width:680px;">
          <div class="card" style="text-align:center;padding:34px;">
            ${icon('award', 44, 'color:var(--accent);margin-bottom:10px;')}
            <h1 style="margin:0 0 8px;">Quiz Complete!</h1>
            <p style="font-size:18px;margin:0 0 18px;">Score: <strong>${score}</strong> / ${questions.length} (${pct}%)</p>
            <div style="display:flex;justify-content:center;gap:10px;">
              <button type="button" id="quiz-retry" class="btn btn-primary">${icon('rotate-ccw', 15)}<span>Retry Quiz</span></button>
              <button type="button" id="quiz-settings" class="btn">Change Settings</button>
            </div>
          </div>
        </div>`;
      container.querySelector('#quiz-retry').onclick = startQuiz;
      container.querySelector('#quiz-settings').onclick = () => {
        started = false;
        root.SAC.pages.renderQuiz(container);
      };
      return;
    }

    const current = questions[qIndex];
    const pctDone = ((qIndex + (selected !== null ? 1 : 0)) / questions.length) * 100;

    const optionsHtml = current.options
      .map((opt, idx) => {
        const isPicked = selected === idx;
        const isCorrect = idx === current.correctIndex;
        let borderColor = 'var(--border-subtle)';
        let bg = 'var(--bg-surface)';
        if (selected !== null) {
          if (isCorrect) {
            borderColor = 'var(--success)';
            bg = 'var(--bg-callout-green)';
          } else if (isPicked) {
            borderColor = 'var(--danger)';
            bg = 'rgba(248, 113, 113, 0.12)';
          }
        }
        return `
          <button type="button" data-opt="${idx}" class="btn quiz-opt-btn" style="justify-content:space-between;text-align:left;padding:13px 16px;border-color:${borderColor};background:${bg};">
            <span>${renderMathText(opt)}</span>
            ${selected !== null && isCorrect ? icon('check-circle-2', 18, 'color:var(--success);') : ''}
            ${selected !== null && isPicked && !isCorrect ? icon('x-circle', 18, 'color:var(--danger);') : ''}
          </button>`;
      })
      .join('');

    const expHtml =
      selected !== null
        ? `<div class="callout" style="margin-top:18px;">
            <div style="font-weight:700;margin-bottom:4px;">Explanation</div>
            <div style="font-size:14.5px;">${renderMathText(current.explanation)}</div>
            <div style="margin-top:12px;display:flex;justify-content:flex-end;">
              <button type="button" id="quiz-next-btn" class="btn btn-primary btn-sm">${qIndex + 1 >= questions.length ? 'Finish Quiz' : 'Next Question →'}</button>
            </div>
          </div>`
        : '';

    container.innerHTML = `
      <div class="container" style="padding-top:24px;max-width:780px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="badge">Question ${qIndex + 1} of ${questions.length} · Module ${current.moduleId}</span>
          <span class="badge badge-muted">${icon('flame', 14, 'color:var(--warning);')}<span>Streak: ${streak}</span></span>
        </div>
        <div class="progress-track" style="margin-bottom:18px;"><div class="progress-fill" style="width:${pctDone}%;"></div></div>
        <div class="card">
          <div style="font-size:18px;font-weight:600;margin-bottom:18px;">${renderMathText(current.question)}</div>
          <div style="display:flex;flex-direction:column;gap:10px;">${optionsHtml}</div>
          ${expHtml}
        </div>
      </div>`;

    container.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.onclick = () => {
        if (selected !== null) return;
        selected = Number(btn.dataset.opt);
        if (selected === current.correctIndex) {
          score += 1;
          streak += 1;
        } else {
          streak = 0;
        }
        root.SAC.pages.renderQuiz(container);
      };
    });
    const nextBtn = container.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (qIndex + 1 >= questions.length) finished = true;
        else {
          qIndex += 1;
          selected = null;
        }
        root.SAC.pages.renderQuiz(container);
      };
    }
  };
})(window);
