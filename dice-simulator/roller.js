/* ============================================================
   骰子模拟器 · 页面逻辑（骰池 / 修正值 / 结果 / 记录）
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const icon = TB.icon;
  const esc = TB.escape;
  const $ = (s, el) => (el || document).querySelector(s);

  const ORDER = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'];
  const META = {
    d4: { label: 'D4', range: '1–4', ink: '#14b8a6' },
    d6: { label: 'D6', range: '1–6', ink: '#3b82f6' },
    d8: { label: 'D8', range: '1–8', ink: '#8b5cf6' },
    d10: { label: 'D10', range: '1–10', ink: '#d97706' },
    d12: { label: 'D12', range: '1–12', ink: '#d946ef' },
    d20: { label: 'D20', range: '1–20', ink: '#ef4444' },
    d100: { label: 'D100', range: '1–100', ink: '#d97706' },
  };
  const MAX_DICE = 12;
  const STORE_KEY = 'tb.dice.v1';

  /* ---------------- 大成功 / 大失败判定 ---------------- */
  // D20：20 大成功 / 1 大失败（均为极限值）
  // D100（D100+D10 组合点数 1..100）：1–5 大成功（1 为极限大成功），96–100 大失败（100 为极限大失败）
  function classifyDie(type, numericValue) {
    const t = String(type).toLowerCase();
    const n = Number(numericValue);
    if (!Number.isFinite(n)) return null;
    if (t === 'd20') {
      if (n === 20) return { kind: 'crit', extreme: true };
      if (n === 1) return { kind: 'fail', extreme: true };
    } else if (t === 'd100') {
      if (n >= 1 && n <= 5) return { kind: 'crit', extreme: n === 1 };
      if (n >= 96 && n <= 100) return { kind: 'fail', extreme: n === 100 };
    }
    return null;
  }

  /* ---------------- 状态 ---------------- */
  function loadState() {
    const saved = TB.store.get(STORE_KEY, null);
    const pool = {};
    ORDER.forEach((t) => { pool[t] = 0; });
    let mod = 0, history = [];
    if (saved) {
      ORDER.forEach((t) => { pool[t] = Math.max(0, Math.min(MAX_DICE, Number(saved.pool && saved.pool[t]) || 0)); });
      mod = Math.max(-20, Math.min(20, Number(saved.mod) || 0));
      history = Array.isArray(saved.history) ? saved.history.slice(0, 20) : [];
    } else {
      pool.d20 = 1;
    }
    return { pool, mod, history };
  }
  const state = loadState();
  const saveState = () => TB.store.set(STORE_KEY, { pool: state.pool, mod: state.mod, history: state.history.slice(0, 20) });
  const poolTotal = () => ORDER.reduce((n, t) => n + (state.pool[t] || 0), 0);

  /* ---------------- 引擎（复用虚拟骰塔的 Three.js 物理骰，纯托盘布局） ---------------- */
  let trayDiceCount = 0; // 托盘内是否有骰子（用于提示层）

  function engineRoll(specs) {
    if (window.TBTower && window.TBTower.rollExternal) return window.TBTower.rollExternal(specs);
    // tower.bundle 尚未加载完（脚本顺序靠后），短暂等待
    return new Promise((resolve) => {
      let tries = 0;
      const t = setInterval(() => {
        tries += 1;
        if (window.TBTower && window.TBTower.rollExternal) {
          clearInterval(t);
          resolve(window.TBTower.rollExternal(specs));
        } else if (tries > 100) {
          clearInterval(t);
          resolve([]);
        }
      }, 30);
    });
  }

  /* ---------------- 渲染 ---------------- */
  function renderPicker() {
    $('#dicePicker').innerHTML = ORDER.map((t) => {
      const c = state.pool[t] || 0;
      const m = META[t];
      return `<button type="button" class="die-pick" data-pick="${t}" style="--ink:${m.ink}" aria-label="添加 ${m.label}（${m.range}），当前 ${c} 颗" title="添加 ${m.label}">
        <span class="nm">${m.label}</span><span class="rg">${m.range}</span><span class="cnt" ${c ? '' : 'hidden'}>${c}</span>
      </button>`;
    }).join('');
  }

  function renderPool() {
    const chips = [];
    ORDER.forEach((t) => {
      const c = state.pool[t] || 0;
      if (!c) return;
      const m = META[t];
      chips.push(`<span class="pool-chip"><span class="t" style="--ink:${m.ink}">${m.label}</span><span class="x">× ${c}</span><button type="button" data-pool-remove="${t}" aria-label="移除一颗 ${m.label}">${icon('x')}</button></span>`);
    });
    $('#dicePool').innerHTML = chips.length ? chips.join('') : '<span class="empty-pool">骰池为空 · 点击上方骰子添加</span>';
    $('#poolCount').textContent = `${poolTotal()} / ${MAX_DICE} 颗`;
  }

  function exprText(pool, mod) {
    const parts = [];
    ORDER.forEach((t) => {
      const c = pool[t] || 0;
      if (c) parts.push(`${c > 1 ? c : ''}${META[t].label}`);
    });
    let s = parts.join(' + ') || '—';
    if (mod) s += mod > 0 ? ` + ${mod}` : ` − ${Math.abs(mod)}`;
    return s;
  }

  function renderHistory() {
    const ol = $('#diceHistory');
    if (!state.history.length) {
      ol.innerHTML = '<li class="hist-empty">还没有投掷记录</li>';
      return;
    }
    ol.innerHTML = state.history.map((h) => `
      <li class="hist-item">
        <div class="hist-top"><span class="hist-expr">${esc(h.expr)}</span><span class="hist-total">${esc(String(h.total))}</span></div>
        <div class="hist-vals">${(h.detail || []).map((v) => {
          const cls = [v.crit || '', v.extreme ? 'extreme' : ''].filter(Boolean).join(' ');
          return `<span class="${cls}">${esc(META[v.type] ? META[v.type].label : v.type)} ${esc(String(v.value))}</span>`;
        }).join('')}</div>
        <time>${new Date(h.at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</time>
      </li>`).join('');
  }

  function renderMod() {
    $('#modInput').value = state.mod > 0 ? `+${state.mod}` : String(state.mod);
  }

  function updateHint() {
    $('#diceHint').hidden = trayDiceCount > 0;
  }

  function resetResult() {
    const total = $('#diceTotal');
    total.textContent = '—';
    total.className = '';
    $('#diceExpr').textContent = '尚未投掷';
    $('#diceValues').innerHTML = '';
  }

  function setBusy(b) {
    const btn = $('#btnRoll');
    btn.disabled = b;
    $('#rollLabel').textContent = b ? '掷骰中…' : '掷骰';
    $('#rollIcon').innerHTML = b ? '<span class="spinner"></span>' : icon('dice');
  }

  /* ---------------- 掷骰 ---------------- */
  let busy = false;
  async function doRoll() {
    if (busy) return;
    // 经典骰盘视图被隐藏（处于骰塔模式）时不响应快捷键投掷
    const classicView = document.querySelector('.dice-layout');
    if (classicView && classicView.hidden) return;
    const specs = [];
    ORDER.forEach((t) => { for (let i = 0; i < (state.pool[t] || 0); i++) specs.push(t); });
    if (!specs.length) { TB.ui.toast('骰池是空的，先点击骰子添加', 'warning'); return; }

    // 快照：物理骰落定较慢，期间骰池/修正值可能被改动，渲染一律用投掷时刻的快照
    busy = true;
    setBusy(true);
    const poolAt = { ...state.pool };
    const modAt = state.mod;
    const totalEl = $('#diceTotal');
    totalEl.textContent = '…';
    totalEl.className = '';
    $('#diceValues').innerHTML = '';
    $('#diceExpr').innerHTML = `<b>${esc(exprText(poolAt, modAt))}</b> · 掷骰中…`;

    trayDiceCount = specs.length; // 掷骰开始即视为托盘有骰，隐藏提示层
    updateHint();
    const results = await engineRoll(specs);
    busy = false;
    setBusy(false);
    if (!results.length) {
      resetResult();
      $('#diceExpr').textContent = '投掷失败，请重试';
      return;
    }
    trayDiceCount = results.length;
    updateHint();

    const values = results.map((r) => r.numericValue);
    const sum = values.reduce((a, b) => a + b, 0) + modAt;
    const singleCritDie = results.length === 1 ? classifyDie(results[0].type, results[0].numericValue) : null;

    totalEl.textContent = String(sum);
    totalEl.className = singleCritDie
      ? `is-${singleCritDie.kind}${singleCritDie.extreme ? ' is-extreme' : ''}`
      : '';

    $('#diceExpr').innerHTML = `<b>${esc(exprText(poolAt, modAt))}</b> · 共 ${results.length} 颗骰子`;
    $('#diceValues').innerHTML = results.map((r) => {
      const type = String(r.type).toLowerCase();
      let cls = type === 'd100' ? 'is-d100' : '';
      const info = classifyDie(type, r.numericValue);
      if (info) {
        cls += ` is-${info.kind}${info.extreme ? ' is-extreme' : ''}`;
      }
      const badge = info ? (info.kind === 'crit' ? ' ✦' : ' ✖') : '';
      return `<span class="val-chip ${cls}" data-type="${type}"><i>${META[type] ? META[type].label : String(r.type).toUpperCase()}</i><b>${r.numericValue}${badge}</b></span>`;
    }).join('');

    // 记录
    state.history.unshift({
      expr: exprText(poolAt, modAt),
      total: sum,
      mod: modAt,
      detail: results.map((r) => {
        const type = String(r.type).toLowerCase();
        const info = classifyDie(type, r.numericValue);
        return {
          type,
          value: r.numericValue,
          crit: info ? info.kind : '',
          extreme: info ? info.extreme : false,
        };
      }),
      at: Date.now(),
    });
    state.history = state.history.slice(0, 20);
    saveState();
    renderHistory();

    // 提示消息：单颗 D20/D100 优先，多骰也提示命中的大成功/大失败
    const hitCrit = results.find((r) => { const c = classifyDie(r.type, r.numericValue); return c && c.kind === 'crit'; });
    const hitFail = results.find((r) => { const c = classifyDie(r.type, r.numericValue); return c && c.kind === 'fail'; });
    if (singleCritDie) {
      const lbl = String(results[0].type).toUpperCase();
      const val = results[0].numericValue;
      if (singleCritDie.kind === 'crit') {
        TB.ui.toast(lbl === 'D100' && val === 1 ? 'D100 掷出 1，极限大成功！' : `${lbl} 掷出 ${val}，大成功！`, 'success');
      } else {
        TB.ui.toast(lbl === 'D100' && val === 100 ? 'D100 掷出 100，极限大失败…' : `${lbl} 掷出 ${val}，大失败…`, 'warning');
      }
    } else if (hitCrit) {
      const lbl = String(hitCrit.type).toUpperCase();
      TB.ui.toast(`${lbl} 掷出 ${hitCrit.numericValue}，大成功！`, 'success');
    } else if (hitFail) {
      const lbl = String(hitFail.type).toUpperCase();
      TB.ui.toast(`${lbl} 掷出 ${hitFail.numericValue}，大失败…`, 'warning');
    }
  }

  /* ---------------- 交互 ---------------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const pick = t.closest('[data-pick]');
    if (pick) {
      const type = pick.dataset.pick;
      if (poolTotal() >= MAX_DICE) { TB.ui.toast(`最多同时投掷 ${MAX_DICE} 颗骰子`, 'warning'); return; }
      state.pool[type] = (state.pool[type] || 0) + 1;
      saveState();
      renderPicker();
      renderPool();
      return;
    }
    const rm = t.closest('[data-pool-remove]');
    if (rm) {
      const type = rm.dataset.poolRemove;
      state.pool[type] = Math.max(0, (state.pool[type] || 0) - 1);
      saveState();
      renderPicker();
      renderPool();
      return;
    }
    const modBtn = t.closest('[data-mod]');
    if (modBtn) {
      state.mod = Math.max(-20, Math.min(20, state.mod + Number(modBtn.dataset.mod)));
      saveState();
      renderMod();
      return;
    }
    if (t.closest('#btnRoll')) { doRoll(); return; }
    const preset = t.closest('[data-preset]');
    if (preset) {
      ORDER.forEach((k) => { state.pool[k] = 0; });
      const p = preset.dataset.preset;
      if (p === 'd20') state.pool.d20 = 1;
      else if (p === '2d6') state.pool.d6 = 2;
      else if (p === '4d6') state.pool.d6 = 4;
      else if (p === 'd100') state.pool.d100 = 1;
      else if (state.pool[p] !== undefined) state.pool[p] = 1;
      saveState(); renderPicker(); renderPool();
      doRoll();
      return;
    }
    if (t.closest('[data-clear-pool]')) {
      ORDER.forEach((k) => { state.pool[k] = 0; });
      saveState(); renderPicker(); renderPool();
      if (window.TBTower) window.TBTower.clearTrayAll();
      trayDiceCount = 0;
      resetResult(); updateHint();
      return;
    }
    if (t.closest('#btnClearHistory')) {
      if (!state.history.length) return;
      state.history = [];
      saveState();
      renderHistory();
      TB.ui.toast('已清空投掷记录', 'info');
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    const tag = el && el.tagName ? el.tagName : '';
    if (/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(tag) || (el && el.isContentEditable)) return;
    if (document.querySelector('.overlay')) return;
    e.preventDefault();
    doRoll();
  });

  /* ---------------- 启动 ---------------- */
  renderPicker();
  renderPool();
  renderMod();
  renderHistory();
  updateHint();
  resetResult();

  // 首次访问（无记录）自动演示一次投掷
  if (!state.history.length && poolTotal() > 0) {
    setTimeout(() => { if (!busy) doRoll(); }, 420);
  }
})();
