(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  const expanded = new Set([1, 2, 3, 4]);

  root.SAC.pages.renderMindMap = function (container) {
    const { data, store, icon, renderMathText, escapeHtml } = root.SAC;
    const { modulesData, topicsData, courseConfig } = data;

    const modulesHtml = modulesData
      .map((mod) => {
        const isOpen = expanded.has(mod.id);
        const topicsHtml = isOpen
          ? `<div style="margin-top:14px;padding-left:18px;border-left:2px solid ${mod.accent};display:flex;flex-direction:column;gap:12px;">
              ${mod.topicIds
                .map((tid) => {
                  const topic = topicsData[tid];
                  if (!topic) return '';
                  return `
                    <div class="callout mm-topic-nav" data-tid="${tid}" style="margin:0;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                      <div>
                        <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(topic.title)}</div>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;">
                          ${topic.subtopics.map((sub) => `<span class="badge badge-muted" style="font-size:11.5px;font-weight:500;">${renderMathText(sub)}</span>`).join('')}
                        </div>
                      </div>
                      <span class="btn btn-sm btn-primary"><span>Open</span>${icon('arrow-right', 14)}</span>
                    </div>`;
                })
                .join('')}
            </div>`
          : '';

        return `
          <div class="card">
            <button type="button" data-mod="${mod.id}" class="mm-toggle-btn" style="width:100%;background:none;border:none;color:inherit;display:flex;align-items:center;justify-content:space-between;cursor:pointer;padding:0;text-align:left;">
              <div style="display:flex;align-items:center;gap:10px;">
                ${isOpen ? icon('chevron-down', 18) : icon('chevron-right', 18)}
                <span class="badge" style="color:${mod.accent};">${escapeHtml(mod.code)}</span>
                <strong style="font-size:18px;">${escapeHtml(mod.title)}</strong>
              </div>
              <span style="font-size:13px;color:var(--text-muted);">${mod.topicIds.length} topics</span>
            </button>
            ${topicsHtml}
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
          <div>
            <span class="badge" style="margin-bottom:6px;">Visual Syllabus Hierarchy</span>
            <h1 style="margin:4px 0 6px;font-size:28px;">Course Mind Map</h1>
            <p style="margin:0;color:var(--text-secondary);">Explore how every topic and subtopic fits into ${escapeHtml(courseConfig.courseTitle)}.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" id="mm-expand-all" class="btn btn-sm">Expand All</button>
            <button type="button" id="mm-collapse-all" class="btn btn-sm">Collapse All</button>
          </div>
        </div>
        <div class="card" style="margin-bottom:20px;border-color:var(--border-strong);">
          <div style="display:flex;align-items:center;gap:10px;">
            ${icon('git-branch', 20, 'color:var(--accent);')}
            <div>
              <div style="font-weight:800;font-size:18px;">${escapeHtml(courseConfig.courseCode)}: ${escapeHtml(courseConfig.courseTitle)}</div>
              <div style="font-size:13px;color:var(--text-secondary);">${modulesData.length} Modules · ${Object.keys(topicsData).length} Topics</div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">${modulesHtml}</div>
      </div>`;

    container.querySelector('#mm-expand-all').onclick = () => {
      modulesData.forEach((m) => expanded.add(m.id));
      root.SAC.pages.renderMindMap(container);
    };
    container.querySelector('#mm-collapse-all').onclick = () => {
      expanded.clear();
      root.SAC.pages.renderMindMap(container);
    };
    container.querySelectorAll('.mm-toggle-btn').forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.dataset.mod);
        if (expanded.has(id)) expanded.delete(id);
        else expanded.add(id);
        root.SAC.pages.renderMindMap(container);
      };
    });
    container.querySelectorAll('.mm-topic-nav').forEach((el) => {
      el.onclick = () => store.navigate(`/topic/${el.dataset.tid}`);
    });
  };
})(window);
