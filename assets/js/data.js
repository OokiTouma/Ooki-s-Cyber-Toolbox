/* ============================================================
   数据访问层：统一索引与全局搜索
   依赖：data/*.js（window.TB_DATA）
   ============================================================ */
(function () {
  'use strict';
  const TB = (window.TB = window.TB || {});
  const D = (window.TB_DATA = window.TB_DATA || {});
  const base = TB.url ? TB.url.bind(TB) : (p) => p;

  const list = {
    spells: D.spells || [],
    races: D.races || [],
    classes: D.classes || [],
    feats: D.feats || [],
    backgrounds: D.backgrounds || [],
  };
  const armor = (D.equipment && D.equipment.armor) || [];
  const weapons = (D.equipment && D.equipment.weapons) || [];
  const equipment = [...weapons, ...armor].length ? { armor, weapons } : { armor: [], weapons: [] };

  const index = {};
  for (const key of Object.keys(list)) {
    index[key] = new Map(list[key].map((x) => [x.id, x]));
  }

  const LEVEL_CN = ['戏法', '一环', '二环', '三环', '四环', '五环', '六环', '七环', '八环', '九环'];
  const SCHOOL_TONE = { 防护: 'accent', 咒法: 'violet', 预言: 'amber', 惑控: 'violet', 塑能: 'danger', 幻术: 'accent', 死灵: 'violet', 变化: 'ok' };

  const classLabel = (id) => (index.classes.get(id) ? index.classes.get(id).name : id);
  const classLabels = (ids) => (ids || []).map(classLabel);

  function flattenSearch(list, q, max) {
    const out = [];
    const needle = q.toLowerCase();
    for (const it of list) {
      const hay = `${it.name || ''} ${it.nameEn || ''}`.toLowerCase();
      if (hay.includes(needle)) out.push(it);
      if (out.length >= max) break;
    }
    return out;
  }

  function search(q, limit = 24) {
    if (!q) return [];
    const per = 6;
    const res = [];
    const push = (group, icon, href, title, sub) => res.push({ group, icon, href, title, sub });

    flattenSearch(list.spells, q, per).forEach((s) =>
      push('法术', 'sparkles', base(`compendium/#/spells/${s.id}`), s.name, `${s.nameEn || ''} · ${LEVEL_CN[s.level]} · ${s.school}`));
    flattenSearch(list.races, q, per).forEach((r) =>
      push('种族', 'users', base(`compendium/#/races/${r.id}`), r.name, `${r.nameEn || ''} · ${r.source || '5E'}`));
    flattenSearch(list.classes, q, per).forEach((c) =>
      push('职业', 'shield', base(`compendium/#/classes/${c.id}`), c.name, `${c.nameEn || ''} · 生命骰 d${c.hitDie}`));
    // 子职业也参与搜索
    for (const c of list.classes) {
      for (const sc of c.subclasses || []) {
        if (`${sc.name} ${sc.nameEn}`.toLowerCase().includes(q.toLowerCase())) {
          push('子职业', 'shield', base(`compendium/#/classes/${c.id}/${sc.id}`), sc.name, `${c.name} · ${sc.nameEn || ''}`);
        }
      }
      if (res.length > limit + 12) break;
    }
    flattenSearch(list.feats, q, per).forEach((f) =>
      push('专长', 'star', base(`compendium/#/feats/${f.id}`), f.name, f.prerequisite || '专长'));
    flattenSearch(list.backgrounds, q, per).forEach((b) =>
      push('背景', 'scroll', base(`compendium/#/backgrounds/${b.id}`), b.name, '背景'));
    flattenSearch(equipment.weapons, q, per).forEach((w) =>
      push('武器', 'sword', base(`compendium/#/equipment/${w.id}`), w.name, `${w.damage} ${w.damageType}`));
    flattenSearch(equipment.armor, q, per).forEach((a) =>
      push('护甲', 'shield', base(`compendium/#/equipment/${a.id}`), a.name, `${a.type} · AC ${a.baseAC}`));

    return res.slice(0, limit);
  }

  TB.data = {
    spells: list.spells,
    races: list.races,
    classes: list.classes,
    feats: list.feats,
    backgrounds: list.backgrounds,
    monsters: D.monsters || [],
    encounters: D.encounters || [],
    unarmed: D.unarmed || { base: {}, sources: [] },
    naturalArmor: D.naturalArmor || { base: {}, sources: [] },
    equipment,
    progression: D.progression || {},
    languages: D.languages || [],
    index,
    LEVEL_CN,
    SCHOOL_TONE,
    classLabel,
    classLabels,
    levelLabel: (n) => LEVEL_CN[n] || `${n}环`,
    search,
  };
})();
