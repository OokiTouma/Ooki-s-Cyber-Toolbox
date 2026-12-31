/* ============================================================
   队伍共享层（角色卡 ⇄ 战斗追踪器 ⇄ 城主辅助）
   - 单一存储：localStorage `tb.party.v1`
   - 实时同步：自定义事件 tb:party + storage 事件 + 轻量轮询（兼容 file:// 与 iframe）
   - 长休：一键回满 HP / 清空临时生命、状态、死亡豁免、法术位与生命骰消耗
   ============================================================ */
(function () {
  'use strict';
  const TB = (window.TB = window.TB || {});
  const KEY = 'tb.party.v1';
  const EVENT = 'tb:party';
  const esc = TB.escape || ((s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const icon = TB.icon || (() => '');
  const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const uid = () => 'pm_' + Math.random().toString(36).slice(2, 9);
  const store = (TB.store && typeof TB.store.get === 'function') ? TB.store : {
    get(key, fallback) { try { const r = localStorage.getItem(key); return r === null ? fallback : JSON.parse(r); } catch (e) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } },
    remove(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } },
  };

  const CONDITIONS = {
    blinded: '目盲', charmed: '魅惑', deafened: '耳聋', frightened: '恐慌', grappled: '被擒抱',
    incapacitated: '失能', invisible: '隐形', paralyzed: '麻痹', petrified: '石化', poisoned: '中毒',
    prone: '倒地', restrained: '被束缚', stunned: '震慑', unconscious: '昏迷',
    blessed: '祝福', hasted: '加速', shield: '护盾术', inspired: '受激励',
    concentration: '专注中', resistance: '抗性', immunity: '免疫', advantage: '优势',
  };

  function normalize(m) {
    if (!m || typeof m !== 'object') return null;
    const maxHp = cl(num(m.maxHp, 1), 0, 99999);
    return {
      id: String(m.id || uid()),
      name: String(m.name || '未命名角色').slice(0, 60),
      player: String(m.player || '').slice(0, 40),
      raceName: String(m.raceName || '').slice(0, 60),
      className: String(m.className || '').slice(0, 80),
      level: cl(num(m.level, 1), 1, 20),
      maxHp,
      hp: cl(num(m.hp, maxHp), 0, maxHp),
      hpTemp: cl(num(m.hpTemp, 0), 0, 9999),
      ac: cl(num(m.ac, 10), 0, 999),
      passive: cl(num(m.passive, 10), 0, 50),
      initiativeMod: num(m.initiativeMod, 0),
      attackSummary: String(m.attackSummary || '').slice(0, 300),
      conditions: Array.isArray(m.conditions) ? [...new Set(m.conditions.filter((k) => typeof k === 'string'))] : [],
      deathSaves: { success: cl(num(m.deathSaves && m.deathSaves.success, 0), 0, 3), fail: cl(num(m.deathSaves && m.deathSaves.fail, 0), 0, 3) },
      spellSpent: m.spellSpent && typeof m.spellSpent === 'object' ? { ...m.spellSpent } : {},
      hitDiceSpent: cl(num(m.hitDiceSpent, 0), 0, 20),
      updatedAt: num(m.updatedAt, 0),
    };
  }

  function raw() {
    return store.get(KEY, null);
  }
  function get() {
    const r = raw();
    const members = r && Array.isArray(r.members) ? r.members.map(normalize).filter(Boolean) : [];
    return { updatedAt: (r && r.updatedAt) || 0, members };
  }
  const list = () => get().members;
  const byId = (id) => list().find((m) => m.id === String(id)) || null;

  function emit(reason = 'update') {
    const detail = { key: KEY, reason };
    try { window.dispatchEvent(new CustomEvent(EVENT, { detail })); } catch (e) { /* ignore */ }
    // iframe ↔ 父页面双向广播（file:// 下 storage 事件可能不跨文档）
    try {
      if (window.parent && window.parent !== window) window.parent.dispatchEvent(new CustomEvent(EVENT, { detail }));
    } catch (e) { /* ignore */ }
    try {
      for (const f of Array.from(window.frames || [])) {
        if (f && f !== window) f.dispatchEvent(new CustomEvent(EVENT, { detail }));
      }
    } catch (e) { /* ignore */ }
  }

  function save(data, reason = 'update') {
    const out = { updatedAt: Date.now(), members: (data.members || []).map(normalize).filter(Boolean) };
    const ok = store.set(KEY, out);
    if (ok) emit(reason);
    return ok;
  }

  /* 从角色卡写入 / 更新队伍成员；保留已有战斗中的实时状态（HP、临时生命、状态、死亡豁免、资源消耗） */
  function upsert(snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return null;
    const p = get();
    const id = String(snapshot.id || snapshot.partyId || uid());
    const idx = p.members.findIndex((m) => m.id === id);
    const merged = mergeMember(idx >= 0 ? p.members[idx] : null, snapshot, id);
    if (idx >= 0) p.members[idx] = merged; else p.members.unshift(merged);
    save(p, 'upsert');
    return merged;
  }

  /* 实时同步战斗中变化的状态（HP / 状态 / AC 等），并即时落盘 */
  function updateStatus(id, patch) {
    const p = get();
    const idx = p.members.findIndex((m) => m.id === String(id));
    if (idx < 0) return null;
    const m = { ...p.members[idx], ...patch, updatedAt: Date.now() };
    if (patch.maxHp !== undefined) m.hp = cl(num(m.hp, m.maxHp), 0, m.maxHp);
    else if (patch.hp !== undefined) m.hp = cl(num(patch.hp, 0), 0, m.maxHp);
    p.members[idx] = normalize(m);
    save(p, 'status');
    return p.members[idx];
  }

  function addCondition(id, key) {
    const m = byId(id);
    if (!m || !CONDITIONS[key] || m.conditions.includes(key)) return m;
    return updateStatus(id, { conditions: [...m.conditions, key] });
  }
  function removeCondition(id, key) {
    const m = byId(id);
    if (!m) return m;
    return updateStatus(id, { conditions: m.conditions.filter((k) => k !== key) });
  }
  function remove(id) {
    const p = get();
    p.members = p.members.filter((m) => m.id !== String(id));
    save(p, 'remove');
  }
  function clear() { save({ members: [] }, 'clear'); }

  /* 长休：一键回满全状态 */
  function longRest() {
    const p = get();
    p.members = p.members.map((m) => normalize({
      ...m,
      hp: m.maxHp,
      hpTemp: 0,
      conditions: [],
      deathSaves: { success: 0, fail: 0 },
      spellSpent: {},
      hitDiceSpent: 0,
      updatedAt: Date.now(),
    }));
    save(p, 'longRest');
    return p.members;
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') return () => {};
    let last = JSON.stringify(raw());
    const handler = () => fn(get());
    const onCustom = (e) => { last = JSON.stringify(raw()); fn(get(), e && e.detail); };
    const onStorage = (e) => {
      if (e.key !== null && e.key !== KEY) return;
      const now = JSON.stringify(raw());
      if (now !== last) { last = now; fn(get(), { reason: 'storage' }); }
    };
    window.addEventListener(EVENT, onCustom);
    window.addEventListener('storage', onStorage);
    const timer = setInterval(() => {
      const now = JSON.stringify(raw());
      if (now !== last) { last = now; handler(); }
    }, 900);
    return () => {
      window.removeEventListener(EVENT, onCustom);
      window.removeEventListener('storage', onStorage);
      clearInterval(timer);
    };
  }

  /* 统一的成员卡片 HTML（不依赖某个页面的私有样式，使用站点令牌） */
  function cardHtml(m, opts = {}) {
    const pct = m.maxHp > 0 ? cl((m.hp / m.maxHp) * 100, 0, 100) : 0;
    const level = m.hp <= 0 ? 'zero' : pct <= 25 ? 'low' : pct <= 50 ? 'mid' : 'high';
    const meta = [m.raceName, m.className, m.level ? `${m.level} 级` : ''].filter(Boolean).join(' · ');
    const conds = m.conditions.map((k) =>
      `<button type="button" class="tp-cond" data-party-cond-rm="${esc(k)}" title="点击移除">${esc(CONDITIONS[k] || k)} <span>×</span></button>`
    ).join('');
    return `<article class="tp-card${m.hp <= 0 ? ' is-down' : ''}" data-party-id="${esc(m.id)}">
      <div class="tp-head">
        <div class="tp-title"><b>${esc(m.name)}</b>${meta ? `<span class="tp-meta">${esc(meta)}</span>` : ''}</div>
        ${opts.removable !== false ? `<button type="button" class="tp-icon" data-party-rm title="移出队伍" aria-label="移出 ${esc(m.name)}">${icon('x') || '×'}</button>` : ''}
      </div>
      <div class="tp-nums">
        <span class="tp-ac" title="护甲等级"><i>AC</i><b>${m.ac}</b></span>
        <div class="tp-hp">
          <div class="tp-hpline"><span>HP</span><b>${m.hp}<i> / ${m.maxHp}</i></b>${m.hpTemp ? `<em> +${m.hpTemp} 临时</em>` : ''}</div>
          <div class="tp-hpbar"><i data-level="${level}" style="width:${pct}%"></i></div>
        </div>
      </div>
      ${conds ? `<div class="tp-conds">${conds}</div>` : ''}
      <div class="tp-ops">
        <button type="button" data-party-hp="-5" title="受伤 5 点">−5</button>
        <button type="button" data-party-hp="-1" title="受伤 1 点">−1</button>
        <button type="button" data-party-hp="1" title="治疗 1 点">+1</button>
        <button type="button" data-party-hp="5" title="治疗 5 点">+5</button>
        <select class="tp-cond-add" data-party-cond-add aria-label="为 ${esc(m.name)} 添加状态">
          <option value="">＋状态…</option>
          ${Object.entries(CONDITIONS).map(([k, n]) => `<option value="${esc(k)}">${esc(n)}</option>`).join('')}
        </select>
        ${opts.combatAction ? `<button type="button" class="tp-join" data-party-join title="加入战斗追踪">加入战斗</button>` : ''}
      </div>
    </article>`;
  }

  /* 绑定成员卡片事件；handlers: { onJoin(id, member), onNotice(msg) } */
  function bindList(container, handlers = {}) {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const card = e.target.closest('[data-party-id]');
      if (!card) return;
      const id = card.dataset.partyId;
      const rm = e.target.closest('[data-party-rm]');
      if (rm) { remove(id); return; }
      const condRm = e.target.closest('[data-party-cond-rm]');
      if (condRm) { removeCondition(id, condRm.dataset.partyCondRm); return; }
      const hpBtn = e.target.closest('[data-party-hp]');
      if (hpBtn) {
        const m = byId(id);
        if (!m) return;
        const d = num(hpBtn.dataset.partyHp, 0);
        updateStatus(id, { hp: cl(m.hp + d, 0, m.maxHp) });
        return;
      }
      const join = e.target.closest('[data-party-join]');
      if (join) {
        const m = byId(id);
        if (m && handlers.onJoin) handlers.onJoin(m);
      }
    });
    container.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-party-cond-add]');
      if (!sel || !sel.value) return;
      const card = sel.closest('[data-party-id]');
      if (card) addCondition(card.dataset.partyId, sel.value);
      sel.value = '';
    });
  }

  /* ============================================================
     队伍构筑：多支命名队伍的「队伍册」，角色卡写入这里，
     由用户选择一支队伍后一键推送到战斗追踪器 / 城主辅助。
     ============================================================ */
  const BOOK_KEY = 'tb.party.book.v1';
  const PUSH_KEY = 'tb.party.push';

  function normalizeParty(p) {
    if (!p || typeof p !== 'object') return null;
    const members = Array.isArray(p.members) ? p.members.map(normalize).filter(Boolean) : [];
    return {
      id: String(p.id || uid()),
      name: String(p.name || '未命名队伍').slice(0, 40),
      members,
      updatedAt: num(p.updatedAt, 0),
    };
  }
  function book() {
    const b = store.get(BOOK_KEY, null);
    const parties = b && Array.isArray(b.parties) ? b.parties.map(normalizeParty).filter(Boolean) : [];
    const activeId = b && b.activeId && parties.some((p) => p.id === b.activeId) ? b.activeId : (parties[0] ? parties[0].id : '');
    return { parties, activeId };
  }
  function bookSave(data, reason = 'book') {
    const out = { parties: (data.parties || []).map(normalizeParty).filter(Boolean), activeId: data.activeId || '' };
    const ok = store.set(BOOK_KEY, out);
    if (ok) emit(reason);
    return ok;
  }
  /* 成员合并规则：保留已有战斗状态（HP / 临时生命 / 状态 / 死亡豁免 / 资源消耗） */
  function mergeMember(prev, snapshot, id) {
    return normalize({
      ...(prev || {}),
      ...snapshot,
      id,
      hp: snapshot.hp !== undefined ? snapshot.hp : (prev ? prev.hp : snapshot.maxHp),
      hpTemp: snapshot.hpTemp !== undefined ? snapshot.hpTemp : (prev ? prev.hpTemp : 0),
      conditions: snapshot.conditions !== undefined ? snapshot.conditions : (prev ? prev.conditions : []),
      deathSaves: snapshot.deathSaves !== undefined ? snapshot.deathSaves : (prev ? prev.deathSaves : {}),
      spellSpent: snapshot.spellSpent !== undefined ? snapshot.spellSpent : (prev ? prev.spellSpent : {}),
      hitDiceSpent: snapshot.hitDiceSpent !== undefined ? snapshot.hitDiceSpent : (prev ? prev.hitDiceSpent : 0),
      updatedAt: Date.now(),
    });
  }
  function bookUpdateParty(partyId, fn) {
    const b = book();
    const idx = b.parties.findIndex((p) => p.id === String(partyId));
    if (idx < 0) return null;
    const next = fn(b.parties[idx]);
    if (next) { b.parties[idx] = normalizeParty({ ...b.parties[idx], ...next, updatedAt: Date.now() }); }
    bookSave(b, 'book');
    return b.parties[idx];
  }
  function bookUpsertMember(partyId, snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return null;
    const id = String(snapshot.id || snapshot.partyId || uid());
    const party = bookUpdateParty(partyId, (p) => {
      const members = p.members.slice();
      const idx = members.findIndex((m) => m.id === id);
      const merged = mergeMember(idx >= 0 ? members[idx] : null, snapshot, id);
      if (idx >= 0) members[idx] = merged; else members.unshift(merged);
      return { members };
    });
    return party ? party.members.find((m) => m.id === id) : null;
  }
  function bookRemoveMember(partyId, memberId) {
    return bookUpdateParty(partyId, (p) => ({ members: p.members.filter((m) => m.id !== String(memberId)) }));
  }
  function bookUpdateMemberStatus(partyId, memberId, patch) {
    return bookUpdateParty(partyId, (p) => {
      const members = p.members.slice();
      const idx = members.findIndex((m) => m.id === String(memberId));
      if (idx < 0) return null;
      const m = { ...members[idx], ...patch, updatedAt: Date.now() };
      if (patch.maxHp !== undefined) m.hp = cl(num(m.hp, m.maxHp), 0, m.maxHp);
      else if (patch.hp !== undefined) m.hp = cl(num(patch.hp, 0), 0, m.maxHp);
      members[idx] = normalize(m);
      return { members };
    })?.members.find((m) => m.id === String(memberId)) || null;
  }
  function bookUpsertParty(party) {
    const b = book();
    const p = normalizeParty(party);
    const idx = b.parties.findIndex((x) => x.id === p.id);
    if (idx >= 0) b.parties[idx] = p; else b.parties.unshift(p);
    if (!b.activeId) b.activeId = p.id;
    bookSave(b, 'book');
    return p;
  }
  function bookRemove(id) {
    const b = book();
    b.parties = b.parties.filter((p) => p.id !== String(id));
    if (b.activeId === String(id)) b.activeId = b.parties[0] ? b.parties[0].id : '';
    bookSave(b, 'book');
  }
  function bookSetActive(id) {
    const b = book();
    if (b.parties.some((p) => p.id === String(id))) { b.activeId = String(id); bookSave(b, 'book'); }
    return b;
  }
  function bookActive() {
    const b = book();
    return b.parties.find((p) => p.id === b.activeId) || null;
  }
  function bookById(partyId, memberId) {
    const p = book().parties.find((x) => x.id === String(partyId));
    return p ? (p.members.find((m) => m.id === String(memberId)) || null) : null;
  }
  /* 角色卡「保存到队伍」入口：写入当前选中（或默认）队伍 */
  function upsertIntoActiveBook(snapshot) {
    const b = book();
    if (!b.parties.length) {
      const p = normalizeParty({ name: '我的队伍', members: [] });
      b.parties.push(p);
      b.activeId = p.id;
      bookSave(b, 'book');
    }
    const pid = b.activeId || b.parties[0].id;
    const member = bookUpsertMember(pid, snapshot);
    return { partyId: pid, member };
  }
  function bookLongRest(partyId) {
    return bookUpdateParty(partyId, (p) => ({
      members: p.members.map((m) => normalize({
        ...m, hp: m.maxHp, hpTemp: 0, conditions: [],
        deathSaves: { success: 0, fail: 0 }, spellSpent: {}, hitDiceSpent: 0, updatedAt: Date.now(),
      })),
    }));
  }
  /* 一键推送：把某支队伍复制为运行时队伍（tb.party.v1），战斗追踪器 / 城主辅助读取的就是它 */
  function pushToRuntime(partyId, target) {
    const b = book();
    const p = b.parties.find((x) => x.id === String(partyId)) || null;
    if (!p) return false;
    save({ members: JSON.parse(JSON.stringify(p.members)) }, 'push');
    if (target) { try { store.set(PUSH_KEY, { ts: Date.now(), target, partyId: p.id }); } catch (e) { /* ignore */ } }
    return true;
  }
  function consumePush(target) {
    let raw = null;
    try { raw = localStorage.getItem(PUSH_KEY); } catch (e) { return false; }
    if (!raw) return false;
    try { localStorage.removeItem(PUSH_KEY); } catch (e) { /* ignore */ }
    try {
      const t = JSON.parse(raw);
      return !!(t && t.target === target && Date.now() - num(t.ts, 0) < 120000);
    } catch (e) { return false; }
  }

  TB.party = {
    KEY, EVENT, CONDITIONS,
    get, list, byId, save, upsert, updateStatus, addCondition, removeCondition,
    remove, clear, longRest, subscribe, cardHtml, bindList,
    BOOK_KEY, book, bookSave, bookUpsertParty, bookRemove, bookSetActive, bookActive, bookById,
    bookUpsertMember, bookRemoveMember, bookUpdateMemberStatus, bookLongRest,
    upsertIntoActiveBook, pushToRuntime, consumePush,
  };
})();
