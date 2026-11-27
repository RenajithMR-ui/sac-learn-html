(function (root) {
  root.SAC = root.SAC || {};

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderPlainWithBold(text) {
    if (!text) return '';
    const parts = String(text).split(/(\*\*[^*\n]+?\*\*)/g);
    return parts
      .map((seg) => {
        if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
          return `<strong>${escapeHtml(seg.slice(2, -2))}</strong>`;
        }
        return escapeHtml(seg);
      })
      .join('');
  }

  function renderKatex(tex, displayMode) {
    if (typeof root.katex !== 'undefined') {
      try {
        const html = root.katex.renderToString(tex, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false,
        });
        return displayMode ? `<div class="math-display-box">${html}</div>` : `<span>${html}</span>`;
      } catch {
        // fallback below
      }
    }
    return displayMode
      ? `<div class="math-display-box"><code>${escapeHtml(tex)}</code></div>`
      : `<code>${escapeHtml(tex)}</code>`;
  }

  function renderMathText(text) {
    if (text == null) return '';
    const str = String(text);
    const blockParts = str.split(/(\$\$[\s\S]+?\$\$)/g);
    return blockParts
      .map((part) => {
        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          return renderKatex(part.slice(2, -2).trim(), true);
        }
        const inlineParts = part.split(/(\$[^$\n]+?\$)/g);
        return inlineParts
          .map((sub) => {
            if (sub.startsWith('$') && sub.endsWith('$') && sub.length > 2) {
              return renderKatex(sub.slice(1, -1).trim(), false);
            }
            return renderPlainWithBold(sub);
          })
          .join('');
      })
      .join('');
  }

  root.SAC.escapeHtml = escapeHtml;
  root.SAC.renderMathText = renderMathText;
})(window);
