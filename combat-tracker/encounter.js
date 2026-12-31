/* ============================================================
   遭遇构筑（Encounter Builder）
   依赖：data/monsters.js（window.TB_DATA.monsters）、assets/js/encounter-rules.js
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const R = window.TBEncounterRules;
  const esc = TB.escape;
  const icon = TB.icon;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const fmt = (n) => Number(n || 0).toLocaleString('zh-CN');

  const MONSTERS = (window.TB_DATA && window.TB_DATA.monsters) || [];
  const BY_ID = new Map(MONSTERS.map((m) => [m.id, m]));
  const TYPES = Array.from(new Set(MONSTERS.map((m) => m.type).filter(Boolean)))
    .map((t) => ({ t, n: MONSTERS.filter((m) => m.type === t).length }))
    .sort((a, b) => b.n - a.n)
    .map((x) => x.t);
  const LEVELS = Array.from({ length: 20 }, (_, i) => i + 1);
  const STORE_KEY = 'tb.encounter.v1';
  const SAVED_KEY = 'tb.encounter.saved.v1';

  /* ---------------- 状态 ---------------- */
  const defaultState = () => ({ ruleset: '2014', party: [{ players: 4, level: 3 }], monsters: [], append: true });

  function sanitizeParty(party) {
    const out = (Array.isArray(party) ? party : [])
      .map((g) => ({ players: Math.max(1, Math.min(12, Math.round(Number(g && g.players) || 1))), level: R.clampLevel(g && g.level) }))
      .slice(0, 6);
    return out.length ? out : [{ players: 4, level: 3 }];
  }
  function sanitizeMonsters(list) {
    const merged = new Map();
    for (const it of Array.isArray(list) ? list : []) {
      const id = it && it.id;
      if (!BY_ID.has(id)) continue;
      const n = Math.max(0, Math.min(99, Math.round(Number(it.count) || 0)));
      if (!n) continue;
      merged.set(id, Math.min(99, (merged.get(id) || 0) + n));
    }
    return Array.from(merged, ([id, count]) => ({ id, count })).slice(0, 60);
  }

  function loadState() {
    const saved = TB.store.get(STORE_KEY, null);
    if (!saved || typeof saved !== 'object') return defaultState();
    const s = defaultState();
    s.ruleset = saved.ruleset === '2024' ? '2024' : '2014';
    s.party = sanitizeParty(saved.party);
    s.monsters = sanitizeMonsters(saved.monsters);
    s.append = saved.append !== false;
    return s;
  }
  function loadSaved() {
    const list = TB.store.get(SAVED_KEY, []);
    return (Array.isArray(list) ? list : [])
      .filter((x) => x && x.id && Array.isArray(x.monsters))
      .map((x) => ({ id: x.id, name: String(x.name || '未命名遭遇'), ruleset: x.ruleset === '2024' ? '2024' : '2014', party: sanitizeParty(x.party), monsters: sanitizeMonsters(x.monsters), at: Number(x.at) || Date.now() }))
      .slice(0, 20);
  }

  let state = loadState();
  let savedList = loadSaved();
  const view = { q: '', type: '', cr: '' };

  const persist = () => TB.store.set(STORE_KEY, { ruleset: state.ruleset, party: state.party, monsters: state.monsters, append: state.append });
  const persistSaved = () => TB.store.set(SAVED_KEY, savedList);

  const countOf = (id) => {
    const hit = state.monsters.find((e) => e.id === id);
    return hit ? hit.count : 0;
  };
  const partyPlayers = () => R.partySize(state.party);

  function currentInput() {
    return {
      party: state.party,
      monsters: state.monsters
        .map((e) => ({ monster: BY_ID.get(e.id), count: e.count }))
        .filter((x) => x.monster && x.count > 0),
    };
  }
  function evaluate() {
    return R.evaluate(currentInput(), state.ruleset);
  }

  /* ---------------- 怪物列表 ---------------- */
  function renderTypeOptions() {
    $('#mType').innerHTML = `<option value="">全部类型</option>` +
      TYPES.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
  }

  // 常见社区译名别名：数据用官方译名（地精/大地精），玩家常搜「哥布林」「高精」
  const SEARCH_ALIASES = [
    { q: '哥布林', target: '地精' },
    { q: '高精', target: '大地精' },
    { q: '熊地精', target: '地精' },
  ];

  function queryVariants(q) {
    const out = [q];
    for (const a of SEARCH_ALIASES) if (q.includes(a.q)) out.push(a.target);
    return out;
  }

  function filteredMonsters() {
    const q = view.q.trim().toLowerCase();
    let lo = -Infinity, hi = Infinity;
    if (view.cr) { const [a, b] = view.cr.split('-').map(Number); lo = a; hi = b; }
    const variants = q ? queryVariants(q) : [];
    return MONSTERS.filter((m) => {
      if (view.type && m.type !== view.type) return false;
      const cr = R.crNum(m.cr);
      if (cr < lo || cr > hi) return false;
      if (q && !variants.some((w) => `${m.name} ${m.nameEn}`.toLowerCase().includes(w))) return false;
      return true;
    });
  }

  function renderMonsters() {
    const list = filteredMonsters();
    $('#mCount').textContent = list.length === MONSTERS.length ? `共 ${MONSTERS.length} 只怪物` : `${list.length} / ${MONSTERS.length} 只怪物`;
    const box = $('#mList');
    if (!list.length) {
      box.innerHTML = `<div class="enc-list-empty">没有匹配的怪物。换个关键词，或放宽 CR / 类型筛选。</div>`;
      return;
    }
    box.innerHTML = list.map((m) => {
      const on = countOf(m.id) > 0;
      const meta = `${m.size || ''}${m.type || ''}${m.alignment ? ' · ' + m.alignment : ''}`;
      return `<div class="enc-mrow${on ? ' is-in' : ''}" tabindex="0" role="button" data-add="${esc(m.id)}" aria-label="加入遭遇：${esc(m.name)}">
        <span class="enc-mmain">
          <span class="enc-mname"><b>${esc(m.name)}</b>${m.nameEn ? `<i>${esc(m.nameEn)}</i>` : ''}</span>
          <span class="enc-mmeta">${esc(meta)}</span>
        </span>
        <span class="enc-mstat">AC ${m.ac != null ? m.ac : '—'} · HP ${m.hp != null ? m.hp : '—'}</span>
        <span class="enc-mcr">CR ${esc(m.cr)}</span>
        <span class="enc-mxp">${fmt(m.xp)} XP</span>
        <span class="enc-mtools"><button type="button" class="enc-minfo" data-minfo="${esc(m.id)}" aria-label="查看 ${esc(m.name)} 详情" title="查看详情">${icon('scroll')}</button><span class="enc-mplus" aria-hidden="true">${icon(on ? 'check' : 'plus')}</span></span>
      </div>`;
    }).join('');
  }

  function syncRowStates() {
    $$('#mList .enc-mrow').forEach((row) => {
      const on = countOf(row.dataset.add) > 0;
      row.classList.toggle('is-in', on);
      const plus = $('.enc-mplus', row);
      if (plus) plus.innerHTML = icon(on ? 'check' : 'plus');
    });
  }

  /* ---------------- 队伍 ---------------- */
  function renderParty() {
    const rows = state.party.map((g, i) => {
      const opts = LEVELS.map((lv) => `<option value="${lv}"${lv === g.level ? ' selected' : ''}>${lv} 级</option>`).join('');
      return `<div class="enc-prow">
        <input class="input input-sm" type="number" inputmode="numeric" min="1" max="12" step="1" value="${g.players}" data-party="players" data-i="${i}" aria-label="第 ${i + 1} 组成员人数">
        <span class="enc-punit">人</span>
        <select class="select select-sm" data-party="level" data-i="${i}" aria-label="第 ${i + 1} 组等级">${opts}</select>
        <button type="button" class="icon-btn icon-btn--sm" data-party-remove="${i}" aria-label="移除第 ${i + 1} 组" title="移除这组">${icon('trash')}</button>
      </div>`;
    }).join('');
    $('#partyRows').innerHTML = rows;
    const players = partyPlayers();
    const groups = state.party.length;
    $('#partySummary').textContent = players
      ? `${groups > 1 ? `${groups} 组 · ` : ''}共 ${players} 人`
      : '还没设置队伍';
    renderPartyNote();
  }

  function renderPartyNote() {
    const players = partyPlayers();
    const note = $('#partyNote');
    if (!players) { note.innerHTML = '至少填 1 名玩家，才能算出难度预算。'; return; }
    if (state.ruleset === '2024') {
      note.innerHTML = '2024 规则（DMG p.202）：按每人的 <b>低 / 中 / 高</b> 预算求和，<b>不使用</b>数量倍率；怪物 XP 总和直接与预算比较。因此同样一堆怪，2024 算出的档位通常比 2014 更宽松，两套档位不可横向比较。';
      return;
    }
    if (players < 3) note.innerHTML = `2014 规则：队伍只有 <b>${players}</b> 人（少于 3 人），数量倍率<b>上移一档</b>（同样数量的怪物算得更难）。`;
    else if (players > 5) note.innerHTML = `2014 规则：队伍有 <b>${players}</b> 人（多于 5 人），数量倍率<b>下移一档</b>（同样数量的怪物算得更简单）。`;
    else note.innerHTML = '2014 规则：<b>3–5 人</b>为标准队伍，数量倍率不修正；每人的 XP 阈值按各自等级求和。';
  }

  /* ---------------- 遭遇列表 ---------------- */
  function renderEncounter() {
    const list = state.monsters.filter((e) => BY_ID.has(e.id) && e.count > 0);
    const total = list.reduce((n, e) => n + e.count, 0);
    $('#encSummary').textContent = total ? `遭遇中 ${total} 只怪物（${list.length} 种）` : '遭遇中还没有怪物';
    const box = $('#encList');
    if (!list.length) {
      box.innerHTML = `<div class="enc-empty">从左侧怪物库点选怪物加入遭遇。<br>可以先试试搜索「地精」「丧尸」或「龙」。</div>`;
      return;
    }
    box.innerHTML = list.map((e) => {
      const m = BY_ID.get(e.id);
      const xp = (Number(m.xp) || 0) * e.count;
      return `<div class="enc-egroup" data-enc-row="${esc(e.id)}">
        <div class="ei">
          <b>${esc(m.name)}</b>
          <span>CR ${esc(m.cr)} · ${fmt(m.xp)} XP × ${e.count} = ${fmt(xp)} XP</span>
        </div>
        <div class="enc-stepper" role="group" aria-label="${esc(m.name)} 数量">
          <button type="button" data-enc="dec" data-id="${esc(e.id)}" aria-label="减少一只" title="减少一只">${icon('minus')}</button>
          <output>${e.count}</output>
          <button type="button" data-enc="inc" data-id="${esc(e.id)}" aria-label="增加一只" title="增加一只">${icon('plus')}</button>
        </div>
        <button type="button" class="icon-btn icon-btn--sm" data-enc="rm" data-id="${esc(e.id)}" aria-label="移除 ${esc(m.name)}" title="移除">${icon('x')}</button>
      </div>`;
    }).join('');
  }

  /* ---------------- 结果 / 难度 ---------------- */
  function renderResult() {
    const rule = R.RULES[state.ruleset];
    $$('.enc-rule').forEach((b) => {
      const on = b.dataset.ruleset === state.ruleset;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    const ev = evaluate();
    $('#statRaw').textContent = fmt(ev.raw);
    const multLabel = $('#statMultLabel');
    const adjLabel = $('#statAdjustedLabel');
    if (multLabel) multLabel.textContent = rule.hasMultiplier ? '数量倍率' : '数量倍率（2024）';
    if (adjLabel) adjLabel.textContent = rule.hasMultiplier ? '调整后 XP' : '怪物 XP 总计';
    $('#statMult').textContent = rule.hasMultiplier ? `×${ev.mult % 1 ? ev.mult.toFixed(1) : ev.mult}` : '不适用';
    $('#statAdjusted').textContent = fmt(ev.adjusted);
    $('#statPer').textContent = ev.players > 0 ? fmt(ev.xpPerPlayer) : '—';
    const tabBadge = document.getElementById('buildCount');
    if (tabBadge) { tabBadge.textContent = String(ev.count); tabBadge.hidden = !ev.count; }

    const dv = $('#diffValue');
    dv.textContent = (ev.difficulty === 'na' || ev.difficulty === 'none') ? '—' : ev.difficultyLabel;
    dv.dataset.tone = ev.tone;

    const meterEl = $('#diffMeter');
    const scaleEl = $('#diffScale');
    const hintEl = $('#diffHint');

    if (!ev.budget) {
      meterEl.innerHTML = '';
      meterEl.classList.add('is-idle');
      scaleEl.innerHTML = '';
      hintEl.textContent = '先在右上方设置队伍人数与等级，才能得到预算与难度。';
      return;
    }
    const mt = R.meter(ev.adjusted, ev.budget, state.ruleset);
    const segs = mt.segs
      .filter((s) => s.to > s.from + 0.01)
      .map((s) => `<span class="enc-meter-seg" data-key="${s.key}" style="width:${(s.to - s.from).toFixed(2)}%" title="${esc(s.label)} · ${Math.round(s.from)}%–${Math.round(s.to)}%"></span>`)
      .join('');
    meterEl.classList.toggle('is-idle', !ev.adjusted);
    meterEl.innerHTML = `${segs}<span class="enc-meter-pin" id="diffPin" style="left:${mt.pct.toFixed(2)}%"></span>`;

    const stopLabels = rule.key === '2014' ? ['简单', '中等', '困难', '致命'] : ['低', '中', '高', '超出高预算'];
    scaleEl.innerHTML = stopLabels.map((lb, i) => `<span>${lb} ${fmt(mt.stops[i])}</span>`).join('');

    const next = R.nextBand(ev.adjusted, ev.budget, state.ruleset);
    if (!ev.adjusted) {
      hintEl.innerHTML = '把左侧怪物加入遭遇，难度条会实时指出落在哪一档。';
    } else if (next) {
      hintEl.innerHTML = `下一档 <b>${esc(next.label)}</b> 还差 <b>${fmt(next.gap)} XP</b>（按${rule.hasMultiplier ? '调整后 XP 计，已含数量倍率 ×' + (ev.mult % 1 ? ev.mult.toFixed(1) : ev.mult) : '怪物 XP 总计计，2024 无数量倍率'}）。`;
    } else {
      hintEl.innerHTML = `已经顶到最高档位 <b>${esc(ev.difficultyLabel)}</b>。再往上加怪只会更狠，建议先给队伍留好退路。`;
    }
    renderAdvisory(ev);
  }

  /* DMG 2024「疑难排解」提示：官方 2024 规则没有数量倍率，但原书明确提示了这些盲区 */
  function renderAdvisory(ev) {
    const el = $('#encAdvisory');
    if (!el) return;
    const tips = [];
    const players = partyPlayers();
    const zeroXp = state.monsters.filter((e) => { const m = BY_ID.get(e.id); return m && Number(m.xp) <= 0; }).reduce((n, e) => n + e.count, 0);
    if (zeroXp > 0) tips.push(`有 <b>${zeroXp}</b> 只 0 XP 生物（青蛙、海马这类无攻击的 CR 0）<b>不计入</b> XP 预算，这是官方口径。DMG 2024 提示：想塞一大群 CR 0 弱怪时请改用<b>集群</b>（如蝙蝠集群 CR 1/4）。`);
    if (players > 0 && ev.count > players * 2) tips.push(`DMG 2024「许多生物」：怪物数量（<b>${ev.count}</b>）超过队伍规模的 2 倍（<b>${players}</b> 人）时，实际风险可能<b>明显高于</b> XP 预算估算——对 1–2 级队伍尤甚。建议换成少量更强的怪或集群。`);
    if (state.ruleset === '2024' && ev.count > 1) {
      const ref = R.evaluate(currentInput(), '2014');
      tips.push(`参考：同一遭遇按 2014 规则（含数量倍率 ×${ref.mult}）将评为「<b>${esc(ref.difficultyLabel)}</b>」。2024 按原书不做数量修正，两套档位不可横向比较。`);
    }
    el.hidden = !tips.length;
    el.innerHTML = tips.map((t) => `<li>${t}</li>`).join('');
  }

  function renderRulesNote() {
    renderPartyNote();
  }

  /* ---------------- 已保存 ---------------- */
  function renderSaved() {
    const box = $('#savedList');
    $('#savedCount').textContent = savedList.length ? `${savedList.length} / 20` : '';
    if (!savedList.length) {
      box.innerHTML = `<div class="enc-empty">还没有保存的遭遇。配好后点「保存遭遇」，下次可直接载入或再次推送到战斗追踪器。</div>`;
      return;
    }
    box.innerHTML = savedList.map((s) => {
      const ev = R.evaluate({ party: s.party, monsters: s.monsters.map((e) => ({ monster: BY_ID.get(e.id), count: e.count })).filter((x) => x.monster) }, s.ruleset);
      const players = R.partySize(s.party);
      const meta = `${s.ruleset} 规则 · ${players} 人 · ${ev.count} 只 · ${fmt(ev.adjusted)} 调整后 XP · ${ev.difficultyLabel}`;
      return `<div class="enc-srow">
        <div class="si"><b>${esc(s.name)}</b><span>${esc(meta)}</span></div>
        <div class="sb">
          <button type="button" class="btn btn-ghost btn-sm" data-saved-load="${esc(s.id)}">载入</button>
          <button type="button" class="icon-btn icon-btn--sm" data-saved-del="${esc(s.id)}" aria-label="删除 ${esc(s.name)}" title="删除">${icon('trash')}</button>
        </div>
      </div>`;
    }).join('');
  }

  /* ---------------- 动作 ---------------- */
  function addMonster(id, n = 1) {
    if (!BY_ID.has(id)) return;
    const hit = state.monsters.find((e) => e.id === id);
    if (hit) hit.count = Math.min(99, hit.count + n);
    else state.monsters.push({ id, count: n });
    persist();
    renderEncounter();
    renderResult();
    syncRowStates();
  }

  function setCount(id, next) {
    const hit = state.monsters.find((e) => e.id === id);
    if (!hit) return;
    hit.count = next;
    if (hit.count <= 0) state.monsters = state.monsters.filter((e) => e.id !== id);
    persist();
    renderEncounter();
    renderResult();
    syncRowStates();
  }

  function clearEncounter(silent) {
    state.monsters = [];
    persist();
    renderEncounter();
    renderResult();
    syncRowStates();
    if (!silent) TB.ui.toast('已清空遭遇', 'info', 1500);
  }

  function partyLabel() {
    const count = partyPlayers();
    const levels = Array.from(new Set(state.party.map((g) => g.level))).sort((a, b) => a - b);
    const lv = levels.length === 1 ? `${levels[0]} 级` : '混编队伍';
    return `${lv} ×${count}`;
  }

  function defaultEncounterName() {
    const top = state.monsters.slice(0, 3).map((e) => `${BY_ID.get(e.id).name}×${e.count}`).join('、');
    const tail = state.monsters.length > 3 ? '…' : '';
    return `${partyLabel()} · ${top}${tail}`.slice(0, 48);
  }

  async function saveEncounter() {
    if (!state.monsters.length) { TB.ui.toast('遭遇还是空的，先加点怪物再保存', 'warning'); return; }
    const input = document.createElement('input');
    input.className = 'input';
    input.maxLength = 48;
    input.value = defaultEncounterName();
    input.setAttribute('aria-label', '遭遇名称');
    const wrap = document.createElement('label');
    wrap.className = 'field';
    wrap.innerHTML = `<span class="field-label">遭遇名称</span>`;
    wrap.appendChild(input);
    const ok = await TB.ui.modal({
      title: '保存遭遇',
      body: wrap,
      size: 440,
      actions: [{ label: '取消' }, { label: '保存', value: true, variant: 'primary' }],
      onMount: (bodyEl) => { setTimeout(() => { input.focus(); input.select(); }, 30); },
    });
    if (!ok) return;
    const name = (input.value || '').trim() || defaultEncounterName();
    savedList.unshift({
      id: 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name,
      ruleset: state.ruleset,
      party: state.party.map((g) => ({ ...g })),
      monsters: state.monsters.map((e) => ({ ...e })),
      at: Date.now(),
    });
    savedList = savedList.slice(0, 20);
    persistSaved();
    renderSaved();
    TB.ui.toast('已保存遭遇', 'success');
  }

  function loadSavedEncounter(id) {
    const s = savedList.find((x) => x.id === id);
    if (!s) return;
    state.ruleset = s.ruleset;
    state.party = sanitizeParty(s.party);
    state.monsters = sanitizeMonsters(s.monsters);
    persist();
    renderAll();
    TB.ui.toast(`已载入：${s.name}`, 'success');
  }

  async function startFight() {
    const list = state.monsters.filter((e) => BY_ID.has(e.id) && e.count > 0);
    if (!list.length) { TB.ui.toast('遭遇还是空的，先加点怪物再开战', 'warning'); return; }
    const combatants = [];
    for (const e of list) {
      const m = BY_ID.get(e.id);
      for (let i = 0; i < e.count; i++) {
        const initiative = Math.floor(Math.random() * 20) + 1 + (Number(m.init) || 0);
        const meta = [m.size, m.type].filter(Boolean).join('') + (m.alignment ? '，' + m.alignment : '');
        const acts = (m.detail && Array.isArray(m.detail.actions)) ? m.detail.actions : [];
        const attackSummary = acts
          .filter((a) => a && (a.attack || a.damage || a.hit || a.save || a.heal || a.effect))
          .slice(0, 3)
          .map((a) => {
            const times = a.atkCount && a.atkCount !== 1 ? ` ×${a.atkCount}` : '';
            return [a.name + times, a.attack, a.damage || a.hit, a.save, a.heal, a.effect].filter(Boolean).join(' · ');
          })
          .join(' / ');
        combatants.push({
          name: e.count > 1 ? `${m.name} ${i + 1}` : m.name,
          type: 'enemy',
          initiative,
          hp: Number(m.hp) || 0,
          maxHp: Number(m.hp) || 0,
          ac: Number(m.ac) || 10,
          notes: `CR ${m.cr} · ${meta}`,
          attackSummary,
          conditions: [],
        });
      }
    }
    const ev = evaluate();
    const name = defaultEncounterName();
    const append = $('#appendChk').checked;
    const encounter = { name, difficulty: ev.difficulty, options: { autoInitiative: true, append }, combatants, players: [] };
    const unified = window.CTUnified;

    /* 融合工作区：直接交给 iframe 里的战斗追踪器，不刷新、不跳转 */
    if (unified) {
      const existing = unified.trackerCount();
      if (!append && existing > 0) {
        const ok = await TB.ui.confirm(`战斗追踪里已有 ${existing} 个单位，这次遭遇会替换掉它们。`, { title: '替换当前战斗', okText: '替换并开战', danger: true });
        if (!ok) return;
      }
      if (unified.importIntoFrame(encounter)) {
        unified.showTab('track');
        TB.ui.toast(`已把 ${combatants.length} 只怪物送入战斗追踪`, 'success', 1800);
        return;
      }
      /* iframe 还没就绪（极端情况）：写 localStorage 并让 iframe 重载读取 */
      try { localStorage.setItem('dmToCombatTransfer', JSON.stringify({ timestamp: Date.now(), source: 'encounter-builder', encounter })); } catch (err) { /* ignore */ }
      unified.reloadFrame();
      unified.showTab('track');
      TB.ui.toast(`已把 ${combatants.length} 只怪物送入战斗追踪`, 'success', 1800);
      return;
    }

    /* 独立页模式（兼容旧入口）：写入 localStorage 后跳到追踪器 */
    const transfer = { timestamp: Date.now(), source: 'encounter-builder', encounter };
    try { localStorage.setItem('dmToCombatTransfer', JSON.stringify(transfer)); } catch (err) { /* ignore */ }
    TB.ui.toast(`已把 ${combatants.length} 只怪物送入战斗追踪器`, 'success', 1400);
    location.href = 'index.html';
  }

  /* ---------------- 事件 ---------------- */
  let searchTimer = 0;
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'mSearch') {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { view.q = t.value; renderMonsters(); }, 110);
      return;
    }
    if (t.dataset.party === 'players') {
      const i = Number(t.dataset.i);
      if (!state.party[i]) return;
      state.party[i].players = Math.max(1, Math.min(12, Math.round(Number(t.value) || 1)));
      persist(); renderParty(); renderResult();
    }
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'mType') { view.type = t.value; renderMonsters(); return; }
    if (t.id === 'mCr') { view.cr = t.value; renderMonsters(); return; }
    if (t.id === 'appendChk') { state.append = t.checked; persist(); return; }
    if (t.dataset.party === 'level') {
      const i = Number(t.dataset.i);
      if (!state.party[i]) return;
      state.party[i].level = R.clampLevel(t.value);
      persist(); renderParty(); renderResult();
      return;
    }
    if (t.dataset.party === 'players') {
      // 失焦/回车后把输入值校正回合法范围
      const i = Number(t.dataset.i);
      if (state.party[i]) t.value = state.party[i].players;
    }
  });

  /* ---------------- 怪物详情弹窗 ---------------- */
  function monsterDetailHtml(m) {
    const d = m.detail || {};
    const kvRow = (label, val) => val ? `<div class="enc-dkv"><span>${label}</span><b>${esc(String(val))}</b></div>` : '';
    const kvObj = (label, obj) => obj && Object.keys(obj).length
      ? `<div class="enc-dkv"><span>${label}</span><b>${Object.entries(obj).map(([k, v]) => `${esc(k)} ${esc(v)}`).join('，')}</b></div>` : '';
    const traitList = (items) => `<div class="trait-list">${items.map((x) => {
      const count = x.atkCount && x.atkCount !== 1 ? `<span class="enc-dtag is-count">×${esc(String(x.atkCount))}</span>` : '';
      const tags = count + [x.attack, x.damage, x.save, x.heal, x.effect].filter(Boolean).map((t) => `<span class="enc-dtag">${esc(t)}</span>`).join('');
      return `<div class="trait"><div class="trait-name">${esc(x.name)}${tags ? `<span class="enc-dtags">${tags}</span>` : ''}</div>${x.description ? `<div class="trait-desc">${esc(x.description)}</div>` : ''}</div>`;
    }).join('')}</div>`;
    const sec = (title, items) => items && items.length ? `<div class="cmp-block"><h3>${title}</h3>${traitList(items)}</div>` : '';
    const withIntro = (title, box) => box && box.items && box.items.length
      ? `<div class="cmp-block"><h3>${title}</h3>${box.intro ? `<div class="enc-dintro">${esc(box.intro)}</div>` : ''}${traitList(box.items)}</div>` : '';
    const hasDetail = d.traits || d.actions || d.reactions || (d.legendary && d.legendary.items && d.legendary.items.length);
    return `
      <div class="enc-dhead">
        <span class="badge">AC ${m.ac != null ? m.ac : '—'}</span>
        <span class="badge">HP ${m.hp != null ? m.hp : '—'}</span>
        <span class="badge" data-tone="amber">CR ${esc(m.cr)}</span>
        <span class="badge">${fmt(m.xp)} XP</span>
        <span class="enc-dmeta">${esc(`${m.size || ''}${m.typeFull || m.type || ''}`)}${m.alignment ? ' · ' + esc(m.alignment) : ''}${d.speed ? ' · 速度 ' + esc(d.speed) : ''}</span>
      </div>
      <div class="enc-dgrid">
        ${kvRow('感官', d.senses)}${kvRow('语言', d.languages)}
        ${kvObj('豁免', d.savingThrows)}${kvObj('技能', d.skills)}
        ${kvRow('伤害抗性', d.damageResistances)}${kvRow('伤害易伤', d.damageVulnerabilities)}${kvRow('伤害免疫', d.damageImmunities)}${kvRow('状态免疫', d.conditionImmunities)}
      </div>
      ${sec('特性', d.traits)}${sec('动作', d.actions)}${sec('反应', d.reactions)}
      ${withIntro('传奇动作', d.legendary)}${withIntro('巢穴动作', d.lair)}
      ${hasDetail ? '' : `<div class="enc-list-empty">这只怪物来自旧版扩展数据，暂无详细的特性与动作条目。</div>`}`;
  }

  function openMonsterDetail(id) {
    const m = BY_ID.get(id);
    if (!m) return;
    TB.ui.modal({ title: `${m.name}${m.nameEn ? ' · ' + m.nameEn : ''}`, body: monsterDetailHtml(m), size: 660 });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target && e.target.closest && e.target.closest('.enc-mrow');
    if (!row || e.target.closest('[data-minfo]')) return;
    e.preventDefault();
    addMonster(row.dataset.add);
  });

  document.addEventListener('click', (e) => {
    const t = e.target;
    const info = t.closest('[data-minfo]');
    if (info) { openMonsterDetail(info.dataset.minfo); return; }
    const add = t.closest('[data-add]');
    if (add) { addMonster(add.dataset.add); return; }

    const encBtn = t.closest('[data-enc]');
    if (encBtn) {
      const id = encBtn.dataset.id;
      if (encBtn.dataset.enc === 'inc') addMonster(id);
      else if (encBtn.dataset.enc === 'dec') setCount(id, countOf(id) - 1);
      else if (encBtn.dataset.enc === 'rm') setCount(id, 0);
      return;
    }

    const ruleBtn = t.closest('[data-ruleset]');
    if (ruleBtn) {
      if (state.ruleset !== ruleBtn.dataset.ruleset) {
        state.ruleset = ruleBtn.dataset.ruleset;
        persist(); renderResult(); renderRulesNote();
      }
      return;
    }

    if (t.closest('#partyAdd')) {
      if (state.party.length >= 6) { TB.ui.toast('最多 6 个等级组', 'warning'); return; }
      const last = state.party[state.party.length - 1] || { players: 1, level: 1 };
      state.party.push({ players: 1, level: last.level });
      persist(); renderParty(); renderResult();
      return;
    }
    const rmParty = t.closest('[data-party-remove]');
    if (rmParty) {
      if (state.party.length <= 1) { TB.ui.toast('至少保留一组队伍', 'warning'); return; }
      state.party.splice(Number(rmParty.dataset.partyRemove), 1);
      persist(); renderParty(); renderResult();
      return;
    }

    if (t.closest('#encClear')) {
      if (state.monsters.length) clearEncounter(); else TB.ui.toast('遭遇本来就是空的', 'info', 1400);
      return;
    }
    if (t.closest('#btnSave')) { saveEncounter(); return; }
    if (t.closest('#btnFight')) { startFight(); return; }

    const loadBtn = t.closest('[data-saved-load]');
    if (loadBtn) { loadSavedEncounter(loadBtn.dataset.savedLoad); return; }
    const delBtn = t.closest('[data-saved-del]');
    if (delBtn) {
      const id = delBtn.dataset.savedDel;
      const item = savedList.find((s) => s.id === id);
      savedList = savedList.filter((s) => s.id !== id);
      persistSaved(); renderSaved();
      TB.ui.toast(item ? `已删除：${item.name}` : '已删除', 'info', 1600);
      return;
    }
  });

  function renderAll() {
    renderTypeOptions();
    renderMonsters();
    renderParty();
    renderEncounter();
    renderResult();
    renderSaved();
    const chk = $('#appendChk');
    if (chk) chk.checked = state.append !== false;
  }

  /* ---------------- 启动 ---------------- */
  $('#searchIcon').innerHTML = icon('search');
  $('#mType').value = view.type;
  $('#mCr').value = view.cr;
  renderAll();
  if (!MONSTERS.length) {
    $('#mList').innerHTML = `<div class="enc-list-empty">没有载入怪物数据（data/monsters.js）。请先运行 <code>node scripts/build-data.mjs</code>。</div>`;
  }
})();
