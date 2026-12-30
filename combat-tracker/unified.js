/* ============================================================
   战斗工作区：页签切换（战斗追踪 / 遭遇构筑 / 城主辅助）
   - hash：#encounter → 遭遇构筑，#dm → 城主辅助，其他 → 战斗追踪
   - 暴露 window.CTUnified 给遭遇构筑的「开始战斗」调用，直接写入新版追踪器
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, el) => (el || document).querySelector(s);
  const TABS = {
    track: ['tabTrack', 'viewTrack'],
    build: ['tabBuild', 'viewBuild'],
    dm: ['tabDm', 'viewDm'],
  };
  const ORDER = ['track', 'build', 'dm'];
  const HASH = { track: '', build: '#encounter', dm: '#dm' };
  /* 侧栏高亮 & 页面标题：战斗追踪 / 遭遇构筑 都归属「战斗追踪器」，城主辅助 归属「城主辅助」 */
  const NAV = { track: 'combat', build: 'combat', dm: 'dm' };
  const TITLES = { track: '战斗追踪器', build: '遭遇构筑 · 战斗追踪器', dm: '城主辅助 · 战斗追踪器' };
  let current = null;

  function setHash(name) {
    try { history.replaceState(null, '', location.pathname + location.search + HASH[name]); } catch (err) { /* file:// 忽略 */ }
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
    document.body.dataset.page = NAV[name];
    if (window.TB && window.TB.shell && typeof window.TB.shell.setActive === 'function') window.TB.shell.setActive(NAV[name]);
    document.title = `${TITLES[name]} | 阿正的赛博工具箱`;
    if (name === 'dm') syncDmTheme();
    if (name === 'track' || name === 'build') {
      const v = $('#' + TABS[name][1]);
      if (v) v.scrollTop = 0;
    }
    document.dispatchEvent(new CustomEvent('ct-tab-change', { detail: { tab: name } }));
  }

  /* 主题同步：父页面切换明暗时，把 data-theme 传给城主辅助 iframe */
  function syncDmTheme() {
    const f = $('#dmFrame');
    if (!f) return;
    try {
      const d = f.contentDocument;
      if (d && d.documentElement) d.documentElement.dataset.theme = (window.TB && window.TB.theme) ? window.TB.theme.get() : 'dark';
    } catch (err) { /* ignore */ }
  }
  const dmFrameEl = $('#dmFrame');
  if (dmFrameEl) dmFrameEl.addEventListener('load', () => { syncDmTheme(); showTab(current || 'dm', { silent: true }); });
  try { new MutationObserver(syncDmTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (err) { /* ignore */ }

  /* 当前战斗里的单位数 */
  function trackerCount() {
    return window.TBCombat ? window.TBCombat.count() : 0;
  }

  /* 把遭遇（含预掷先攻）直接写进新版追踪器 */
  function importEncounter(encounter) {
    if (!window.TBCombat) return false;
    return window.TBCombat.addEncounter(encounter);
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
    const next = ORDER[(ORDER.indexOf(current) + (e.key === 'ArrowRight' ? 1 : ORDER.length - 1)) % ORDER.length];
    showTab(next);
    const el = $('#tab' + (next === 'build' ? 'Build' : next === 'dm' ? 'Dm' : 'Track'));
    if (el) el.focus();
  });

  window.addEventListener('hashchange', () => {
    const want = location.hash === '#encounter' ? 'build' : location.hash === '#dm' ? 'dm' : 'track';
    if (want !== current) showTab(want, { silent: true });
  });

  window.CTUnified = {
    syncDmTheme,
    showTab,
    current: () => current,
    trackerCount,
    importEncounter,
    importIntoFrame: importEncounter, // 兼容旧调用名
    reloadFrame: () => location.reload(),
  };

  const initTab = location.hash === '#encounter' ? 'build' : location.hash === '#dm' ? 'dm' : 'track';
  showTab(initTab, { silent: true });
})();
