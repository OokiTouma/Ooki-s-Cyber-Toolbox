/* ============================================================
   队伍构筑（Party Builder）
   - 队伍册：保存多支命名队伍（tb.party.book.v1）
   - 成员编辑：HP / 状态 / 移除 / 长休；角色卡「保存到队伍」写入当前选中队伍
   - 一键推送：把选中队伍复制为运行时队伍（tb.party.v1），供战斗追踪器 / 城主辅助读取
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const P = TB.party;
  const esc = TB.escape;
  const icon = TB.icon;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
  const uid = () => 'pm_' + Math.random().toString(36).slice(2, 9);

  let selectedId = '';

  const fmtTime = (ts) => (ts ? new Date(ts).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');

  function activeParty() {
    const b = P.book();
    return b.parties.find((p) => p.id === selectedId) || P.bookActive() || null;
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    const b = P.book();
    if (!selectedId || !b.parties.some((p) => p.id === selectedId)) {
      const act = P.bookActive();
      selectedId = act ? act.id : (b.parties[0] ? b.parties[0].id : '');
    }
    renderPartyList(b);
    renderDetail();
  }

  function renderPartyList(b) {
    const listEl = $('#pbList');
    const countEl = $('#pbCount');
    if (countEl) countEl.textContent = b.parties.length ? `${b.parties.length} 支队伍` : '';
    if (!b.parties.length) {
      listEl.innerHTML = '<div class="tp-empty">还没有队伍。点右上角「新建队伍」，或先去角色卡生成器保存角色。</div>';
      return;
    }
    listEl.innerHTML = b.parties.map((p) => `
      <div class="pb-party${p.id === selectedId ? ' is-active' : ''}" data-pb-id="${esc(p.id)}" role="listitem">
        <b>${esc(p.name)}${p.id === (b.activeId || selectedId) ? '<span class="pb-active-tag">当前</span>' : ''}</b>
        <span class="meta">${p.members.length} 名成员 · ${esc(fmtTime(p.updatedAt))}</span>
        <span class="ops">
          <button type="button" data-pb-rename title="重命名">重命名</button>
          <button type="button" data-pb-copy title="保存一份副本">副本</button>
          <button type="button" data-pb-del class="is-danger" title="删除队伍">删除</button>
        </span>
      </div>`).join('');
  }

  function renderDetail() {
    const el = $('#pbDetail');
    const p = activeParty();
    if (!p) {
      el.innerHTML = `<div class="pb-empty">
        <span style="display:inline-grid;width:34px;height:34px;color:var(--text-3)">${icon('users')}</span>
        <b>还没有队伍</b>
        新建一支队伍，或先到「角色卡生成器」点「保存到队伍」自动创建。
        <div><button class="btn btn-primary" type="button" id="pbNewEmpty">新建队伍</button></div>
      </div>`;
      $('#pbNewEmpty')?.addEventListener('click', newParty);
      return;
    }
    el.innerHTML = `
      <div class="pb-detail-head">
        <h2>${icon('users')} ${esc(p.name)}</h2>
        <span class="meta">${p.members.length} 名成员 · 更新于 ${esc(fmtTime(p.updatedAt))}</span>
      </div>
      <div class="pb-toolbar">
        <button class="btn btn-primary btn-sm" type="button" id="pbPushCombat" title="把这支队伍推送给战斗追踪器并自动加入战斗列表">
          ${icon('target')} 推送到战斗追踪器
        </button>
        <button class="btn btn-outline btn-sm" type="button" id="pbPushDm" title="把这支队伍推送给城主辅助（遭遇推送自动带入玩家）">
          ${icon('crown')} 推送到城主辅助
        </button>
        <button class="btn btn-ghost btn-sm" type="button" id="pbLongRest" title="一键回满全队 HP 并清空全部状态">${icon('refresh')} 队伍长休</button>
        <span class="spacer"></span>
        <span class="dim" style="font-size:11px">推送后可在目标页面的「队伍状态」面板继续实时调整</span>
      </div>
      <div class="tp-list pb-members" id="pbMembers">
        ${p.members.length ? p.members.map((m) => P.cardHtml(m, { removable: true })).join('') : '<div class="tp-empty">这支队伍还没有成员。在角色卡生成器点「保存到队伍」（会存入当前选中的队伍），或在下方手动添加。</div>'}
      </div>
      <form class="pb-add" id="pbAddForm" autocomplete="off">
        <div class="field grow"><label class="field-label" for="pbName">成员名称</label>
          <input class="input" id="pbName" maxlength="40" placeholder="玩家角色 / 临时队友" required></div>
        <div class="field"><label class="field-label" for="pbHp">HP / 最大 HP</label>
          <input class="input" id="pbHp" type="number" min="0" placeholder="如 38"></div>
        <div class="field"><label class="field-label" for="pbAc">AC</label>
          <input class="input" id="pbAc" type="number" min="0" placeholder="10"></div>
        <div class="field"><label class="field-label" for="pbClass">职业 / 概况</label>
          <input class="input" id="pbClass" maxlength="40" placeholder="如 战士 5级"></div>
        <button class="btn btn-outline btn-sm" type="submit">${icon('plus')} 添加成员</button>
      </form>`;

    $('#pbPushCombat').addEventListener('click', () => push('combat'));
    $('#pbPushDm').addEventListener('click', () => push('dm'));
    $('#pbLongRest').addEventListener('click', () => {
      P.bookLongRest(p.id);
      TB.ui.toast(`「${p.name}」长休完成：全队 HP 回满、状态清空`, 'success', 2200);
    });
    $('#pbAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#pbName').value || '').trim();
      if (!name) { TB.ui.toast('请输入成员名称', 'warning'); return; }
      const hp = cl(num($('#pbHp').value, 10), 0, 99999);
      P.bookUpsertMember(p.id, {
        id: uid(), name, maxHp: hp, hp, ac: cl(num($('#pbAc').value, 10), 0, 999),
        className: ($('#pbClass').value || '').trim(), raceName: '', level: 0,
      });
      TB.ui.toast(`已添加 ${name}`, 'success', 1600);
      render();
    });
    bindMembers(p);
  }

  function bindMembers(p) {
    const wrap = $('#pbMembers');
    if (!wrap) return;
    wrap.addEventListener('click', (e) => {
      const card = e.target.closest('[data-party-id]');
      if (!card) return;
      const mid = card.dataset.partyId;
      const m = P.bookById(p.id, mid);
      if (!m) return;
      const rm = e.target.closest('[data-party-rm]');
      if (rm) { P.bookRemoveMember(p.id, mid); return; }
      const condRm = e.target.closest('[data-party-cond-rm]');
      if (condRm) {
        P.bookUpdateMemberStatus(p.id, mid, { conditions: m.conditions.filter((k) => k !== condRm.dataset.partyCondRm) });
        return;
      }
      const hpBtn = e.target.closest('[data-party-hp]');
      if (hpBtn) {
        const d = num(hpBtn.dataset.partyHp, 0);
        P.bookUpdateMemberStatus(p.id, mid, { hp: cl(m.hp + d, 0, m.maxHp) });
      }
    });
    wrap.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-party-cond-add]');
      if (!sel || !sel.value) return;
      const card = sel.closest('[data-party-id]');
      if (!card) return;
      const m = P.bookById(p.id, card.dataset.partyId);
      if (m && !m.conditions.includes(sel.value)) {
        P.bookUpdateMemberStatus(p.id, card.dataset.partyId, { conditions: [...m.conditions, sel.value] });
      }
      sel.value = '';
    });
  }

  /* ---------------- 操作 ---------------- */
  function newParty() {
    const body = document.createElement('div');
    body.innerHTML = `<div class="field"><label class="field-label" for="pbNewName">队伍名称</label>
      <input class="input" id="pbNewName" maxlength="20" placeholder="如：凡达林小队"></div>`;
    TB.ui.modal({
      title: '新建队伍', body, size: 380,
      actions: [{ label: '取消', value: false }, { label: '创建', value: 'ok', variant: 'primary' }],
    }).then((v) => {
      if (v !== 'ok') return;
      const name = body.querySelector('#pbNewName').value.trim() || '未命名队伍';
      const p = P.bookUpsertParty({ name, members: [] });
      selectedId = p.id;
      P.bookSetActive(p.id);
      render();
      TB.ui.toast(`已创建「${p.name}」`, 'success', 1600);
    });
  }

  function renameParty(id, oldName) {
    const body = document.createElement('div');
    body.innerHTML = `<div class="field"><label class="field-label" for="pbRenameName">队伍名称</label>
      <input class="input" id="pbRenameName" maxlength="20" value="${esc(oldName)}"></div>`;
    TB.ui.modal({
      title: '重命名队伍', body, size: 380,
      actions: [{ label: '取消', value: false }, { label: '保存', value: 'ok', variant: 'primary' }],
    }).then((v) => {
      if (v !== 'ok') return;
      const name = body.querySelector('#pbRenameName').value.trim() || oldName;
      const b = P.book();
      const party = b.parties.find((x) => x.id === id);
      if (party) { P.bookUpsertParty({ ...party, name }); render(); }
    });
  }

  function push(target) {
    const p = activeParty();
    if (!p) return;
    if (!p.members.length) { TB.ui.toast('这支队伍还没有成员，先添加或从角色卡保存', 'warning'); return; }
    const ok = P.pushToRuntime(p.id, target);
    if (!ok) { TB.ui.toast('推送失败', 'error'); return; }
    const dest = target === 'combat'
      ? TB.url('combat-tracker/index.html#track')
      : TB.url('combat-tracker/index.html#dm');
    TB.ui.toast(target === 'combat'
      ? `已推送「${p.name}」到战斗追踪器：${p.members.length} 名队员将自动加入战斗列表`
      : `已推送「${p.name}」到城主辅助`, 'success', 2400);
    setTimeout(() => { window.location.href = dest; }, 500);
  }

  /* ---------------- 事件 ---------------- */
  $('#pbNew').addEventListener('click', newParty);
  $('#pbList').addEventListener('click', (e) => {
    const item = e.target.closest('.pb-party');
    if (!item) return;
    const id = item.dataset.pbId;
    const renameBtn = e.target.closest('[data-pb-rename]');
    if (renameBtn) {
      const party = P.book().parties.find((x) => x.id === id);
      if (party) renameParty(id, party.name);
      return;
    }
    const copyBtn = e.target.closest('[data-pb-copy]');
    if (copyBtn) {
      const party = P.book().parties.find((x) => x.id === id);
      if (party) {
        const copy = P.bookUpsertParty({ name: `${party.name} 副本`, members: JSON.parse(JSON.stringify(party.members)) });
        selectedId = copy.id;
        render();
        TB.ui.toast(`已创建副本「${copy.name}」`, 'success', 1600);
      }
      return;
    }
    const delBtn = e.target.closest('[data-pb-del]');
    if (delBtn) {
      const party = P.book().parties.find((x) => x.id === id);
      TB.ui.confirm(`删除「${party ? party.name : ''}」后无法恢复，确定删除吗？`, { title: '删除队伍', okText: '删除', danger: true }).then((yes) => {
        if (!yes) return;
        P.bookRemove(id);
        if (selectedId === id) selectedId = '';
        render();
        TB.ui.toast('已删除队伍', 'info', 1600);
      });
      return;
    }
    selectedId = id;
    P.bookSetActive(id);
    render();
  });

  /* 跨页签同步：轮询队伍册变化（file:// 下 storage 事件可能不触发） */
  let lastBook = JSON.stringify(P.book());
  setInterval(() => {
    const now = JSON.stringify(P.book());
    if (now !== lastBook) { lastBook = now; render(); }
  }, 900);

  render();
})();
