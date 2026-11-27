(function (root) {
  root.SAC = root.SAC || {};

  const LINE_COLORS = ['#2dd4bf', '#a5b4fc', '#34d399', '#fbbf24', '#fb7185', '#f97316'];

  const FUNCTION_PRESETS = [
    {
      name: "Cubic & Derivative f(x) = x^3 - 3x",
      fns: [{ expr: 'x^3 - 3*x', color: '#2dd4bf', enabled: true }],
      window: { xMin: -4, xMax: 4, yMin: -6, yMax: 6 },
      tangentX: 1.3,
    },
    {
      name: 'Trigonometric Decay sin(2x) + 0.5*x^2',
      fns: [{ expr: 'sin(2*x) + 0.5*x^2', color: '#2dd4bf', enabled: true }],
      window: { xMin: -5, xMax: 5, yMin: -3, yMax: 10 },
      tangentX: 1.0,
    },
    {
      name: 'Concavity & Inflection x^4 - 4*x^3',
      fns: [{ expr: 'x^4 - 4*x^3', color: '#34d399', enabled: true }],
      window: { xMin: -2, xMax: 5, yMin: -30, yMax: 20 },
      tangentX: 2.0,
    },
    {
      name: 'Gaussian Bell Curve exp(-x^2/2)',
      fns: [{ expr: 'exp(-x^2/2)', color: '#fbbf24', enabled: true }],
      window: { xMin: -5, xMax: 5, yMin: -1, yMax: 1.4 },
      tangentX: 1.0,
    },
  ];

  function niceStep(span) {
    const raw = Math.max(span, 0.001) / 8;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const mult = raw / pow;
    if (mult <= 1.5) return pow;
    if (mult <= 3.5) return 2 * pow;
    if (mult <= 7) return 5 * pow;
    return 10 * pow;
  }

  root.SAC.renderGraphLppLab = function (container, opts) {
    const options = opts || {};
    const embedded = Boolean(options.embedded);
    const { LPP_PRESETS, solveGraphicalLPP } = root.SAC.lpp;
    const { analyzeFunctionExpression, numericalSecondDerivative } = root.SAC.math;
    const { icon, renderMathText, escapeHtml, store } = root.SAC;

    const launch = !embedded ? store.state.graphLabLaunch : null;

    let labMode = options.initialMode || (launch && launch.mode) || 'lpp';
    const presetIdx =
      launch && typeof launch.lppPresetIndex === 'number' ? launch.lppPresetIndex : 0;
    const initLpp = LPP_PRESETS[presetIdx] || LPP_PRESETS[0];

    const lppState = {
      sense: initLpp.sense,
      c1: initLpp.c1,
      c2: initLpp.c2,
      nonNegative: initLpp.nonNegative,
      constraints: initLpp.constraints.map((c) => Object.assign({}, c)),
      isoZ: null,
    };

    const fnState = {
      fnList:
        launch && launch.mode === 'functions' && launch.expr
          ? [{ expr: launch.expr, color: '#2dd4bf', enabled: true }]
          : FUNCTION_PRESETS[0].fns.map((f) => Object.assign({}, f)),
      win: Object.assign({}, FUNCTION_PRESETS[0].window),
      showDerivative: true,
      showTangent: true,
      tangentX: FUNCTION_PRESETS[0].tangentX,
    };

    function renderRoot() {
      if (embedded) {
        container.innerHTML = `<div id="lab-body"></div>`;
      } else {
        container.innerHTML = `
          <div class="container" style="padding-top:24px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
              <div>
                <span class="badge" style="margin-bottom:6px;">Interactive Math Studio · Modules 1, 2 &amp; 4</span>
                <h1 style="margin:4px 0 4px;font-size:28px;">Function &amp; f'(x) Plotter + LPP Graphical Solver</h1>
                <p style="margin:0;color:var(--text-secondary);font-size:14.5px;">
                  ${renderMathText('Enter any $f(x)$ to compute and plot $f\'(x)$, or solve 2-variable Linear Programming Problems visually.')}
                </p>
              </div>
              <div class="mini-navbar" style="margin-bottom:0;">
                <button type="button" id="lab-tab-lpp" class="mini-nav-btn ${labMode === 'lpp' ? 'active' : ''}">
                  ${icon('line-chart', 15)}
                  <span>LPP Graphical Solver</span>
                </button>
                <button type="button" id="lab-tab-fn" class="mini-nav-btn ${labMode === 'functions' ? 'active' : ''}">
                  ${icon('sparkles', 15)}
                  <span>f(x) &amp; f'(x) Grapher</span>
                </button>
              </div>
            </div>
            <div id="lab-body"></div>
          </div>`;
        container.querySelector('#lab-tab-lpp').onclick = function () {
          labMode = 'lpp';
          renderRoot();
        };
        container.querySelector('#lab-tab-fn').onclick = function () {
          labMode = 'functions';
          renderRoot();
        };
      }

      const body = container.querySelector('#lab-body');
      if (labMode === 'lpp') mountLpp(body);
      else mountFunctions(body);
    }

    function mountLpp(target) {
      target.innerHTML = `
        <div class="lab-split" style="display:grid;grid-template-columns:minmax(310px, 400px) 1fr;gap:18px;align-items:start;">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div style="font-weight:700;margin-bottom:8px;font-size:14px;">Load Exam Preset</div>
              <select id="lpp-preset-sel" class="select">
                ${LPP_PRESETS.map((p, i) => `<option value="${i}" ${i === presetIdx ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
              </select>
              <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
              <div style="font-weight:700;margin-bottom:8px;font-size:14px;">1. Objective Function</div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
                <select id="lpp-sense" class="select" style="width:120px;">
                  <option value="max" ${lppState.sense === 'max' ? 'selected' : ''}>Maximize</option>
                  <option value="min" ${lppState.sense === 'min' ? 'selected' : ''}>Minimize</option>
                </select>
                <span style="font-family:var(--font-mono);font-weight:700;">Z =</span>
                <input id="lpp-c1" type="number" class="input" style="width:72px;" value="${lppState.c1}" />
                <span>x +</span>
                <input id="lpp-c2" type="number" class="input" style="width:72px;" value="${lppState.c2}" />
                <span>y</span>
              </div>
              <div style="font-weight:700;margin:14px 0 8px;font-size:14px;display:flex;justify-content:space-between;align-items:center;">
                <span>2. Subject to Constraints</span>
                <button type="button" id="lpp-add-con" class="btn btn-sm">${icon('plus', 14)}<span>Add</span></button>
              </div>
              <div id="lpp-constraints-list" style="display:flex;flex-direction:column;gap:8px;"></div>
              <label style="display:flex;align-items:center;gap:8px;margin-top:12px;font-size:13.5px;cursor:pointer;">
                <input id="lpp-nonneg" type="checkbox" ${lppState.nonNegative ? 'checked' : ''} />
                <span>Non-negativity constraints (x &ge; 0, y &ge; 0)</span>
              </label>
            </div>
            <div class="card">
              <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px;">
                <strong>Iso-Objective Line (Z)</strong>
                <span id="lpp-iso-label" style="font-family:var(--font-mono);color:var(--accent);"></span>
              </div>
              <input id="lpp-iso-slider" type="range" step="0.5" style="width:100%;" />
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
                <span id="lpp-iso-eq" style="font-size:12px;color:var(--text-muted);"></span>
                <button type="button" id="lpp-snap-btn" class="btn btn-sm">Snap Z*</button>
              </div>
            </div>
          </div>
          <div id="lpp-output-col" style="display:flex;flex-direction:column;gap:16px;"></div>
        </div>`;

      function renderConstraintRows() {
        const listEl = target.querySelector('#lpp-constraints-list');
        listEl.innerHTML = lppState.constraints
          .map(
            (c, idx) => `
          <div style="display:flex;align-items:center;gap:5px;padding:6px 8px;border-radius:7px;background:var(--bg-surface);border:1px solid var(--border-subtle);">
            <span style="width:10px;height:10px;border-radius:99px;background:${LINE_COLORS[idx % LINE_COLORS.length]};flex-shrink:0;"></span>
            <input type="number" data-idx="${idx}" data-field="a" class="input lpp-con-in" style="padding:5px 6px;width:56px;" value="${c.a}" />
            <span style="font-size:13px;">x +</span>
            <input type="number" data-idx="${idx}" data-field="b" class="input lpp-con-in" style="padding:5px 6px;width:56px;" value="${c.b}" />
            <span style="font-size:13px;">y</span>
            <select data-idx="${idx}" data-field="op" class="select lpp-con-in" style="padding:5px 4px;width:62px;">
              <option value="<=" ${c.op === '<=' ? 'selected' : ''}>&le;</option>
              <option value=">=" ${c.op === '>=' ? 'selected' : ''}>&ge;</option>
              <option value="=" ${c.op === '=' ? 'selected' : ''}>=</option>
            </select>
            <input type="number" data-idx="${idx}" data-field="rhs" class="input lpp-con-in" style="padding:5px 6px;width:64px;" value="${c.rhs}" />
            ${
              lppState.constraints.length > 1
                ? `<button type="button" data-del="${idx}" class="icon-btn lpp-del-btn" style="padding:5px;" title="Remove constraint">${icon('trash-2', 14)}</button>`
                : ''
            }
          </div>`
          )
          .join('');

        listEl.querySelectorAll('.lpp-con-in').forEach((el) => {
          el.oninput = function () {
            const i = Number(el.dataset.idx);
            lppState.constraints[i][el.dataset.field] = el.value;
            updateLppOutput();
          };
        });
        listEl.querySelectorAll('.lpp-del-btn').forEach((btn) => {
          btn.onclick = function () {
            lppState.constraints.splice(Number(btn.dataset.del), 1);
            renderConstraintRows();
            updateLppOutput();
          };
        });
      }

      function updateLppOutput() {
        const sol = solveGraphicalLPP({
          sense: lppState.sense,
          c1: Number(lppState.c1) || 0,
          c2: Number(lppState.c2) || 0,
          constraints: lppState.constraints.map((c) => ({
            a: Number(c.a) || 0,
            b: Number(c.b) || 0,
            op: c.op,
            rhs: Number(c.rhs) || 0,
          })),
          nonNegative: lppState.nonNegative,
        });

        let zMin = 0;
        let zMax = 100;
        if (sol.vertices.length > 0) {
          const vals = sol.vertices.map((v) => v.z);
          zMin = Math.floor(Math.min(...vals, 0));
          zMax = Math.ceil(Math.max(...vals, 10) * 1.1);
        }
        const activeIsoZ =
          lppState.isoZ !== null ? lppState.isoZ : sol.optimalZ !== null ? sol.optimalZ : zMax / 2;

        const slider = target.querySelector('#lpp-iso-slider');
        slider.min = zMin;
        slider.max = zMax;
        slider.value = activeIsoZ;
        target.querySelector('#lpp-iso-label').textContent = `Z = ${Number(activeIsoZ).toFixed(1)}`;
        target.querySelector('#lpp-iso-eq').textContent = `Slide Z = ${lppState.c1}x + ${lppState.c2}y across feasible region`;
        const snapBtn = target.querySelector('#lpp-snap-btn');
        snapBtn.style.display = sol.optimalZ !== null ? 'inline-flex' : 'none';
        snapBtn.onclick = function () {
          lppState.isoZ = sol.optimalZ;
          updateLppOutput();
        };

        const W = 640;
        const H = 480;
        const PAD = 48;
        const { xMin, xMax, yMin, yMax } = sol.viewBox;
        const toSvgX = (x) => PAD + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD);
        const toSvgY = (y) => H - PAD - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD);

        function getClippedLine(a, b, rhs) {
          const pts = [];
          if (Math.abs(b) > 1e-7) {
            const yAtMin = (rhs - a * xMin) / b;
            const yAtMax = (rhs - a * xMax) / b;
            if (yAtMin >= yMin - 1e-5 && yAtMin <= yMax + 1e-5) pts.push({ x: xMin, y: yAtMin });
            if (yAtMax >= yMin - 1e-5 && yAtMax <= yMax + 1e-5) pts.push({ x: xMax, y: yAtMax });
          }
          if (Math.abs(a) > 1e-7) {
            const xAtMin = (rhs - b * yMin) / a;
            const xAtMax = (rhs - b * yMax) / a;
            if (xAtMin > xMin + 1e-5 && xAtMin < xMax - 1e-5) pts.push({ x: xAtMin, y: yMin });
            if (xAtMax > xMin + 1e-5 && xAtMax < xMax - 1e-5) pts.push({ x: xAtMax, y: yMax });
          }
          return pts.length >= 2 ? [pts[0], pts[1]] : null;
        }

        const stepX = niceStep(xMax - xMin);
        const stepY = niceStep(yMax - yMin);
        let xTicksSvg = '';
        for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax; x += stepX) {
          const tx = Number(x.toFixed(4));
          xTicksSvg += `<line x1="${toSvgX(tx)}" y1="${PAD}" x2="${toSvgX(tx)}" y2="${H - PAD}" stroke="rgba(148,163,184,0.14)" stroke-width="1"/><text x="${toSvgX(tx)}" y="${H - PAD + 16}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${tx}</text>`;
        }
        let yTicksSvg = '';
        for (let y = Math.ceil(yMin / stepY) * stepY; y <= yMax; y += stepY) {
          const ty = Number(y.toFixed(4));
          yTicksSvg += `<line x1="${PAD}" y1="${toSvgY(ty)}" x2="${W - PAD}" y2="${toSvgY(ty)}" stroke="rgba(148,163,184,0.14)" stroke-width="1"/><text x="${PAD - 8}" y="${toSvgY(ty) + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${ty}</text>`;
        }

        const polyPts = sol.displayPolygon.map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.y).toFixed(1)}`).join(' ');
        const linesSvg = lppState.constraints
          .map((c, idx) => {
            const seg = getClippedLine(Number(c.a) || 0, Number(c.b) || 0, Number(c.rhs) || 0);
            if (!seg) return '';
            const color = LINE_COLORS[idx % LINE_COLORS.length];
            const tPos = 0.16 + (idx % 3) * 0.08;
            const lx = toSvgX(seg[0].x) * (1 - tPos) + toSvgX(seg[1].x) * tPos;
            const ly = toSvgY(seg[0].y) * (1 - tPos) + toSvgY(seg[1].y) * tPos;
            return `<line x1="${toSvgX(seg[0].x)}" y1="${toSvgY(seg[0].y)}" x2="${toSvgX(seg[1].x)}" y2="${toSvgY(seg[1].y)}" stroke="${color}" stroke-width="2.2"/><text x="${lx + 6}" y="${ly - 8}" font-size="11.5" font-weight="700" fill="${color}">L${idx + 1}</text>`;
          })
          .join('');

        const isoSeg = getClippedLine(Number(lppState.c1) || 0, Number(lppState.c2) || 0, activeIsoZ);
        const isoSvg = isoSeg
          ? `<line x1="${toSvgX(isoSeg[0].x)}" y1="${toSvgY(isoSeg[0].y)}" x2="${toSvgX(isoSeg[1].x)}" y2="${toSvgY(isoSeg[1].y)}" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="6 5"/>`
          : '';

        const vertsSvg = sol.vertices
          .map((v) => {
            const isOpt = sol.optimalVertices.some((ov) => Math.hypot(ov.x - v.x, ov.y - v.y) < 1e-4);
            const cx = toSvgX(v.x);
            const cy = toSvgY(v.y);
            return `<circle cx="${cx}" cy="${cy}" r="${isOpt ? 7 : 5}" fill="${isOpt ? '#34d399' : '#f8fafc'}" stroke="${isOpt ? '#064e3b' : '#0f172a'}" stroke-width="2"/><text x="${cx + 8}" y="${cy - 8}" font-size="11.5" font-weight="700" fill="${isOpt ? '#34d399' : 'var(--text-primary)'}">(${v.x}, ${v.y})</text>`;
          })
          .join('');

        const interceptsHtml = lppState.constraints
          .map((c, idx) => {
            const a = Number(c.a) || 0;
            const b = Number(c.b) || 0;
            const r = Number(c.rhs) || 0;
            const col = LINE_COLORS[idx % LINE_COLORS.length];
            return `<tr><td><strong style="color:${col};">L${idx + 1}</strong>: ${a}x + ${b}y = ${r}</td><td>${Math.abs(a) > 1e-7 ? `(${(r / a).toFixed(2)}, 0)` : 'Parallel to x'}</td><td>${Math.abs(b) > 1e-7 ? `(0, ${(r / b).toFixed(2)})` : 'Parallel to y'}</td></tr>`;
          })
          .join('');

        const cornerRowsHtml =
          sol.vertices.length === 0
            ? `<tr><td colspan="3" style="color:var(--text-muted);">No feasible corner points.</td></tr>`
            : sol.vertices
                .map((v) => {
                  const isOpt = sol.optimalVertices.some((ov) => Math.hypot(ov.x - v.x, ov.y - v.y) < 1e-4);
                  return `<tr ${isOpt ? 'style="background:var(--bg-callout-green);"' : ''}><td>(${v.x}, ${v.y})</td><td><strong>${v.z}</strong></td><td>${isOpt ? '★ Optimal' : '—'}</td></tr>`;
                })
                .join('');

        const outCol = target.querySelector('#lpp-output-col');
        outCol.innerHTML = `
          <div class="graph-panel">
            <svg viewBox="0 0 ${W} ${H}" class="graph-svg" role="img" aria-label="LPP Graphical Solution Plot">
              <defs><clipPath id="lpp-plot-clip"><rect x="${PAD}" y="${PAD}" width="${W - 2 * PAD}" height="${H - 2 * PAD}"/></clipPath></defs>
              ${xTicksSvg}${yTicksSvg}
              <g clip-path="url(#lpp-plot-clip)">
                <line x1="${PAD}" y1="${toSvgY(0)}" x2="${W - PAD}" y2="${toSvgY(0)}" stroke="var(--text-secondary)" stroke-width="1.5"/>
                <line x1="${toSvgX(0)}" y1="${PAD}" x2="${toSvgX(0)}" y2="${H - PAD}" stroke="var(--text-secondary)" stroke-width="1.5"/>
                ${sol.displayPolygon.length >= 3 ? `<polygon points="${polyPts}" fill="rgba(45,212,191,0.22)" stroke="rgba(45,212,191,0.78)" stroke-width="2"/>` : ''}
                ${linesSvg}${isoSvg}${vertsSvg}
              </g>
              <text x="${W - PAD + 10}" y="${toSvgY(0) + 4}" font-size="12" font-weight="700" fill="var(--text-primary)">x</text>
              <text x="${toSvgX(0) - 4}" y="${PAD - 12}" font-size="12" font-weight="700" fill="var(--text-primary)">y</text>
            </svg>
          </div>
          <div class="callout ${sol.status === 'infeasible' || sol.status === 'unbounded' ? 'callout-amber' : 'callout-green'}" style="margin:0;">
            <div style="font-weight:700;font-size:15px;margin-bottom:4px;">Solution Status: ${escapeHtml(sol.status.toUpperCase())}</div>
            <div style="font-size:14px;">${escapeHtml(sol.message)}</div>
          </div>
          <div class="grid-2">
            <div class="card" style="padding:16px;">
              <h3 style="margin:0 0 10px;font-size:15px;">Step 1: Constraint Intercepts</h3>
              <div class="data-table-wrap" style="margin:0;">
                <table class="data-table"><thead><tr><th>Line</th><th>x-int (y=0)</th><th>y-int (x=0)</th></tr></thead><tbody>${interceptsHtml}</tbody></table>
              </div>
            </div>
            <div class="card" style="padding:16px;">
              <h3 style="margin:0 0 10px;font-size:15px;">Step 2: Corner Point Evaluation</h3>
              <div class="data-table-wrap" style="margin:0;">
                <table class="data-table"><thead><tr><th>Vertex (x, y)</th><th>Z = ${escapeHtml(lppState.c1)}x + ${escapeHtml(lppState.c2)}y</th><th>Optimal?</th></tr></thead><tbody>${cornerRowsHtml}</tbody></table>
              </div>
            </div>
          </div>`;
      }

      target.querySelector('#lpp-preset-sel').onchange = function (e) {
        const p = LPP_PRESETS[Number(e.target.value)] || LPP_PRESETS[0];
        lppState.sense = p.sense;
        lppState.c1 = p.c1;
        lppState.c2 = p.c2;
        lppState.nonNegative = p.nonNegative;
        lppState.constraints = p.constraints.map((c) => Object.assign({}, c));
        lppState.isoZ = null;
        target.querySelector('#lpp-sense').value = p.sense;
        target.querySelector('#lpp-c1').value = p.c1;
        target.querySelector('#lpp-c2').value = p.c2;
        target.querySelector('#lpp-nonneg').checked = p.nonNegative;
        renderConstraintRows();
        updateLppOutput();
      };
      target.querySelector('#lpp-sense').onchange = function (e) {
        lppState.sense = e.target.value;
        updateLppOutput();
      };
      target.querySelector('#lpp-c1').oninput = function (e) {
        lppState.c1 = e.target.value;
        updateLppOutput();
      };
      target.querySelector('#lpp-c2').oninput = function (e) {
        lppState.c2 = e.target.value;
        updateLppOutput();
      };
      target.querySelector('#lpp-nonneg').onchange = function (e) {
        lppState.nonNegative = e.target.checked;
        updateLppOutput();
      };
      target.querySelector('#lpp-add-con').onclick = function () {
        lppState.constraints.push({ a: 1, b: 1, op: '<=', rhs: 10 });
        renderConstraintRows();
        updateLppOutput();
      };
      target.querySelector('#lpp-iso-slider').oninput = function (e) {
        lppState.isoZ = Number(e.target.value);
        updateLppOutput();
      };

      renderConstraintRows();
      updateLppOutput();
    }

    function mountFunctions(target) {
      target.innerHTML = `
        <div class="lab-split" style="display:grid;grid-template-columns:minmax(310px, 400px) 1fr;gap:18px;align-items:start;">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div style="font-weight:700;margin-bottom:8px;font-size:14px;">Calculus Presets</div>
              <select id="fn-preset-sel" class="select">
                ${FUNCTION_PRESETS.map((p, i) => `<option value="${i}">${escapeHtml(p.name)}</option>`).join('')}
              </select>
              <div style="font-weight:700;margin:14px 0 8px;font-size:14px;display:flex;justify-content:space-between;align-items:center;">
                <span>Input f(x)</span>
                <button type="button" id="fn-add-btn" class="btn btn-sm">${icon('plus', 14)}<span>Add f(x)</span></button>
              </div>
              <div id="fn-input-list" style="display:flex;flex-direction:column;gap:10px;"></div>
              <div id="fn-deriv-box"></div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:8px;">
                Supports <code>+ - * / ^</code>, <code>sin, cos, tan, exp, ln, log, sqrt, abs, pi, e</code>
              </div>
            </div>
            <div class="card">
              <div style="font-weight:700;margin-bottom:8px;font-size:14px;">Derivative &amp; Tangent Controls (f₁)</div>
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;margin-bottom:8px;cursor:pointer;">
                <input id="fn-show-deriv" type="checkbox" ${fnState.showDerivative ? 'checked' : ''} />
                <span style="color:#f472b6;font-weight:600;">Plot f₁'(x) curve (dashed)</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;margin-bottom:10px;cursor:pointer;">
                <input id="fn-show-tangent" type="checkbox" ${fnState.showTangent ? 'checked' : ''} />
                <span style="color:#fbbf24;font-weight:600;">Show tangent line at x = a</span>
              </label>
              <div id="fn-tangent-ctrl">
                <div style="display:flex;justify-content:space-between;font-size:13px;">
                  <span>Point a:</span>
                  <strong id="fn-tangent-val" style="font-family:var(--font-mono);">${fnState.tangentX.toFixed(2)}</strong>
                </div>
                <input id="fn-tangent-slider" type="range" style="width:100%;" />
                <div id="fn-tangent-readout"></div>
              </div>
              <div id="fn-crit-box"></div>
            </div>
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <strong style="font-size:14px;">Axes Window</strong>
                <button type="button" id="fn-win-reset" class="btn btn-sm">${icon('rotate-ccw', 13)}<span>Reset</span></button>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <label style="font-size:12px;">xMin<input id="fn-xmin" type="number" class="input" value="${fnState.win.xMin}" /></label>
                <label style="font-size:12px;">xMax<input id="fn-xmax" type="number" class="input" value="${fnState.win.xMax}" /></label>
                <label style="font-size:12px;">yMin<input id="fn-ymin" type="number" class="input" value="${fnState.win.yMin}" /></label>
                <label style="font-size:12px;">yMax<input id="fn-ymax" type="number" class="input" value="${fnState.win.yMax}" /></label>
              </div>
            </div>
          </div>
          <div class="graph-panel">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px;color:var(--text-secondary);margin-bottom:8px;">
              <span id="fn-legend"></span>
              <span id="fn-hover-readout" style="font-family:var(--font-mono);">Hover plot to trace</span>
            </div>
            <svg id="fn-svg" viewBox="0 0 680 460" class="graph-svg"></svg>
          </div>
        </div>`;

      function renderFnRows() {
        const listEl = target.querySelector('#fn-input-list');
        target.querySelector('#fn-add-btn').style.display = fnState.fnList.length < 4 ? 'inline-flex' : 'none';
        listEl.innerHTML = fnState.fnList
          .map(
            (item, idx) => `
          <div>
            <div style="display:flex;gap:6px;align-items:center;">
              <input type="checkbox" data-idx="${idx}" class="fn-chk" ${item.enabled ? 'checked' : ''} />
              <span style="width:10px;height:10px;border-radius:99px;background:${item.color};flex-shrink:0;"></span>
              <input type="text" data-idx="${idx}" class="input fn-expr-in" style="font-family:var(--font-mono);font-size:13px;" value="${escapeHtml(item.expr)}" placeholder="e.g. x^3 - 3*x" />
              ${
                fnState.fnList.length > 1
                  ? `<button type="button" data-del="${idx}" class="icon-btn fn-del-btn">${icon('trash-2', 14)}</button>`
                  : ''
              }
            </div>
            <div id="fn-err-${idx}" style="font-size:12px;color:var(--danger);margin-top:3px;"></div>
          </div>`
          )
          .join('');

        listEl.querySelectorAll('.fn-chk').forEach((chk) => {
          chk.onchange = function () {
            fnState.fnList[Number(chk.dataset.idx)].enabled = chk.checked;
            updateFnOutput();
          };
        });
        listEl.querySelectorAll('.fn-expr-in').forEach((inp) => {
          inp.oninput = function () {
            fnState.fnList[Number(inp.dataset.idx)].expr = inp.value;
            updateFnOutput();
          };
        });
        listEl.querySelectorAll('.fn-del-btn').forEach((btn) => {
          btn.onclick = function () {
            fnState.fnList.splice(Number(btn.dataset.del), 1);
            renderFnRows();
            updateFnOutput();
          };
        });
      }

      function updateFnOutput() {
        const compiled = fnState.fnList.map((item, idx) => {
          const errEl = target.querySelector(`#fn-err-${idx}`);
          try {
            const analysis = analyzeFunctionExpression(item.expr);
            if (errEl) errEl.textContent = '';
            return Object.assign({}, item, analysis, { error: null });
          } catch (err) {
            if (errEl) errEl.textContent = err.message;
            return Object.assign({}, item, { fn: null, derivFn: null, latex: '', derivLatex: '', error: err.message });
          }
        });

        const primary = compiled[0];
        const derivBox = target.querySelector('#fn-deriv-box');
        if (primary && !primary.error) {
          derivBox.innerHTML = `
            <div class="callout callout-purple" style="margin:10px 0 0;padding:10px 12px;">
              <div style="font-size:12px;font-weight:700;color:var(--purple);margin-bottom:4px;">AUTOMATIC DERIVATIVE f'(x)</div>
              <div style="font-size:14px;overflow-x:auto;">${renderMathText(`$f(x) = ${primary.latex}$`)}</div>
              <div style="font-size:14px;margin-top:4px;overflow-x:auto;">${renderMathText(`$f'(x) = ${primary.derivLatex}$`)}</div>
            </div>`;
        } else {
          derivBox.innerHTML = '';
        }

        const win = fnState.win;
        const W = 680;
        const H = 460;
        const PAD = 48;
        const toSvgX = (x) => PAD + ((x - win.xMin) / (win.xMax - win.xMin)) * (W - 2 * PAD);
        const toSvgY = (y) => H - PAD - ((y - win.yMin) / (win.yMax - win.yMin)) * (H - 2 * PAD);

        function buildPath(fn) {
          if (!fn) return '';
          const steps = 280;
          let d = '';
          let drawing = false;
          let prevY = null;
          for (let i = 0; i <= steps; i++) {
            const x = win.xMin + (i / steps) * (win.xMax - win.xMin);
            let y;
            try {
              y = fn(x);
            } catch {
              y = NaN;
            }
            if (!Number.isFinite(y) || Math.abs(y) > (win.yMax - win.yMin) * 8) {
              drawing = false;
              prevY = null;
              continue;
            }
            if (prevY !== null && Math.abs(y - prevY) > (win.yMax - win.yMin) * 1.8) {
              drawing = false;
            }
            d += `${drawing ? 'L' : 'M'}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)} `;
            drawing = true;
            prevY = y;
          }
          return d;
        }

        let tangentInfo = null;
        if (primary && primary.fn && primary.derivFn) {
          const y0 = primary.fn(fnState.tangentX);
          const slope = primary.derivFn(fnState.tangentX);
          const d2 = numericalSecondDerivative(primary.fn, fnState.tangentX);
          if (Number.isFinite(y0) && Number.isFinite(slope)) {
            tangentInfo = { x0: fnState.tangentX, y0, slope, d2 };
          }
        }

        const tCtrl = target.querySelector('#fn-tangent-ctrl');
        tCtrl.style.display = fnState.showTangent ? 'block' : 'none';
        const slider = target.querySelector('#fn-tangent-slider');
        slider.min = win.xMin;
        slider.max = win.xMax;
        slider.step = (win.xMax - win.xMin) / 100;
        slider.value = fnState.tangentX;
        target.querySelector('#fn-tangent-val').textContent = fnState.tangentX.toFixed(2);
        const readout = target.querySelector('#fn-tangent-readout');
        if (tangentInfo) {
          const conc =
            tangentInfo.d2 > 0.05 ? 'Concave Up' : tangentInfo.d2 < -0.05 ? 'Concave Down' : 'Near Inflection';
          readout.innerHTML = `<div class="callout" style="margin:8px 0 0;font-size:13px;"><div>f(${tangentInfo.x0.toFixed(2)}) = <strong>${tangentInfo.y0.toFixed(3)}</strong></div><div>f'(${tangentInfo.x0.toFixed(2)}) = <strong>${tangentInfo.slope.toFixed(3)}</strong></div><div>Concavity f'' = <strong>${tangentInfo.d2.toFixed(2)}</strong> (${conc})</div></div>`;
        } else {
          readout.innerHTML = '';
        }

        const critPts = [];
        if (primary && primary.fn && primary.derivFn) {
          const N = 160;
          let prevX = win.xMin;
          let prevD = primary.derivFn(prevX);
          for (let i = 1; i <= N; i++) {
            const x = win.xMin + (i / N) * (win.xMax - win.xMin);
            const d = primary.derivFn(x);
            if (Number.isFinite(prevD) && Number.isFinite(d) && prevD * d <= 0 && Math.abs(d - prevD) < 50) {
              const root = Math.abs(d - prevD) > 1e-9 ? prevX - (prevD * (x - prevX)) / (d - prevD) : x;
              const y = primary.fn(root);
              if (Number.isFinite(y) && !critPts.some((p) => Math.abs(p.x - root) < 0.1)) {
                critPts.push({ x: Number(root.toFixed(2)), y: Number(y.toFixed(2)) });
              }
            }
            prevX = x;
            prevD = d;
          }
        }
        target.querySelector('#fn-crit-box').innerHTML =
          critPts.length > 0
            ? `<div style="margin-top:10px;font-size:12.5px;color:var(--text-secondary);"><strong>Approx. stationary points (f'(x)=0):</strong> ${critPts.slice(0, 6).map((p) => `(${p.x}, ${p.y})`).join(', ')}</div>`
            : '';

        const stepX = niceStep(win.xMax - win.xMin);
        const stepY = niceStep(win.yMax - win.yMin);
        let ticksSvg = '';
        for (let x = Math.ceil(win.xMin / stepX) * stepX; x <= win.xMax; x += stepX) {
          const tx = Number(x.toFixed(4));
          ticksSvg += `<line x1="${toSvgX(tx)}" y1="${PAD}" x2="${toSvgX(tx)}" y2="${H - PAD}" stroke="rgba(148,163,184,0.14)" stroke-width="1"/><text x="${toSvgX(tx)}" y="${H - PAD + 16}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${tx}</text>`;
        }
        for (let y = Math.ceil(win.yMin / stepY) * stepY; y <= win.yMax; y += stepY) {
          const ty = Number(y.toFixed(4));
          ticksSvg += `<line x1="${PAD}" y1="${toSvgY(ty)}" x2="${W - PAD}" y2="${toSvgY(ty)}" stroke="rgba(148,163,184,0.14)" stroke-width="1"/><text x="${PAD - 8}" y="${toSvgY(ty) + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${ty}</text>`;
        }

        const pathsSvg = compiled
          .map((item) => (item.enabled && item.fn ? `<path d="${buildPath(item.fn)}" fill="none" stroke="${item.color}" stroke-width="2.6"/>` : ''))
          .join('');
        const derivPathSvg =
          fnState.showDerivative && primary && primary.derivFn
            ? `<path d="${buildPath(primary.derivFn)}" fill="none" stroke="#f472b6" stroke-width="2.1" stroke-dasharray="6 5"/>`
            : '';
        const tangentSvg =
          fnState.showTangent && tangentInfo
            ? `<line x1="${toSvgX(win.xMin)}" y1="${toSvgY(tangentInfo.y0 + tangentInfo.slope * (win.xMin - tangentInfo.x0))}" x2="${toSvgX(win.xMax)}" y2="${toSvgY(tangentInfo.y0 + tangentInfo.slope * (win.xMax - tangentInfo.x0))}" stroke="#fbbf24" stroke-width="2"/><circle cx="${toSvgX(tangentInfo.x0)}" cy="${toSvgY(tangentInfo.y0)}" r="5.5" fill="#fbbf24" stroke="#0f172a" stroke-width="2"/>`
            : '';

        target.querySelector('#fn-legend').innerHTML = `<strong style="color:${(primary && primary.color) || '#2dd4bf'};">— f(x)</strong> &nbsp;|&nbsp; <strong style="color:#f472b6;">-- f'(x)</strong> &nbsp;|&nbsp; <strong style="color:#fbbf24;">— Tangent</strong>`;

        const svgEl = target.querySelector('#fn-svg');
        svgEl.innerHTML = `
          <defs><clipPath id="fn-plot-clip"><rect x="${PAD}" y="${PAD}" width="${W - 2 * PAD}" height="${H - 2 * PAD}"/></clipPath></defs>
          ${ticksSvg}
          <g clip-path="url(#fn-plot-clip)">
            <line x1="${PAD}" y1="${toSvgY(0)}" x2="${W - PAD}" y2="${toSvgY(0)}" stroke="var(--text-secondary)" stroke-width="1.4"/>
            <line x1="${toSvgX(0)}" y1="${PAD}" x2="${toSvgX(0)}" y2="${H - PAD}" stroke="var(--text-secondary)" stroke-width="1.4"/>
            ${pathsSvg}${derivPathSvg}${tangentSvg}
          </g>`;

        svgEl.onmousemove = function (e) {
          const rect = svgEl.getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * W;
          const py = ((e.clientY - rect.top) / rect.height) * H;
          const hr = target.querySelector('#fn-hover-readout');
          if (px < PAD || px > W - PAD || py < PAD || py > H - PAD) {
            hr.textContent = 'Hover plot to trace';
            return;
          }
          const x = win.xMin + ((px - PAD) / (W - 2 * PAD)) * (win.xMax - win.xMin);
          const y = primary && primary.fn ? primary.fn(x) : null;
          const dy = primary && primary.derivFn ? primary.derivFn(x) : null;
          hr.textContent = `x=${x.toFixed(3)}, f(x)=${y !== null && Number.isFinite(y) ? y.toFixed(3) : 'undef'}, f'(x)=${dy !== null && Number.isFinite(dy) ? dy.toFixed(3) : 'undef'}`;
        };
        svgEl.onmouseleave = function () {
          target.querySelector('#fn-hover-readout').textContent = 'Hover plot to trace';
        };
      }

      target.querySelector('#fn-preset-sel').onchange = function (e) {
        const p = FUNCTION_PRESETS[Number(e.target.value)];
        fnState.fnList = p.fns.map((f) => Object.assign({}, f));
        fnState.win = Object.assign({}, p.window);
        fnState.tangentX = p.tangentX;
        target.querySelector('#fn-xmin').value = p.window.xMin;
        target.querySelector('#fn-xmax').value = p.window.xMax;
        target.querySelector('#fn-ymin').value = p.window.yMin;
        target.querySelector('#fn-ymax').value = p.window.yMax;
        renderFnRows();
        updateFnOutput();
      };
      target.querySelector('#fn-add-btn').onclick = function () {
        fnState.fnList.push({
          expr: '2*x',
          color: LINE_COLORS[fnState.fnList.length % LINE_COLORS.length],
          enabled: true,
        });
        renderFnRows();
        updateFnOutput();
      };
      target.querySelector('#fn-show-deriv').onchange = function (e) {
        fnState.showDerivative = e.target.checked;
        updateFnOutput();
      };
      target.querySelector('#fn-show-tangent').onchange = function (e) {
        fnState.showTangent = e.target.checked;
        updateFnOutput();
      };
      target.querySelector('#fn-tangent-slider').oninput = function (e) {
        fnState.tangentX = Number(e.target.value);
        updateFnOutput();
      };
      target.querySelector('#fn-win-reset').onclick = function () {
        fnState.win = { xMin: -5, xMax: 5, yMin: -6, yMax: 6 };
        target.querySelector('#fn-xmin').value = -5;
        target.querySelector('#fn-xmax').value = 5;
        target.querySelector('#fn-ymin').value = -6;
        target.querySelector('#fn-ymax').value = 6;
        updateFnOutput();
      };
      ['xmin', 'xmax', 'ymin', 'ymax'].forEach((k) => {
        const keyMap = { xmin: 'xMin', xmax: 'xMax', ymin: 'yMin', ymax: 'yMax' };
        target.querySelector(`#fn-${k}`).oninput = function (e) {
          fnState.win[keyMap[k]] = Number(e.target.value);
          updateFnOutput();
        };
      });

      renderFnRows();
      updateFnOutput();
    }

    renderRoot();
  };
})(window);
