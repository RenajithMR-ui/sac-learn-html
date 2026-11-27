(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  let testQuestions = null;
  let answers = {};
  let submitted = false;
  const openSolutions = new Set();

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function generateMockTest(previousIds) {
    const { mockTestBank, modulesData } = root.SAC.data;
    const prev = previousIds || new Set();
    const selected = [];
    modulesData.forEach((mod) => {
      const pool = mockTestBank.filter((q) => q.moduleId === mod.id);
      const fresh = shuffleArray(pool.filter((q) => !prev.has(q.id)));
      const fallback = shuffleArray(pool.filter((q) => prev.has(q.id)));
      selected.push(...fresh.concat(fallback).slice(0, 5));
    });
    return selected;
  }

  root.SAC.pages.renderQuiz = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { modulesData, topicsData } = data;

    if (!testQuestions) {
      testQuestions = generateMockTest();
    }

    const answeredCount = Object.keys(answers).length;

    let totalCorrect = 0;
    const byModule = modulesData.map((m) => ({
      moduleId: m.id,
      code: m.code,
      title: m.title,
      accent: m.accent,
      correct: 0,
      total: 0,
    }));

    if (submitted) {
      testQuestions.forEach((q) => {
        const mEntry = byModule.find((b) => b.moduleId === q.moduleId);
        if (mEntry) mEntry.total += 1;
        if (answers[q.id] === q.correctIndex) {
          totalCorrect += 1;
          if (mEntry) mEntry.correct += 1;
        }
      });
    }

    const summaryHtml = submitted
      ? `<div class="card" style="margin-bottom:22px;border-color:var(--accent);background:var(--bg-surface);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:14px;">
              ${icon('award', 40, 'color:var(--accent);')}
              <div>
                <div style="font-size:13px;font-weight:700;color:var(--accent);text-transform:uppercase;">Mock Test Evaluated</div>
                <h2 style="margin:2px 0 0;font-size:26px;">Score: ${totalCorrect} / ${testQuestions.length} (${Math.round((totalCorrect / testQuestions.length) * 100)}%)</h2>
              </div>
            </div>
            <button type="button" id="mock-retest-top" class="btn btn-primary">${icon('rotate-ccw', 15)}<span>Retest (New 20 Questions)</span></button>
          </div>
          <div class="grid-4" style="gap:10px;">
            ${byModule
              .map(
                (m) => `
              <div class="stat-box" style="text-align:left;padding:10px 14px;">
                <div style="font-size:12px;font-weight:700;color:${m.accent};">${escapeHtml(m.code)}</div>
                <div style="font-size:18px;font-weight:700;margin-top:2px;">${m.correct} / ${m.total}</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(m.title)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const questionsHtml = testQuestions
      .map((q, idx) => {
        const picked = answers[q.id];
        const hasPicked = picked !== undefined;
        const isQuestionCorrect = submitted && picked === q.correctIndex;
        const isOpen = openSolutions.has(q.id);
        const mod = modulesData.find((m) => m.id === q.moduleId);
        const topic = topicsData[q.topicId];

        const cardBorder = submitted ? (isQuestionCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--border-subtle)';
        const statusBadge = submitted
          ? `<span class="badge" style="color:${isQuestionCorrect ? 'var(--success)' : 'var(--danger)'};background:${isQuestionCorrect ? 'var(--bg-callout-green)' : 'rgba(248, 113, 113, 0.12)'};">${isQuestionCorrect ? 'Correct (+1)' : hasPicked ? 'Incorrect (0)' : 'Unanswered (0)'}</span>`
          : '';

        const optionsHtml = q.options
          .map((opt, optIdx) => {
            const isSelected = picked === optIdx;
            const isRightOpt = optIdx === q.correctIndex;
            let borderColor = isSelected ? 'var(--accent)' : 'var(--border-subtle)';
            let bg = isSelected ? 'rgba(56, 189, 248, 0.08)' : 'var(--bg-surface)';
            if (submitted) {
              if (isRightOpt) {
                borderColor = 'var(--success)';
                bg = 'var(--bg-callout-green)';
              } else if (isSelected && !isRightOpt) {
                borderColor = 'var(--danger)';
                bg = 'rgba(248, 113, 113, 0.12)';
              }
            }
            return `
              <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-radius:10px;border:1px solid ${borderColor};background:${bg};cursor:${submitted ? 'default' : 'pointer'};font-size:14.5px;">
                <span style="display:flex;align-items:center;gap:10px;">
                  <input type="radio" class="mock-radio" name="mock-q-${escapeHtml(q.id)}" data-qid="${escapeHtml(q.id)}" value="${optIdx}" ${isSelected ? 'checked' : ''} ${submitted ? 'disabled' : ''} style="accent-color:var(--accent);width:16px;height:16px;cursor:${submitted ? 'default' : 'pointer'};" />
                  <strong style="min-width:22px;">(${OPTION_LETTERS[optIdx]})</strong>
                  <span>${renderMathText(opt)}</span>
                </span>
                ${submitted && isRightOpt ? icon('check-circle-2', 18, 'color:var(--success);flex-shrink:0;') : ''}
                ${submitted && isSelected && !isRightOpt ? icon('x-circle', 18, 'color:var(--danger);flex-shrink:0;') : ''}
              </label>`;
          })
          .join('');

        const solutionBlock = submitted
          ? `<div style="margin-top:12px;">
              <button type="button" data-qid="${escapeHtml(q.id)}" class="btn btn-sm mock-sol-toggle ${isOpen ? 'btn-primary' : ''}">
                ${icon(isOpen ? 'chevron-up' : 'chevron-down', 14)}
                <span>${isOpen ? 'Hide Explained Solution' : 'View Explained Solution'}</span>
              </button>
              ${
                isOpen
                  ? `<div class="callout callout-green" style="margin-top:10px;margin-bottom:0;">
                      <div style="font-weight:700;margin-bottom:6px;color:var(--success);">Explained Solution · ${escapeHtml(q.source)}</div>
                      <ol style="margin:0 0 8px 18px;padding:0;font-size:14px;line-height:1.6;">
                        ${q.steps.map((st) => `<li style="margin-bottom:4px;">${renderMathText(st)}</li>`).join('')}
                      </ol>
                      <div style="font-weight:700;font-size:14px;padding-top:6px;border-top:1px solid var(--border-subtle);">
                        Answer: ${renderMathText(q.answer)}
                      </div>
                    </div>`
                  : ''
              }
            </div>`
          : '';

        return `
          <div class="card" style="border-color:${cardBorder};">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="badge">Question ${idx + 1} / ${testQuestions.length}</span>
                ${mod ? `<span class="badge badge-muted" style="color:${mod.accent};">${escapeHtml(mod.code)}</span>` : ''}
                ${topic ? `<span class="badge badge-muted">${escapeHtml(topic.title)}</span>` : ''}
              </div>
              ${statusBadge}
            </div>
            <div style="font-size:16.5px;font-weight:600;margin-bottom:14px;">${renderMathText(q.question)}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">${optionsHtml}</div>
            ${solutionBlock}
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;max-width:920px;">
        <div class="card" style="margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="badge" style="margin-bottom:6px;">Thomas' Calculus (13th Ed.) · Randomized 20-Question Mock Test</span>
              <h1 style="margin:4px 0 6px;font-size:28px;">Mathematics Mock Test</h1>
              <p style="margin:0;color:var(--text-secondary);font-size:14.5px;">20 randomly selected MCQs — 5 questions from each of the 4 modules. Select an option for each question and click Submit.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="mock-retest-hdr" class="btn btn-sm">${icon('rotate-ccw', 14)}<span>${submitted ? 'Retest' : 'New Random Set'}</span></button>
            </div>
          </div>
          <div style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);margin-bottom:6px;">
              <span id="mock-progress-label">Progress: ${answeredCount} / ${testQuestions.length} answered</span>
              <span>5 Questions × 4 Modules</span>
            </div>
            <div class="progress-track"><div id="mock-progress-fill" class="progress-fill" style="width:${(answeredCount / testQuestions.length) * 100}%;"></div></div>
          </div>
        </div>

        ${summaryHtml}

        <div style="display:flex;flex-direction:column;gap:16px;">${questionsHtml}</div>

        <div class="card" style="margin-top:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div id="mock-footer-status" style="font-size:14px;color:var(--text-secondary);">
            ${submitted ? `Final Score: ${totalCorrect} / ${testQuestions.length} (${Math.round((totalCorrect / testQuestions.length) * 100)}%)` : `${answeredCount} of ${testQuestions.length} questions answered`}
          </div>
          ${
            !submitted
              ? `<button type="button" id="mock-submit-btn" class="btn btn-primary"><span>Submit Mock Test</span></button>`
              : `<button type="button" id="mock-retest-bottom" class="btn btn-primary">${icon('rotate-ccw', 15)}<span>Retest (New 20 Questions)</span></button>`
          }
        </div>
      </div>`;

    function doRetest() {
      const prevIds = new Set(testQuestions.map((q) => q.id));
      testQuestions = generateMockTest(prevIds);
      answers = {};
      submitted = false;
      openSolutions.clear();
      root.SAC.pages.renderQuiz(container);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    container.querySelector('#mock-retest-hdr').onclick = doRetest;
    const topRetest = container.querySelector('#mock-retest-top');
    if (topRetest) topRetest.onclick = doRetest;
    const botRetest = container.querySelector('#mock-retest-bottom');
    if (botRetest) botRetest.onclick = doRetest;

    const submitBtn = container.querySelector('#mock-submit-btn');
    if (submitBtn) {
      submitBtn.onclick = () => {
        submitted = true;
        root.SAC.pages.renderQuiz(container);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }

    container.querySelectorAll('.mock-radio').forEach((radio) => {
      radio.onchange = () => {
        if (submitted) return;
        answers[radio.dataset.qid] = Number(radio.value);
        const cnt = Object.keys(answers).length;
        const lbl = container.querySelector('#mock-progress-label');
        const fill = container.querySelector('#mock-progress-fill');
        const foot = container.querySelector('#mock-footer-status');
        if (lbl) lbl.textContent = `Progress: ${cnt} / ${testQuestions.length} answered`;
        if (fill) fill.style.width = `${(cnt / testQuestions.length) * 100}%`;
        if (foot) foot.textContent = `${cnt} of ${testQuestions.length} questions answered`;
      };
    });

    container.querySelectorAll('.mock-sol-toggle').forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        if (openSolutions.has(qid)) openSolutions.delete(qid);
        else openSolutions.add(qid);
        root.SAC.pages.renderQuiz(container);
      };
    });
  };
})(window);
