/* ============================================================
   战斗工作区：页签切换（战斗追踪 / 遭遇构筑）与 iframe 联动
   - 页签：hash #encounter 打开「遭遇构筑」，否则「战斗追踪」
   - 遭遇构筑的「开始战斗」通过 window.CTUnified 直接把遭遇送进 iframe 里的追踪器
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, el) => (el || document).querySelector(s);
  const TABS = { track: ['tabTrack', 'viewTrack'], build: ['tabBuild', 'viewBuild'] };
  let current = null;

  function setHash(name) {
    const hash = name === 'build' ? '#encounter' : '';
    try { history.replaceState(null, '', location.pathname + location.search + hash); } catch (err) { /* file:// 下忽略 */ }
  }

  function showTab(name, opts) {
    if (!TABS[name]) name = 'track';
    current = name;
    for (const key of Object.keys(TABS)) {
      const on = key === name;
      const tab = $('#' + TABS[key][0]);
      const view = $('#' + TABS[key][1]);
      if (tab) {
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
      }
      if (view) view.hidden = !on;
    }
    if (!opts || !opts.silent) setHash(name);
    if (name === 'build') { const v = $('#viewBuild'); if (v) v.scrollTop = 0; }
    document.dispatchEvent(new CustomEvent('ct-tab-change', { detail: { tab: name } }));
  }

  function frame() { return $('#ctFrame'); }

  /** 当前追踪器里已有的单位数；iframe 未就绪或跨源时为 -1 */
  function trackerCount() {
    const f = frame();
    if (!f) return -1;
    try {
      const d = f.contentDocument;
      if (!d || d.readyState !== 'complete') return -1;
      return d.querySelectorAll('.combatant-card').length;
    } catch (err) { return -1; }
  }

  /** 直接把遭遇交给追踪器：同源走函数调用，跨源退到 postMessage；失败返回 false */
  function importIntoFrame(encounter) {
    const f = frame();
    if (!f) return false;
    try {
      const w = f.contentWindow;
      const d = f.contentDocument;
      if (w && d && typeof w.importEncounterFromDMAssistant === 'function') {
        w.importEncounterFromDMAssistant(encounter);
        return true;
      }
    } catch (err) { /* 跨源（file://）：改用 postMessage */ }
    try {
      if (f.contentWindow) {
        f.contentWindow.postMessage({ type: 'tb-import-encounter', encounter }, '*');
        return true;
      }
    } catch (err) { /* ignore */ }
    return false;
  }

  /** 让 iframe 重新加载，追踪器启动时会读取 localStorage 里的 dmToCombatTransfer */
  function reloadFrame() {
    const f = frame();
    if (!f) return;
    f.src = 'app.html?embed=1&r=' + Date.now();
  }

  /* 页签点击 */
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (!tab || !tab.classList.contains('ct-tab')) return;
    showTab(tab.dataset.tab);
  });

  /* 页签上左右方向键切换 */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const active = document.activeElement;
    if (!active || !active.matches || !active.matches('.ct-tab')) return;
    e.preventDefault();
    const order = ['track', 'build'];
    const next = order[(order.indexOf(current) + (e.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length];
    showTab(next);
    const el = $('#tab' + (next === 'build' ? 'Build' : 'Track'));
    if (el) el.focus();
  });

  window.addEventListener('hashchange', () => {
    const want = location.hash === '#encounter' ? 'build' : 'track';
    if (want !== current) showTab(want, { silent: true });
  });

  window.CTUnified = { showTab, current: () => current, trackerCount, importIntoFrame, reloadFrame };

  showTab(location.hash === '#encounter' ? 'build' : 'track', { silent: true });
})();
