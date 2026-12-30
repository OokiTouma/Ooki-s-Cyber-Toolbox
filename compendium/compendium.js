/* ============================================================
   资料库单页应用：法术 / 种族 / 职业 / 专长 / 背景 / 装备
   路由：compendium/#/spells/:id、#/classes/:classId/:subId 等
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const D = TB.data;
  const esc = TB.escape;
  const icon = TB.icon;
  const $ = (sel, el) => (el || document).querySelector(sel);

  if (!D) { console.error('数据未加载：请先引入 data/*.js 与 assets/js/data.js'); return; }

  /* ---------------- 常量 ---------------- */
  const ABILITY = { strength: '力量', dexterity: '敏捷', constitution: '体质', intelligence: '智力', wisdom: '感知', charisma: '魅力' };
  const SOURCE_LABEL = { PHB: '玩家手册', '扩展': '扩展规则' };
  const schoolTone = (s) => D.SCHOOL_TONE[s] || 'accent';
  const isNarrow = () => window.matchMedia('(max-width: 1080px)').matches;

  const state = {
    type: 'spells',
    id: null,
    sub: null,
    q: '',
    filters: {
      spells: { level: 'all', school: 'all', cls: 'all', conc: false, ritual: false },
      races: { source: 'all' },
      feats: {},
      backgrounds: {},
      classes: {},
      equipment: { kind: 'weapons', cat: 'all' },
    },
  };

  /* ---------------- 小工具 ---------------- */
  function paragraphs(text) {
    return String(text || '').split('\n').map((line) => line.trim()).filter(Boolean)
      .map((line) => {
        if (line.startsWith('•')) return `<p class="bullet">${esc(line.replace(/^•\s*/, ''))}</p>`;
        return `<p>${esc(line)}</p>`;
      }).join('');
  }
  function abilityText(scores, choice, text) {
    const parts = [];
    for (const [k, v] of Object.entries(scores || {})) {
      if (typeof v === 'number' && v !== 0) parts.push(`${ABILITY[k] || k} ${v > 0 ? '+' : ''}${v}`);
    }
    if (text) parts.push(text);
    else if (choice) parts.push(typeof choice === 'object' ? '自选属性加值' : `自选 ${choice} 项属性 +1`);
    return parts.join(' · ') || '无';
  }
  function sourceLabel(s) { return SOURCE_LABEL[s] || s || '5E'; }

  /* ============================================================
     各资料类型定义
     ============================================================ */
  const TYPES = {
    /* -------------------- 法术 -------------------- */
    spells: {
      title: '法术',
      desc: '收录玩家手册全部 361 条法术与 6 条扩展法术，支持按环阶、学派、职业、专注与仪式筛选。',
      icon: 'sparkles',
      filters(f) {
        const levelChip = (val, label) =>
          `<button class="chip" type="button" data-filter="level" data-value="${val}" aria-pressed="${f.level === String(val)}">${label}</button>`;
        const schools = [...new Set(D.spells.map((s) => s.school))];
        const clsIds = [...new Set(D.spells.flatMap((s) => s.classes))].sort((a, b) => D.classLabel(a).localeCompare(D.classLabel(b), 'zh'));
        return `
          <div class="cmp-filters">
            <span class="filter-label">环阶</span>
            ${levelChip('all', '全部')}
            ${levelChip('0', '戏法')}${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => levelChip(n, `${n}环`)).join('')}
          </div>
          <div class="cmp-filters">
            <span class="filter-label">筛选</span>
            <select class="select select-sm" data-filter-select="school" aria-label="学派" style="width:auto">
              <option value="all">全部学派</option>
              ${schools.map((s) => `<option value="${s}" ${f.school === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <select class="select select-sm" data-filter-select="cls" aria-label="职业" style="width:auto">
              <option value="all">全部职业</option>
              ${clsIds.map((c) => `<option value="${c}" ${f.cls === c ? 'selected' : ''}>${esc(D.classLabel(c))}</option>`).join('')}
            </select>
            <button class="chip" type="button" data-toggle="conc" aria-pressed="${f.conc}" title="只看需要专注的法术">专注</button>
            <button class="chip" type="button" data-toggle="ritual" aria-pressed="${f.ritual}" title="只看可作为仪式施放的法术">仪式</button>
            <button class="chip" type="button" data-reset aria-pressed="false">重置</button>
          </div>`;
      },
      list(f) {
        const needle = state.q.trim().toLowerCase();
        return D.spells.filter((s) => {
          if (f.level !== 'all' && s.level !== Number(f.level)) return false;
          if (f.school !== 'all' && s.school !== f.school) return false;
          if (f.cls !== 'all' && !s.classes.includes(f.cls)) return false;
          if (f.conc && !s.concentration) return false;
          if (f.ritual && !s.ritual) return false;
          if (!needle) return true;
          return `${s.name} ${s.nameEn} ${s.school} ${s.classes.map(D.classLabel).join(' ')}`.toLowerCase().includes(needle);
        });
      },
      card(s) {
        return `<a class="cmp-card${s.id === selectedId() ? ' is-active' : ''}" href="#/spells/${s.id}" data-id="${s.id}">
          <div class="cmp-card-top">
            <span class="cmp-card-name">${esc(s.name)}</span>
            <span class="cmp-card-mark">${s.level === 0 ? '戏法' : s.level + '环'}</span>
          </div>
          <div class="cmp-card-en">${esc(s.nameEn)}</div>
          <div class="cmp-card-meta">
            <span class="badge" data-tone="${schoolTone(s.school)}">${esc(s.school)}</span>
            <span>${esc(s.castingTime)}</span>
            ${s.concentration ? '<span class="dot"></span><span>专注</span>' : ''}
            ${s.ritual ? '<span class="dot"></span><span>仪式</span>' : ''}
          </div>
        </a>`;
      },
      detail(s) {
        const comps = s.components ? s.components.split(',').map((c) => c.trim()).filter(Boolean) : [];
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">法术 · ${s.level === 0 ? '戏法' : D.levelLabel(s.level)} ${esc(s.school)}</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(s.name)} <span class="cmp-title-en">${esc(s.nameEn)}</span></h2>
            <div class="cmp-badges">
              <span class="badge" data-tone="${schoolTone(s.school)}">${esc(s.school)}</span>
              <span class="badge" data-tone="accent">${s.level === 0 ? '戏法' : D.levelLabel(s.level)}</span>
              ${s.concentration ? '<span class="badge" data-tone="amber">需要专注</span>' : ''}
              ${s.ritual ? '<span class="badge" data-tone="violet">仪式</span>' : ''}
              <span class="badge">${esc(sourceLabel(s.source))}</span>
            </div>
          </div>
          <div class="cmp-detail-body">
            <dl class="cmp-stat-grid">
              <div class="cmp-stat"><dt>施法时间</dt><dd>${esc(s.castingTime)}</dd></div>
              <div class="cmp-stat"><dt>施法距离</dt><dd>${esc(s.range)}</dd></div>
              <div class="cmp-stat"><dt>法术成分</dt><dd>${esc(comps.join('、')) || '—'}${s.material ? `<span class="sub">${esc(s.material)}</span>` : ''}</dd></div>
              <div class="cmp-stat"><dt>持续时间</dt><dd>${esc(s.duration)}</dd></div>
            </dl>
            <div class="cmp-block">
              <h3>法术效果</h3>
              <div class="cmp-text">${paragraphs(s.description)}</div>
            </div>
            ${s.higherLevels ? `<div class="cmp-block"><h3>升环施法</h3><div class="cmp-callout"><b>升环施法</b> · ${esc(s.higherLevels)}</div></div>` : ''}
            ${s.classes.length ? `<div class="cmp-block">
              <h3>可用职业</h3>
              <div class="row row-wrap" style="gap:6px">
                ${s.classes.map((c) => `<a class="chip" href="#/classes/${c}">${icon('shield')}${esc(D.classLabel(c))}</a>`).join('')}
              </div>
            </div>` : ''}
          </div>`;
      },
    },

    /* -------------------- 种族 -------------------- */
    races: {
      title: '种族',
      desc: `收录 ${D.races.length} 个种族及其亚种/变体，按首发规则书标注来源（另注重印/收录），包含属性加值、体型、速度、语言、黑暗视觉与种族特性。`,
      icon: 'users',
      filters(f) {
        const counts = {};
        for (const r of D.races) if (r.source) counts[r.source] = (counts[r.source] || 0) + 1;
        const sources = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b, 'zh'));
        const chip = (val, label, n) =>
          `<button class="chip" type="button" data-filter="source" data-value="${esc(val)}" aria-pressed="${f.source === val}">${esc(label)}${n != null ? ` <span class="count">${n}</span>` : ''}</button>`;
        return `<div class="cmp-filters">
          <span class="filter-label">首发规则书</span>
          ${chip('all', '全部', D.races.length)}${sources.map((s) => chip(s, s, counts[s])).join('')}
        </div>`;
      },
      list(f) {
        const needle = state.q.trim().toLowerCase();
        return D.races.filter((r) => {
          if (f.source !== 'all' && r.source !== f.source) return false;
          if (!needle) return true;
          return `${r.name} ${r.nameEn} ${r.source} ${(r.sources || []).join(' ')} ${r.sourceNote || ''} ${r.variants.map((v) => v.name).join(' ')}`.toLowerCase().includes(needle);
        });
      },
      card(r) {
        return `<a class="cmp-card${r.id === selectedId() ? ' is-active' : ''}" href="#/races/${r.id}" data-id="${r.id}">
          <div class="cmp-card-top">
            <span class="cmp-card-name">${esc(r.name)}</span>
            ${r.variants.length ? `<span class="cmp-card-mark">${r.variants.length} 变体</span>` : ''}
          </div>
          <div class="cmp-card-en">${esc(r.nameEn)}</div>
          <div class="cmp-card-meta">
            <span>${esc(r.source || '5E')}</span><span class="dot"></span>
            <span>${esc(r.size)}</span><span class="dot"></span><span>速度 ${r.speed} 尺</span>
            ${r.darkvision ? `<span class="dot"></span><span>黑暗视觉 ${r.darkvision} 尺</span>` : ''}
          </div>
          ${r.description ? `<div class="cmp-card-snippet">${esc(r.description)}</div>` : ''}
        </a>`;
      },
      detail(r) {
        const extra = r.extra || {};
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">种族 · ${esc(r.source || '5E')}</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(r.name)} <span class="cmp-title-en">${esc(r.nameEn)}</span></h2>
            <div class="cmp-badges">
              <span class="badge" data-tone="accent">${esc(r.size)}</span>
              <span class="badge">速度 ${r.speed} 尺</span>
              ${r.darkvision ? `<span class="badge" data-tone="violet">黑暗视觉 ${r.darkvision} 尺</span>` : ''}
              ${extra.flySpeed ? `<span class="badge" data-tone="amber">飞行 ${extra.flySpeed} 尺</span>` : ''}
              ${extra.swimSpeed ? `<span class="badge" data-tone="amber">游泳 ${extra.swimSpeed} 尺</span>` : ''}
              ${extra.climbSpeed ? `<span class="badge" data-tone="amber">攀爬 ${extra.climbSpeed} 尺</span>` : ''}
              ${r.variants.length ? `<span class="badge">${r.variants.length} 个变体</span>` : ''}
            </div>
          </div>
          <div class="cmp-detail-body">
            <dl class="cmp-stat-grid">
              <div class="cmp-stat"><dt>属性加值</dt><dd>${esc(abilityText(r.abilityScores, r.abilityScoreChoice ? 2 : null, r.abilityScoreText))}</dd></div>
              <div class="cmp-stat"><dt>体型</dt><dd>${esc(r.size)}</dd></div>
              <div class="cmp-stat"><dt>速度</dt><dd>${r.speed} 尺</dd></div>
              <div class="cmp-stat"><dt>语言</dt><dd>${esc((r.languages || []).join('、') || '—')}${r.extraLanguages ? `<span class="sub">另选 ${r.extraLanguages} 门</span>` : ''}</dd></div>
              ${r.age ? `<div class="cmp-stat"><dt>年龄</dt><dd>${esc(r.age)}</dd></div>` : ''}
            </dl>
            ${r.source ? `<div class="cmp-block cmp-block--books"><h3>规则书来源</h3>
              <div class="src-books">
                <span class="src-book is-primary">${esc(r.source)}<em>首发</em></span>
                ${(r.sources || []).slice(1).map((b) => `<span class="src-book">${esc(b)}<em>收录</em></span>`).join('')}
              </div>
              ${r.sourceNote ? `<p class="cmp-text" style="margin-top:8px">${esc(r.sourceNote)}</p>` : ''}
            </div>` : ''}
            ${r.description ? `<div class="cmp-block"><h3>种族概述</h3><div class="cmp-text"><p>${esc(r.description)}</p></div></div>` : ''}
            ${r.traits.length ? `<div class="cmp-block"><h3>种族特性</h3><div class="trait-list">
              ${r.traits.map((t) => `<div class="trait"><div class="trait-name">${esc(t.name)}</div><div class="trait-desc">${esc(t.description)}</div></div>`).join('')}
            </div></div>` : ''}
            ${r.variants.length ? `<div class="cmp-block"><h3>亚种与变体</h3><div class="variant-list">
              ${r.variants.map((v) => `<div class="variant">
                <div class="variant-head">
                  <span class="n">${esc(v.name)}</span>${v.nameEn ? `<span class="e">${esc(v.nameEn)}</span>` : ''}
                  <span class="badge" data-tone="accent" style="margin-left:auto">${esc(abilityText(v.abilityScores, null, v.abilityScoreText))}${v.replaceAbility ? '（取代默认加值）' : ''}</span>
                </div>
                ${v.description ? `<div class="variant-desc">${esc(v.description)}</div>` : ''}
                ${v.traits.length ? `<div class="trait-list">${v.traits.map((t) => `<div class="trait"><div class="trait-name">${esc(t.name)}</div><div class="trait-desc">${esc(t.description)}</div></div>`).join('')}</div>` : ''}
              </div>`).join('')}
            </div></div>` : ''}
          </div>`;
      },
    },

    /* -------------------- 职业 -------------------- */
    classes: {
      title: '职业与子职业',
      desc: '14 个职业、75 个子职业的完整成长表：生命骰、豁免、熟练、职业特性时间线、施法能力与子职业特性。',
      icon: 'shield',
      filters() { return ''; },
      list() {
        const needle = state.q.trim().toLowerCase();
        return D.classes.filter((c) => !needle || `${c.name} ${c.nameEn} ${c.primaryAbility}`.toLowerCase().includes(needle));
      },
      card(c) {
        return `<a class="cmp-card${c.id === selectedId() ? ' is-active' : ''}" href="#/classes/${c.id}" data-id="${c.id}">
          <div class="row" style="gap:10px;align-items:flex-start">
            <span class="cmp-card-icon">${icon('shield')}</span>
            <span class="grow" style="min-width:0">
              <div class="cmp-card-top"><span class="cmp-card-name">${esc(c.name)}</span><span class="cmp-card-mark">d${c.hitDie}</span></div>
              <div class="cmp-card-en">${esc(c.nameEn)}</div>
              <div class="cmp-card-meta">
                <span>${esc(c.primaryAbility || '—')}</span><span class="dot"></span>
                <span>${c.subclasses.length} 个子职业</span>
                ${c.spellcasting ? '<span class="dot"></span><span>施法</span>' : ''}
              </div>
            </span>
          </div>
        </a>`;
      },
      detail(c) {
        // 子职业详情
        if (state.sub) {
          const sc = c.subclasses.find((x) => x.id === state.sub);
          if (sc) return subclassDetail(c, sc);
        }
        const castLabel = { full: '完整施法者', half: '半施法者', halfUp: '半施法者（向上取整）', pact: '契约施法者' };
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">职业 · ${esc(c.nameEn)}</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(c.name)} <span class="cmp-title-en">${esc(c.nameEn)}</span></h2>
            <div class="cmp-badges">
              <span class="badge" data-tone="accent">生命骰 d${c.hitDie}</span>
              <span class="badge">${esc(c.primaryAbility || '—')}</span>
              ${c.spellcasting ? `<span class="badge" data-tone="violet">${esc(castLabel[c.spellcasting.type] || '施法')} · ${esc(c.spellcasting.ability)}</span>` : '<span class="badge">非施法职业</span>'}
              <span class="badge">${c.subclasses.length} 个子职业</span>
            </div>
          </div>
          <div class="cmp-detail-body">
            ${c.description ? `<div class="cmp-block"><h3>职业概述</h3><div class="cmp-text"><p>${esc(c.description)}</p></div></div>` : ''}
            <dl class="cmp-stat-grid">
              <div class="cmp-stat"><dt>生命骰</dt><dd>d${c.hitDie}</dd></div>
              <div class="cmp-stat"><dt>主属性</dt><dd>${esc(c.primaryAbility || '—')}</dd></div>
              <div class="cmp-stat"><dt>豁免熟练</dt><dd>${esc(c.savingThrows.join('、') || '—')}</dd></div>
              <div class="cmp-stat"><dt>技能熟练</dt><dd>从下列选 ${c.skillCount} 项<span class="sub">${esc(c.skillChoices.join('、'))}</span></dd></div>
              <div class="cmp-stat"><dt>护甲熟练</dt><dd>${esc(c.armorProficiencies.join('、') || '无')}</dd></div>
              <div class="cmp-stat"><dt>武器熟练</dt><dd>${esc(c.weaponProficiencies.join('、') || '无')}</dd></div>
            </dl>
            ${c.features.length ? `<div class="cmp-block"><h3>职业特性</h3>
              <div class="timeline">${c.features.map((f) => featureItem(f)).join('')}</div>
            </div>` : ''}
            ${c.subclasses.length ? `<div class="cmp-block"><h3>子职业</h3>
              <div class="sub-grid">${c.subclasses.map((sc) => `
                <a class="sub-card" href="#/classes/${c.id}/${sc.id}">
                  <span class="n">${esc(sc.name)}${icon('arrow-up-right')}</span>
                  <span class="e">${esc(sc.nameEn || '')}</span>
                  <span class="d">${esc(sc.description || '')}</span>
                </a>`).join('')}
              </div>
            </div>` : ''}
          </div>`;
      },
      emptyHint: '选择一个职业查看完整成长表',
    },

    /* -------------------- 专长 -------------------- */
    feats: {
      title: '专长',
      desc: '收录 72 项专长的前置条件、效果描述与关键增益。',
      icon: 'star',
      filters() { return ''; },
      list() {
        const needle = state.q.trim().toLowerCase();
        return D.feats.filter((f) => !needle || `${f.name} ${f.description} ${(f.benefits || []).join(' ')}`.toLowerCase().includes(needle));
      },
      card(f) {
        return `<a class="cmp-card${f.id === selectedId() ? ' is-active' : ''}" href="#/feats/${f.id}" data-id="${f.id}">
          <div class="cmp-card-top"><span class="cmp-card-name">${esc(f.name)}</span></div>
          <div class="cmp-card-meta">
            ${f.prerequisite ? `<span class="badge" data-tone="amber">前置：${esc(String(f.prerequisite))}</span>` : '<span class="badge">无前置</span>'}
          </div>
          ${f.description ? `<div class="cmp-card-snippet">${esc(f.description)}</div>` : ''}
        </a>`;
      },
      detail(f) {
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">专长 · Feat</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(f.name)}</h2>
            <div class="cmp-badges">
              ${f.prerequisite ? `<span class="badge" data-tone="amber">前置条件：${esc(String(f.prerequisite))}</span>` : '<span class="badge">无前置条件</span>'}
            </div>
          </div>
          <div class="cmp-detail-body">
            ${f.description ? `<div class="cmp-block"><h3>专长描述</h3><div class="cmp-text"><p>${esc(f.description)}</p></div></div>` : ''}
            ${(f.benefits || []).length ? `<div class="cmp-block"><h3>获得增益</h3><div class="trait-list">
              ${f.benefits.map((b) => `<div class="trait"><div class="trait-desc" style="margin-top:0">${esc(b)}</div></div>`).join('')}
            </div></div>` : ''}
          </div>`;
      },
    },

    /* -------------------- 背景 -------------------- */
    backgrounds: {
      title: '背景',
      desc: '收录 39 个背景：技能熟练、工具、语言、起始装备与背景特性。',
      icon: 'scroll',
      filters() { return ''; },
      list() {
        const needle = state.q.trim().toLowerCase();
        return D.backgrounds.filter((b) => !needle || `${b.name} ${b.description} ${(b.skills || []).join(' ')}`.toLowerCase().includes(needle));
      },
      card(b) {
        return `<a class="cmp-card${b.id === selectedId() ? ' is-active' : ''}" href="#/backgrounds/${b.id}" data-id="${b.id}">
          <div class="cmp-card-top"><span class="cmp-card-name">${esc(b.name)}</span></div>
          <div class="cmp-card-meta"><span>技能：${esc((b.skills || []).join('、') || '—')}</span></div>
          ${b.description ? `<div class="cmp-card-snippet">${esc(b.description)}</div>` : ''}
        </a>`;
      },
      detail(b) {
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">背景 · Background</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(b.name)}</h2>
            <div class="cmp-badges">
              ${(b.skills || []).map((s) => `<span class="badge" data-tone="accent">${esc(s)}</span>`).join('')}
              ${b.feature ? `<span class="badge" data-tone="violet">特性：${esc(b.feature)}</span>` : ''}
            </div>
          </div>
          <div class="cmp-detail-body">
            ${b.description ? `<div class="cmp-block"><h3>背景描述</h3><div class="cmp-text"><p>${esc(b.description)}</p></div></div>` : ''}
            <dl class="cmp-stat-grid">
              <div class="cmp-stat"><dt>技能熟练</dt><dd>${esc((b.skills || []).join('、') || '—')}</dd></div>
              <div class="cmp-stat"><dt>工具熟练</dt><dd>${esc((b.tools || []).join('、') || '—')}</dd></div>
              <div class="cmp-stat"><dt>语言</dt><dd>${b.languages ? `任选 ${b.languages} 门` : '—'}</dd></div>
              <div class="cmp-stat"><dt>背景特性</dt><dd>${esc(b.feature || '—')}</dd></div>
            </dl>
            ${(b.equipment || []).length ? `<div class="cmp-block"><h3>起始装备</h3><div class="trait"><div class="trait-desc" style="margin-top:0">${esc(b.equipment.join('、'))}</div></div></div>` : ''}
          </div>`;
      },
    },

    /* -------------------- 装备 -------------------- */
    equipment: {
      title: '装备',
      desc: `${D.equipment.weapons.length} 件武器（含徒手打击与魔法武器）与 ${D.equipment.armor.length} 种护甲的数据速查：伤害、属性、射程、AC 计算与价格。`,
      icon: 'package',
      filters(f) {
        const catLabel = { all: '全部', simple: '简易', martial: '军用', magic: '魔法', unarmed: '徒手' };
        const armorTypes = ['全部', '轻甲', '中甲', '重甲', '盾牌'];
        return `
          <div class="cmp-filters">
            <div class="seg" role="group" aria-label="装备类别">
              <button type="button" data-kind="weapons" aria-pressed="${f.kind === 'weapons'}">武器</button>
              <button type="button" data-kind="armor" aria-pressed="${f.kind === 'armor'}">护甲</button>
            </div>
            ${f.kind === 'weapons'
              ? ['all', 'simple', 'martial', 'magic', 'unarmed'].map((c) => `<button class="chip" type="button" data-filter="cat" data-value="${c}" aria-pressed="${f.cat === c}">${catLabel[c]}</button>`).join('')
              : armorTypes.map((t) => `<button class="chip" type="button" data-filter="cat" data-value="${t}" aria-pressed="${f.cat === t}">${t}</button>`).join('')}
          </div>`;
      },
      list(f) {
        const needle = state.q.trim().toLowerCase();
        if (f.kind === 'armor') {
          return D.equipment.armor.filter((a) => (f.cat === 'all' || a.type === f.cat) && (!needle || `${a.name} ${a.nameEn || ''}`.toLowerCase().includes(needle)));
        }
        return D.equipment.weapons.filter((w) => (f.cat === 'all' || w.category === f.cat) && (!needle || `${w.name} ${w.nameEn}`.toLowerCase().includes(needle)));
      },
      card(w) {
        const isArmor = state.filters.equipment.kind === 'armor';
        return `<a class="cmp-card${w.id === selectedId() ? ' is-active' : ''}" href="#/equipment/${w.id}" data-id="${w.id}">
          <div class="cmp-card-top">
            <span class="cmp-card-name">${esc(w.name)}</span>
            <span class="cmp-card-mark">${isArmor ? 'AC ' + w.baseAC : esc(w.damage)}</span>
          </div>
          <div class="cmp-card-en">${esc(w.nameEn || '')}</div>
          <div class="cmp-card-meta">
            ${isArmor
              ? `<span>${esc(w.type)}</span>${w.stealthDisadvantage ? '<span class="dot"></span><span>隐匿劣势</span>' : ''}`
              : `<span class="badge" data-tone="${w.category === 'magic' ? 'violet' : (w.category === 'unarmed' ? 'ok' : 'accent')}">${{ simple: '简易', martial: '军用', magic: '魔法', unarmed: '徒手' }[w.category] || ''}</span><span>${esc(w.damageType)}</span>${w.range ? `<span class="dot"></span><span>${w.range.normal}/${w.range.long} 尺</span>` : ''}`}
          </div>
        </a>`;
      },
      detail(w) {
        const isArmor = state.filters.equipment.kind === 'armor';
        if (isArmor) {
          return `
            <div class="cmp-detail-head">
              <div class="row between">
                <span class="eyebrow">护甲 · ${esc(w.type)}</span>
                <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
              </div>
              <h2 class="cmp-title">${esc(w.name)}</h2>
              <div class="cmp-badges">
                <span class="badge" data-tone="accent">${esc(w.type)}</span>
                <span class="badge">基础 AC ${w.baseAC}</span>
                ${w.stealthDisadvantage ? '<span class="badge" data-tone="amber">隐匿检定劣势</span>' : ''}
              </div>
            </div>
            <div class="cmp-detail-body">
              <dl class="cmp-stat-grid">
                <div class="cmp-stat"><dt>护甲类型</dt><dd>${esc(w.type)}</dd></div>
                <div class="cmp-stat"><dt>基础 AC</dt><dd>${w.baseAC}</dd></div>
                <div class="cmp-stat"><dt>敏捷加值</dt><dd>${w.addDex ? '计入' : '不计入'}</dd></div>
                <div class="cmp-stat"><dt>敏捷上限</dt><dd>${w.maxDex == null ? '无上限' : '+' + w.maxDex}</dd></div>
              </dl>
              <div class="cmp-block"><h3>AC 计算</h3><div class="cmp-callout">
                ${w.type === '盾牌' ? `持握盾牌时 AC <b>+${w.baseAC}</b>（可与其他护甲叠加）。`
                  : `AC = ${w.baseAC}${w.addDex ? (w.maxDex == null ? ' + 敏捷调整值' : ` + 敏捷调整值（至多 +${w.maxDex}）`) : ''}`}
              </div></div>
            </div>`;
        }
        const unarmedSources = w.category === 'unarmed' ? ((D.unarmed && D.unarmed.sources) || []) : [];
        const srcHref = (s) => s.kind === 'class' ? `#/classes/${s.owner}`
          : s.kind === 'feat' ? `#/feats/${s.owner}`
          : s.kind === 'variant' ? `#/races/${s.ownerRace || s.owner}`
          : `#/races/${s.owner}`;
        return `
          <div class="cmp-detail-head">
            <div class="row between">
              <span class="eyebrow">武器 · ${{ simple: '简易', martial: '军用', magic: '魔法', unarmed: '徒手打击' }[w.category] || ''}${w.type === 'ranged' ? '远程' : '近战'}</span>
              <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
            </div>
            <h2 class="cmp-title">${esc(w.name)} <span class="cmp-title-en">${esc(w.nameEn)}</span></h2>
            <div class="cmp-badges">
              <span class="badge" data-tone="${w.category === 'magic' ? 'violet' : (w.category === 'unarmed' ? 'ok' : 'accent')}">${{ simple: '简易武器', martial: '军用武器', magic: '魔法武器', unarmed: '徒手打击' }[w.category] || ''}</span>
              <span class="badge">${w.type === 'ranged' ? '远程' : '近战'}</span>
              ${w.rarity ? `<span class="badge" data-tone="amber">${esc(w.rarity)}</span>` : ''}
              ${w.bonus ? `<span class="badge" data-tone="violet">+${w.bonus}</span>` : ''}
            </div>
          </div>
          <div class="cmp-detail-body">
            <dl class="cmp-stat-grid">
              <div class="cmp-stat"><dt>伤害</dt><dd>${esc(w.damage)}${w.bonus ? `<span class="sub">含 +${w.bonus} 加值</span>` : ''}${w.category === 'unarmed' ? '<span class="sub">+ 力量调整值</span>' : ''}</dd></div>
              <div class="cmp-stat"><dt>伤害类型</dt><dd>${esc(w.damageType || '—')}</dd></div>
              <div class="cmp-stat"><dt>射程</dt><dd>${w.range ? `${w.range.normal}/${w.range.long} 尺` : '—'}</dd></div>
              <div class="cmp-stat"><dt>价格</dt><dd>${esc(w.cost || '—')}</dd></div>
              <div class="cmp-stat"><dt>重量</dt><dd>${esc(w.weight || '—')}</dd></div>
            </dl>
            ${(w.properties || []).length ? `<div class="cmp-block"><h3>武器属性</h3><div class="row row-wrap" style="gap:6px">${w.properties.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div></div>` : ''}
            ${w.ruleNote ? `<div class="cmp-block"><h3>规则说明</h3><div class="cmp-callout">${esc(w.ruleNote)}</div></div>` : ''}
            ${w.description ? `<div class="cmp-block"><h3>描述</h3><div class="cmp-text"><p>${esc(w.description)}</p></div></div>` : ''}
            ${unarmedSources.length ? `<div class="cmp-block"><h3>可增强徒手打击的特性（${unarmedSources.length}）</h3><div class="trait-list">${unarmedSources.map((s) => {
              const dice = s.levels ? Object.entries(s.levels).map(([lv, d]) => `${lv}级 ${d}`).join(' / ') : s.damage;
              return `<a class="trait" href="${srcHref(s)}" style="text-decoration:none">
                <div class="trait-name">${esc(s.label)}<span class="en">${esc(s.ownerName)}</span></div>
                <div class="trait-desc">${dice ? `${esc(dice)}${s.damageType ? ' ' + esc(s.damageType) : ''}` : (s.damageType ? esc(s.damageType) + '伤害' : '')}${s.ability === 'constitution' ? ' · 体质调整值' : (s.ability === 'dexOrStr' ? ' · 可用敏捷' : '')}${s.requireNote ? ' · ' + esc(s.requireNote) : ''}${s.note ? ' · ' + esc(s.note) : ''}</div>
              </a>`;
            }).join('')}</div></div>` : ''}
          </div>`;
      },
    },
  };

  function featureItem(f) {
    return `<div class="tl-item">
      <span class="tl-lv">${f.level}级</span>
      <div class="tl-body">
        <div class="tl-name">${esc(f.name)}${f.nameEn ? `<span class="en">${esc(f.nameEn)}</span>` : ''}</div>
        ${f.description ? `<div class="tl-desc">${esc(f.description)}</div>` : ''}
      </div>
    </div>`;
  }

  function subclassDetail(c, sc) {
    return `
      <div class="cmp-detail-head">
        <div class="row between">
          <span class="eyebrow">子职业 · ${esc(c.name)}</span>
          <button class="icon-btn icon-btn--sm" type="button" data-copy-link title="复制链接">${icon('copy')}</button>
        </div>
        <h2 class="cmp-title">${esc(sc.name)} <span class="cmp-title-en">${esc(sc.nameEn || '')}</span></h2>
        <div class="cmp-badges">
          <span class="badge" data-tone="accent">${esc(c.name)} 子职业</span>
          <span class="badge">${sc.level}级解锁</span>
          <span class="badge">${sc.features.length} 项特性</span>
        </div>
      </div>
      <div class="cmp-detail-body">
        <a class="btn btn-ghost btn-sm" href="#/classes/${c.id}" style="align-self:flex-start">${icon('arrow-left')} 返回${esc(c.name)}</a>
        ${sc.description ? `<div class="cmp-block"><h3>子职业概述</h3><div class="cmp-text"><p>${esc(sc.description)}</p></div></div>` : ''}
        ${sc.features.length ? `<div class="cmp-block"><h3>子职业特性</h3><div class="timeline">${sc.features.map((f) => featureItem(f)).join('')}</div></div>` : ''}
      </div>`;
  }

  /* ============================================================
     路由与渲染
     ============================================================ */
  const view = () => document.getElementById('cmp-view');

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [type, id, sub] = raw.split('/').map((p) => decodeURIComponent(p || ''));
    return { type: TYPES[type] ? type : 'spells', id: id || null, sub: sub || null };
  }

  function selectedId() {
    if (state.id) return state.id;
    if (isNarrow()) return null;
    const list = currentList();
    return list.length ? list[0].id : null;
  }

  function currentList() {
    const t = TYPES[state.type];
    return t.list(state.filters[state.type]);
  }

  function renderHeader() {
    const t = TYPES[state.type];
    const total = { spells: D.spells.length, races: D.races.length, classes: D.classes.length, feats: D.feats.length, backgrounds: D.backgrounds.length, equipment: D.equipment.weapons.length + D.equipment.armor.length }[state.type];
    return `
      <header class="tb-page-head cmp-head">
        <span class="eyebrow">资料库 · Compendium</span>
        <h1 class="tb-page-title"><span class="tb-page-icon">${icon(t.icon)}</span>${esc(t.title)}</h1>
        <p class="tb-page-desc">${esc(t.desc)}</p>
      </header>`;
  }

  function renderPage() {
    const t = TYPES[state.type];
    TB.shell.setActive(state.type);
    document.title = `${t.title} · 资料库 | 阿正的赛博工具箱`;
    const f = state.filters[state.type];
    view().innerHTML = `
      ${renderHeader()}
      <div class="cmp-toolbar">
        <div class="cmp-toolbar-row">
          <div class="search-box" id="cmpSearchBox">
            ${icon('search')}
            <input class="input" id="cmp-search" type="search" placeholder="搜索${esc(t.title)}…（按 / 聚焦）" value="${esc(state.q)}" autocomplete="off" aria-label="搜索${esc(t.title)}">
            <button class="search-clear" type="button" id="cmp-clear" aria-label="清空搜索">${icon('x')}</button>
          </div>
          <div class="cmp-result-line" id="cmp-count"></div>
        </div>
        ${t.filters(f)}
      </div>
      <div class="cmp-split" id="cmp-split">
        <div class="cmp-list-pane">
          <div class="cmp-count" id="cmp-count-top"></div>
          <div class="cmp-list" id="cmp-list"></div>
        </div>
        <div class="cmp-detail-pane">
          <button class="btn btn-ghost btn-sm cmp-back" type="button" id="cmp-back">${icon('arrow-left')} 返回列表</button>
          <div id="cmp-detail"></div>
        </div>
      </div>`;
    syncSearchBox();
    refreshList();
  }

  function syncSearchBox() {
    const box = $('#cmpSearchBox');
    if (box) box.classList.toggle('has-value', !!state.q);
  }

  function refreshList() {
    const t = TYPES[state.type];
    const list = currentList();
    const listEl = $('#cmp-list');
    if (!listEl) return;
    const total = t.list(state.filters[state.type]).length;

    $('#cmp-count').innerHTML = `共 <b>${D[state.type] ? (state.type === 'equipment' ? D.equipment.weapons.length + D.equipment.armor.length : D[state.type].length) : total}</b> 条 · 当前显示 <b>${list.length}</b> 条`;
    $('#cmp-count-top').innerHTML = `<span>${list.length} 条结果</span>${state.q || hasActiveFilter() ? '<button type="button" class="btn btn-ghost btn-sm" data-reset-all style="height:24px">清除筛选</button>' : ''}`;

    if (!list.length) {
      listEl.innerHTML = `<div class="empty">${icon('search')}<h3>没有匹配的结果</h3><p>换个关键词试试，或清除当前的筛选条件。</p><button class="btn btn-sm" type="button" data-reset-all>清除筛选</button></div>`;
    } else {
      listEl.innerHTML = list.map((it) => t.card(it)).join('');
    }
    syncDetail(list);
  }

  function hasActiveFilter() {
    const f = state.filters[state.type];
    return Object.values(f).some((v) => v !== 'all' && v !== false && v !== 'weapons');
  }

  function syncDetail(list) {
    const t = TYPES[state.type];
    const split = $('#cmp-split');
    const detailEl = $('#cmp-detail');
    if (!split || !detailEl) return;
    const items = list || currentList();
    const sid = selectedId();
    const item = items.find((x) => x.id === sid);
    split.classList.toggle('has-detail', !!item);
    document.body.classList.toggle('cmp-detail-open', !!item && isNarrow());
    if (item) {
      detailEl.innerHTML = `<article class="cmp-detail">${t.detail(item)}</article>`;
      TB.shell.setActive(state.type);
    } else {
      detailEl.innerHTML = `<div class="cmp-detail"><div class="empty">${icon(t.icon || 'book')}<h3>${esc(t.emptyHint || '选择一项查看详情')}</h3><p>从左侧列表中点击任意条目，这里会展示完整资料。</p></div></div>`;
    }
    // 同步卡片高亮
    document.querySelectorAll('#cmp-list .cmp-card').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.id === sid);
    });
  }

  function onRoute() {
    const r = parseHash();
    const typeChanged = r.type !== state.type;
    state.type = r.type;
    state.id = r.id;
    state.sub = r.sub;
    if (typeChanged) {
      state.q = '';
      const t = TYPES[state.type];
      view().innerHTML = '';
      renderPage();
    } else {
      syncDetail();
    }
  }

  /* ============================================================
     事件绑定（委托）
     ============================================================ */
  let searchTimer = null;

  view().addEventListener('input', (e) => {
    if (e.target.id === 'cmp-search') {
      const val = e.target.value;
      state.q = val;
      syncSearchBox();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.id = null;
        state.sub = null;
        if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
        refreshList();
      }, 90);
    }
  });

  view().addEventListener('change', (e) => {
    const sel = e.target.closest('[data-filter-select]');
    if (sel) {
      state.filters[state.type][sel.dataset.filterSelect] = sel.value;
      state.id = null; state.sub = null;
      if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
      refreshList();
    }
  });

  view().addEventListener('click', (e) => {
    const f = state.filters[state.type];
    const chip = e.target.closest('[data-filter]');
    if (chip) {
      f[chip.dataset.filter] = chip.dataset.value;
      state.id = null; state.sub = null;
      if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
      // 更新 chip 状态并刷新列表
      view().querySelectorAll(`[data-filter="${chip.dataset.filter}"]`).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.value === chip.dataset.value)));
      refreshList();
      return;
    }
    const toggle = e.target.closest('[data-toggle]');
    if (toggle) {
      const k = toggle.dataset.toggle;
      f[k] = !f[k];
      toggle.setAttribute('aria-pressed', String(f[k]));
      state.id = null; state.sub = null;
      refreshList();
      return;
    }
    const kind = e.target.closest('[data-kind]');
    if (kind) {
      f.kind = kind.dataset.kind;
      f.cat = 'all';
      state.id = null; state.sub = null;
      if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
      renderPage();
      return;
    }
    if (e.target.closest('[data-reset]')) {
      state.filters[state.type] = resetFilters(state.type);
      renderPage();
      return;
    }
    if (e.target.closest('[data-reset-all]')) {
      state.filters[state.type] = resetFilters(state.type);
      state.q = '';
      state.id = null; state.sub = null;
      if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
      renderPage();
      return;
    }
    if (e.target.closest('#cmp-clear')) {
      state.q = '';
      state.id = null; state.sub = null;
      if (parseHash().id) history.replaceState(null, '', `#/${state.type}`);
      renderPage();
      return;
    }
    if (e.target.closest('#cmp-back')) {
      history.pushState(null, '', `#/${state.type}`);
      state.id = null; state.sub = null;
      if (isNarrow()) {
        // 窄屏返回列表：无需重绘整页，只切换显示
        syncDetail();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        syncDetail();
      }
      return;
    }
    if (e.target.closest('[data-copy-link]')) {
      TB.ui.copy(location.href);
      return;
    }
  });

  function resetFilters(type) {
    return {
      spells: { level: 'all', school: 'all', cls: 'all', conc: false, ritual: false },
      races: { source: 'all' },
      feats: {},
      backgrounds: {},
      classes: {},
      equipment: { kind: 'weapons', cat: 'all' },
    }[type];
  }

  /* 快捷键：/ 聚焦搜索 */
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      const input = $('#cmp-search');
      if (input) { e.preventDefault(); input.focus(); input.select(); }
    }
    if (e.key === 'Escape') {
      const input = $('#cmp-search');
      if (input && document.activeElement === input && state.q) {
        state.q = '';
        input.value = '';
        syncSearchBox();
        refreshList();
      }
    }
  });

  window.addEventListener('hashchange', onRoute);

  /* 启动 */
  function boot() {
    // 按 hash 初始化 type 后再渲染
    const r = parseHash();
    state.type = r.type;
    state.id = r.id;
    state.sub = r.sub;
    renderPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
