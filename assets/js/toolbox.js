/* ============================================================
   阿正的赛博工具箱 · 运行时核心
   - TB.icon      图标
   - TB.store     本地存储
   - TB.ui        轻提示 / 弹窗 / 确认
   - TB.theme     主题
   - TB.shell     顶栏 / 侧边栏 / 抽屉 / 命令面板
   ============================================================ */
(function () {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const TB = (window.TB = window.TB || {});

  /* ---------------- 基础路径 ---------------- */
  const scriptEl = doc.currentScript;
  let BASE = './';
  if (scriptEl && scriptEl.src) {
    try { BASE = new URL('../../', scriptEl.src).href; } catch (e) { BASE = './'; }
  }
  TB.base = BASE;
  TB.url = (p) => {
    const raw = String(p || '').replace(/^\//, '');
    const [pathPart, hashPart] = raw.split('#');
    let path = pathPart || '';
    // file:// 下目录不会自动解析 index.html，这里统一补全，http(s) 下同样有效
    if (path === '' || path.endsWith('/')) path += 'index.html';
    return new URL(path, BASE).href + (hashPart !== undefined ? '#' + hashPart : '');
  };

  /* ---------------- 图标 ---------------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    sparkles: '<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/><path d="M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.3a3 3 0 0 1 0 5.6"/><path d="M17.5 14.3a6 6 0 0 1 4 5.7"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6z"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
    scroll: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2z"/><path d="M6 4a2 2 0 0 0-2 2v1h2"/><path d="M10 9h6M10 13h6"/>',
    sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/>',
    package: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    wand: '<path d="M15 4l5 5"/><path d="M4 20 15 9"/><path d="M19 3v2M20 15h2M6 4l1 1M3 9l1.5 1.5"/>',
    dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="15.5" cy="8.5" r="1"/><circle cx="8.5" cy="15.5" r="1"/>',
    crown: '<path d="M3 7l4 4 5-6 5 6 4-4-2 12H5z"/><path d="M5 19h14"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" fill="currentColor" stroke="none"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 21h16"/>',
    printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5h20v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3"/><path d="M8 21v-7h8v7"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 9v5"/><path d="M12 17h.01"/>',
    book: '<path d="M4 4h9a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h9"/>',
    spark: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5 19 19M19 5l-2.5 2.5M7.5 16.5 5 19"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>',
    'chevrons-left': '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
    'chevrons-right': '<path d="m13 17 5-5-5-5"/><path d="m6 17 5-5-5-5"/>',
  };
  TB.icon = function (name, cls) {
    const body = ICONS[name] || ICONS.info;
    return `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  /* ---------------- 存储 ---------------- */
  TB.store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } },
  };

  /* ---------------- 最近使用 ---------------- */
  const ALL_ITEMS = () => TB.NAV.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title })));
  TB.recent = {
    list() { return TB.store.get('tb.recent', []).filter((x) => x && x.id); },
    add(id) {
      const list = TB.recent.list().filter((x) => x.id !== id);
      list.unshift({ id, ts: Date.now() });
      TB.store.set('tb.recent', list.slice(0, 6));
    },
    clear() { TB.store.remove('tb.recent'); },
  };

  /* ---------------- UI ---------------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  TB.escape = esc;

  const TOAST_ICON = { success: 'check', error: 'alert', warning: 'alert', info: 'info' };
  function toastStack() {
    let el = doc.querySelector('.toast-stack');
    if (!el) { el = doc.createElement('div'); el.className = 'toast-stack'; doc.body.appendChild(el); }
    return el;
  }
  function toast(message, type = 'info', ms = 2600) {
    const el = doc.createElement('div');
    el.className = 'toast';
    el.dataset.type = type;
    el.setAttribute('role', 'status');
    el.innerHTML = `${TB.icon(TOAST_ICON[type] || 'info')}<span>${esc(message)}</span>`;
    toastStack().appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 260);
    }, ms);
  }

  function modal({ title = '', body = '', actions = [], size = 560, onMount } = {}) {
    return new Promise((resolve) => {
      const overlay = doc.createElement('div');
      overlay.className = 'overlay';
      overlay.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="max-width:${size}px">
          <div class="modal-head">
            <h3>${esc(title)}</h3>
            <button class="icon-btn icon-btn--sm" data-modal-close aria-label="关闭">${TB.icon('x')}</button>
          </div>
          <div class="modal-body"></div>
          ${actions.length ? '<div class="modal-foot"></div>' : ''}
        </div>`;
      const bodyEl = overlay.querySelector('.modal-body');
      if (body instanceof Node) bodyEl.appendChild(body); else bodyEl.innerHTML = body;
      const foot = overlay.querySelector('.modal-foot');
      if (foot) {
        for (const a of actions) {
          const b = doc.createElement('button');
          b.className = `btn ${a.variant ? 'btn-' + a.variant : ''}`;
          b.textContent = a.label;
          b.addEventListener('click', () => { close(a.value); });
          foot.appendChild(b);
        }
      }
      function close(val) {
        overlay.remove();
        doc.removeEventListener('keydown', onKey);
        resolve(val);
      }
      function onKey(e) { if (e.key === 'Escape') close(undefined); }
      overlay.addEventListener('click', (e) => { if (e.target === overlay) close(undefined); });
      overlay.querySelectorAll('[data-modal-close]').forEach((b) => b.addEventListener('click', () => close(undefined)));
      doc.addEventListener('keydown', onKey);
      doc.body.appendChild(overlay);
      if (typeof onMount === 'function') onMount(bodyEl, close);
      const focusable = overlay.querySelector('input, textarea, select, .btn-primary, button');
      if (focusable) focusable.focus();
    });
  }

  function confirm(message, { title = '请确认', okText = '确定', danger = false } = {}) {
    return modal({
      title,
      body: `<p style="color:var(--text-2);line-height:1.7">${esc(message)}</p>`,
      size: 420,
      actions: [
        { label: '取消', value: false },
        { label: okText, value: true, variant: danger ? 'danger' : 'primary' },
      ],
    }).then((v) => v === true);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('已复制到剪贴板', 'success');
      return true;
    } catch (e) {
      const ta = doc.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy'); toast('已复制到剪贴板', 'success'); } catch (err) { toast('复制失败', 'error'); }
      ta.remove();
      return false;
    }
  }

  TB.ui = { toast, modal, confirm, copy };

  /* ---------------- 主题 ---------------- */
  TB.theme = {
    get() { return root.dataset.theme === 'light' ? 'light' : 'dark'; },
    apply(t) {
      root.dataset.theme = t;
      try { localStorage.setItem('tb.theme', t); } catch (e) { /* ignore */ }
      doc.querySelectorAll('[data-theme-icon]').forEach((el) => { el.innerHTML = TB.icon(t === 'dark' ? 'sun' : 'moon'); });
    },
    toggle() { TB.theme.apply(TB.theme.get() === 'dark' ? 'light' : 'dark'); },
  };

  /* ---------------- 导航配置 ---------------- */
  TB.NAV = [
    { title: '工作台', items: [
      { id: 'home', label: '首页', href: '', icon: 'home' },
    ] },
    { title: '资料库', items: [
      { id: 'spells', label: '法术', href: 'compendium/#/spells', icon: 'sparkles' },
      { id: 'races', label: '种族', href: 'compendium/#/races', icon: 'users' },
      { id: 'classes', label: '职业与子职业', href: 'compendium/#/classes', icon: 'shield' },
      { id: 'feats', label: '专长', href: 'compendium/#/feats', icon: 'star' },
      { id: 'backgrounds', label: '背景', href: 'compendium/#/backgrounds', icon: 'scroll' },
      { id: 'equipment', label: '装备', href: 'compendium/#/equipment', icon: 'package' },
    ] },
    { title: '工具', items: [
      { id: 'character', label: '角色卡生成器', href: 'character/', icon: 'wand' },
      { id: 'dice', label: '骰子模拟器', href: 'dice-simulator/', icon: 'dice' },
      { id: 'combat', label: '战斗追踪器', href: 'combat-tracker/', icon: 'target' },
      { id: 'encounter', label: '遭遇构筑', href: 'combat-tracker/encounter.html', icon: 'sword' },
      { id: 'dm', label: '城主辅助', href: 'dm-assistant/', icon: 'crown' },
    ] },
  ];

  /* ---------------- 壳 ---------------- */
  let navBound = false;
  const shell = {
    _active: null,
    setActive(id) {
      shell._active = id;
      doc.querySelectorAll('.tb-nav-item').forEach((a) => {
        const on = a.dataset.navId === id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    },
    openDrawer() { doc.body.classList.add('tb-drawer-open'); },
    closeDrawer() { doc.body.classList.remove('tb-drawer-open'); },

    setCollapsed(collapsed) {
      root.classList.toggle('tb-collapsed', !!collapsed);
      TB.store.set('tb.sidebar', collapsed ? 'collapsed' : 'expanded');
      const btn = doc.querySelector('[data-sidebar-toggle]');
      if (btn) {
        btn.innerHTML = TB.icon(collapsed ? 'chevrons-right' : 'chevrons-left') + (collapsed ? '' : '<span class="lbl">收起侧栏</span>');
        btn.title = collapsed ? '展开侧栏 (Ctrl+B)' : '收起侧栏 (Ctrl+B)';
        btn.setAttribute('aria-label', collapsed ? '展开侧栏' : '收起侧栏');
        btn.setAttribute('aria-expanded', String(!collapsed));
      }
    },
    toggleSidebar() { shell.setCollapsed(!root.classList.contains('tb-collapsed')); },

    init() {
      if (doc.body.dataset.shellInit) return;
      doc.body.dataset.shellInit = '1';

      const embedded = doc.body.dataset.shell === 'embedded';
      doc.body.classList.add('tb-shell-ready', embedded ? 'tb-shell-embedded' : 'tb-shell-full');
      const collapsed = TB.store.get('tb.sidebar', 'expanded') === 'collapsed';
      root.classList.toggle('tb-collapsed', collapsed);

      /* 顶栏 */
      const header = doc.createElement('header');
      header.className = 'tb-topbar';
      header.innerHTML = `
        <button class="icon-btn tb-hamburger" type="button" aria-label="打开导航" data-drawer-open>${TB.icon('menu')}</button>
        <a class="tb-brand" href="${TB.url('')}" aria-label="返回首页">
          <span class="tb-brand-mark">${TB.icon('bolt')}</span>
          <span class="tb-brand-text">阿正的赛博工具箱</span>
          <span class="tb-brand-sub">D&amp;D 5E</span>
        </a>
        <button class="tb-search-trigger" type="button" data-palette-open aria-label="搜索">
          ${TB.icon('search')}
          <span class="label">搜索法术、种族、职业、工具…</span>
          <span class="kbd">Ctrl K</span>
        </button>
        <div class="tb-topbar-spacer"></div>
        <div class="tb-topbar-actions">
          <button class="icon-btn" type="button" title="切换明暗主题" aria-label="切换明暗主题" data-theme-toggle><span data-theme-icon style="display:grid"></span></button>
          <a class="icon-btn" href="https://github.com/ookitouma/AZ-s-Cyber-Toolbox" target="_blank" rel="noopener" title="GitHub 仓库" aria-label="GitHub 仓库">${TB.icon('github')}</a>
        </div>`;

      /* 侧边栏 */
      const sidebar = doc.createElement('aside');
      sidebar.className = 'tb-sidebar';
      sidebar.setAttribute('aria-label', '主导航');
      sidebar.innerHTML = `
        <div class="tb-sidebar-inner">${TB.NAV.map((g) => `
          <div class="tb-nav-group">
            <div class="tb-nav-title">${esc(g.title)}</div>
            ${g.items.map((it) => `
              <a class="tb-nav-item" href="${TB.url(it.href)}" data-nav-id="${it.id}" title="${esc(it.label)}" aria-label="${esc(it.label)}">
                ${TB.icon(it.icon)}<span>${esc(it.label)}</span>
              </a>`).join('')}
          </div>`).join('')}
        </div>
        <div class="tb-sidebar-bottom">
          <div class="tb-sidebar-foot">
            <b>本地优先</b> · 所有角色、战斗与设置都保存在你的浏览器里，离线可用。
          </div>
          <button class="tb-collapse" type="button" data-sidebar-toggle aria-label="${collapsed ? '展开侧栏' : '收起侧栏'}" title="${collapsed ? '展开侧栏 (Ctrl+B)' : '收起侧栏 (Ctrl+B)'}" aria-expanded="${collapsed ? 'false' : 'true'}">
            ${TB.icon(collapsed ? 'chevrons-right' : 'chevrons-left')}${collapsed ? '' : '<span class="lbl">收起侧栏</span>'}
          </button>
        </div>`;

      const scrim = doc.createElement('div');
      scrim.className = 'tb-scrim';
      scrim.addEventListener('click', () => shell.closeDrawer());

      doc.body.insertBefore(header, doc.body.firstChild);
      doc.body.insertBefore(sidebar, header.nextSibling);
      doc.body.insertBefore(scrim, sidebar.nextSibling);

      /* 主题按钮 */
      header.querySelector('[data-theme-toggle]').addEventListener('click', () => TB.theme.toggle());
      doc.querySelectorAll('[data-theme-icon]').forEach((el) => { el.innerHTML = TB.icon(TB.theme.get() === 'dark' ? 'sun' : 'moon'); });

      /* 抽屉 */
      header.querySelector('[data-drawer-open]').addEventListener('click', () => {
        doc.body.classList.toggle('tb-drawer-open');
      });
      sidebar.addEventListener('click', (e) => {
        if (e.target.closest('[data-sidebar-toggle]')) { shell.toggleSidebar(); return; }
        if (e.target.closest('a')) shell.closeDrawer();
      });

      /* 当前页高亮 + 最近使用 */
      const pageId = doc.body.dataset.page || '';
      shell.setActive(pageId);
      if (pageId && pageId !== 'home' && ALL_ITEMS().some((it) => it.id === pageId)) TB.recent.add(pageId);

      /* 全局键盘 */
      doc.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          palette.open();
        } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
          if (window.innerWidth > 1024) { e.preventDefault(); shell.toggleSidebar(); }
        } else if (e.key === 'Escape' && doc.body.classList.contains('tb-drawer-open')) {
          shell.closeDrawer();
        }
      });

      /* 命令面板触发 */
      header.querySelector('[data-palette-open]').addEventListener('click', () => palette.open());

      palette.init();
    },
  };
  TB.shell = shell;

  /* ---------------- 命令面板 ---------------- */
  const palette = {
    el: null,
    input: null,
    list: null,
    items: [],
    cursor: 0,

    init() {
      if (this.el) return;
      const el = doc.createElement('div');
      el.className = 'tb-palette-overlay';
      el.hidden = true;
      el.innerHTML = `
        <div class="tb-palette" role="dialog" aria-modal="true" aria-label="全局搜索">
          <div class="tb-palette-input">
            ${TB.icon('search')}
            <input type="text" placeholder="搜索法术、种族、职业、专长或工具…" autocomplete="off" spellcheck="false" aria-label="搜索关键词">
            <span class="kbd">Esc</span>
          </div>
          <div class="tb-palette-list" role="listbox"></div>
          <div class="tb-palette-foot">
            <span><span class="kbd">↑</span><span class="kbd">↓</span> 选择</span>
            <span><span class="kbd">Enter</span> 打开</span>
            <span><span class="kbd">Ctrl K</span> 随时唤起</span>
          </div>
        </div>`;
      doc.body.appendChild(el);
      this.el = el;
      this.input = el.querySelector('input');
      this.list = el.querySelector('.tb-palette-list');

      el.addEventListener('click', (e) => { if (e.target === el) this.close(); });
      this.input.addEventListener('input', () => this.render(this.input.value));
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); this.move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.move(-1); }
        else if (e.key === 'Enter') {
          e.preventDefault();
          const it = this.items[this.cursor];
          if (it) this.go(it);
        } else if (e.key === 'Escape') { this.close(); }
      });
      this.list.addEventListener('mousemove', (e) => {
        const row = e.target.closest('.tb-palette-item');
        if (row) { const idx = Number(row.dataset.idx); if (idx !== this.cursor) { this.cursor = idx; this.paint(); } }
      });
      this.list.addEventListener('click', (e) => {
        const row = e.target.closest('.tb-palette-item');
        if (row) this.go(this.items[Number(row.dataset.idx)]);
      });
    },

    open() {
      if (!this.el) this.init();
      this.el.hidden = false;
      doc.body.style.overflow = 'hidden';
      this.input.value = '';
      this.input.focus();
      this.render('');
    },
    close() {
      if (!this.el) return;
      this.el.hidden = true;
      doc.body.style.overflow = '';
    },
    go(item) {
      if (!item) return;
      if (item.action) { this.close(); item.action(); return; }
      window.location.href = item.href;
    },
    move(delta) {
      if (!this.items.length) return;
      this.cursor = (this.cursor + delta + this.items.length) % this.items.length;
      this.paint();
      const row = this.list.querySelector(`.tb-palette-item[data-idx="${this.cursor}"]`);
      if (row) row.scrollIntoView({ block: 'nearest' });
    },

    collect(q) {
      const query = q.trim().toLowerCase();
      const out = [];
      // 导航/工具
      for (const g of TB.NAV) {
        for (const it of g.items) {
          const hay = `${it.label} ${it.id}`.toLowerCase();
          if (!query || hay.includes(query)) {
            out.push({ group: g.title, title: it.label, sub: g.title, icon: it.icon, href: TB.url(it.href) });
          }
        }
      }
      // 数据搜索（如果已加载 data.js）
      if (TB.data && typeof TB.data.search === 'function' && query) {
        out.push(...TB.data.search(query, 24));
      }
      return out;
    },

    render(q) {
      this.items = this.collect(q);
      this.cursor = 0;
      if (!this.items.length) {
        this.list.innerHTML = `<div class="tb-palette-empty">没有找到与「${esc(q)}」相关的内容</div>`;
        return;
      }
      const frag = doc.createDocumentFragment();
      let lastGroup = '';
      this.items.forEach((it, idx) => {
        const g = doc.createElement('div');
        let html = '';
        if (it.group !== lastGroup) { html += `<div class="tb-palette-group">${esc(it.group)}</div>`; lastGroup = it.group; }
        html += `<div class="tb-palette-item" role="option" data-idx="${idx}" aria-selected="false">
          <span class="p-icon">${TB.icon(it.icon || 'book')}</span>
          <span class="p-main"><span class="p-title">${esc(it.title)}</span><span class="p-sub">${esc(it.sub || '')}</span></span>
          <span class="p-enter">↵</span>
        </div>`;
        g.innerHTML = html;
        frag.appendChild(g);
      });
      this.list.innerHTML = '';
      this.list.appendChild(frag);
      this.paint();
    },
    paint() {
      this.list.querySelectorAll('.tb-palette-item').forEach((row) => {
        row.setAttribute('aria-selected', String(Number(row.dataset.idx) === this.cursor));
      });
    },
  };
  TB.palette = palette;

  /* ---------------- 启动 ---------------- */
  function boot() {
    // 主题初始化（data-theme 已在 head 内联脚本中设置，这里只同步图标）
    if (!root.dataset.theme) root.dataset.theme = 'dark';
    doc.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = TB.icon(el.dataset.icon); });
    shell.init();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
