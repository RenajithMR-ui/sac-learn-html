(function (root) {
  root.SAC = root.SAC || {};

  root.SAC.renderExamPaperHtml = function (paper) {
    if (!paper) return '';
    const { icon, renderMathText, escapeHtml } = root.SAC;
    const is2025 = paper.year === '2025';
    const yearAccent = is2025 ? 'var(--success)' : 'var(--accent)';

    let bodyHtml = '';
    if (paper.isQuestionBank) {
      bodyHtml = `<div style="display:flex;flex-direction:column;gap:18px;">${paper.bankModules
        .map(
          (modBlock) => `
          <div>
            <div class="exam-part-title" style="margin-top:6px;">
              <strong style="font-size:16px;color:${yearAccent};">${escapeHtml(modBlock.moduleTitle)}</strong>
              <span class="badge badge-muted">${modBlock.questions.length} Questions</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${modBlock.questions
                .map(
                  (qText, idx) => `
                  <div class="exam-q-card">
                    <span class="section-num-badge">Q${idx + 1}</span>
                    <div style="flex:1;font-size:14.5px;">${renderMathText(qText)}</div>
                  </div>`
                )
                .join('')}
            </div>
          </div>`
        )
        .join('')}</div>`;
    } else {
      const partAHtml = paper.partA
        .map(
          (q) => `
          <div class="exam-q-card">
            <span class="section-num-badge">Q${escapeHtml(q.qNo)}</span>
            <div style="flex:1;font-size:14.5px;">${renderMathText(q.text)}</div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <span class="badge badge-muted" style="font-size:11px;">${escapeHtml(q.co)}</span>
              <span class="badge" style="font-size:11px;color:${yearAccent};">${q.marks}M</span>
            </div>
          </div>`
        )
        .join('');

      const partBHtml = paper.partB
        .map((modBlock) => {
          const choicesHtml = modBlock.choices
            .map((choice, cIdx) => {
              const subs = choice.subQuestions
                .map(
                  (sq) => `
                  <div class="exam-q-card">
                    <span class="section-num-badge">${escapeHtml(sq.qNo)}</span>
                    <div style="flex:1;font-size:14.5px;">${renderMathText(sq.text)}</div>
                    <div style="display:flex;gap:6px;flex-shrink:0;">
                      <span class="badge badge-muted" style="font-size:11px;">${escapeHtml(sq.co)}</span>
                      <span class="badge" style="font-size:11px;color:${yearAccent};">${sq.marks}M</span>
                    </div>
                  </div>`
                )
                .join('');
              return `${cIdx > 0 ? '<div class="exam-or-divider">OR</div>' : ''}<div style="display:flex;flex-direction:column;gap:8px;">${subs}</div>`;
            })
            .join('');

          return `
            <div class="callout" style="margin:0;border-left-color:${yearAccent};background:${is2025 ? 'var(--bg-callout-green)' : 'var(--bg-callout)'};">
              <div style="font-weight:700;font-size:15.5px;color:${yearAccent};margin-bottom:12px;display:flex;align-items:center;gap:8px;">
                ${icon('check-circle-2', 16)}<span>${escapeHtml(modBlock.moduleTitle)}</span>
              </div>
              ${choicesHtml}
            </div>`;
        })
        .join('');

      bodyHtml = `
        <div class="exam-part-title" style="margin-top:0;">
          <strong style="font-size:16px;color:${yearAccent};">PART A</strong>
          <span style="font-size:13px;color:var(--text-secondary);">${escapeHtml(paper.partANote)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">${partAHtml}</div>
        <div class="exam-part-title">
          <strong style="font-size:16px;color:${yearAccent};">PART B</strong>
          <span style="font-size:13px;color:var(--text-secondary);">${escapeHtml(paper.partBNote)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:18px;">${partBHtml}</div>`;
    }

    return `
      <div class="exam-sheet ${is2025 ? 'exam-sheet-2025' : 'exam-sheet-2024'}">
        <div class="exam-sheet-header">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <span class="badge" style="color:${yearAccent};">${icon('calendar', 12)}<span>Year ${escapeHtml(paper.year)} · ${escapeHtml(paper.session)}</span></span>
              <span class="badge badge-muted">${escapeHtml(paper.examType)}</span>
              <span class="badge badge-muted">${escapeHtml(paper.scope)}</span>
            </div>
            <h3 style="margin:0 0 4px;font-size:22px;">${escapeHtml(paper.title)}</h3>
            <div style="font-size:13.5px;color:var(--text-secondary);">${escapeHtml(paper.institution)} · <strong>${escapeHtml(paper.courseMeta)}</strong></div>
          </div>
          <button type="button" class="btn btn-sm exam-close-btn">${icon('x', 14)}<span>Close Paper</span></button>
        </div>
        ${bodyHtml}
      </div>`;
  };
})(window);
