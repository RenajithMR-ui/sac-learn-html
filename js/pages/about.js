(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.pages = root.SAC.pages || {};

  const DATA_FILES = [
    {
      file: 'js/data/courseConfig.js',
      purpose: 'Course title, code (GAMAT101), branding, exam marks breakdown, Course Outcomes, and SAC portal links.',
    },
    {
      file: 'js/data/modules.js',
      purpose: 'Defines the 4 modules, summaries, hours, SAC YouTube playlists, and topic ID ordering.',
    },
    {
      file: 'js/data/topics.js',
      purpose: 'Topic-by-topic study notes: key takeaways, numbered sections, KaTeX equations, tables, and worked examples.',
    },
    {
      file: 'js/data/formulas.js',
      purpose: 'Formula & Theorem Cheat Sheet items organized by module and category.',
    },
    {
      file: 'js/data/flashcards.js',
      purpose: 'Flip flashcards supporting inline ($...$) and block ($$...$$) LaTeX math.',
    },
    {
      file: 'js/data/quizzes.js',
      purpose: 'Multiple-choice practice questions with explanations per module and topic.',
    },
    {
      file: 'js/data/pyq.js',
      purpose: 'PYQ topic weightage heatmap and sample Part A / Part B questions with hints.',
    },
  ];

  root.SAC.pages.renderAbout = function (container) {
    const { data, icon, escapeHtml } = root.SAC;
    const { courseConfig } = data;

    const rowsHtml = DATA_FILES.map(
      (item) => `<tr><td><code>${escapeHtml(item.file)}</code></td><td>${escapeHtml(item.purpose)}</td></tr>`
    ).join('');

    container.innerHTML = `
      <div class="container" style="padding-top:24px;max-width:920px;">
        <div class="card" style="margin-bottom:20px;">
          <span class="badge" style="margin-bottom:8px;">Pure HTML · CSS · Vanilla JS Architecture</span>
          <h1 style="margin:4px 0 8px;font-size:28px;">How to Customize Your Course Content</h1>
          <p style="margin:0;color:var(--text-secondary);">
            This website runs using plain HTML, CSS, and JavaScript (zero build step) for <strong>${escapeHtml(courseConfig.courseTitle)}</strong> (${escapeHtml(courseConfig.courseCode)}). All syllabus content lives inside <code>js/data/</code> — edit any data file directly and refresh your browser.
          </p>
        </div>
        <div class="grid-2" style="margin-bottom:20px;">
          <div class="card">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
              ${icon('file-edit', 18, 'color:var(--accent);')}<h3 style="margin:0;">Writing Math Equations (LaTeX)</h3>
            </div>
            <p style="margin:0 0 10px;font-size:14px;color:var(--text-secondary);">Any string inside notes, worked examples, flashcards, quizzes, or PYQs automatically renders KaTeX math:</p>
            <ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-secondary);">
              <li>Inline math: wrap with single dollars like <code>$f(x) = x^2$</code> (in JS strings, double backslashes: <code>$\\nabla f = \\lambda \\nabla g$</code>).</li>
              <li>Display block math: wrap with double dollars <code>$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$$</code>.</li>
            </ul>
          </div>
          <div class="card">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
              ${icon('layers', 18, 'color:var(--success);')}<h3 style="margin:0;">Reference Sources Used</h3>
            </div>
            <p style="margin:0 0 10px;font-size:14px;color:var(--text-secondary);">Module structure, playlists, and notes align with KTU 2024 Scheme Group A Mathematics-I (<code>GAMAT101</code>) and the SAC KSU CET portal:</p>
            <a href="${escapeHtml(courseConfig.referenceBanner.url)}" target="_blank" rel="noreferrer" class="btn btn-sm">
              ${icon('book-open', 14)}<span>Open SAC Mathematics Portal</span>${icon('external-link', 13)}
            </a>
          </div>
        </div>
        <div class="card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            ${icon('code-2', 18, 'color:var(--purple);')}<h3 style="margin:0;">Editable Content Files (js/data/)</h3>
          </div>
          <div class="data-table-wrap" style="margin:0;">
            <table class="data-table">
              <thead><tr><th>File Path</th><th>What You Can Edit</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      </div>`;
  };
})(window);
