// Renders $…$ and $$…$$ with KaTeX wherever the page puts text, by watching for DOM changes.
// Elements with class "nomath" (and code/pre/textarea) are left as typed.
(() => {
  'use strict';
  const opts = {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
    ignoredClasses: ['nomath', 'katex'],
    throwOnError: false, strict: 'ignore'
  };
  let queued = false, obs = null;
  const run = () => {
    queued = false;
    if (!window.renderMathInElement) return;
    obs.disconnect();
    try { renderMathInElement(document.body, opts); } finally { obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  };
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  obs = new MutationObserver(later);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later); else later();
  obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.HUB_MATH = { render: run };
})();
