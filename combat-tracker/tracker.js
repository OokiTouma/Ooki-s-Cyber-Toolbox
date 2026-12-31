/* ============================================================
   战斗追踪器（新版 · 设计系统 v3）
   ------------------------------------------------------------
   - 状态自动存档：localStorage `tb.combat.v1`（单位 / 轮次 / 当前回合）
   - 怪物库来自统一数据层 data/monsters.js（451 只，39 只带旧版动作详情）
   - 预设遭遇来自 data/encounters.js（原旧版「预设战斗」迁入）
   - 对外接口：window.TBCombat = { addEncounter, count, nextTurn, prevTurn }
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const esc = TB.escape;
  const icon = TB.icon;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const fmt = (n) => Number(n || 0).toLocaleString('zh-CN');

  const D = (window.TB_DATA = window.TB_DATA || {});
  const MONSTERS = D.monsters || [];
  const MONSTER_BY_ID = new Map(MONSTERS.map((m) => [m.id, m]));
  const PRESETS = D.encounters || [];
  const TYPES = Array.from(new Set(MONSTERS.map((m) => m.type).filter(Boolean)))
    .map((t) => ({ t, n: MONSTERS.filter((m) => m.type === t).length }))
    .sort((a, b) => b.n - a.n)
    .map((x) => x.t);

  const SAVE_KEY = 'tb.combat.v1';
  const TRANSFER_KEY = 'dmToCombatTransfer';
  const TYPE_LABEL = { player: '玩家', enemy: '敌人', npc: 'NPC' };
  const DIFF_LABEL = { easy: '简单', medium: '中等', hard: '困难', deadly: '致命' };
  const KIND_LABEL = { debuff: '减益状态', buff: '增益状态', environmental: '环境效果', neutral: '其他状态' };

  /* 状态定义（沿用旧版词条，去掉 emoji，用色点区分类型） */
  const CONDITION_DEFS = {"blinded":{"name":"目盲","type":"debuff","desc":"无法视物，所有视觉感知自动失败","effect":"攻击检定劣势，防御者攻击你有优势"}, "charmed":{"name":"魅惑","type":"debuff","desc":"被施法者魅惑，将其视为友善盟友","effect":"无法攻击魅惑者，其法术可指定你为目标"}, "deafened":{"name":"耳聋","type":"debuff","desc":"无法听到声音","effect":"所有依赖听觉的感知检定自动失败"}, "frightened":{"name":"恐慌","type":"debuff","desc":"陷入极度恐惧","effect":"检定和攻击劣势，无法接近恐惧源"}, "grappled":{"name":"被擒抱","type":"debuff","desc":"被敌人抓住","effect":"速度降为0，攻击者可用动作维持擒抱"}, "incapacitated":{"name":"失能","type":"debuff","desc":"无法行动或反应","effect":"无法执行动作、反应或附赠动作"}, "invisible":{"name":"隐形","type":"buff","desc":"肉眼无法看见","effect":"攻击有优势，被攻击有劣势，需隐匿检定"}, "paralyzed":{"name":"麻痹","type":"debuff","desc":"全身无法动弹","effect":"失能+无法移动，攻击你有优势且自动暴击"}, "petrified":{"name":"石化","type":"debuff","desc":"变成石头","effect":"重量×10，免疫毒素/疾病，抗性全伤害"}, "poisoned":{"name":"中毒","type":"debuff","desc":"毒素在体内蔓延","effect":"攻击检定和属性检定劣势"}, "prone":{"name":"倒地","type":"debuff","desc":"趴在地上","effect":"近战攻击你有优势，远程劣势，需半移动力起身"}, "restrained":{"name":"被束缚","type":"debuff","desc":"被限制移动","effect":"速度为0，攻击劣势，防御者攻击你有优势"}, "stunned":{"name":"震慑","type":"debuff","desc":"暂时失去意识","effect":"失能+无法移动，攻击你有优势且自动失败"}, "unconscious":{"name":"昏迷","type":"debuff","desc":"失去意识","effect":"失能+倒地，攻击你有优势且自动暴击"}, "blessed":{"name":"祝福","type":"buff","desc":"受到神圣祝福","effect":"攻击检定或豁免可额外掷d4加值"}, "hasted":{"name":"加速","type":"buff","desc":"速度大幅提升","effect":"速度翻倍，AC+2，反射豁免优势，额外动作"}, "shield":{"name":"护盾术","type":"buff","desc":"魔法护盾环绕","effect":"AC+5，免疫魔法飞弹，持续1轮"}, "inspired":{"name":"受激励","type":"buff","desc":"获得吟游诗人激励","effect":"可在检定中获得d6-d12加值（取决于诗人等级）"}, "concentration":{"name":"专注中","type":"buff","desc":"维持法术专注","effect":"受到伤害需进行体质豁免维持法术"}, "resistance":{"name":"抗性","type":"buff","desc":"对某伤害有抗性","effect":"该类型伤害减半"}, "immunity":{"name":"免疫","type":"buff","desc":"对某伤害/状态免疫","effect":"完全不受该类型伤害或状态影响"}, "advantage":{"name":"优势","type":"buff","desc":"检定获得优势","effect":"掷两次骰子取较高值"}, "difficult_terrain":{"name":"困难地形","type":"environmental","desc":"地形阻碍移动","effect":"每移动1尺需额外消耗1尺移动力"}, "darkness":{"name":"黑暗","type":"environmental","desc":"魔法或自然黑暗","effect":"非黑暗视觉生物视为目盲"}, "fog":{"name":"迷雾","type":"environmental","desc":"浓雾遮蔽视线","effect":"重度遮蔽，5尺外视为轻度遮蔽"}, "slippery":{"name":"滑溜","type":"environmental","desc":"地面湿滑","effect":"需进行敏捷豁免避免倒地"}, "high_ground":{"name":"高地","type":"environmental","desc":"占据有利地形","effect":"近战攻击低地目标有优势"}, "hidden":{"name":"隐藏","type":"neutral","desc":"成功隐匿","effect":"攻击有优势，被攻击无劣势，需保持隐蔽"}, "dodging":{"name":"闪避","type":"buff","desc":"采取闪避动作","effect":"攻击你有劣势，敏捷豁免有优势"}, "dashing":{"name":"疾跑","type":"buff","desc":"采取疾跑动作","effect":"本轮移动力翻倍"}, "readied":{"name":"准备动作","type":"neutral","desc":"已准备反应动作","effect":"触发条件时可用反应执行动作"}, "custom":{"name":"自定义","type":"neutral","desc":"自定义状态","effect":"由DM决定具体效果"}};

  /* ---------------- 状态 ---------------- */
  const state = { combatants: [], currentTurn: 0, currentRound: 1, nextId: 1 };
  let saveTimer = 0;

  function clampInt(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (err) { raw = null; }
    if (!raw || !Array.isArray(raw.combatants)) return false;
    state.combatants = raw.combatants.filter((c) => c && c.id != null).map((c) => ({
      id: Number(c.id) || 0,
      name: String(c.name || '未命名单位').slice(0, 80),
      type: ['player', 'enemy', 'npc'].includes(c.type) ? c.type : 'enemy',
      initiative: clampInt(c.initiative, -99, 99, 0),
      hp: clampInt(c.hp, 0, 99999, 0),
      maxHp: clampInt(c.maxHp, 0, 99999, clampInt(c.hp, 0, 99999, 0)),
      ac: clampInt(c.ac, 0, 999, 10),
      notes: String(c.notes || '').slice(0, 2000),
      attackSummary: String(c.attackSummary || '').slice(0, 600),
      meta: String(c.meta || '').slice(0, 200),
      partyId: c.partyId ? String(c.partyId) : '',
      conditions: Array.isArray(c.conditions) ? c.conditions.filter((k) => typeof k === 'string') : [],
    }));
    state.currentRound = clampInt(raw.currentRound, 1, 9999, 1);
    state.currentTurn = clampInt(raw.currentTurn, 0, Math.max(0, state.combatants.length - 1), 0);
    state.nextId = Math.max(1, clampInt(raw.nextId, 1, 1e9, 1), ...state.combatants.map((c) => c.id + 1));
    return true;
  }

  const pad = (n) => String(n).padStart(2, '0');
  const clock = (ts) => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };

  function setSaveStatus(html, pending) {
    const el = $('#cbSave');
    if (!el) return;
    el.classList.toggle('is-pending', !!pending);
    el.innerHTML = html;
  }

  function saveNow() {
    clearTimeout(saveTimer);
    const now = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        combatants: state.combatants,
        currentTurn: state.currentTurn,
        currentRound: state.currentRound,
        nextId: state.nextId,
        updatedAt: now,
      }));
      setSaveStatus(`${icon('check')}<span>已自动保存 ${clock(now)}</span>`, false);
    } catch (err) {
      setSaveStatus(`${icon('alert')}<span>本地保存失败（浏览器禁用了存储）</span>`, true);
    }
  }

  function queueSave() {
    setSaveStatus(`${icon('clock')}<span>保存中…</span>`, true);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 160);
  }

  /* ---------------- 基础操作 ---------------- */
  const activeCombatant = () => state.combatants[state.currentTurn] || null;
  const findCombatant = (id) => state.combatants.find((c) => String(c.id) === String(id)) || null;
  const rollD20 = (mod) => Math.floor(Math.random() * 20) + 1 + (Number(mod) || 0);

  function sortByInitiative(activeId) {
    if (activeId == null) {
      const cur = activeCombatant();
      activeId = cur ? cur.id : null;
    }
    state.combatants.sort((a, b) => b.initiative - a.initiative || a.id - b.id);
    if (activeId != null) {
      const idx = state.combatants.findIndex((c) => c.id === activeId);
      state.currentTurn = idx >= 0 ? idx : 0;
    }
    if (state.currentTurn >= state.combatants.length) state.currentTurn = 0;
    queueSave();
    render();
  }

  function nextTurn() {
    if (!state.combatants.length) return;
    state.currentTurn += 1;
    if (state.currentTurn >= state.combatants.length) {
      state.currentTurn = 0;
      state.currentRound += 1;
    }
    queueSave();
    render();
    scrollToActive();
  }

  function prevTurn() {
    if (!state.combatants.length) return;
    state.currentTurn -= 1;
    if (state.currentTurn < 0) {
      if (state.currentRound > 1) {
        state.currentRound -= 1;
        state.currentTurn = state.combatants.length - 1;
      } else {
        state.currentTurn = 0;
      }
    }
    queueSave();
    render();
    scrollToActive();
  }

  function scrollToActive() {
    const el = $('.cb-card.is-active');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function removeCombatant(id) {
    const c = findCombatant(id);
    if (!c) return;
    const prev = activeCombatant();
    const wasActive = !!(prev && prev.id === c.id);
    state.combatants = state.combatants.filter((x) => x.id !== c.id);
    if (!state.combatants.length) {
      state.currentTurn = 0;
    } else if (wasActive) {
      state.currentTurn = Math.min(state.currentTurn, state.combatants.length - 1);
    } else if (prev) {
      const idx = state.combatants.findIndex((x) => x.id === prev.id);
      state.currentTurn = idx >= 0 ? idx : 0;
    }
    queueSave();
    render();
    TB.ui.toast(`已移除 ${c.name}`, 'info', 1400);
  }

  /* ---------------- 怪物 → 战斗单位 ---------------- */
  function monsterSummary(m) {
    const acts = (m.detail && Array.isArray(m.detail.actions)) ? m.detail.actions : [];
    return acts
      .filter((a) => a && (a.attack || a.damage || a.hit || a.save || a.heal || a.effect))
      .slice(0, 3)
      .map((a) => {
        const times = a.atkCount && a.atkCount !== 1 ? ` ×${a.atkCount}` : '';
        const parts = [a.name + times];
        if (a.attack) parts.push(a.attack);
        if (a.damage) parts.push(a.damage);
        else if (a.hit) parts.push(a.hit);
        if (a.save) parts.push(a.save);
        if (a.heal) parts.push(a.heal);
        if (a.effect) parts.push(a.effect);
        return parts.filter(Boolean).join(' · ');
      })
      .join(' / ');
  }

  function monsterMeta(m) {
    const bits = [];
    if (m.cr != null) bits.push(`CR ${m.cr}`);
    const kind = `${m.size || ''}${m.typeFull || m.type || ''}`;
    if (kind) bits.push(kind);
    return bits.join(' · ');
  }

  function monsterToCombatant(m, seq, total) {
    return {
      id: state.nextId++,
      name: total > 1 ? `${m.name} ${seq + 1}` : m.name,
      type: 'enemy',
      initiative: rollD20(m.init || 0),
      hp: m.hp != null ? Number(m.hp) : 0,
      maxHp: m.hp != null ? Number(m.hp) : 0,
      ac: m.ac != null ? Number(m.ac) : 10,
      notes: (m.detail && m.detail.notes) || '',
      attackSummary: monsterSummary(m),
      meta: monsterMeta(m),
      partyId: '',
      conditions: [],
    };
  }

  function uniqueName(base) {
    const names = new Set(state.combatants.map((c) => c.name));
    if (!names.has(base)) return base;
    let i = 2;
    while (names.has(`${base} ${i}`)) i += 1;
    return `${base} ${i}`;
  }

  function addMonsterById(id, count) {
    const m = MONSTER_BY_ID.get(id);
    if (!m) return;
    const n = clampInt(count, 1, 20, 1);
    const added = [];
    for (let i = 0; i < n; i++) {
      const c = monsterToCombatant(m, i, n);
      c.name = uniqueName(n === 1 ? m.name : `${m.name} ${i + 1}`);
      state.combatants.push(c);
      added.push(c);
    }
    sortByInitiative();
    if (n === 1) TB.ui.toast(`已加入 ${added[0].name}（先攻 ${added[0].initiative}）`, 'success', 1600);
    else TB.ui.toast(`已加入 ${n} 只 ${m.name}（先攻已各自掷出）`, 'success', 1600);
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    const n = state.combatants.length;
    if (state.currentTurn >= n) state.currentTurn = Math.max(0, n - 1);
    const roundEl = $('#cbRound');
    if (roundEl) roundEl.textContent = state.currentRound;
    const info = $('#cbTurnInfo');
    if (info) {
      const cur = activeCombatant();
      info.innerHTML = n
        ? `当前回合 <b>${esc(cur ? cur.name : '—')}</b> · 第 ${state.currentTurn + 1} / ${n} 位`
        : '还没有单位';
    }
    ['#cbPrevTurn', '#cbNextTurn', '#cbSort', '#cbClear', '#cbReset'].forEach((sel) => {
      const b = $(sel);
      if (b) b.disabled = !n;
    });
    const list = $('#cbList');
    if (!list) return;
    if (!n) {
      list.innerHTML = `<div class="cb-empty">
        <span class="ic">${icon('sword')}</span>
        <b>还没有战斗单位</b>
        <span>点上方「怪物数据库」挑怪，或用右侧表单手动添加玩家 / NPC。<br>也可以切到「遭遇构筑」配好一场遭遇再一键送进来。</span>
      </div>`;
      return;
    }
    list.innerHTML = state.combatants.map((c, i) => cardHtml(c, i === state.currentTurn)).join('');
  }

  function cardHtml(c, active) {
    const pct = c.maxHp > 0 ? Math.max(0, Math.min(100, (c.hp / c.maxHp) * 100)) : 0;
    const level = c.hp <= 0 ? 'zero' : pct <= 25 ? 'low' : pct <= 50 ? 'mid' : 'high';
    const conds = (c.conditions || []).map((key) => {
      const d = CONDITION_DEFS[key] || { name: key, type: 'neutral', desc: '', effect: '' };
      const tip = [d.desc, d.effect ? `效果：${d.effect}` : ''].filter(Boolean).join(' · ');
      return `<button type="button" class="cb-cond" data-kind="${esc(d.type)}" data-cond-remove="${esc(key)}" title="${esc(tip)}（点击移除）">${esc(d.name)}<span class="x">${icon('x')}</span></button>`;
    }).join('');
    return `<article class="cb-card${active ? ' is-active' : ''}${c.hp <= 0 ? ' is-dead' : ''}" data-id="${c.id}">
      <div class="cb-init">
        <span class="cb-init-lbl">先攻</span>
        <div class="cb-init-edit">
          <button type="button" data-act="init-dec" aria-label="先攻减 1">${icon('minus')}</button>
          <input type="number" inputmode="numeric" value="${c.initiative}" data-init aria-label="${esc(c.name)} 的先攻值">
          <button type="button" data-act="init-inc" aria-label="先攻加 1">${icon('plus')}</button>
        </div>
      </div>
      <div class="cb-body">
        <div class="cb-titlerow">
          <b class="cb-name">${esc(c.name)}</b>
          <span class="cb-badge cb-badge--${esc(c.type)}">${TYPE_LABEL[c.type] || '单位'}</span>
          ${active ? '<span class="cb-badge cb-badge--turn">当前回合</span>' : ''}
          ${c.hp <= 0 ? '<span class="cb-badge cb-badge--dead">倒地</span>' : ''}
          ${c.meta ? `<span class="cb-meta">${esc(c.meta)}</span>` : ''}
        </div>
        ${c.attackSummary ? `<div class="cb-attack"><span class="k">攻击</span><span class="v">${esc(c.attackSummary)}</span></div>` : ''}
        ${conds ? `<div class="cb-conds">${conds}</div>` : ''}
      </div>
      <div class="cb-nums">
        <div class="cb-acbox" title="护甲等级"><span>AC</span><b>${c.ac}</b></div>
        <div class="cb-hpbox" title="生命值 ${c.hp} / ${c.maxHp}">
          <div class="cb-hpline"><span>HP</span><b>${c.hp}<i> / ${c.maxHp}</i></b></div>
          <div class="cb-hpbar"><i data-level="${level}" style="width:${pct}%"></i></div>
        </div>
      </div>
      <div class="cb-acts">
        <button type="button" class="cb-actbtn" data-act="dmg">${icon('minus')}伤害</button>
        <button type="button" class="cb-actbtn" data-act="heal">${icon('plus')}治疗</button>
        <button type="button" class="cb-actbtn" data-act="cond">${icon('sparkles')}状态</button>
        <button type="button" class="cb-actbtn" data-act="del" aria-label="移除 ${esc(c.name)}" title="移除单位">${icon('trash')}</button>
      </div>
    </article>`;
  }

  /* ---------------- HP 弹窗 ---------------- */
  function openHpModal(id, mode) {
    const c = findCombatant(id);
    if (!c) return;
    let action = mode === 'heal' ? 'heal' : 'damage';
    const body = document.createElement('div');
    body.className = 'cb-modal';
    body.innerHTML = `
      <div class="cb-modal-target"><b>${esc(c.name)}</b><span>HP ${c.hp} / ${c.maxHp} · AC ${c.ac}</span></div>
      <div class="cb-seg" role="group" aria-label="操作类型">
        <button type="button" data-hp-mode="damage" class="${action === 'damage' ? 'is-active' : ''}">造成伤害</button>
        <button type="button" data-hp-mode="heal" class="${action === 'heal' ? 'is-active' : ''}">恢复生命</button>
      </div>
      <label class="field">
        <span class="field-label">数值</span>
        <input class="input" id="cbHpAmount" type="number" min="0" step="1" placeholder="输入伤害或治疗数值" aria-label="HP 变化数值">
      </label>
      <div class="cb-quick" aria-label="快捷数值">
        ${[1, 3, 5, 10, 20].map((n) => `<button type="button" data-quick="${n}">${n}</button>`).join('')}
      </div>`;
    TB.ui.modal({
      title: action === 'heal' ? '恢复生命' : '造成伤害',
      body,
      size: 420,
      actions: [{ label: '取消' }, { label: '确认', value: true, variant: 'primary' }],
      onMount: (el, close) => {
        const input = $('#cbHpAmount', el);
        const title = el.closest('.modal').querySelector('.modal-head h3');
        $$('[data-hp-mode]', el).forEach((b) => b.addEventListener('click', () => {
          action = b.dataset.hpMode;
          $$('[data-hp-mode]', el).forEach((x) => x.classList.toggle('is-active', x === b));
          if (title) title.textContent = action === 'heal' ? '恢复生命' : '造成伤害';
        }));
        $$('[data-quick]', el).forEach((b) => b.addEventListener('click', () => {
          input.value = b.dataset.quick;
          input.focus();
        }));
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); close(true); }
        });
        setTimeout(() => input.focus(), 30);
      },
    }).then((ok) => {
      if (!ok) return;
      const amount = Math.max(0, Math.round(Number($('#cbHpAmount', body).value) || 0));
      if (!amount) return;
      const cur = findCombatant(id);
      if (!cur) return;
      if (action === 'damage') {
        cur.hp = Math.max(0, cur.hp - amount);
        TB.ui.toast(`${cur.name} 受到 ${amount} 点伤害 → HP ${cur.hp}/${cur.maxHp}${cur.hp <= 0 ? '（倒地）' : ''}`, 'info', 1800);
      } else {
        cur.hp = Math.min(cur.maxHp, cur.hp + amount);
        TB.ui.toast(`${cur.name} 恢复 ${amount} 点生命 → HP ${cur.hp}/${cur.maxHp}`, 'success', 1800);
      }
      syncCombatantToParty(cur);
      queueSave();
      render();
    });
  }

  /* ---------------- 状态弹窗 ---------------- */
  function openConditionModal(id) {
    const c = findCombatant(id);
    if (!c) return;
    const groups = ['debuff', 'buff', 'environmental', 'neutral'];
    const body = document.createElement('div');
    body.className = 'cb-modal';
    body.innerHTML = `
      <div class="cb-modal-target"><b>${esc(c.name)}</b><span>点一个状态即可附加；点卡片上已有的状态可移除</span></div>
      ${groups.map((g) => {
        const items = Object.keys(CONDITION_DEFS).filter((k) => (CONDITION_DEFS[k].type || 'neutral') === g);
        if (!items.length) return '';
        return `<div class="cb-condgroup">
          <h3>${KIND_LABEL[g]}</h3>
          <div class="cb-condgrid">
            ${items.map((k) => {
              const d = CONDITION_DEFS[k];
              const on = c.conditions.includes(k);
              return `<button type="button" class="cb-condbtn${on ? ' is-on' : ''}" data-pick-cond="${esc(k)}" title="${esc([d.desc, d.effect ? '效果：' + d.effect : ''].filter(Boolean).join(' · '))}" ${on ? 'disabled' : ''}>
                <b>${esc(d.name)}</b><small>${esc(d.effect || d.desc || '')}</small>
              </button>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}`;
    TB.ui.modal({
      title: '附加状态效果',
      body,
      size: 680,
      actions: [{ label: '完成' }],
      onMount: (el, close) => {
        el.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-pick-cond]');
          if (!btn || btn.disabled) return;
          const key = btn.dataset.pickCond;
          const cur = findCombatant(id);
          if (!cur || cur.conditions.includes(key)) return;
          cur.conditions.push(key);
          syncCombatantToParty(cur);
          queueSave();
          render();
          TB.ui.toast(`已为 ${cur.name} 附加状态：${(CONDITION_DEFS[key] || {}).name || key}`, 'success', 1600);
          close(true);
        });
      },
    });
  }

  /* ---------------- 怪物数据库弹窗 ---------------- */
  function openLibrary() {
    const filt = { q: '', type: '', cr: '' };
    const body = document.createElement('div');
    body.className = 'cb-lib';
    body.innerHTML = `
      <div class="cb-lib-bar">
        <input class="input" id="cbLibSearch" type="search" placeholder="搜索怪物（中文 / 英文名）" autocomplete="off" aria-label="搜索怪物">
        <select class="select" id="cbLibType" aria-label="按生物类型筛选"><option value="">全部类型</option></select>
        <select class="select" id="cbLibCr" aria-label="按挑战等级筛选">
          <option value="">全部 CR</option>
          <option value="0-0.5">CR 0 – 1/2</option>
          <option value="0.6-4">CR 1 – 4</option>
          <option value="4.1-10">CR 5 – 10</option>
          <option value="10.1-16">CR 11 – 16</option>
          <option value="16.1-30">CR 17+</option>
        </select>
      </div>
      <div class="cb-lib-count" id="cbLibCount"></div>
      <div class="cb-lib-list" id="cbLibList"></div>
      <p class="cb-lib-hint">点击一只怪物即加入战斗并立即掷先攻（d20 + 敏捷调整值）；弹窗不会关闭，可连续添加。带攻击摘要的怪物来自扩展数据。</p>`;

    const crNum = (c) => { const s = String(c); if (s.includes('/')) { const [a, b] = s.split('/'); return +a / +b; } return +s || 0; };
    const draw = () => {
      const q = filt.q.trim().toLowerCase();
      let lo = -Infinity, hi = Infinity;
      if (filt.cr) { const [a, b] = filt.cr.split('-').map(Number); lo = a; hi = b; }
      const list = MONSTERS.filter((m) => {
        if (filt.type && m.type !== filt.type) return false;
        const cr = crNum(m.cr);
        if (cr < lo || cr > hi) return false;
        if (q && !`${m.name} ${m.nameEn}`.toLowerCase().includes(q)) return false;
        return true;
      });
      $('#cbLibCount', body).textContent = list.length === MONSTERS.length
        ? `共 ${MONSTERS.length} 只怪物`
        : `筛选出 ${list.length} / ${MONSTERS.length} 只怪物`;
      const box = $('#cbLibList', body);
      if (!list.length) {
        box.innerHTML = `<div class="cb-lib-empty">没有匹配的怪物，换个关键词或放宽筛选。</div>`;
        return;
      }
      const shown = list.slice(0, 160);
      box.innerHTML = shown.map((m) => `<button type="button" class="cb-librow" data-mid="${esc(m.id)}" title="加入战斗：${esc(m.name)}">
        <span class="nm"><b>${esc(m.name)}</b>${m.nameEn ? `<i>${esc(m.nameEn)}</i>` : ''}</span>
        <span class="st">AC ${m.ac != null ? m.ac : '—'} · HP ${m.hp != null ? m.hp : '—'}</span>
        <span class="cr">CR ${esc(m.cr)}</span>
        <span class="add" aria-hidden="true">${icon('plus')}</span>
      </button>`).join('') + (list.length > shown.length ? `<div class="cb-lib-empty">仅显示前 ${shown.length} 条，输入关键词缩小范围。</div>` : '');
    };

    TB.ui.modal({
      title: '怪物数据库',
      body,
      size: 820,
      actions: [{ label: '完成', variant: 'primary' }],
      onMount: (el) => {
        const typeSel = $('#cbLibType', el);
        typeSel.innerHTML = `<option value="">全部类型</option>` + TYPES.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
        typeSel.addEventListener('change', () => { filt.type = typeSel.value; draw(); });
        $('#cbLibCr', el).addEventListener('change', (e) => { filt.cr = e.target.value; draw(); });
        let timer = 0;
        $('#cbLibSearch', el).addEventListener('input', (e) => {
          clearTimeout(timer);
          const v = e.target.value;
          timer = setTimeout(() => { filt.q = v; draw(); }, 90);
        });
        $('#cbLibList', el).addEventListener('click', (e) => {
          const row = e.target.closest('[data-mid]');
          if (row) addMonsterById(row.dataset.mid, 1);
        });
        draw();
      },
    });
  }

  /* ---------------- 预设遭遇弹窗 ---------------- */
  function openPresets() {
    if (!PRESETS.length) { TB.ui.toast('没有预设遭遇数据（data/encounters.js 未载入）', 'warning'); return; }
    const body = document.createElement('div');
    body.className = 'cb-preset-camp';
    body.innerHTML = PRESETS.map((camp) => `
      <div>
        <div class="cb-preset-ch" style="font-size:var(--fs-md);color:var(--text)">${esc(camp.name)}</div>
        <p style="margin:2px 0 8px;font-size:var(--fs-xs);color:var(--text-3);line-height:1.6">${esc(camp.description || '')}</p>
        ${camp.chapters.map((ch) => `
          <div class="cb-preset-ch">${esc(ch.name)}${ch.description ? ` · <span style="font-weight:500">${esc(ch.description)}</span>` : ''}</div>
          <div class="cb-preset-grid" style="margin-bottom:10px">
            ${ch.encounters.map((en) => {
              const mobs = en.monsters.map((mo) => {
                const m = MONSTER_BY_ID.get(mo.monsterId);
                return `${m ? m.name : mo.monsterId}×${mo.count}`;
              }).join('、');
              const total = en.monsters.reduce((n, mo) => n + mo.count, 0);
              return `<button type="button" class="cb-preset-card" data-camp="${esc(camp.id)}" data-ch="${esc(ch.id)}" data-enc="${esc(en.id)}" title="加入这场遭遇（${total} 个敌人，自动掷先攻）">
                <span class="top"><b>${esc(en.name)}</b>${en.difficulty ? `<span class="diff" data-d="${esc(en.difficulty)}">${DIFF_LABEL[en.difficulty] || esc(en.difficulty)}</span>` : ''}</span>
                ${en.description ? `<span class="desc">${esc(en.description)}</span>` : ''}
                <span class="mobs">${esc(mobs)}</span>
              </button>`;
            }).join('')}
          </div>`).join('')}
      </div>`).join('');
    TB.ui.modal({
      title: '预设遭遇',
      body,
      size: 860,
      actions: [{ label: '关闭' }],
      onMount: (el, close) => {
        el.addEventListener('click', (e) => {
          const card = e.target.closest('[data-enc]');
          if (!card) return;
          const camp = PRESETS.find((c) => c.id === card.dataset.camp);
          const ch = camp && camp.chapters.find((c) => c.id === card.dataset.ch);
          const en = ch && ch.encounters.find((c) => c.id === card.dataset.enc);
          if (!en) return;
          addPresetEncounter(en);
          close(true);
        });
      },
    });
  }

  function addPresetEncounter(en) {
    let added = 0;
    for (const mo of en.monsters) {
      const m = MONSTER_BY_ID.get(mo.monsterId);
      if (!m) continue;
      for (let i = 0; i < mo.count; i++) {
        state.combatants.push(monsterToCombatant(m, i, mo.count));
        added += 1;
      }
    }
    if (!added) { TB.ui.toast('这个预设遭遇引用的怪物找不到', 'warning'); return; }
    sortByInitiative();
    TB.ui.toast(`已加入预设遭遇：${en.name}（${added} 个单位，先攻已掷）`, 'success', 2000);
  }

  /* ---------------- 导入遭遇（遭遇构筑 / 城主辅助推送） ---------------- */
  function addEncounter(enc) {
    if (!enc) return false;
    const players = Array.isArray(enc.players) ? enc.players : [];
    const enemies = Array.isArray(enc.combatants) ? enc.combatants : [];
    const o = enc.options || {};
    const append = !!o.append;
    const mapOne = (raw, fallbackType) => ({
      id: state.nextId++,
      name: String(raw.name || '未命名单位').slice(0, 80),
      type: ['player', 'enemy', 'npc'].includes(raw.type) ? raw.type : fallbackType,
      initiative: clampInt(raw.initiative, -99, 99, 0),
      hp: clampInt(raw.hp, 0, 99999, 0),
      maxHp: clampInt(raw.maxHp, 0, 99999, clampInt(raw.hp, 0, 99999, 0)),
      ac: clampInt(raw.ac, 0, 999, 10),
      notes: String(raw.notes || '').slice(0, 2000),
      attackSummary: String(raw.attackSummary || '').slice(0, 600),
      meta: String(raw.meta || '').slice(0, 200),
      partyId: raw.partyId ? String(raw.partyId) : '',
      conditions: Array.isArray(raw.conditions) ? raw.conditions.filter((k) => typeof k === 'string') : [],
    });
    const incoming = [
      ...players.map((p) => mapOne(p, 'player')),
      ...enemies.map((e) => mapOne(e, 'enemy')),
    ];
    if (!incoming.length) return false;

    const prevActive = activeCombatant();
    if (append && state.combatants.length) {
      state.combatants = [...state.combatants, ...incoming];
    } else {
      state.combatants = incoming;
      state.currentTurn = 0;
      state.currentRound = 1;
    }
    if (o.autoInitiative) {
      state.combatants.sort((a, b) => b.initiative - a.initiative || a.id - b.id);
      if (append && prevActive) {
        const idx = state.combatants.findIndex((c) => c.id === prevActive.id);
        state.currentTurn = idx >= 0 ? idx : 0;
      } else {
        state.currentTurn = 0;
      }
    }
    if (state.currentTurn >= state.combatants.length) state.currentTurn = 0;
    saveNow();
    render();
    TB.ui.toast(`已${append && prevActive ? '追加' : '导入'}遭遇：${enc.name || '未命名遭遇'}（${incoming.length} 个单位）`, 'success', 2200);
    if (incoming.some((c) => c.type === 'player' && c.initiative === 0)) {
      TB.ui.toast('有玩家单位先攻为 0：点击卡片上的先攻数字可直接修改', 'info', 3000);
    }
    return true;
  }

  function checkTransfer() {
    let raw = null;
    try { raw = localStorage.getItem(TRANSFER_KEY); } catch (err) { return false; }
    if (!raw) return false;
    try {
      const t = JSON.parse(raw);
      try { localStorage.removeItem(TRANSFER_KEY); } catch (err) { /* ignore */ }
      const fresh = t && t.timestamp && (Date.now() - t.timestamp < 60000);
      const okSrc = t && (t.source === 'dm-assistant' || t.source === 'encounter-builder');
      if (!fresh || !okSrc || !t.encounter) return false;
      return addEncounter(t.encounter);
    } catch (err) {
      try { localStorage.removeItem(TRANSFER_KEY); } catch (e2) { /* ignore */ }
      return false;
    }
  }

  /* ---------------- 队伍联动（与角色卡 / 城主辅助共享 tb.party.v1） ---------------- */
  const TP = () => (window.TB && window.TB.party) || null;
  function syncCombatantToParty(c) {
    if (!c || !c.partyId) return;
    const P = TP();
    if (!P || !P.byId(c.partyId)) return;
    P.updateStatus(c.partyId, {
      name: c.name,
      hp: c.hp,
      maxHp: c.maxHp,
      ac: c.ac,
      conditions: (c.conditions || []).filter((k) => P.CONDITIONS[k]),
    });
  }
  function renderPartyPanel(data) {
    const P = TP();
    const listEl = $('#tpPartyList');
    if (!P || !listEl) return;
    const members = (data && data.members) || P.list();
    const sumEl = $('#tpPartySummary');
    if (sumEl) sumEl.textContent = members.length
      ? `${members.length} 名角色 · 来自队伍构筑推送，状态实时双向保存`
      : '来自「队伍构筑」的推送，推送后状态实时双向保存';
    listEl.innerHTML = members.length
      ? members.map((m) => P.cardHtml(m, { combatAction: true })).join('')
      : '<div class="tp-empty">暂无队伍。在「工具 · 队伍构筑」组建队伍并一键推送到这里。</div>';
  }
  function addPartyMemberToBattle(m, quiet) {
    if (!m) return false;
    const exist = state.combatants.find((c) => c.partyId === m.id);
    if (exist) {
      exist.name = m.name;
      exist.maxHp = m.maxHp;
      exist.hp = Math.min(exist.hp, m.maxHp);
      exist.ac = m.ac;
      exist.conditions = (m.conditions || []).filter((k) => CONDITION_DEFS[k]);
      queueSave(); render();
      if (!quiet) TB.ui.toast(`${m.name} 已在战斗列表中，已同步最新状态`, 'info', 1800);
      return true;
    }
    state.combatants.push({
      id: state.nextId++,
      name: m.name,
      type: 'player',
      initiative: 0,
      hp: m.hp,
      maxHp: m.maxHp,
      ac: m.ac,
      notes: '',
      attackSummary: m.attackSummary || '',
      meta: [m.className, m.level ? `${m.level}级` : ''].filter(Boolean).join(' · '),
      partyId: m.id,
      conditions: (m.conditions || []).filter((k) => CONDITION_DEFS[k]),
    });
    sortByInitiative();
    if (!quiet) TB.ui.toast(`已将 ${m.name} 加入战斗（先攻留空可点数字修改）`, 'success', 2000);
    return true;
  }
  function onPartyChange(data, detail) {
    renderPartyPanel(data);
    checkPartyPush();
    const P = TP();
    if (!P) return;
    let changed = false;
    for (const c of state.combatants) {
      if (!c.partyId) continue;
      const m = P.byId(c.partyId);
      if (!m) continue;
      const conds = (m.conditions || []).filter((k) => CONDITION_DEFS[k]);
      if (c.hp !== m.hp || c.maxHp !== m.maxHp || c.ac !== m.ac || c.name !== m.name ||
          c.conditions.join(',') !== conds.join(',')) {
        c.name = m.name; c.hp = m.hp; c.maxHp = m.maxHp; c.ac = m.ac; c.conditions = conds;
        changed = true;
      }
    }
    if (changed) { queueSave(); render(); }
    if (detail && detail.reason === 'longRest') TB.ui.toast('队伍长休：全队已回满 HP 并清空状态', 'success', 2200);
  }

  /* 队伍构筑的一键推送：带推送标记时把运行时队伍全部送进战斗列表 */
  function checkPartyPush() {
    const P = TP();
    if (!P || !P.consumePush || !P.consumePush('combat')) return false;
    const members = P.list();
    let n = 0;
    for (const m of members) if (addPartyMemberToBattle(m, true)) n += 1;
    if (n) TB.ui.toast(`队伍构筑推送：已将 ${n} 名队员加入战斗列表`, 'success', 2600);
    renderPartyPanel();
    return true;
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    const list = $('#cbList');
    if (list) {
      list.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-cond-remove]');
        if (rm) {
          const card = rm.closest('.cb-card');
          const c = card && findCombatant(card.dataset.id);
          if (c) {
            c.conditions = c.conditions.filter((k) => k !== rm.dataset.condRemove);
            syncCombatantToParty(c);
            queueSave();
            render();
          }
          return;
        }
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const card = btn.closest('.cb-card');
        const c = card && findCombatant(card.dataset.id);
        if (!c) return;
        const act = btn.dataset.act;
        if (act === 'init-dec') { c.initiative -= 1; sortByInitiative(); }
        else if (act === 'init-inc') { c.initiative += 1; sortByInitiative(); }
        else if (act === 'dmg') openHpModal(c.id, 'damage');
        else if (act === 'heal') openHpModal(c.id, 'heal');
        else if (act === 'cond') openConditionModal(c.id);
        else if (act === 'del') removeCombatant(c.id);
      });
      list.addEventListener('change', (e) => {
        const inp = e.target.closest('[data-init]');
        if (!inp) return;
        const card = inp.closest('.cb-card');
        const c = card && findCombatant(card.dataset.id);
        if (!c) return;
        c.initiative = clampInt(inp.value, -99, 99, 0);
        sortByInitiative();
      });
      list.addEventListener('keydown', (e) => {
        const inp = e.target.closest && e.target.closest('[data-init]');
        if (!inp) return;
        if (e.key === 'Enter') { e.preventDefault(); inp.blur(); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          const card = inp.closest('.cb-card');
          const c = card && findCombatant(card.dataset.id);
          if (!c) return;
          c.initiative += e.key === 'ArrowUp' ? 1 : -1;
          sortByInitiative();
        }
      });
    }

    const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };
    on('#cbNextTurn', 'click', nextTurn);
    on('#cbPrevTurn', 'click', prevTurn);
    on('#cbSort', 'click', () => { if (state.combatants.length) { sortByInitiative(); TB.ui.toast('已按先攻重新排序', 'info', 1400); } });
    on('#cbReset', 'click', () => {
      if (!state.combatants.length) return;
      state.currentTurn = 0;
      state.currentRound = 1;
      queueSave();
      render();
      TB.ui.toast('已回到第 1 轮第 1 位', 'info', 1500);
    });
    on('#cbClear', 'click', async () => {
      if (!state.combatants.length) return;
      const ok = await TB.ui.confirm('清空全部战斗单位，并把轮次重置为第 1 轮？', { title: '清空全部', okText: '清空', danger: true });
      if (!ok) return;
      state.combatants = [];
      state.currentTurn = 0;
      state.currentRound = 1;
      saveNow();
      render();
      TB.ui.toast('已清空全部单位', 'info', 1500);
    });
    on('#cbLibrary', 'click', openLibrary);
    on('#cbPresets', 'click', openPresets);

    on('#cbAddForm', 'submit', (e) => {
      e.preventDefault();
      const name = ($('#cbName').value || '').trim();
      if (!name) { TB.ui.toast('请输入单位名称', 'warning'); $('#cbName').focus(); return; }
      const hp = clampInt($('#cbHp').value, 0, 99999, 0);
      const c = {
        id: state.nextId++,
        name: name.slice(0, 80),
        type: ['player', 'enemy', 'npc'].includes($('#cbType').value) ? $('#cbType').value : 'enemy',
        initiative: clampInt($('#cbInit').value, -99, 99, 0),
        hp,
        maxHp: Math.max(hp, clampInt($('#cbMaxHp').value, 0, 99999, hp)),
        ac: clampInt($('#cbAc').value, 0, 999, 10),
        notes: '', attackSummary: '', meta: '', partyId: '',
        conditions: [],
      };
      state.combatants.push(c);
      sortByInitiative();
      ['#cbName', '#cbInit', '#cbHp', '#cbMaxHp', '#cbAc'].forEach((sel) => { const el = $(sel); if (el) el.value = ''; });
      const nameEl = $('#cbName');
      if (nameEl) nameEl.focus();
      TB.ui.toast(`已添加 ${c.name}`, 'success', 1500);
    });

    /* 键盘：空格 → 下一回合（与旧版一致，输入控件与弹窗内不触发） */
    document.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.code !== 'Space') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      const tag = el && el.tagName ? el.tagName : '';
      if (/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(tag) || (el && el.isContentEditable)) return;
      if (document.querySelector('.overlay')) return;
      // 仅在战斗追踪页签可见时响应
      const view = $('#viewTrack');
      if (!view || view.hidden) return;
      e.preventDefault();
      nextTurn();
    });

    const P = TP();
    if (P) {
      renderPartyPanel();
      P.bindList($('#tpPartyList'), { onJoin: (m) => addPartyMemberToBattle(m) });
      const longBtn = $('[data-party-longrest]');
      if (longBtn) longBtn.addEventListener('click', () => P.longRest());
      const addAll = $('#tpAddAll');
      if (addAll) addAll.addEventListener('click', () => {
        const members = P.list();
        if (!members.length) { TB.ui.toast('队伍为空，请先在角色卡生成器保存角色到队伍', 'warning'); return; }
        let n = 0;
        for (const m of members) if (addPartyMemberToBattle(m, true)) n += 1;
        TB.ui.toast(n === members.length ? `已将 ${n} 名队员加入战斗` : `已同步 ${n} 名队员到战斗列表`, 'success', 2000);
      });
      P.subscribe(onPartyChange);
    }

    window.addEventListener('beforeunload', saveNow);
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
  }

  /* ---------------- 启动 ---------------- */
  const restored = loadState();
  bindEvents();
  const pushed = checkPartyPush();
  const imported = checkTransfer();
  render();
  if (!imported) {
    if (restored && state.combatants.length) {
      setSaveStatus(`${icon('check')}<span>已恢复上次战斗（${state.combatants.length} 个单位）</span>`, false);
    } else if (!restored) {
      setSaveStatus(`${icon('check')}<span>自动存档已开启</span>`, false);
    } else {
      setSaveStatus(`${icon('check')}<span>已自动保存</span>`, false);
    }
  }

  window.TBCombat = {
    addEncounter,
    count: () => state.combatants.length,
    nextTurn,
    prevTurn,
    reloadFromStorage: () => { if (loadState()) { render(); } },
  };
})();
