/* ============================================================
   角色卡生成器（v3）
   - 分步填写 → 实时角色卡预览 → 打印 / PDF / JSON 导入导出
   - 数据来源：data/*.js（统一数据层）
   ============================================================ */
(function () {
  'use strict';
  const TB = window.TB;
  const D = TB.data;
  const P = D.progression;
  const esc = TB.escape;
  const icon = TB.icon;
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  const ABILITIES = P.abilities;
  const SKILLS = P.skills;
  const ALIGNS = P.alignments;
  const AB_NAME = Object.fromEntries(ABILITIES.map((a) => [a.id, a.name]));
  const AB_BY_NAME = Object.fromEntries(ABILITIES.map((a) => [a.name, a.id]));
  const ALIGN_NAME = Object.fromEntries(ALIGNS.map((a) => [a.id, a.name]));
  const SAVE_KEYS = 'tb.char.saves';
  const DRAFT_KEY = 'tb.char.draft';
  const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
  const POINT_BUY = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
  const ASI_LEVELS = { fighter: [4, 6, 8, 12, 14, 16, 19], rogue: [4, 8, 10, 12, 16, 19] };
  const DEFAULT_ASI = [4, 8, 12, 16, 19];
  const CAST_LABEL = { full: '完整施法者', half: '半施法者', halfUp: '半施法者', pact: '契约施法者' };

  const mod = (score) => Math.floor((score - 10) / 2);
  const fmtMod = (m) => (m >= 0 ? `+${m}` : `${m}`);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

  /* ============================================================
     角色状态
     ============================================================ */
  function blank() {
    return {
      name: '', player: '', alignment: 'tn', level: 1, xp: 0,
      gender: '', age: '', height: '', weight: '', faith: '', appearance: '',
      race: 'human', variant: '', flex: {},
      classes: [{ id: 'fighter', level: 1, subclass: '' }],
      background: 'soldier',
      abilityMode: 'standard',
      base: { strength: 15, dexterity: 14, constitution: 13, intelligence: 12, wisdom: 10, charisma: 8 },
      rollSets: null,       // 掷骰模式：5 组候选 { scores, total, modSum }
      rollPick: -1,         // 选中的组下标
      rollMap: {},          // { 属性id: 该组中的数值下标 }
      asi: {},
      skills: [], expertise: [],
      hpOverride: null, hpCurrent: null, hpTemp: 0,
      armor: '', shield: false, acOverride: null,
      warforgedArmorMode: 'darkwood', tortleShell: false, beasthideShift: false,
      _partyId: null,
      attacks: [],
      spells: [],
      feats: [],
      equipment: [],
      money: { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 },
      personality: '', ideals: '', bonds: '', flaws: '', backstory: '',
      choices: {},          // 可选特性选择：{ key: [值] }
      _saveId: null,
    };
  }
  function loadDraft() {
    const d = TB.store.get(DRAFT_KEY, null);
    if (!d || !d.ch) return null;
    return { ...blank(), ...d.ch };
  }

  let ch = loadDraft() || blank();
  let step = 0;

  const STEPS = [
    { id: 'identity', name: '身份', icon: 'edit' },
    { id: 'race', name: '种族', icon: 'users' },
    { id: 'class', name: '职业', icon: 'shield' },
    { id: 'abilities', name: '属性', icon: 'bolt' },
    { id: 'skills', name: '技能', icon: 'target' },
    { id: 'combat', name: '战斗', icon: 'heart' },
    { id: 'spells', name: '施法', icon: 'sparkles' },
    { id: 'equipment', name: '装备', icon: 'package' },
    { id: 'story', name: '故事', icon: 'book' },
  ];

  /* ============================================================
     派生规则
     ============================================================ */
  const raceObj = () => D.index.races.get(ch.race) || D.races[0];
  const variantObj = () => (raceObj().variants || []).find((v) => v.id === ch.variant) || null;
  const classData = (id) => D.index.classes.get(id) || D.classes[0];
  const subclassData = (c) => {
    if (!c.subclass) return null;
    return (classData(c.id).subclasses || []).find((s) => s.id === c.subclass) || null;
  };
  const totalLevel = () => ch.classes.reduce((n, c) => n + clamp(num(c.level), 1, 20), 0);
  const pb = () => P.proficiencyBonus[clamp(totalLevel(), 1, 20)] || 2;

  function abilitySpec() {
    const r = raceObj();
    const v = variantObj();
    const fixed = Object.fromEntries(ABILITIES.map((a) => [a.id, 0]));
    let flex = null;

    for (const [k, val] of Object.entries(r.abilityScores || {})) {
      if (typeof val === 'number' && fixed[k] !== undefined) fixed[k] += val;
    }
    // 少数亚种（如荒洲的龙血裔 / 峡谷裔）会“取代”种族默认属性加值而不是叠加
    if (v && v.replaceAbility && v.abilityScores) {
      for (const a of ABILITIES) fixed[a.id] = 0;
    }
    if (v && v.abilityScores) {
      if (typeof v.abilityScores.choice === 'number' || typeof v.abilityScores.bonus === 'number') {
        const picks = typeof v.abilityScores.choice === 'number' ? v.abilityScores.choice : 1;
        const bonus = typeof v.abilityScores.bonus === 'number' ? v.abilityScores.bonus : 1;
        flex = { points: picks * bonus, max: bonus, text: v.abilityScoreText || '自选属性加值' };
      } else {
        for (const [k, val] of Object.entries(v.abilityScores)) {
          if (typeof val === 'number' && fixed[k] !== undefined) fixed[k] += val;
        }
      }
    }
    if (!flex && r.abilityScoreChoice) {
      const c = r.abilityScoreChoice;
      flex = {
        points: (c.count || 1) * (c.bonus || 1), max: c.bonus || 1, text: c.text || r.abilityScoreText || '',
        allowed: c.options || null, exclude: c.exclude || null,
      };
    }
    if (!flex && r.abilityScoreText && Object.values(r.abilityScores || {}).every((x) => typeof x !== 'number')) {
      flex = { points: 3, max: 2, text: r.abilityScoreText };
    }
    return { fixed, flex };
  }
  function flexAllowed(spec, id) {
    if (!spec.flex) return false;
    if (spec.flex.allowed) return spec.flex.allowed.includes(id);
    if (spec.flex.exclude) return !spec.flex.exclude.includes(id);
    return true;
  }

  function asiSlots() {
    const out = [];
    for (const c of ch.classes) {
      const lv = ASI_LEVELS[c.id] || DEFAULT_ASI;
      for (const l of lv) if (l <= c.level) out.push({ key: `${c.id}-${l}`, level: l, cls: classData(c.id).name });
    }
    return out;
  }
  function slotState(key) {
    if (!ch.asi[key]) ch.asi[key] = { type: 'asi', a: '', b: '', feat: '' };
    return ch.asi[key];
  }

  function finalScores() {
    const spec = abilitySpec();
    const out = {};
    for (const a of ABILITIES) {
      let v = num(ch.base[a.id] ?? 10) + (spec.fixed[a.id] || 0);
      if (spec.flex && flexAllowed(spec, a.id)) v += num(ch.flex[a.id] || 0);
      for (const slot of asiSlots()) {
        const s = ch.asi[slot.key];
        if (s && s.type === 'asi') {
          if (s.a === a.id) v += 1;
          if (s.b === a.id) v += 1;
        }
      }
      out[a.id] = clamp(v, 1, 30);
    }
    return out;
  }
  const abilityMod = (id) => mod(finalScores()[id]);

  function saveProfs() {
    const set = new Set();
    for (const c of ch.classes) for (const s of classData(c.id).savingThrows || []) if (AB_BY_NAME[s]) set.add(AB_BY_NAME[s]);
    return set;
  }
  function skillBonus(name) {
    const sk = SKILLS.find((s) => s.name === name);
    if (!sk) return 0;
    let v = mod(finalScores()[sk.ability]);
    if (ch.skills.includes(name)) v += pb();
    if (ch.expertise.includes(name)) v += pb();
    return v;
  }

  function autoHP() {
    let hp = 0, first = true;
    for (const c of ch.classes) {
      const cd = classData(c.id);
      const con = abilityMod('constitution');
      for (let l = 1; l <= c.level; l++) {
        if (first) { hp += cd.hitDie + con; first = false; }
        else hp += Math.max(1, Math.floor(cd.hitDie / 2) + 1 + con);
      }
    }
    return Math.max(1, hp);
  }
  const maxHP = () => (ch.hpOverride === null || ch.hpOverride === '' ? autoHP() : Math.max(1, num(ch.hpOverride)));
  const curHP = () => (ch.hpCurrent === null || ch.hpCurrent === '' ? maxHP() : num(ch.hpCurrent));

  function armorObj() { return ch.armor ? D.equipment.armor.find((a) => a.id === ch.armor) || null : null; }

  /* 无甲天生护甲 / 无甲防御：按 rules/source/natural-armor.json 合成，同类取最高不叠加，加值类叠加 */
  const AB_SHORT = { strength: '力量', dexterity: '敏捷', constitution: '体质', intelligence: '智力', wisdom: '感知', charisma: '魅力' };
  const abilScore = (id) => (id && finalScores()[id]) || 10;
  function formulaAc(f) {
    if (!f) return 10;
    const cap = f.maxAbility == null ? 99 : f.maxAbility;
    return num(f.base ?? f.ac, 0)
      + (f.ability ? Math.min(mod(abilScore(f.ability)), cap) : 0)
      + (f.plusAbility ? mod(abilScore(f.plusAbility)) : 0)
      + num(f.bonus, 0);
  }
  function formulaText(f) {
    if (!f) return '10 + 敏捷调整值';
    const parts = [];
    if ((f.base ?? f.ac) != null) parts.push(String(f.base ?? f.ac));
    if (f.ability) parts.push(`${AB_SHORT[f.ability] || f.ability}${f.maxAbility != null ? `（上限 +${f.maxAbility}）` : ''}调整值`);
    if (f.plusAbility) parts.push(`${AB_SHORT[f.plusAbility] || f.plusAbility}调整值`);
    if (f.bonus) parts.push(`+${f.bonus}`);
    return parts.join(' + ');
  }
  function naturalArmorProfile() {
    const NA = D.naturalArmor || { base: { ac: 10, ability: 'dexterity' }, sources: [] };
    const a = armorObj();
    const armed = !!a;
    const shield = !!ch.shield;
    const armorAc = armed ? a.baseAC + (a.addDex ? Math.min(abilityMod('dexterity'), a.maxDex == null ? 99 : a.maxDex) : 0) : formulaAc(NA.base);
    const candidates = [{ ac: armorAc, label: armed ? a.name : '无甲基础', formulaText: armed
      ? `${a.baseAC}${a.addDex ? ` + 敏捷${a.maxDex != null ? `（上限 +${a.maxDex}）` : ''}` : ''}`
      : formulaText(NA.base), replaceArmor: false, noShield: false, source: null }];
    const bonuses = [];
    const active = [];
    const inactive = [];
    const notes = [];
    let forced = null;

    for (const s of NA.sources || []) {
      let ownerMatch = false;
      if (s.kind === 'race') ownerMatch = ch.race === s.owner;
      else if (s.kind === 'variant') ownerMatch = ch.variant === s.owner && (!s.ownerRace || ch.race === s.ownerRace);
      else if (s.kind === 'class') ownerMatch = ch.classes.some((c) => c.id === s.owner && clamp(num(c.level), 1, 20) >= (s.minLevel || 1));
      else if (s.kind === 'subclass') ownerMatch = ch.classes.some((c) => s.owner === `${c.id}/${c.subclass}` && clamp(num(c.level), 1, 20) >= (s.minLevel || 1));
      else if (s.kind === 'choice') ownerMatch = !!s.choice && choiceGet(s.choice.key).includes(s.choice.option);
      if (!ownerMatch) continue;

      let label = s.label;
      let f = s.formula;
      let fText = s.formulaText || formulaText(f);
      if (s.modeField && Array.isArray(s.modes)) {
        const mode = s.modes.find((m) => m.id === ch[s.modeField]) || s.modes[0];
        label = `${s.label} · ${mode.name}`;
        f = mode.formula;
        fText = mode.formulaText || formulaText(f);
      }
      if (s.toggle && !ch[s.toggle]) {
        inactive.push({ label, reason: `未启用${s.note ? '（' + s.note + '）' : ''}` });
        continue;
      }
      if (s.shield === false && shield) { inactive.push({ label, reason: '持握盾牌时不生效' }); continue; }
      if (s.noShield && shield) { inactive.push({ label, reason: '无甲防御要求不持盾' }); continue; }
      const armorTypeOk = Array.isArray(s.onlyArmorTypes);
      if (armorTypeOk && armed && !s.onlyArmorTypes.includes(a.type)) { inactive.push({ label, reason: `仅未着甲或${s.onlyArmorTypes.join('/')}时生效` }); continue; }
      if (s.blocksArmor && armed) notes.push(`${s.ownerName}${s.label}：无法穿戴护甲，已按天生护甲计算。`);
      if (s.noHeavyArmor && armed && a.type === '重甲') { inactive.push({ label, reason: '已穿重甲' }); continue; }
      if (s.noArmor && armed && !s.blocksArmor) {
        if (!s.canReplaceArmor) { inactive.push({ label, reason: '已穿戴护甲' }); continue; }
        if (formulaAc(f) <= armorAc) { inactive.push({ label, reason: `所穿护甲 AC ${armorAc} 不低于天生防御 ${formulaAc(f)}` }); continue; }
      }
      const ac = formulaAc(f);
      if (s.type === 'bonus') {
        bonuses.push({ label, bonus: num(f.bonus, 0), reason: s.reason || '' });
      } else {
        const entry = { ac, label, formulaText: fText, replaceArmor: !!(s.canReplaceArmor && armed) || (armorTypeOk && armed), noShield: !!s.noShield, source: s };
        candidates.push(entry);
        if (s.blocksArmor && armed) forced = entry;
        if (armorTypeOk && armed) forced = entry; // 钢颚铁护类：穿轻甲时基础 AC 固定按天生公式计算，始终取代
        if (s.canReplaceArmor && armed) notes.push(`${s.ownerName}：天生防御 AC ${ac} 高于所穿护甲 ${armorAc}，已取代护甲。`);
        if (armorTypeOk && armed) notes.push(`${s.ownerName}${s.label}：穿着轻甲时基础 AC 仍按「${fText}」计算，已取代护甲 AC。`);
      }
    }

    candidates.sort((x, y) => y.ac - x.ac || (y.source ? 1 : 0) - (x.source ? 1 : 0));
    const best = forced || candidates[0];
    const shieldBonus = shield && !best.noShield ? 2 : 0;
    const bonusSum = bonuses.reduce((n, b) => n + b.bonus, 0);
    if (shield && best.noShield) notes.push('无甲防御要求不持盾，当前盾牌未计入 AC。');
    for (const b of bonuses) active.push({ label: b.label, formulaText: `+${b.bonus}` });
    if (best.source) active.unshift({ label: `${best.source.ownerName} · ${best.label}`, formulaText: best.formulaText });
    const se = styleEffects();
    const styleAc = se.acBonus;
    if (styleAc) active.push({ label: `${se.fs.owner} · 战斗风格 · ${se.fs.name}`, formulaText: '+1（穿甲时）' });
    for (const s of se.inactive) inactive.push(s);
    return {
      ac: best.ac + shieldBonus + bonusSum + styleAc,
      baseAc: best.ac,
      baseLabel: best.label,
      baseFormula: best.formulaText,
      shieldBonus,
      bonusSum,
      styleAc,
      active,
      inactive,
      notes,
    };
  }
  const autoAC = () => naturalArmorProfile().ac;

  /* ============================================================
     战斗风格：战士 1 级 / 圣武士 2 级 / 游侠 2 级 / 专长「战斗风格入门」
     箭术 +2 远程攻击；防御 穿甲 AC +1；对决 单手近战武器伤害 +2；
     双武器战斗 / 重武器攻击 / 守护为非数值效果，只作提示。
     ============================================================ */
  const FS_NAMES = { archery: '箭术', defense: '防御', dueling: '对决', twf: '双武器战斗', protection: '守护', gwf: '重武器攻击' };
  const FS_DESC = (() => {
    const m = {};
    const f = classData('fighter').features.find((x) => x.name === '战斗风格');
    for (const o of (f && f.choice ? f.choice.options : [])) m[o.id] = o.desc;
    return m;
  })();
  function fightingStyleProfile() {
    const sources = [
      { kind: 'class', cls: 'fighter', key: 'class:fighter:战斗风格', owner: '战士', minLevel: 1 },
      { kind: 'class', cls: 'paladin', key: 'class:paladin:战斗风格', owner: '圣武士', minLevel: 2 },
      { kind: 'class', cls: 'ranger', key: 'class:ranger:战斗风格', owner: '游侠', minLevel: 2 },
    ];
    const lvlOf = (id) => (ch.classes.find((c) => c.id === id) || {}).level || 0;
    const featIds = new Set([...(ch.feats || [])]);
    for (const slot of asiSlots()) { const s = ch.asi[slot.key]; if (s && s.type === 'feat' && s.feat) featIds.add(s.feat); }
    for (const fid of featIds) {
      const f = D.index.feats.get(fid);
      if (f && f.choice) sources.push({ kind: 'feat', key: `feat:${fid}:${f.name}`, owner: `专长 · ${f.name}` });
    }
    for (const s of sources) {
      if (s.kind === 'class' && lvlOf(s.cls) < s.minLevel) continue; // 未达等级时忽略残留选择
      const ids = choiceGet(s.key);
      if (ids.length && FS_NAMES[ids[0]]) return { key: s.key, id: ids[0], name: FS_NAMES[ids[0]], owner: s.owner };
    }
    return null;
  }
  function styleEffects() {
    const fs = fightingStyleProfile();
    const empty = { fs: null, acBonus: 0, rangedAtkBonus: 0, meleeDmgBonus: 0, inactive: [], notes: [] };
    if (!fs) return empty;
    const armor = armorObj();
    const wrows = ch.attacks
      .filter((a) => a.wkey)
      .map((a) => ({ a, w: D.equipment.weapons.find((x) => x.id === a.wkey) }))
      .filter((x) => x.w);
    const melee = wrows.filter((x) => x.w.type === 'melee');
    const ranged = wrows.filter((x) => x.w.type === 'ranged');
    let acBonus = 0, rangedAtkBonus = 0, meleeDmgBonus = 0;
    const inactive = [];
    const notes = [];
    if (fs.id === 'defense') {
      if (armor) acBonus = 1;
      else inactive.push({ label: '防御（AC +1）', reason: '未穿着护甲' });
    } else if (fs.id === 'archery') {
      rangedAtkBonus = ranged.length ? 2 : 0;
      if (!ranged.length) notes.push('箭术：加入远程武器后，其攻击检定将自动 +2。');
    } else if (fs.id === 'dueling') {
      const okOne = wrows.length === 1 && melee.length === 1 && !(melee[0].w.properties || []).some((p) => p.includes('双手'));
      if (okOne) meleeDmgBonus = 2;
      else notes.push('对决：仅当只持有一把单手近战武器且没有其他武器时伤害 +2，当前武器数量不满足。');
    } else if (fs.id === 'twf') {
      notes.push(melee.length >= 2 ? '双武器战斗：进行双武器攻击时，第二把武器的伤害可加上属性调整值。' : '双武器战斗：需持有两把近战武器时生效。');
    } else if (fs.id === 'gwf') {
      notes.push('重武器攻击：双手持用近战武器时，伤害骰掷出 1 或 2 可重掷一次（掷骰时自行应用）。');
    } else if (fs.id === 'protection') {
      notes.push('守护：当他人被攻击时，可用反应持盾使该攻击检定具有劣势。');
    }
    return { fs, acBonus, rangedAtkBonus, meleeDmgBonus, inactive, notes };
  }
  function weaponAttackCalc(w) {
    const useDex = w.type === 'ranged' || (w.properties || []).some((p) => p.includes('灵巧'));
    const abil = w.type === 'ranged' ? abilityMod('dexterity')
      : useDex ? Math.max(abilityMod('dexterity'), abilityMod('strength'))
      : abilityMod('strength');
    const se = styleEffects();
    const isRanged = w.type === 'ranged';
    const hit = pb() + abil + num(w.bonus, 0) + (isRanged ? se.rangedAtkBonus : 0);
    const dmgMod = abil + (isRanged ? 0 : se.meleeDmgBonus);
    const dmg = `${w.damage}${dmgMod ? fmtMod(dmgMod) : ''} ${w.damageType}${w.bonus ? `（含 +${w.bonus}）` : ''}`;
    return { hit: fmtMod(hit), dmg };
  }
  function syncWeaponAttackRows() {
    for (const a of ch.attacks) {
      if (!a.wkey || a.auto === false) continue;
      const w = D.equipment.weapons.find((x) => x.id === a.wkey);
      if (!w) continue;
      const c = weaponAttackCalc(w);
      a.name = w.name;
      a.hit = c.hit;
      a.dmg = c.dmg;
    }
  }
  const finalAC = () => (ch.acOverride === null || ch.acOverride === '' ? autoAC() : num(ch.acOverride));
  const speed = () => (variantObj() && variantObj().speed) || raceObj().speed || 30;
  const hitDiceText = () => ch.classes.map((c) => `${c.level}d${classData(c.id).hitDie}`).join(' + ');

  function castingClasses() { return ch.classes.filter((c) => classData(c.id).spellcasting); }
  function spellSlots() {
    const casters = castingClasses();
    if (!casters.length) return { slots: [], pact: null };
    if (ch.classes.length === 1) {
      const c = ch.classes[0];
      const t = classData(c.id).spellcasting.type;
      if (t === 'pact') {
        const [n, lv] = P.spellSlots.pact[c.level] || [0, 0];
        return { slots: [], pact: lv ? { count: n, level: lv } : null };
      }
      return { slots: P.spellSlots[t][c.level] || [], pact: null };
    }
    let full = 0, pact = 0;
    for (const c of casters) {
      const t = classData(c.id).spellcasting.type;
      if (t === 'full') full += c.level;
      else if (t === 'half') full += Math.floor(c.level / 2);
      else if (t === 'halfUp') full += Math.ceil(c.level / 2);
      else if (t === 'pact') pact += c.level;
    }
    const slots = full > 0 ? P.spellSlots.full[Math.min(20, full)] || [] : [];
    let pactOut = null;
    if (pact > 0) { const [n, lv] = P.spellSlots.pact[Math.min(20, pact)] || [0, 0]; if (lv) pactOut = { count: n, level: lv }; }
    return { slots, pact: pactOut };
  }
  function castingInfo() {
    const casters = castingClasses();
    if (!casters.length) return null;
    const main = casters.slice().sort((a, b) => b.level - a.level)[0];
    const cs = classData(main.id).spellcasting;
    const abId = AB_BY_NAME[cs.ability] || 'intelligence';
    const m = abilityMod(abId);
    return { ability: cs.ability, abilityId: abId, type: cs.type, dc: 8 + pb() + m, atk: pb() + m, main: main.id };
  }

  /* ============================================================
     可选特性（种族特性 / 职业特性上的 choice 规格）
     ch.choices[key] = [值]：
       option → 选项 id；skill → 技能名；spell → 法术 id
     key 规则：race:<种族id>:<特性名> | racev:<种族>/<亚种>:<特性名>
              class:<职业id>:<特性名> | sub:<职业id>/<子职业id>:<特性名>
     ============================================================ */
  const choiceGet = (key) => (ch.choices && Array.isArray(ch.choices[key]) ? ch.choices[key] : []);
  function setChoice(key, list) {
    if (!ch.choices) ch.choices = {};
    const arr = (list || []).filter(Boolean);
    if (arr.length) ch.choices[key] = arr; else delete ch.choices[key];
  }
  const groupUnlocked = (g, lv) => g.minLevel == null || lv == null || lv >= g.minLevel;
  /* 特性名里的等级标注（如“动物强化（5级）”）与 spec.minLevel 取较大者：未到等级先锁定 */
  const levelFromName = (name) => { const m = String(name || '').match(/[（(](\d+)\s*级[）)]/); return m ? Number(m[1]) : 0; };
  const choiceNeedLevel = (spec, featureName) => Math.max((spec && spec.minLevel) || 0, levelFromName(featureName));
  const groupPool = (g) => D.spells.filter((s) => s.level === g.level && (!g.classes || s.classes.some((c) => g.classes.includes(c))));
  const groupMatch = (g, sp) => !!sp && sp.level === g.level && (!g.classes || sp.classes.some((c) => g.classes.includes(c)));
  function pickedNamesOf(spec, picked) {
    if (!spec) return [];
    if (spec.kind === 'option') return (spec.options || []).filter((o) => picked.includes(o.id)).map((o) => o.name);
    if (spec.kind === 'spell') return picked.map((id) => (D.index.spells.get(id) || {}).name || id);
    return picked.slice();
  }
  function choiceDone(spec, picked, ownerLevel) {
    if (!spec) return true;
    if (spec.kind === 'option') return picked.length >= (spec.pick || 1);
    if (spec.kind === 'skill') return picked.length >= (spec.count || 1);
    if (spec.kind === 'spell') {
      const groups = (spec.groups || []).filter((g) => groupUnlocked(g, ownerLevel));
      return groups.every((g) => picked.map((id) => D.index.spells.get(id)).filter((sp) => groupMatch(g, sp)).length >= g.count);
    }
    return true;
  }

  /* 当前已解锁、带 choice 规格的特性条目 */
  function choiceEntries() {
    const out = [];
    const r = raceObj(), v = variantObj();
    for (const t of r.traits || []) if (t.choice) out.push({ key: `race:${r.id}:${t.name}`, spec: t.choice, owner: '种族', ownerName: r.name, featureName: t.name, ownerLevel: totalLevel(), needLevel: choiceNeedLevel(t.choice, t.name) });
    if (v) for (const t of v.traits || []) if (t.choice) out.push({ key: `racev:${r.id}/${v.id}:${t.name}`, spec: t.choice, owner: '亚种', ownerName: v.name, featureName: t.name, ownerLevel: totalLevel(), needLevel: choiceNeedLevel(t.choice, t.name) });
    for (const c of ch.classes) {
      const cd = classData(c.id);
      for (const f of cd.features || []) if (f.choice && f.level <= c.level) out.push({ key: `class:${c.id}:${f.name}`, spec: f.choice, owner: '职业', ownerName: cd.name, featureName: f.name, ownerLevel: c.level, needLevel: choiceNeedLevel(f.choice, f.name) });
      const sc = subclassData(c);
      if (sc) for (const f of sc.features || []) if (f.choice && f.level <= c.level) out.push({ key: `sub:${c.id}/${sc.id}:${f.name}`, spec: f.choice, owner: '子职业', ownerName: sc.name, featureName: f.name, ownerLevel: c.level, needLevel: choiceNeedLevel(f.choice, f.name) });
    }
    /* 专长自带的 choice（如战斗风格入门）：ASI 槽位与独立专长都要能选 */
    const featIds = new Set([...(ch.feats || [])]);
    for (const slot of asiSlots()) { const s = ch.asi[slot.key]; if (s && s.type === 'feat' && s.feat) featIds.add(s.feat); }
    for (const fid of featIds) {
      const f = D.index.feats.get(fid);
      if (f && f.choice) out.push({ key: `feat:${fid}:${f.name}`, spec: f.choice, owner: '专长', ownerName: f.name, featureName: f.name, ownerLevel: totalLevel(), needLevel: choiceNeedLevel(f.choice, f.name) });
    }
    return out;
  }

  /* 特性提供的法术（如惧恶之手·黑暗魔法、魔契师·秘法奥秘） */
  function choiceSpells() {
    const out = [];
    for (const e of choiceEntries()) {
      if (e.spec.kind !== 'spell') continue;
      if (e.needLevel && e.ownerLevel != null && e.ownerLevel < e.needLevel) continue;
      for (const id of choiceGet(e.key)) {
        const sp = D.index.spells.get(id);
        if (!sp) continue;
        const g = (e.spec.groups || []).find((x) => groupMatch(x, sp));
        out.push({ id, spell: sp, key: e.key, note: (g && g.note) || '', abilityId: e.spec.ability || null, featureName: e.featureName, ownerName: e.ownerName });
      }
    }
    return out;
  }
  function choiceCastInfo() {
    const list = choiceSpells().filter((x) => x.abilityId);
    if (!list.length) return null;
    const abId = list[0].abilityId;
    const m = abilityMod(abId);
    return { ability: AB_NAME[abId] || abId, abilityId: abId, dc: 8 + pb() + m, atk: pb() + m };
  }

  /* ============================================================
     徒手打击：基础 1 + 力量，按当前种族/亚种/职业/专长/特性选择合成增强
     骰取生效来源中平均伤害最高者，伤害类型优先承袭种族天生武器，
     属性取可用属性中调整值最高者（武僧敏捷/力量自选，半血裔体质）
     ============================================================ */
  const diceAvg = (d) => {
    const m = String(d || '').match(/^(\d+)d(\d+)$/i);
    return m ? Number(m[1]) * (Number(m[2]) + 1) / 2 : (Number(d) || 1);
  };
  const KIND_PRIO = { choice: 4, variant: 3, race: 3, class: 2, feat: 1 };

  function unarmedProfile() {
    const base = (D.unarmed && D.unarmed.base) || { damage: '1', damageType: '钝击' };
    const r = raceObj(), v = variantObj();
    const active = [], inactive = [];
    for (const s of (D.unarmed && D.unarmed.sources) || []) {
      let ok = false;
      let dice = s.damage || null;
      if (s.kind === 'race') ok = r.id === s.owner;
      else if (s.kind === 'variant') ok = !!v && v.id === s.owner && (!s.ownerRace || r.id === s.ownerRace);
      else if (s.kind === 'choice') ok = !!(s.choice && choiceGet(s.choice.key).includes(s.choice.option));
      else if (s.kind === 'class') {
        const cc = ch.classes.find((c) => c.id === s.owner);
        const lvs = Object.keys(s.levels || {}).map(Number).sort((a, b) => a - b);
        const cur = cc ? lvs.filter((x) => x <= clamp(num(cc.level), 1, 20)).pop() : null;
        if (cur != null) { dice = s.levels[String(cur)] || s.levels[cur]; ok = true; }
      } else if (s.kind === 'feat') ok = (ch.feats || []).includes(s.owner);
      if (!ok) continue;

      if (s.require === 'unarmoredOrLight') {
        const armor = D.equipment.armor.find((a) => a.id === ch.armor);
        if (ch.shield || (armor && armor.type !== '轻甲')) {
          inactive.push({ ...s, reason: '需未着甲或仅着轻甲且未持盾' });
          continue;
        }
      }
      active.push({ ...s, dice, level: s.kind === 'class' ? (ch.classes.find((c) => c.id === s.owner) || {}).level : null });
    }

    const diceFrom = active.reduce((best, s) => (!best || diceAvg(s.dice) > diceAvg(best.dice) ? s : best), null);
    const typeFrom = active.slice().sort((a, b) => (KIND_PRIO[b.kind] || 0) - (KIND_PRIO[a.kind] || 0))
      .find((s) => s.damageType && s.damageType !== base.damageType);
    const abilityIds = [...new Set(active.map((s) => s.ability).filter(Boolean))];
    const useDex = abilityIds.includes('dexOrStr');
    let ability = 'strength', best = abilityMod('strength');
    for (const a of abilityIds) {
      if (a === 'dexOrStr') continue;
      const m = abilityMod(a);
      if (m > best) { best = m; ability = a; }
    }
    if (useDex && abilityMod('dexterity') > best) { best = abilityMod('dexterity'); ability = 'dexterity'; }
    const abilityNote = ability === 'constitution' ? '体质' : (useDex && ability === 'dexterity' ? '敏捷（武僧武艺）' : '力量');

    const damage = (diceFrom && diceFrom.dice) || base.damage || '1';
    const damageType = (typeFrom && typeFrom.damageType) || base.damageType || '钝击';
    const labels = [...new Set(active.map((s) => s.label || s.trait))];
    const primary = diceFrom || typeFrom || active[0];
    const shortLabel = primary ? `徒手（${primary.label || primary.trait}）` : '徒手';
    const label = labels.length ? `徒手（${labels.slice(0, 2).join(' · ')}${labels.length > 2 ? ' 等' : ''}）` : '徒手';
    return {
      id: base.id || 'unarmed-strike',
      baseDamage: base.damage || '1',
      damage, damageType,
      ability, abilityId: ability, abilityNote,
      mod: abilityMod(ability),
      hit: fmtMod(pb() + abilityMod(ability)),
      dmg: `${damage}${abilityMod(ability) ? fmtMod(abilityMod(ability)) : ''} ${damageType}`,
      name: shortLabel, label,
      sources: active, inactive,
      ruleNote: base.ruleNote || '',
    };
  }

  /* 同步角色卡中的徒手攻击：等级/种族/职业/护甲变化后自动重算 */
  function syncUnarmedAttacks() {
    if (!Array.isArray(ch.attacks)) ch.attacks = [];
    const p = unarmedProfile();
    if (!ch.attacks.some((a) => a.unarmed) && ch._unarmedAuto !== false) {
      ch.attacks.unshift({ unarmed: true, name: '', hit: '', dmg: '' });
    }
    for (const a of ch.attacks) {
      if (!a.unarmed || a.auto === false) continue;
      a.name = p.name;
      a.hit = p.hit;
      a.dmg = p.dmg;
    }
  }

  /* 特性说明拆分：把“；”分隔的长段拆成要点（括号内不拆），过短的不拆 */
  function traitDescHtml(desc) {
    const text = String(desc || '');
    if (text.length >= 70) {
      const parts = [];
      let cur = '', depth = 0;
      for (const chr of text) {
        if (chr === '（' || chr === '(') depth += 1;
        else if (chr === '）' || chr === ')') depth = Math.max(0, depth - 1);
        if (chr === '；' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; continue; }
        cur += chr;
      }
      if (cur.trim()) parts.push(cur.trim());
      if (parts.length >= 2) return `<ul class="trait-points">${parts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
    }
    return `<div class="trait-desc">${esc(text)}</div>`;
  }

  /* 可选特性的选择框（渲染在种族 / 职业步骤的特性卡片里） */
  function choiceBox(spec, key, opts) {
    const o = opts || {};
    const picked = choiceGet(key);
    const lv = o.ownerLevel == null ? 99 : o.ownerLevel;
    const need = choiceNeedLevel(spec, o.featureName);
    if (lv < need) {
      return `<div class="choice-box is-locked" data-choice-box="${esc(key)}">
        <div class="choice-head"><span class="choice-prompt">${esc(spec.prompt || '选择一个选项')}</span><span class="choice-state is-locked">${need} 级解锁</span></div>
      </div>`;
    }
    let body = '';
    if (spec.kind === 'option') {
      const multi = (spec.pick || 1) > 1;
      body = `<div class="choice-opts${multi ? ' choice-opts--multi' : ''}">${(spec.options || []).map((op) => {
        const on = picked.includes(op.id);
        return `<button type="button" class="choice-opt${on ? ' is-on' : ''}" data-choice-pick="${esc(key)}" data-choice-val="${esc(op.id)}" aria-pressed="${on}">
          <span class="co-head"><span class="co-radio" aria-hidden="true"></span><b>${esc(op.name)}</b></span>
          <span class="co-desc">${esc(op.desc || '')}</span>
        </button>`;
      }).join('')}</div>`;
    } else if (spec.kind === 'skill') {
      const list = spec.any ? SKILLS.map((s) => s.name) : (spec.from || []);
      body = `<div class="choice-chips">${list.map((nm) => {
        const on = picked.includes(nm);
        return `<button type="button" class="chip choice-chip${on ? ' is-on' : ''}" data-choice-pick="${esc(key)}" data-choice-val="${esc(nm)}" aria-pressed="${on}">${esc(nm)}</button>`;
      }).join('')}</div>`;
    } else if (spec.kind === 'spell') {
      body = (spec.groups || []).map((g, gi) => {
        if (!groupUnlocked(g, lv)) return `<div class="csp-group is-locked"><div class="csp-head"><span class="csp-label">${esc(g.label)}</span><span class="csp-note">${g.minLevel} 级解锁</span></div></div>`;
        const mine = picked.map((id) => D.index.spells.get(id)).filter((sp) => groupMatch(g, sp));
        const full = mine.length >= g.count;
        return `<div class="csp-group">
          <div class="csp-head"><span class="csp-label">${esc(g.label)}</span><span class="csp-count">${mine.length}/${g.count}</span>${g.note ? `<span class="csp-note">${esc(g.note)}</span>` : ''}</div>
          <div class="csp-list">
            ${mine.map((sp) => `<span class="spell-chip">${esc(sp.name)}<span class="lv">${esc(sp.nameEn || '')}</span><button type="button" data-choice-spell-rm="${esc(key)}" data-spell="${esc(sp.id)}" aria-label="移除${esc(sp.name)}">${icon('x')}</button></span>`).join('')}
            <button type="button" class="btn btn-xs btn-sm btn-ghost" data-choice-spell="${esc(key)}" data-group="${gi}" ${full ? 'disabled' : ''}>${icon('plus')} 选择${esc(g.label)}</button>
          </div>
        </div>`;
      }).join('');
    }
    const done = choiceDone(spec, picked, lv);
    return `<div class="choice-box" data-choice-box="${esc(key)}">
      <div class="choice-head"><span class="choice-prompt">${esc(spec.prompt || '选择一个选项')}</span><span class="choice-state${done ? ' is-done' : ''}">${done ? '已选择' : '待选择'}</span></div>
      ${body}
      ${spec.note ? `<div class="choice-note">${icon('info')}<span>${esc(spec.note)}</span></div>` : ''}
    </div>`;
  }

  /* 特性卡片（种族特性 / 职业特性共用） */
  function traitCard(t, o) {
    const opt = o || {};
    const box = t.choice && opt.key ? choiceBox(t.choice, opt.key, { ownerLevel: opt.ownerLevel, featureName: t.name }) : '';
    return `<div class="trait${opt.tone === 'sub' ? ' trait--sub' : ''}">
      <div class="trait-name"><span class="tn-main">${esc(t.name)}</span>${opt.badge ? `<span class="badge"${opt.tone === 'sub' ? ' data-tone="violet"' : ''}>${esc(opt.badge)}</span>` : ''}${opt.nameEn ? `<span class="en">${esc(opt.nameEn)}</span>` : ''}</div>
      ${traitDescHtml(t.description)}
      ${box}
    </div>`;
  }

  /* 选择 / 取消一个选项或技能 */
  function handleChoicePick(key, val) {
    const entry = choiceEntries().find((e) => e.key === key);
    if (!entry) return;
    const spec = entry.spec;
    const cur = choiceGet(key);
    const on = cur.includes(val);
    if (spec.kind === 'option') {
      const max = spec.pick || 1;
      if (on) setChoice(key, cur.filter((x) => x !== val));
      else if (max === 1) setChoice(key, [val]);
      else if (cur.length >= max) { TB.ui.toast(`最多选择 ${max} 项`, 'warning'); return; }
      else setChoice(key, [...cur, val]);
      renderStep();
    } else if (spec.kind === 'skill') {
      const max = spec.count || 1;
      if (on) {
        setChoice(key, cur.filter((x) => x !== val));
        if (spec.expertise) ch.expertise = (ch.expertise || []).filter((x) => x !== val);
        ch.skills = ch.skills.filter((x) => x !== val);
      } else {
        if (cur.length >= max) { TB.ui.toast(`最多选择 ${max} 项`, 'warning'); return; }
        setChoice(key, [...cur, val]);
        if (!ch.skills.includes(val)) ch.skills.push(val);
        if (spec.expertise && !ch.expertise.includes(val)) ch.expertise.push(val);
      }
      renderStep();
    }
  }

  /* 特性法术选择弹层 */
  function openChoiceSpellPicker(key, gi) {
    const entry = choiceEntries().find((e) => e.key === key);
    if (!entry || entry.spec.kind !== 'spell') return;
    const g = (entry.spec.groups || [])[gi];
    const lv = entry.ownerLevel == null ? 99 : entry.ownerLevel;
    if (!g || !groupUnlocked(g, lv)) return;
    const pool = groupPool(g);
    let mine = choiceGet(key).filter((id) => groupMatch(g, D.index.spells.get(id)));
    if (mine.length >= g.count) { TB.ui.toast(`${g.label}已选满 ${g.count} 项，可先移除再更换`, 'info'); return; }
    const body = document.createElement('div');
    body.innerHTML = `
      <div class="search-box">${icon('search')}<input class="input" id="spellPickSearch" placeholder="搜索法术名称…" autocomplete="off"></div>
      <div class="pick-list" id="spellPickList"></div>`;
    TB.ui.modal({ title: `选择${g.label}（${entry.featureName} · 还差 ${g.count - mine.length} 个）`, body, size: 520 });
    const listEl = body.querySelector('#spellPickList');
    const input = body.querySelector('#spellPickSearch');
    const overlay = body.closest('.overlay');
    const draw = (q) => {
      const needle = q.trim().toLowerCase();
      const items = pool.filter((s) => !needle || `${s.name} ${s.nameEn}`.toLowerCase().includes(needle));
      listEl.innerHTML = items.map((s) => `
        <button type="button" class="pick-item ${mine.includes(s.id) ? 'is-picked' : ''}" data-pick="${s.id}">
          <span><span class="pn">${esc(s.name)}</span> <span class="pe">${esc(s.nameEn)}</span></span>
          <span class="ps">${esc(s.school)} · ${esc(s.castingTime)}${s.concentration ? ' · 专注' : ''}</span>
        </button>`).join('') || `<div class="empty" style="padding:24px">${icon('search')}<p>没有匹配的法术</p></div>`;
    };
    draw('');
    input.addEventListener('input', () => draw(input.value));
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick]');
      if (!btn) return;
      const id = btn.dataset.pick;
      const cur = choiceGet(key);
      if (cur.includes(id)) return;
      if (cur.filter((x) => groupMatch(g, D.index.spells.get(x))).length >= g.count) { TB.ui.toast(`${g.label}已选满 ${g.count} 项`, 'warning'); return; }
      setChoice(key, [...cur, id]);
      renderStep();
      mine = choiceGet(key).filter((x) => groupMatch(g, D.index.spells.get(x)));
      if (mine.length >= g.count) {
        if (overlay) { const btnClose = overlay.querySelector('[data-modal-close]'); if (btnClose) btnClose.click(); else overlay.remove(); }
        TB.ui.toast(`已选择${g.label}：${mine.map((x) => (D.index.spells.get(x) || {}).name).join('、')}`, 'success', 1600);
      } else {
        draw(input.value);
        const h = overlay && overlay.querySelector('.modal-head h3');
        if (h) h.textContent = `选择${g.label}（${entry.featureName} · 还差 ${g.count - mine.length} 个）`;
      }
    });
  }

  /* 按来源把特性分组（种族 / 各职业 / 子职业 / 专长），保持原有顺序 */
  function groupFeaturesBySrc(list) {
    const groups = [];
    for (const f of list) {
      let g = groups[groups.length - 1];
      if (!g || g.src !== f.src) { g = { src: f.src, items: [] }; groups.push(g); }
      g.items.push(f);
    }
    return groups;
  }
  /* 角色卡上“只显示名称”的短名：选项/技能附所选，法术类只写特性名（法术列在施法里） */
  function featShortName(f) {
    if (!f.choice) return f.name;
    if (f.needLevel && totalLevel() < f.needLevel) return f.name;
    if (!f.choice.picked.length) return `${f.name}（待选）`;
    if (f.choice.spec.kind === 'spell') return f.name;
    return `${f.name}·${f.choice.names.join('/')}`;
  }

  /* 第 2 页：特性与专长说明（屏幕预览 + 打印单独成页） */
  function renderExtraSheet(featsList) {
    const el = $('#sheetExtra');
    if (!el) return;
    const cap = $('.ch-extra-cap');
    if (!featsList.length) { el.hidden = true; el.innerHTML = ''; if (cap) cap.hidden = true; return; }
    el.hidden = false;
    if (cap) cap.hidden = false;
    const groups = groupFeaturesBySrc(featsList);
    el.innerHTML = `
      <div class="fx-head">
        <div>
          <span class="eyebrow">D&amp;D 5E · 特性说明</span>
          <h2 class="sheet-name">特性与专长说明</h2>
          <div class="sheet-sub">${esc(ch.name || '无名冒险者')} · 总等级 ${totalLevel()} · 共 ${featsList.length} 项</div>
        </div>
      </div>
      ${groups.map((g) => `<section class="fx-group">
        <h4>${esc(g.src)}</h4>
        ${g.items.map((f) => `<div class="fx-item">
          <div class="fx-name">${esc(f.name)}${f.nameEn ? `<span class="fx-en">${esc(f.nameEn)}</span>` : ''}${f.choice && f.choice.picked.length ? `<span class="fx-picked">已选：${esc(f.choice.names.join('、'))}</span>` : ''}${f.choice && !f.choice.picked.length ? (f.needLevel && totalLevel() < f.needLevel ? `<span class="fx-picked is-locked">${f.needLevel} 级解锁</span>` : '<span class="fx-picked is-open">待选择</span>') : ''}</div>
          <div class="fx-desc">${esc(f.desc || '')}</div>
          ${f.choice && f.choice.spec.kind === 'option' ? f.choice.spec.options.filter((op) => f.choice.picked.includes(op.id)).map((op) => `<div class="fx-opt"><b>${esc(op.name)}</b>：${esc(op.desc || '')}</div>`).join('') : ''}
        </div>`).join('')}
      </section>`).join('')}
      <div class="sheet-foot"><span>大木的赛博工具箱 · 特性说明</span><span>${esc(ch.name || '')} · 等级 ${totalLevel()}</span></div>`;
  }

  function derivedFeatures() {
    const out = [];
    const r = raceObj();
    const v = variantObj();
    const traitEntry = (t, key) => ({
      src: '种族', name: t.name, nameEn: '', desc: t.description,
      needLevel: t.choice ? choiceNeedLevel(t.choice, t.name) : 0,
      choice: t.choice ? { key, spec: t.choice, picked: choiceGet(key), names: pickedNamesOf(t.choice, choiceGet(key)) } : null,
    });
    for (const t of r.traits || []) out.push(traitEntry(t, `race:${r.id}:${t.name}`));
    if (v) for (const t of v.traits || []) out.push(traitEntry(t, `racev:${r.id}/${v.id}:${t.name}`));
    const featEntry = (f, key, clsLevel) => ({
      src: f._src, name: f.name, nameEn: f.nameEn || '', level: f.level, desc: f.description,
      needLevel: f.choice ? choiceNeedLevel(f.choice, f.name) : 0,
      choice: f.choice ? { key, spec: f.choice, picked: choiceGet(key), names: pickedNamesOf(f.choice, choiceGet(key)), ownerLevel: clsLevel } : null,
    });
    for (const c of ch.classes) {
      const cd = classData(c.id);
      for (const f of cd.features || []) if (f.level <= c.level) out.push(featEntry({ ...f, _src: cd.name }, `class:${c.id}:${f.name}`, c.level));
      const sc = subclassData(c);
      if (sc) for (const f of sc.features || []) if (f.level <= c.level) out.push(featEntry({ ...f, _src: sc.name }, `sub:${c.id}/${sc.id}:${f.name}`, c.level));
    }
    for (const slot of asiSlots()) {
      const s = ch.asi[slot.key];
      if (s && s.type === 'feat' && s.feat) {
        const f = D.index.feats.get(s.feat);
        if (f) out.push({ src: '专长', name: f.name, nameEn: '', desc: f.description, needLevel: f.choice ? choiceNeedLevel(f.choice, f.name) : 0, choice: f.choice ? { key: `feat:${f.id}:${f.name}`, spec: f.choice, picked: choiceGet(`feat:${f.id}:${f.name}`), names: pickedNamesOf(f.choice, choiceGet(`feat:${f.id}:${f.name}`)), ownerLevel: totalLevel() } : null });
      }
    }
    for (const fid of ch.feats) {
      const f = D.index.feats.get(fid);
      if (f) out.push({ src: '专长', name: f.name, nameEn: '', desc: f.description, needLevel: f.choice ? choiceNeedLevel(f.choice, f.name) : 0, choice: f.choice ? { key: `feat:${f.id}:${f.name}`, spec: f.choice, picked: choiceGet(`feat:${f.id}:${f.name}`), names: pickedNamesOf(f.choice, choiceGet(`feat:${f.id}:${f.name}`)), ownerLevel: totalLevel() } : null });
    }
    return out;
  }

  function languageText() {
    const r = raceObj(), v = variantObj();
    const base = [...(r.languages || [])];
    const extra = num(r.extraLanguages) + num(v && v.extraLanguages);
    const bg = D.index.backgrounds.get(ch.background);
    let text = base.join('、') || '通用语';
    const extraParts = [];
    if (extra > 0) extraParts.push(`自选 ${extra} 门`);
    if (bg && bg.languages) extraParts.push(`背景自选 ${bg.languages} 门`);
    if (extraParts.length) text += `；${extraParts.join('，')}`;
    return text;
  }
  const classLine = () => ch.classes.map((c) => {
    const cd = classData(c.id);
    const sc = subclassData(c);
    return `${cd.name}${sc ? '·' + sc.name : ''} ${c.level}级`;
  }).join(' / ');

  /* ============================================================
     预览：角色卡
     ============================================================ */
  function renderSheet() {
    const scores = finalScores();
    const saves = saveProfs();
    const info = castingInfo();
    const slotsInfo = spellSlots();
    const featsList = derivedFeatures();
    const bg = D.index.backgrounds.get(ch.background);
    const cls = ch.classes.map((c) => classData(c.id).name).join('/');
    const align = ALIGN_NAME[ch.alignment] || '';
    const r = raceObj(), v = variantObj();
    const subline = [r.name + (v ? `·${v.name}` : ''), cls ? `${cls} ${totalLevel()}级` : '', bg ? bg.name + '背景' : '', align].filter(Boolean).join(' · ');

    const abHtml = ABILITIES.map((a) => `
      <div class="sheet-ab"><div class="n">${a.name}</div><div class="v">${scores[a.id]}</div><div class="m">${fmtMod(mod(scores[a.id]))}</div></div>`).join('');

    const savesHtml = ABILITIES.map((a) => `
      <div class="sv ${saves.has(a.id) ? 'is-prof' : ''}"><span>${a.name}</span><b>${fmtMod(mod(scores[a.id]) + (saves.has(a.id) ? pb() : 0))}</b></div>`).join('');

    const skillsHtml = SKILLS.map((s) => {
      const prof = ch.skills.includes(s.name);
      const exp = ch.expertise.includes(s.name);
      return `<div class="sk ${prof ? 'is-prof' : ''} ${exp ? 'is-expert' : ''}"><i class="dot"></i><span>${s.name}</span><b>${fmtMod(skillBonus(s.name))}</b></div>`;
    }).join('');

    const attacksHtml = ch.attacks.length
      ? `<div class="line-list">${ch.attacks.map((a) => `<div class="line-item"><b>${esc(a.name || '攻击')}</b><span class="grow">命中 ${esc(String(a.hit || '—'))} · 伤害 ${esc(String(a.dmg || '—'))}</span></div>`).join('')}</div>`
      : '<div class="sheet-empty">尚未添加攻击或武器</div>';

    const cspells = choiceSpells();
    const cinfo = choiceCastInfo();
    const choiceSpellLines = cspells.map((x) => `<div class="line-item"><span class="tag">${x.spell.level === 0 ? '戏法' : x.spell.level + '环'}</span><span class="grow">${esc(x.spell.name)}${x.note ? `<span class="sp-note">${esc(x.note)}</span>` : ''}</span></div>`).join('');
    let spellHtml = '';
    if (info) {
      const slotChips = slotsInfo.slots.map((n, i) => n ? `<span class="slot-chip">${i + 1}环 ×${n}</span>` : '').join('');
      const pactChip = slotsInfo.pact ? `<span class="slot-chip">契约 ×${slotsInfo.pact.count}（${slotsInfo.pact.level}环）</span>` : '';
      const byLevel = {};
      for (const sid of ch.spells) { const sp = D.index.spells.get(sid); if (sp) (byLevel[sp.level] = byLevel[sp.level] || []).push(sp.name); }
      const spellLines = Object.keys(byLevel).map(Number).sort((a, b) => a - b).map((lv) =>
        `<div class="line-item"><span class="tag">${lv === 0 ? '戏法' : lv + '环'}</span><span class="grow">${esc(byLevel[lv].join('、'))}</span></div>`).join('');
      const choiceBlock = cspells.length ? `${spellLines ? '<div class="sp-divider">特性法术</div>' : ''}${choiceSpellLines}` : '';
      spellHtml = `
        <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><div class="n">施法属性</div><div class="v">${esc(info.ability)}</div></div>
          <div class="stat"><div class="n">豁免 DC</div><div class="v">${info.dc}</div></div>
          <div class="stat"><div class="n">法术攻击</div><div class="v">${fmtMod(info.atk)}</div></div>
        </div>
        <div class="slot-chips" style="margin-top:6px">${slotChips}${pactChip}</div>
        ${(spellLines || choiceBlock) ? `<div class="line-list" style="margin-top:6px">${spellLines}${choiceBlock}</div>` : '<div class="sheet-empty" style="margin-top:6px">尚未选择法术</div>'}`;
    } else if (cspells.length) {
      spellHtml = `
        <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><div class="n">施法属性</div><div class="v">${esc(cinfo ? cinfo.ability : '—')}</div></div>
          <div class="stat"><div class="n">豁免 DC</div><div class="v">${cinfo ? cinfo.dc : '—'}</div></div>
          <div class="stat"><div class="n">法术攻击</div><div class="v">${cinfo ? fmtMod(cinfo.atk) : '—'}</div></div>
        </div>
        <div class="line-list" style="margin-top:6px">${choiceSpellLines}</div>`;
    } else {
      spellHtml = '<div class="sheet-empty">非施法职业，无施法能力</div>';
    }

    const featGroups = groupFeaturesBySrc(featsList);
    const featHtml = featsList.length
      ? `<div class="feat-groups">${featGroups.map((g) => `<div class="feat-row"><span class="feat-src">${esc(g.src)}</span><span class="feat-names">${esc(g.items.map(featShortName).join('、'))}</span></div>`).join('')}</div><div class="feat-more">完整说明见第 2 页 · 特性说明</div>`
      : '<div class="sheet-empty">尚未获得特性</div>';

    const equipList = ch.equipment.filter((e) => e.name).map((e) => `${e.name}${num(e.qty) > 1 ? ' ×' + e.qty : ''}`);
    const moneyText = ['pp', 'gp', 'ep', 'sp', 'cp'].filter((k) => num(ch.money[k]) > 0).map((k) => `${num(ch.money[k])} ${k}`).join(' · ');
    const equipHtml = (equipList.length || moneyText)
      ? `<div class="line-list">${equipList.length ? `<div class="line-item"><span class="grow">${esc(equipList.join('、'))}</span></div>` : ''}${moneyText ? `<div class="line-item"><span class="tag">财富</span><span class="grow">${esc(moneyText)}</span></div>` : ''}</div>`
      : '<div class="sheet-empty">尚未添加装备</div>';

    const story = [
      ['性格特质', ch.personality], ['理想', ch.ideals], ['羁绊', ch.bonds], ['缺陷', ch.flaws], ['外貌', ch.appearance],
      ['背景故事', ch.backstory],
    ].filter(([, txt]) => txt && String(txt).trim());
    const storyHtml = story.length
      ? `<div class="sheet-story">${story.map(([k, txt]) => `<div class="story-item"><b>${k}：</b><span class="story-text">${esc(txt)}</span></div>`).join('')}</div>`
      : '<div class="sheet-empty">在「故事」章节填写角色的性格与经历</div>';

    const hpHtml = `${curHP()} / ${maxHP()}`;

    const nat = naturalArmorProfile();
    const curSection = STEPS[step] ? STEPS[step].id : 'identity';
    const zCls = (sec) => `sheet-zone${curSection === sec ? ' is-active' : ''}`;
    const zAttr = (sec, label) => `data-edit="${sec}" role="button" tabindex="0" aria-label="点击编辑：${label}" title="点击在右侧编辑"`;
    const bgName = bg ? bg.name : '';
    const raceName = r.name + (v ? ` · ${v.name}` : '');
    const classPick = ch.classes.map((c) => `${classData(c.id).name} ${c.level}级`).join(' / ');
    const subPick = ch.classes.map((c) => { const s = subclassData(c); return s ? s.name : ''; }).filter(Boolean).join(' / ');

    $('#sheet').innerHTML = `
      <div class="sheet-top ${zCls('identity')}" ${zAttr('identity', '身份信息')}>
        <div>
          <span class="eyebrow">D&amp;D 5E · 角色卡</span>
          <h2 class="sheet-name">${esc(ch.name || '无名冒险者')}</h2>
          <div class="sheet-sub">${esc([align, `总等级 ${totalLevel()}`].filter(Boolean).join(' · '))}</div>
        </div>
        <div class="sheet-player">玩家<b>${esc(ch.player || '—')}</b></div>
      </div>

      <div class="sheet-picks">
        <div class="sheet-pick ${zCls('identity')} ${bgName ? '' : 'is-empty'}" ${zAttr('identity', '背景')}><span class="k">背景</span><b>${esc(bgName || '点击选择')}</b></div>
        <div class="sheet-pick ${zCls('class')} ${classPick ? '' : 'is-empty'}" ${zAttr('class', '职业')}><span class="k">职业</span><b>${esc(classPick || '点击选择')}</b></div>
        <div class="sheet-pick ${zCls('class')} ${subPick ? '' : 'is-empty'}" ${zAttr('class', '子职业')}><span class="k">子职业</span><b>${esc(subPick || '点击选择')}</b></div>
        <div class="sheet-pick ${zCls('race')} ${raceName ? '' : 'is-empty'}" ${zAttr('race', '种族')}><span class="k">种族</span><b>${esc(raceName || '点击选择')}</b></div>
      </div>

      <div class="ab-row ${zCls('abilities')}" ${zAttr('abilities', '属性值')}>${abHtml}</div>

      <div class="sheet-cols">
        <div class="sheet-col">
          <section class="sheet-sec ${zCls('skills')}" ${zAttr('skills', '豁免与技能')}><h4>豁免检定</h4><div class="sv-grid">${savesHtml}</div></section>
          <section class="sheet-sec ${zCls('skills')}" ${zAttr('skills', '技能')}><h4>技能</h4><div class="sk-list">${skillsHtml}</div></section>
          <section class="sheet-sec ${zCls('class')}" ${zAttr('class', '特性与专长')}><h4>特性与专长</h4>${featHtml}</section>
        </div>
        <div class="sheet-col">
          <section class="sheet-sec ${zCls('combat')}" ${zAttr('combat', '战斗数据')}><h4>战斗数据</h4>
            <div class="stat-grid">
              <div class="stat"><div class="n">护甲 AC</div><div class="v">${finalAC()}</div></div>
              <div class="stat"><div class="n">先攻</div><div class="v">${fmtMod(abilityMod('dexterity'))}</div></div>
              <div class="stat"><div class="n">速度</div><div class="v">${speed()}</div></div>
              <div class="stat"><div class="n">熟练</div><div class="v">${fmtMod(pb())}</div></div>
              <div class="stat hp"><div class="n">生命值</div><div class="v">${hpHtml}</div></div>
              <div class="stat"><div class="n">生命骰</div><div class="v">${esc(hitDiceText())}</div></div>
              <div class="stat"><div class="n">被动察觉</div><div class="v">${10 + skillBonus('察觉')}</div></div>
              <div class="stat"><div class="n">临时生命</div><div class="v">${num(ch.hpTemp)}</div></div>
            </div>
            ${nat.active.length ? `<div class="sheet-ac-note">AC 来源：${esc(nat.baseLabel)}（${esc(nat.baseFormula)}）${nat.shieldBonus ? ' + 盾牌 2' : ''}${nat.bonusSum ? ` + 加值 ${nat.bonusSum}` : ''}${nat.styleAc ? ' + 战斗风格 1' : ''}</div>` : ''}
          </section>
          <section class="sheet-sec ${zCls('combat')}" ${zAttr('combat', '攻击与武器')}><h4>攻击</h4>${attacksHtml}</section>
          <section class="sheet-sec ${zCls('spells')}" ${zAttr('spells', '施法')}><h4>施法</h4>${spellHtml}</section>
          <section class="sheet-sec ${zCls('equipment')}" ${zAttr('equipment', '装备')}><h4>装备</h4>${equipHtml}</section>
          <section class="sheet-sec ${zCls('story')}" ${zAttr('story', '角色扮演')}><h4>角色扮演</h4>${storyHtml}</section>
        </div>
      </div>

      <div class="sheet-foot">
        <span>大木的赛博工具箱 · 角色卡</span>
        <span>等级 ${totalLevel()} · 更新于 ${new Date().toLocaleDateString('zh-CN')}</span>
      </div>`;

    renderExtraSheet(featsList);
  }

  /* ============================================================
     步骤 1：身份
     ============================================================ */
  function stepIdentity() {
    const lv = totalLevel();
    const nextXp = P.xp[lv + 1];
    const bg = D.index.backgrounds.get(ch.background);
    return `
      <div class="ch-panel-head"><h2>${icon('edit')}基础身份</h2><p>角色最基础的信息，会显示在角色卡顶部。</p></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fName">角色名 <span class="req">*</span></label>
          <input class="input" id="fName" data-bind="name" value="${esc(ch.name)}" placeholder="例如：艾拉·星歌" maxlength="40"></div>
        <div class="field"><label class="field-label" for="fPlayer">玩家名</label>
          <input class="input" id="fPlayer" data-bind="player" value="${esc(ch.player)}" placeholder="你的名字" maxlength="30"></div>
        <div class="field"><label class="field-label" for="fLevel">总等级</label>
          <div class="stepper">
            <button type="button" data-step-level="-1" aria-label="降低等级">${icon('minus')}</button>
            <input id="fLevel" type="text" value="${lv}" readonly aria-readonly="true">
            <button type="button" data-step-level="1" aria-label="提升等级">${icon('plus')}</button>
          </div>
          <span class="field-hint">1–20 级，含兼职等级</span></div>
        <div class="field"><label class="field-label" for="fXP">经验值</label>
          <input class="input" id="fXP" type="number" min="0" data-bind="xp" value="${num(ch.xp)}">
          <span class="field-hint">${nextXp ? `升到 ${lv + 1} 级还需 ${Math.max(0, nextXp - num(ch.xp))} XP` : '已达最高等级'}</span></div>
        <div class="field"><label class="field-label" for="fAlign">阵营</label>
          <select class="select" id="fAlign" data-bind="alignment">
            ${ALIGNS.map((a) => `<option value="${a.id}" ${ch.alignment === a.id ? 'selected' : ''}>${a.name}</option>`).join('')}
          </select></div>
        <div class="field"><label class="field-label" for="fBg">背景</label>
          <select class="select" id="fBg" data-change="background">
            ${D.backgrounds.map((b) => `<option value="${b.id}" ${ch.background === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
          </select>
          <span class="field-hint">影响技能、工具与起始装备</span></div>
        <div class="field"><label class="field-label" for="fGender">性别</label>
          <input class="input" id="fGender" data-bind="gender" value="${esc(ch.gender)}" placeholder="如：女 / 男 / 其他"></div>
        <div class="field"><label class="field-label" for="fAge">年龄</label>
          <input class="input" id="fAge" data-bind="age" value="${esc(ch.age)}" placeholder="如：126 岁"></div>
        <div class="field"><label class="field-label" for="fHeight">身高</label>
          <input class="input" id="fHeight" data-bind="height" value="${esc(ch.height)}" placeholder="如：5 尺 6 寸"></div>
        <div class="field"><label class="field-label" for="fWeight">体重</label>
          <input class="input" id="fWeight" data-bind="weight" value="${esc(ch.weight)}" placeholder="如：130 磅"></div>
        <div class="field"><label class="field-label" for="fFaith">信仰</label>
          <input class="input" id="fFaith" data-bind="faith" value="${esc(ch.faith)}" placeholder="如：晨曦之神"></div>
        <div class="field span-all"><label class="field-label" for="fAppearance">外貌特征</label>
          <textarea class="textarea" id="fAppearance" data-bind="appearance" rows="2" placeholder="发色、瞳色、伤疤、衣着风格……">${esc(ch.appearance)}</textarea></div>
      </div>
      ${bg ? `<div class="pick-info" style="margin-top:14px"><b>${esc(bg.name)}</b> · 技能：${esc((bg.skills || []).join('、'))}${(bg.tools || []).length ? ` · 工具：${esc(bg.tools.join('、'))}` : ''}${bg.feature ? ` · 特性：${esc(bg.feature)}` : ""}<div style="margin-top:4px">${esc(bg.description || '')}</div></div>` : ''}
      <div class="ch-tip">${icon('info')}不想从零开始？<button type="button" class="btn btn-ghost btn-sm" data-random-character>随机生成一个角色</button></div>`;
  }

  /* ============================================================
     步骤 2：种族
     ============================================================ */
  function stepRace() {
    const r = raceObj(), v = variantObj();
    const spec = abilitySpec();
    const scores = finalScores();
    const flex = spec.flex;
    const usedFlex = flex ? Object.values(ch.flex || {}).reduce((n, x) => n + num(x), 0) : 0;
    const flexRemain = flex ? flex.points - usedFlex : 0;

    const fixedTags = ABILITIES.filter((a) => spec.fixed[a.id]).map((a) => `<span class="chip">${a.name} ${fmtMod(spec.fixed[a.id])}</span>`).join('') || '<span class="chip">无固定加值</span>';

    const flexHtml = flex ? `
      <div class="ch-subhead">自选属性加值 <span class="hint">${esc(flex.text || '')} · 剩余 ${Math.max(0, flexRemain)} 点</span></div>
      <div class="flex-grid">
        ${ABILITIES.map((a) => {
          const val = num((ch.flex || {})[a.id] || 0);
          const off = !flexAllowed(spec, a.id);
          const canAdd = !off && val < flex.max && flexRemain > 0;
          return `<div class="flex-item ${off ? 'is-off' : ''}">
            <span>${a.name} <small class="dim mono">${scores[a.id]}</small></span>
            <span class="row" style="gap:4px">
              <button type="button" class="icon-btn icon-btn--sm" data-flex="${a.id}" data-delta="-1" ${val <= 0 ? 'disabled' : ''} aria-label="减少${a.name}加值">${icon('minus')}</button>
              <span class="v">${val > 0 ? '+' + val : '0'}</span>
              <button type="button" class="icon-btn icon-btn--sm" data-flex="${a.id}" data-delta="1" ${!canAdd ? 'disabled' : ''} aria-label="增加${a.name}加值">${icon('plus')}</button>
            </span>
          </div>`;
        }).join('')}
      </div>` : '';

    return `
      <div class="ch-panel-head"><h2>${icon('users')}种族与亚种</h2><p>选择种族后，属性加值、速度、语言与种族特性会自动计入角色卡。</p></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fRace">种族</label>
          <select class="select" id="fRace" data-change="race">
            ${D.races.map((x) => `<option value="${x.id}" ${x.id === ch.race ? 'selected' : ''}>${esc(x.name)}${x.nameEn ? ' · ' + esc(x.nameEn) : ''}</option>`).join('')}
          </select></div>
        <div class="field"><label class="field-label" for="fVariant">亚种 / 变体</label>
          <select class="select" id="fVariant" data-change="variant" ${(r.variants || []).length ? '' : 'disabled'}>
            <option value="">${(r.variants || []).length ? '不使用亚种/变体' : '该种族没有亚种'}</option>
            ${(r.variants || []).map((x) => `<option value="${x.id}" ${x.id === ch.variant ? 'selected' : ''}>${esc(x.name)}${x.nameEn ? ' · ' + esc(x.nameEn) : ''}</option>`).join('')}
          </select></div>
      </div>

      <div class="pick-info" style="margin-top:14px">
        <b>${esc(r.name)}</b>${v ? ` · ${esc(v.name)}` : ''} · ${esc(r.source || '5E')} · ${esc(r.size)} · 速度 ${r.speed} 尺${r.darkvision ? ` · 黑暗视觉 ${r.darkvision} 尺` : ''}
        <div class="row-tags">${fixedTags}</div>
        <div style="margin-top:8px">语言：${esc((r.languages || []).join('、') || '通用语')}${(r.extraLanguages || (v && v.extraLanguages)) ? `；另选 ${(r.extraLanguages || 0) + ((v && v.extraLanguages) || 0)} 门` : ''}</div>
        ${r.description ? `<div style="margin-top:6px">${esc(r.description)}</div>` : ''}
      </div>

      ${flexHtml}

      <div class="ch-subhead">种族特性 <span class="hint">${(r.traits || []).length + ((v && v.traits) || []).length} 项</span></div>
      <div class="trait-list">
        ${(r.traits || []).map((t) => traitCard(t, { key: `race:${r.id}:${t.name}`, ownerLevel: totalLevel() })).join('')}
        ${v ? (v.traits || []).map((t) => traitCard(t, { badge: v.name, tone: 'sub', key: `racev:${r.id}/${v.id}:${t.name}`, ownerLevel: totalLevel() })).join('') : ''}
      </div>`;
  }

  /* ============================================================
     步骤 3：职业
     ============================================================ */
  function classCardInfo(cid) {
    const cd = classData(cid);
    const cs = cd.spellcasting;
    return `<div class="pick-info" style="margin-top:14px">
      <b>${esc(cd.name)}</b> ${esc(cd.nameEn || '')} · 生命骰 d${cd.hitDie} · 主属性 ${esc(cd.primaryAbility || '—')}
      ${cs ? ` · ${CAST_LABEL[cs.type] || '施法'}（${esc(cs.ability)}）` : ' · 非施法职业'}
      <div style="margin-top:6px">豁免熟练：${esc(cd.savingThrows.join('、'))} ｜ 护甲：${esc(cd.armorProficiencies.join('、') || '无')}</div>
      <div style="margin-top:4px">武器：${esc(cd.weaponProficiencies.join('、') || '无')} ｜ 技能：从 ${esc(cd.skillChoices.join('、'))} 中选 ${cd.skillCount} 项</div>
    </div>`;
  }

  function stepClass() {
    const primary = ch.classes[0];
    const cd = classData(primary.id);
    const sub = subclassData(primary);
    const mc = ch.classes.slice(1);
    const otherLevels = mc.reduce((n, c) => n + num(c.level), 0);

    const subOptions = (cls, cur, clsLevel) => {
      const list = cls.subclasses || [];
      if (!list.length) return '<option value="">该职业没有子职业</option>';
      return `<option value="">未选择子职业</option>` + list.map((s) => {
        const locked = clsLevel < s.level;
        return `<option value="${s.id}" ${s.id === cur ? 'selected' : ''} ${locked ? 'disabled' : ''}>${esc(s.name)}${s.nameEn ? ' · ' + esc(s.nameEn) : ''}${locked ? `（${s.level}级解锁）` : ''}</option>`;
      }).join('');
    };

    const mcHtml = mc.map((c, i) => {
      const idx = i + 1;
      const cdd = classData(c.id);
      return `<div class="list-row">
        <div class="field"><label class="field-label">兼职职业</label>
          <select class="select" data-mc="${idx}" data-mc-field="id">
            ${D.classes.map((x) => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
          </select></div>
        <div class="field"><label class="field-label">等级</label>
          <div class="stepper">
            <button type="button" data-mc-step="${idx}" data-delta="-1" aria-label="降低兼职等级">${icon('minus')}</button>
            <input type="text" value="${num(c.level)}" readonly>
            <button type="button" data-mc-step="${idx}" data-delta="1" aria-label="提升兼职等级">${icon('plus')}</button>
          </div></div>
        <div class="field"><label class="field-label">子职业</label>
          <select class="select" data-mc="${idx}" data-mc-field="subclass">
            ${subOptions(cdd, c.subclass, c.level)}
          </select></div>
        <button type="button" class="icon-btn icon-btn--sm rm" data-mc-remove="${idx}" title="移除兼职" aria-label="移除兼职">${icon('trash')}</button>
      </div>`;
    }).join('');

    const maxPrimary = 20 - otherLevels;
    const featPreview = cd.features.filter((f) => f.level <= primary.level);

    return `
      <div class="ch-panel-head"><h2>${icon('shield')}职业与子职业</h2><p>主职业决定生命骰、豁免与核心特性；可以添加兼职职业（总等级不超过 20）。</p></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fClass">主职业</label>
          <select class="select" id="fClass" data-change="class">
            ${D.classes.map((x) => `<option value="${x.id}" ${x.id === primary.id ? 'selected' : ''}>${esc(x.name)}${x.nameEn ? ' · ' + esc(x.nameEn) : ''}</option>`).join('')}
          </select></div>
        <div class="field"><label class="field-label" for="fSub">主职业子职业</label>
          <select class="select" id="fSub" data-change="subclass">
            ${subOptions(cd, primary.subclass, primary.level)}
          </select>
          <span class="field-hint">${cd.subclasses.length ? `共 ${cd.subclasses.length} 个子职业，达到所需等级后可选` : '该职业暂无子职业数据'}</span></div>
        <div class="field"><label class="field-label">主职业等级</label>
          <div class="stepper">
            <button type="button" data-primary-step="-1" aria-label="降低主职业等级">${icon('minus')}</button>
            <input type="text" value="${num(primary.level)}" readonly>
            <button type="button" data-primary-step="1" aria-label="提升主职业等级">${icon('plus')}</button>
          </div>
          <span class="field-hint">当前总等级 ${totalLevel()}（主职业 ${primary.level} + 兼职 ${otherLevels}）</span></div>
      </div>
      ${classCardInfo(primary.id)}

      <div class="ch-subhead">兼职职业 <span class="hint">共 ${otherLevels} 级</span></div>
      <div class="list-editor">
        ${mcHtml || '<div class="ch-tip">' + icon('info') + '暂无兼职。添加兼职后，施法等级与职业特性会自动合并计算。</div>'}
      </div>
      <div style="margin-top:10px">
        <button type="button" class="btn btn-sm" data-mc-add ${totalLevel() >= 20 ? 'disabled' : ''}>${icon('plus')} 添加兼职职业</button>
      </div>

      <div class="ch-subhead">已解锁职业特性 <span class="hint">${featPreview.length} 项 · 截至 ${primary.level} 级</span></div>
      <div class="trait-list">
        ${featPreview.map((f) => traitCard(f, { badge: `${f.level}级`, nameEn: f.nameEn, key: `class:${primary.id}:${f.name}`, ownerLevel: primary.level })).join('')}
      </div>
      ${sub ? `<div class="ch-subhead">子职业：${esc(sub.name)} <span class="hint">${(sub.features || []).filter((f) => f.level <= primary.level).length} 项 · 截至 ${primary.level} 级</span></div>
        <div class="trait-list">
          ${(sub.features || []).filter((f) => f.level <= primary.level).map((f) => traitCard(f, { badge: `${f.level}级`, tone: 'sub', nameEn: f.nameEn, key: `sub:${primary.id}/${sub.id}:${f.name}`, ownerLevel: primary.level })).join('') || '<div class="ch-tip">该子职业特性尚未解锁。</div>'}
        </div>` : ''}`;
  }

  /* ============================================================
     步骤 4：属性
     ============================================================ */
  /* ---------------- 掷骰模式：5 组 4d6 弃最低 → 选一组 → 逐项分配 ---------------- */
  const roll4d6 = () => {
    const dice = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)).sort((a, b) => b - a);
    return dice[0] + dice[1] + dice[2];
  };
  function rollPickedSet() {
    const sets = ch.rollSets;
    if (!Array.isArray(sets) || ch.rollPick < 0 || ch.rollPick >= sets.length) return null;
    return sets[ch.rollPick];
  }
  function rollEditor(scores) {
    const sets = Array.isArray(ch.rollSets) && ch.rollSets.length ? ch.rollSets : null;
    const set = rollPickedSet();
    const map = ch.rollMap || {};
    const used = new Set(Object.values(map).filter((x) => Number.isInteger(x) && x >= 0));

    const head = `
      <div class="pb-head roll-head">
        <button type="button" class="btn btn-sm" data-roll-abilities>${icon('dice')} ${sets ? '重新投掷' : '投掷'} 4d6 弃最低（5 组）</button>
        ${sets ? `<button type="button" class="btn btn-sm btn-ghost" data-roll-reset>${icon('refresh')} 重置分配</button>` : ''}
        <span class="dim">每组 6 个数值（4d6 弃最低），挑一组后再分配到六项属性</span>
      </div>`;

    if (!sets) {
      return `${head}<div class="roll-empty">还没有掷骰。点上面的按钮生成 5 组候选数值，挑一组最喜欢的分配到六项属性。</div>`;
    }

    const cards = sets.map((st, i) => {
      const on = i === ch.rollPick;
      return `<button type="button" class="roll-set ${on ? 'is-active' : ''}" data-roll-set="${i}" aria-pressed="${on}">
        <span class="roll-set-head"><b>第 ${i + 1} 组</b>${on ? '<span class="roll-picked">已选</span>' : ''}</span>
        <span class="roll-pills">${st.scores.map((v) => `<span class="roll-pill ${v >= 16 ? 'is-high' : ''} ${v <= 8 ? 'is-low' : ''}"><b>${v}</b><i>${fmtMod(mod(v))}</i></span>`).join('')}</span>
        <span class="roll-set-foot">总和 ${st.total} · 调整值合计 ${fmtMod(st.modSum)}</span>
      </button>`;
    }).join('');

    let assign = `<div class="ch-tip">${icon('info')}先在下面选一组（点卡片），再逐项选择要分配的数值；同一个数值只能用一次。</div>`;
    if (set) {
      const leftCount = ABILITIES.length - used.size;
      const cells = ABILITIES.map((a) => {
        const cur = Number.isInteger(map[a.id]) && map[a.id] >= 0 ? map[a.id] : -1;
        const opts = set.scores.map((v, idx) => {
          const takenByOther = used.has(idx) && idx !== cur;
          return `<option value="${idx}" ${idx === cur ? 'selected' : ''} ${takenByOther ? 'disabled' : ''}>${v}（${fmtMod(mod(v))}）${takenByOther ? ' 已用' : ''}</option>`;
        }).join('');
        return `<div class="ab-cell ${cur >= 0 ? '' : 'is-empty'}">
          <span class="name">${a.name}</span>
          <select class="ab-select" data-roll-assign="${a.id}" aria-label="${a.name}分配数值">
            <option value="">—</option>${opts}
          </select>
          <span class="mod">${cur >= 0 ? fmtMod(mod(scores[a.id])) : '—'}</span>
          <span class="bonus">${cur >= 0 ? `最终 ${scores[a.id]}` : '未分配'}</span>
        </div>`;
      }).join('');
      assign = `<div class="ch-subhead">分配到属性 <span class="hint">${leftCount ? `还有 ${leftCount} 项未分配` : '六项均已分配，可继续调整'}</span></div>
        <div class="ab-input-row">${cells}</div>`;
    }

    return `${head}
      <div class="roll-sets" role="group" aria-label="掷骰候选组">${cards}</div>
      ${assign}`;
  }

  function stepAbilities() {
    const spec = abilitySpec();
    const scores = finalScores();
    const slots = asiSlots();
    const mode = ch.abilityMode;

    const usedStd = ABILITIES.map((a) => num(ch.base[a.id]));
    const dupStd = mode === 'standard' && new Set(usedStd).size !== usedStd.length;
    const pbSpent = ABILITIES.reduce((n, a) => n + (POINT_BUY[num(ch.base[a.id])] || 0), 0);
    const pbLeft = 27 - pbSpent;

    const asiBonus = {};
    for (const s of slots) {
      const st = ch.asi[s.key];
      if (st && st.type === 'asi') {
        if (st.a) asiBonus[st.a] = (asiBonus[st.a] || 0) + 1;
        if (st.b) asiBonus[st.b] = (asiBonus[st.b] || 0) + 1;
      }
    }

    let editor;
    if (mode === 'standard') {
      editor = `<div class="ab-input-row">${ABILITIES.map((a) => `
        <div class="ab-cell">
          <span class="name">${a.name}</span>
          <select class="ab-select" data-base-select="${a.id}" aria-label="${a.name}基础值">
            ${STANDARD_ARRAY.map((v) => `<option value="${v}" ${num(ch.base[a.id]) === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
          <span class="mod">${fmtMod(mod(scores[a.id]))}</span>
          <span class="bonus">最终 ${scores[a.id]}</span>
        </div>`).join('')}</div>
        ${dupStd ? `<div class="field-error" style="margin-top:8px">${icon('alert')} 标准数组的 6 个数值（15/14/13/12/10/8）应各用一次，当前有重复。</div>` : ''}`;
    } else if (mode === 'pointbuy') {
      editor = `<div class="pb-head">
          <span class="pb-budget">购点预算 27</span>
          <span class="pb-remain ${pbLeft < 0 ? 'is-over' : ''}">已花费 <b>${pbSpent}</b> 点，剩余 <b>${pbLeft}</b> 点</span>
          <span class="dim">（8 级 0 点起，15 级 9 点；种族加值不计入购点）</span>
        </div>
        <div class="ab-input-row">${ABILITIES.map((a) => {
          const v = num(ch.base[a.id]);
          return `<div class="ab-cell pb-cell">
            <span class="name">${a.name}</span>
            <div class="stepper">
              <button type="button" data-pb="${a.id}" data-delta="-1" ${v <= 8 ? 'disabled' : ''} aria-label="降低${a.name}">${icon('minus')}</button>
              <input type="text" value="${v}" readonly>
              <button type="button" data-pb="${a.id}" data-delta="1" ${v >= 15 || pbLeft <= 0 ? 'disabled' : ''} aria-label="提升${a.name}">${icon('plus')}</button>
            </div>
            <span class="cost">${POINT_BUY[v] ?? 0} 点</span>
            <span class="mod">${fmtMod(mod(scores[a.id]))}</span>
          </div>`;
        }).join('')}</div>`;
    } else if (mode === 'roll') {
      editor = rollEditor(scores);
    } else {
      editor = `<div class="ab-input-row">${ABILITIES.map((a) => `
        <div class="ab-cell">
          <span class="name">${a.name}</span>
          <input class="val" type="number" min="1" max="20" data-base-input="${a.id}" value="${num(ch.base[a.id])}" aria-label="${a.name}基础值">
          <span class="mod">${fmtMod(mod(scores[a.id]))}</span>
          <span class="bonus">最终 ${scores[a.id]}</span>
        </div>`).join('')}</div>`;
    }

    const slotsHtml = slots.length ? slots.map((s) => {
      const st = slotState(s.key);
      return `<div class="list-row">
        <span class="badge" data-tone="accent">${s.cls} ${s.level}级</span>
        <select class="select select-sm" data-asi="${s.key}" data-asi-field="type" style="width:auto;flex:0 0 auto">
          <option value="asi" ${st.type === 'asi' ? 'selected' : ''}>属性提升</option>
          <option value="feat" ${st.type === 'feat' ? 'selected' : ''}>选择专长</option>
        </select>
        ${st.type === 'feat'
          ? `<select class="select select-sm grow" data-asi="${s.key}" data-asi-field="feat">
              <option value="">选择一个专长…</option>
              ${D.feats.map((f) => `<option value="${f.id}" ${st.feat === f.id ? 'selected' : ''}>${esc(f.name)}${f.prerequisite ? '（' + esc(String(f.prerequisite)) + '）' : ''}</option>`).join('')}
            </select>`
          : `<select class="select select-sm" data-asi="${s.key}" data-asi-field="a" style="flex:1 1 110px">
              <option value="">属性 +1…</option>
              ${ABILITIES.map((a) => `<option value="${a.id}" ${st.a === a.id ? 'selected' : ''}>${a.name} +1（当前 ${scores[a.id]}）</option>`).join('')}
            </select>
            <select class="select select-sm" data-asi="${s.key}" data-asi-field="b" style="flex:1 1 110px">
              <option value="">属性 +1…</option>
              ${ABILITIES.map((a) => `<option value="${a.id}" ${st.b === a.id ? 'selected' : ''}>${a.name} +1（当前 ${scores[a.id]}）</option>`).join('')}
            </select>
            <span class="dim" style="font-size:11px">同选一项即 +2</span>`}
      </div>
      ${(() => {
        if (st.type !== 'feat' || !st.feat) return '';
        const f = D.index.feats.get(st.feat);
        if (!f || !f.choice) return '';
        return `<div class="asi-feat-choice" style="width:100%">${traitCard(f, { key: `feat:${f.id}:${f.name}`, ownerLevel: totalLevel() })}</div>`;
      })()}`;
    }).join('') : '<div class="ch-tip">' + icon('info') + '当前等级还没有属性提升机会（多数职业在 4 / 8 / 12 / 16 / 19 级获得）。</div>';

    const breakdown = ABILITIES.map((a) => {
      const parts = [`基础 ${num(ch.base[a.id])}`];
      if (spec.fixed[a.id]) parts.push(`种族 ${fmtMod(spec.fixed[a.id])}`);
      if (spec.flex && ch.flex[a.id]) parts.push(`自选 ${fmtMod(ch.flex[a.id])}`);
      if (asiBonus[a.id]) parts.push(`提升 ${fmtMod(asiBonus[a.id])}`);
      return `<div class="flex-item"><span>${a.name}</span><span class="mono" style="font-size:12px;color:var(--text-2)">${scores[a.id]} = ${parts.join(' + ').replace(/\+ 种族 -/, '种族 -').replace(/\+ 提升 -/, '提升 -')}</span></div>`;
    }).join('');

    return `
      <div class="ch-panel-head"><h2>${icon('bolt')}属性值</h2><p>力量、敏捷、体质、智力、感知、魅力。最终值 = 基础值 + 种族加值 + 属性提升，上限 20。</p></div>
      <div class="row between row-wrap" style="margin-bottom:14px">
        <div class="seg" role="group" aria-label="属性生成方式">
          <button type="button" data-mode="standard" aria-pressed="${mode === 'standard'}">标准数组</button>
          <button type="button" data-mode="pointbuy" aria-pressed="${mode === 'pointbuy'}">购点</button>
          <button type="button" data-mode="roll" aria-pressed="${mode === 'roll'}">掷骰</button>
          <button type="button" data-mode="manual" aria-pressed="${mode === 'manual'}">手动</button>
        </div>
        <span class="dim" style="font-size:12px">熟练加值 ${fmtMod(pb())}</span>
      </div>
      ${editor}

      <div class="ch-subhead">属性提升与专长 <span class="hint">已获得 ${slots.length} 次</span></div>
      <div class="list-editor">${slotsHtml}</div>

      <div class="ch-subhead">计算明细</div>
      <div class="flex-grid">${breakdown}</div>`;
  }

  /* ============================================================
     步骤 5：技能
     ============================================================ */
  function stepSkills() {
    const saves = saveProfs();
    const cd = classData(ch.classes[0].id);
    const bg = D.index.backgrounds.get(ch.background);
    const profCount = ch.skills.length;
    return `
      <div class="ch-panel-head"><h2>${icon('target')}技能与豁免</h2><p>点击技能行切换熟练（熟练加值 +${pb()}）；再次点击左侧标记可切换专精（再加 ${pb()}）。</p></div>
      <div class="pick-info">
        <b>豁免熟练</b>（来自职业）：${ABILITIES.map((a) => `<span class="chip" style="height:26px;margin-right:4px;${saves.has(a.id) ? 'color:var(--accent);border-color:rgba(var(--accent-rgb),.45)' : ''}">${a.name} ${fmtMod(mod(finalScores()[a.id]) + (saves.has(a.id) ? pb() : 0))}</span>`).join('')}
        <div style="margin-top:8px"><b>职业可选技能</b>：从「${esc(cd.skillChoices.join('、'))}」中选择 ${cd.skillCount} 项</div>
        ${bg ? `<div style="margin-top:2px"><b>背景技能</b>：${esc(bg.skills.join('、'))}</div>` : ''}
      </div>
      <div class="ch-subhead">技能列表 <span class="hint">已熟练 ${profCount} 项 · 专精 ${ch.expertise.length} 项</span></div>
      <div class="skill-table">
        ${SKILLS.map((s) => {
          const prof = ch.skills.includes(s.name);
          const exp = ch.expertise.includes(s.name);
          const ab = ABILITIES.find((a) => a.id === s.ability);
          return `<div class="skill-row ${prof ? 'is-prof' : ''} ${exp ? 'is-expert' : ''}" data-skill-row="${esc(s.name)}">
            <button type="button" class="mini-check" data-skill="${esc(s.name)}" aria-label="切换${s.name}熟练" aria-pressed="${prof}">${icon('check')}</button>
            <span class="sname">${esc(s.name)} <i>${ab ? ab.short : ''}</i></span>
            <span class="sbonus">${fmtMod(skillBonus(s.name))}</span>
            <button type="button" class="expert-box" data-expert="${esc(s.name)}" title="切换专精（需先熟练）" aria-pressed="${exp}">★</button>
          </div>`;
        }).join('')}
      </div>
      <div class="ch-tip" style="margin-top:12px">
        <button type="button" class="btn btn-sm" data-apply-bg-skills ${bg ? '' : 'disabled'}>${icon('check')} 应用背景技能</button>
        <button type="button" class="btn btn-sm btn-ghost" data-clear-skills>清空已选技能</button>
      </div>`;
  }

  /* ============================================================
     步骤 6：战斗
     ============================================================ */
  function stepCombat() {
    const armor = D.equipment.armor.filter((a) => a.type !== '盾牌');
    const scores = finalScores();
    const weapons = D.equipment.weapons;
    const p = unarmedProfile();
    const nat = naturalArmorProfile();
    const bestMod = Math.max(abilityMod('strength'), abilityMod('dexterity'));
    const isFinesse = (w) => (w.properties || []).some((p) => p.includes('灵巧'));
    const isRanged = (w) => w.type === 'ranged';

    return `
      <div class="ch-panel-head"><h2>${icon('heart')}战斗数据</h2><p>生命值、护甲等级与武器攻击。带占位符的输入留空时会自动计算。</p></div>

      <div class="ch-subhead">生命值 <span class="hint">自动计算 ${autoHP()}（首级取最大值，之后取平均值）</span></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fHpMax">最大生命值（留空自动）</label>
          <input class="input" id="fHpMax" type="number" min="1" data-nullable="hpOverride" value="${ch.hpOverride ?? ''}" placeholder="${autoHP()}"></div>
        <div class="field"><label class="field-label" for="fHpCur">当前生命值（留空取满）</label>
          <input class="input" id="fHpCur" type="number" min="0" data-nullable="hpCurrent" value="${ch.hpCurrent ?? ''}" placeholder="${maxHP()}"></div>
        <div class="field"><label class="field-label" for="fHpTemp">临时生命值</label>
          <input class="input" id="fHpTemp" type="number" min="0" data-bind="hpTemp" value="${num(ch.hpTemp)}"></div>
        <div class="field"><label class="field-label">生命骰</label>
          <input class="input" value="${esc(hitDiceText())}" readonly></div>
      </div>

      <div class="ch-subhead">护甲等级 <span class="hint">自动 AC ${nat.ac}${nat.active.length ? ' · ' + nat.active.map((x) => esc(x.label)).join(' / ') : ''}</span></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fArmor">护甲</label>
          <select class="select" id="fArmor" data-change="armor">
            <option value="">无护甲（${esc(nat.baseFormula)}）</option>
            ${armor.map((a) => `<option value="${a.id}" ${ch.armor === a.id ? 'selected' : ''}>${esc(a.name)}（${a.type} · AC ${a.baseAC}${a.addDex ? (a.maxDex == null ? ' + 敏捷' : ` + 敏捷（上限 ${a.maxDex}）`) : ''}）</option>`).join('')}
          </select></div>
        <div class="field"><label class="field-label">盾牌</label>
          <label class="check" style="height:38px;align-items:center">
            <input type="checkbox" data-change="shield" ${ch.shield ? 'checked' : ''}><span class="box">${icon('check')}</span><span>持握盾牌（AC +2）</span>
          </label></div>
        <div class="field"><label class="field-label" for="fAcOverride">AC 手动覆盖（留空自动）</label>
          <input class="input" id="fAcOverride" type="number" min="1" data-nullable="acOverride" value="${ch.acOverride ?? ''}" placeholder="${nat.ac}"></div>
        <div class="field"><label class="field-label">其他战斗数据</label>
          <div class="row row-wrap" style="gap:6px;padding-top:4px">
            <span class="badge">先攻 ${fmtMod(abilityMod('dexterity'))}</span>
            <span class="badge">速度 ${speed()} 尺</span>
            <span class="badge">被动察觉 ${10 + skillBonus('察觉')}</span>
            <span class="badge">熟练 ${fmtMod(pb())}</span>
          </div></div>
        ${ch.race === 'warforged' ? `<div class="field"><label class="field-label" for="fWfMode">综合防护模式</label>
          <select class="select" id="fWfMode" data-change="warforgedArmorMode">
            ${(D.naturalArmor.sources.find((s) => s.owner === 'warforged') || {}).modes.map((m) => `<option value="${m.id}" ${(ch.warforgedArmorMode || 'darkwood') === m.id ? 'selected' : ''}>${esc(m.name)} · ${esc(m.formulaText)}</option>`).join('')}
          </select></div>` : ''}
        ${ch.race === 'tortle' ? `<div class="field"><label class="field-label">主动防御</label>
          <label class="check" style="height:38px;align-items:center">
            <input type="checkbox" data-change="tortleShell" ${ch.tortleShell ? 'checked' : ''}><span class="box">${icon('check')}</span><span>龟壳防御（AC +4，期间倒地）</span>
          </label></div>` : ''}
        ${ch.variant === 'beasthide' ? `<div class="field"><label class="field-label">主动防御</label>
          <label class="check" style="height:38px;align-items:center">
            <input type="checkbox" data-change="beasthideShift" ${ch.beasthideShift ? 'checked' : ''}><span class="box">${icon('check')}</span><span>兽皮化形（AC +1，1d6 临时生命）</span>
          </label></div>` : ''}
      </div>

      <div class="ch-natural-ac" id="naturalArmorProfile">
        <div class="ch-unarmed-head">
          <b>${icon('shield')} 无甲防御 / 天生护甲 · 自动 AC ${nat.ac}</b>
          <span class="badge" data-tone="accent">${esc(nat.baseLabel)} ${esc(nat.baseFormula)}${nat.shieldBonus ? ' + 盾牌 2' : ''}${nat.bonusSum ? ` + 加值 ${nat.bonusSum}` : ''}</span>
        </div>
        ${nat.active.length ? `<div class="ch-unarmed-sources"><span>生效来源</span>${nat.active.map((s) => `<span class="chip">${esc(s.label)} · ${esc(s.formulaText)}</span>`).join('')}</div>` : `<div class="ch-unarmed-meta">当前没有种族或职业的天生护甲 / 无甲防御生效，按基础 10 + 敏捷调整值 计算。</div>`}
        ${nat.inactive.length ? `<div class="notice" style="margin-top:8px">${icon('info')}<div>${nat.inactive.map((s) => `${esc(s.label)}未生效：${esc(s.reason)}`).join('；')}</div></div>` : ''}
        ${nat.notes.length ? `<div class="ch-unarmed-note">${nat.notes.map(esc).join(' ')}</div>` : ''}
      </div>

      ${(() => {
        const se = styleEffects();
        if (!se.fs) return '';
        const chips = [];
        if (se.acBonus) chips.push('防御 · AC +1（穿甲时）');
        if (se.rangedAtkBonus) chips.push('箭术 · 远程攻击检定 +2');
        if (se.meleeDmgBonus) chips.push('对决 · 伤害掷骰 +2');
        return `<div class="ch-natural-ac" id="fightingStyleProfile">
        <div class="ch-unarmed-head">
          <b>${icon('sword')} 战斗风格 · ${esc(se.fs.name)}</b>
          <span class="badge" data-tone="violet">来源：${esc(se.fs.owner)}</span>
        </div>
        <div class="ch-unarmed-meta">${esc(FS_DESC[se.fs.id] || '')}</div>
        ${chips.length ? `<div class="ch-unarmed-sources"><span>已生效</span>${chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>` : ''}
        ${se.inactive.length ? `<div class="notice" style="margin-top:8px">${icon('info')}<div>${se.inactive.map((s) => `${esc(s.label)}未生效：${esc(s.reason)}`).join('；')}</div></div>` : ''}
        ${se.notes.length ? `<div class="notice" style="margin-top:8px">${icon('info')}<div>${se.notes.map(esc).join('；')}</div></div>` : ''}
        <div class="ch-unarmed-note">箭术 / 对决的加值会自动应用到「从装备库添加」且未手动修改过的攻击行；手动改过命中或伤害的行保留手填数值。</div>
      </div>`;
      })()}

      <div class="ch-subhead">武器与攻击 <span class="hint">命中 = 熟练 + 属性调整值${styleEffects().fs && styleEffects().fs.id === 'archery' ? '；箭术另 +2（远程）' : ''}</span></div>
      <div class="list-editor">
        ${ch.attacks.map((a, i) => `<div class="atk-row${a.unarmed ? ' is-auto' : ''}">
          <input class="input aname" data-atk="${i}" data-atk-field="name" value="${esc(a.name || '')}" placeholder="攻击名称">
          <input class="input" data-atk="${i}" data-atk-field="hit" value="${esc(a.hit || '')}" placeholder="命中" aria-label="命中加值">
          <input class="input" data-atk="${i}" data-atk-field="dmg" value="${esc(a.dmg || '')}" placeholder="伤害" aria-label="伤害">
          <button type="button" class="icon-btn icon-btn--sm" data-atk-remove="${i}" aria-label="移除攻击">${icon('x')}</button>
        </div>`).join('')}
      </div>
      <div class="row row-wrap" style="margin-top:10px">
        <select class="select select-sm" id="fWeaponPick" style="flex:1 1 220px" aria-label="选择武器">
          <option value="">从装备库选择武器添加…</option>
          ${weapons.map((w) => w.category === 'unarmed'
            ? `<option value="${w.id}">${esc(p.label)} · ${esc(p.damage)} ${esc(p.damageType)} · 命中 ${p.hit}${p.sources.length ? ' · 已增强' : ''}</option>`
            : `<option value="${w.id}">${esc(w.name)} · ${esc(w.damage)} ${esc(w.damageType)}${w.category === 'magic' ? ' · 魔法' : ''}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-sm" data-atk-add>${icon('plus')} 添加武器</button>
      </div>

      <div class="ch-unarmed" id="unarmedProfile">
        <div class="ch-unarmed-head">
          <b>${icon('sword')} 徒手打击 · ${esc(p.label)}</b>
          <span class="badge" data-tone="accent">命中 ${p.hit} · 伤害 ${esc(p.dmg)}</span>
        </div>
        <div class="ch-unarmed-meta">基础伤害 ${esc(p.baseDamage)} + 力量调整值 钝击 ｜ 当前使用 ${esc(p.abilityNote)} ${fmtMod(p.mod)}</div>
        ${p.sources.length ? `<div class="ch-unarmed-sources"><span>生效增强</span>${p.sources.map((s) => `<span class="chip">${esc(s.ownerName)} · ${esc(s.label)}${s.dice ? ' ' + esc(s.dice) : ''}${s.level ? `（${s.level}级）` : ''}</span>`).join('')}</div>` : ''}
        ${p.inactive.length ? `<div class="notice" style="margin-top:8px">${icon('info')}<div>${p.inactive.map((s) => `${esc(s.ownerName)}·${esc(s.label)}未生效：${esc(s.reason || s.requireNote || '')}`).join('；')}</div></div>` : ''}
        ${p.ruleNote ? `<div class="ch-unarmed-note">${esc(p.ruleNote)}</div>` : ''}
      </div>
      <div class="ch-tip">${icon('info')}近战默认用力量、远程默认用敏捷；灵巧武器自动取较高者（当前力量 ${fmtMod(abilityMod('strength'))} / 敏捷 ${fmtMod(abilityMod('dexterity'))}）。徒手攻击会随种族、职业等级、护甲与特性选择自动重算。</div>`;
  }

  /* ============================================================
     步骤 7：施法
     ============================================================ */
  function stepSpells() {
    const info = castingInfo();
    const cspells = choiceSpells();
    const cinfo = choiceCastInfo();
    const choiceChipHtml = (list) => `<div class="spell-chips">${list.map((x) => `<span class="spell-chip">${esc(x.spell.name)}<span class="lv">${x.spell.level === 0 ? '戏法' : x.spell.level + '环'}</span>${x.note ? `<span class="sp-note">${esc(x.note)}</span>` : ''}</span>`).join('')}</div>`;
    if (!info && !cspells.length) {
      const pending = choiceEntries().filter((e) => e.spec.kind === 'spell' && (!e.needLevel || totalLevel() >= e.needLevel) && (e.spec.groups || []).some((g) => groupUnlocked(g, e.ownerLevel == null ? 99 : e.ownerLevel)));
      const pendingHtml = pending.length
        ? `<div class="notice" style="margin-top:12px">${icon('sparkles')}<div>已解锁的特性「${esc(pending.map((e) => e.featureName).join('、'))}」可以从法术列表中选择法术——请到「职业」章节的对应特性里挑选。</div></div>`
        : '';
      return `
        <div class="ch-panel-head"><h2>${icon('sparkles')}施法</h2><p>当前职业组合没有施法能力。</p></div>
        <div class="notice">${icon('info')}<div>你选择的职业（${esc(ch.classes.map((c) => classData(c.id).name).join('、'))}）不是施法职业。若子职业或种族赋予施法能力，可在对应章节的特性中直接选择法术。</div></div>${pendingHtml}`;
    }

    const featureSpellSection = cspells.length ? `
      <div class="ch-subhead">特性法术 <span class="hint">共 ${cspells.length} 个 · 在「职业」章节对应特性中修改</span></div>
      ${choiceChipHtml(cspells)}
      ${[...new Set(cspells.map((x) => x.note).filter(Boolean))].map((n) => `<div class="ch-tip">${icon('info')}${esc(n)}</div>`).join('')}` : '';

    if (!info) {
      return `
        <div class="ch-panel-head"><h2>${icon('sparkles')}施法</h2><p>职业本身不施法，但特性赋予了施法能力：以下法术来自特性。</p></div>
        <dl class="cmp-stat-grid">
          <div class="cmp-stat"><dt>施法属性</dt><dd>${cinfo ? `${esc(cinfo.ability)}（${fmtMod(abilityMod(cinfo.abilityId))}）` : '—'}</dd></div>
          <div class="cmp-stat"><dt>法术豁免 DC</dt><dd>${cinfo ? cinfo.dc : '—'}</dd></div>
          <div class="cmp-stat"><dt>法术攻击加值</dt><dd>${cinfo ? fmtMod(cinfo.atk) : '—'}</dd></div>
          <div class="cmp-stat"><dt>来源特性</dt><dd>${esc([...new Set(cspells.map((x) => x.featureName))].join('、'))}</dd></div>
        </dl>
        ${featureSpellSection}`;
    }

    const slotsInfo = spellSlots();
    const casters = castingClasses().map((c) => c.id);
    const slotsHtml = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((lv) => {
      const n = slotsInfo.slots[lv - 1] || 0;
      return `<span class="slot-chip ${n ? '' : 'off'}">${lv}环 ${n ? '×' + n : '—'}</span>`;
    }).join('') + (slotsInfo.pact ? `<span class="slot-chip">契约 ×${slotsInfo.pact.count}（${slotsInfo.pact.level}环，短休恢复）</span>` : '');

    const groups = [];
    for (let lv = 0; lv <= 9; lv++) {
      const ids = ch.spells.filter((id) => { const s = D.index.spells.get(id); return s && s.level === lv; });
      groups.push(`
        <div class="spell-group">
          <div class="spell-group-head">
            <span>${lv === 0 ? '戏法' : lv + '环法术'}</span><span class="n">${ids.length} 个</span>
            <button type="button" class="btn btn-xs btn-sm btn-ghost add" data-spell-pick="${lv}" data-casters="${casters.join(',')}">${icon('plus')} 添加${lv === 0 ? '戏法' : lv + '环法术'}</button>
          </div>
          <div class="spell-chips">
            ${ids.map((id) => { const s = D.index.spells.get(id); return `<span class="spell-chip">${esc(s.name)}<span class="lv">${esc(s.nameEn || '')}</span><button type="button" data-spell-remove="${id}" aria-label="移除${esc(s.name)}">${icon('x')}</button></span>`; }).join('') || '<span class="sheet-empty">尚未选择</span>'}
          </div>
        </div>`);
    }

    return `
      <div class="ch-panel-head"><h2>${icon('sparkles')}施法</h2><p>根据职业等级自动计算法术位、豁免 DC 与法术攻击加值，并从资料库挑选法术。</p></div>
      <dl class="cmp-stat-grid">
        <div class="cmp-stat"><dt>施法属性</dt><dd>${esc(info.ability)}（${fmtMod(abilityMod(info.abilityId))}）</dd></div>
        <div class="cmp-stat"><dt>法术豁免 DC</dt><dd>${info.dc}</dd></div>
        <div class="cmp-stat"><dt>法术攻击加值</dt><dd>${fmtMod(info.atk)}</dd></div>
        <div class="cmp-stat"><dt>施法职业</dt><dd>${esc(D.classLabel(info.main))}${castingClasses().length > 1 ? ` 等 ${castingClasses().length} 个` : ''}</dd></div>
      </dl>
      <div class="ch-subhead">法术位</div>
      <div class="slot-chips">${slotsHtml}</div>
      <div class="ch-subhead">已选法术 <span class="hint">共 ${ch.spells.length} 个</span></div>
      ${groups.join('')}
      ${featureSpellSection}`;
  }

  /* ============================================================
     步骤 8：装备
     ============================================================ */
  function stepEquipment() {
    const bg = D.index.backgrounds.get(ch.background);
    return `
      <div class="ch-panel-head"><h2>${icon('package')}装备与财富</h2><p>记录携带的物品与钱币，会显示在角色卡的装备栏。</p></div>
      <div class="row row-wrap" style="margin-bottom:12px">
        <button type="button" class="btn btn-sm" data-load-bg-equip ${bg ? '' : 'disabled'}>${icon('check')} 载入背景起始装备${bg ? `（${esc(bg.name)}）` : ''}</button>
        <button type="button" class="btn btn-sm btn-ghost" data-add-equip>${icon('plus')} 添加物品</button>
      </div>
      <div class="list-editor">
        ${ch.equipment.map((e, i) => `<div class="list-row">
          <div class="field"><label class="field-label">物品名称</label><input class="input" data-equip="${i}" data-equip-field="name" value="${esc(e.name || '')}" placeholder="如：长剑、治疗药水"></div>
          <div class="field" style="flex:0 0 90px"><label class="field-label">数量</label><input class="input" type="number" min="1" data-equip="${i}" data-equip-field="qty" value="${num(e.qty) || 1}"></div>
          <button type="button" class="icon-btn icon-btn--sm rm" data-equip-remove="${i}" aria-label="移除物品">${icon('trash')}</button>
        </div>`).join('') || '<div class="ch-tip">' + icon('info') + '还没有物品。点击「载入背景起始装备」或手动添加。</div>'}
      </div>

      <div class="ch-subhead">财富</div>
      <div class="money-row">
        ${['pp', 'gp', 'ep', 'sp', 'cp'].map((k) => `<label class="money-cell"><span>${k.toUpperCase()}</span><input type="number" min="0" data-money="${k}" value="${num(ch.money[k])}" aria-label="${k}"></label>`).join('')}
      </div>
      <div class="ch-tip">${icon('info')}1 金币（gp）= 10 银币（sp）= 100 铜币（cp）；铂金币（pp）= 10 gp。</div>`;
  }

  /* ============================================================
     步骤 9：故事
     ============================================================ */
  function stepStory() {
    const traits = ['我说话时总带着一种不容置疑的自信。', '我喜欢在安静的地方读书，偶尔抬头观察别人。', '我对任何赌局都难以抗拒。', '我从不拒绝一杯好酒。', '我说话直接，常常冒犯别人。', '我总是把最值钱的东西藏在最不起眼的地方。'];
    return `
      <div class="ch-panel-head"><h2>${icon('book')}角色扮演</h2><p>性格、理想、羁绊与缺陷，让角色从一张数值表变成一个有血有肉的人。</p></div>
      <div class="ch-grid">
        <div class="field"><label class="field-label" for="fPersonality">性格特质</label>
          <textarea class="textarea" id="fPersonality" data-bind="personality" rows="2" placeholder="角色平时给人的印象">${esc(ch.personality)}</textarea></div>
        <div class="field"><label class="field-label" for="fIdeals">理想</label>
          <textarea class="textarea" id="fIdeals" data-bind="ideals" rows="2" placeholder="角色追求或信奉的东西">${esc(ch.ideals)}</textarea></div>
        <div class="field"><label class="field-label" for="fBonds">羁绊</label>
          <textarea class="textarea" id="fBonds" data-bind="bonds" rows="2" placeholder="角色与某个人、地点或物品的联系">${esc(ch.bonds)}</textarea></div>
        <div class="field"><label class="field-label" for="fFlaws">缺陷</label>
          <textarea class="textarea" id="fFlaws" data-bind="flaws" rows="2" placeholder="角色的弱点、执念或致命习惯">${esc(ch.flaws)}</textarea></div>
        <div class="field span-all"><label class="field-label" for="fBackstory">背景故事</label>
          <textarea class="textarea" id="fBackstory" data-bind="backstory" rows="6" placeholder="角色的来历、经历与目标……">${esc(ch.backstory)}</textarea></div>
      </div>
      <div class="ch-tip">${icon('info')}没有灵感？<button type="button" class="btn btn-ghost btn-sm" data-random-traits>随机填入一条性格特质</button>
        <button type="button" class="btn btn-ghost btn-sm" data-random-story>随机生成背景故事段落</button></div>
      <template id="traitPool">${esc(JSON.stringify(traits))}</template>`;
  }

  const STEP_RENDERERS = {
    identity: stepIdentity, race: stepRace, class: stepClass, abilities: stepAbilities,
    skills: stepSkills, combat: stepCombat, spells: stepSpells, equipment: stepEquipment, story: stepStory,
  };

  /* ============================================================
     渲染
     ============================================================ */
  function renderSteps() {
    $('#steps').innerHTML = STEPS.map((s, i) => `
      <button type="button" class="ch-step-btn ${i === step ? 'is-active' : ''}" data-step="${i}" aria-current="${i === step}">
        <span class="n">${i + 1}</span>${esc(s.name)}
      </button>`).join('');
  }
  function renderPanel() {
    const s = STEPS[step];
    $('#stepPanel').innerHTML = `
      ${STEP_RENDERERS[s.id]()}
      <div class="ch-step-foot">
        <button type="button" class="btn btn-ghost" data-nav="-1" ${step === 0 ? 'disabled' : ''}>${icon('arrow-left')} 上一步</button>
        <span class="dim" style="font-size:12px;align-self:center">${step + 1} / ${STEPS.length}</span>
        <button type="button" class="btn btn-primary" data-nav="1" ${step === STEPS.length - 1 ? 'disabled' : ''}>下一步 ${icon('arrow-right')}</button>
      </div>`;
  }
  function renderAll() {
    ch.level = totalLevel();
    syncUnarmedAttacks();
    syncWeaponAttackRows();
    renderSteps();
    renderPanel();
    renderSheet();
    saveDraft();
  }
  function renderStep() {
    ch.level = totalLevel();
    syncUnarmedAttacks();
    syncWeaponAttackRows();
    renderSteps();
    renderPanel();
    renderSheet();
    saveDraft();
  }

  /* ============================================================
     队伍联动：保存角色到队伍 + 实时同步状态 + 队伍长休
     ============================================================ */
  function partySnapshot() {
    const r = raceObj(), v = variantObj();
    const classes = ch.classes.map((c) => classData(c.id).name).join(' / ');
    const atks = (ch.attacks || []).filter((a) => a && (a.name || '').trim()).slice(0, 4)
      .map((a) => `${a.name}（${a.hit || ''} · ${a.dmg || ''}）`).join('；');
    return {
      id: ch._partyId || undefined,
      name: (ch.name || '未命名角色').trim(),
      player: ch.player || '',
      raceName: r.name + (v ? ` · ${v.name}` : ''),
      className: classes,
      level: totalLevel(),
      maxHp: maxHP(),
      hp: curHP(),
      hpTemp: num(ch.hpTemp),
      ac: finalAC(),
      passive: 10 + skillBonus('察觉'),
      initiativeMod: abilityMod('dexterity'),
      attackSummary: atks,
      updatedAt: Date.now(),
    };
  }
  function syncPartyLive() {
    const P = TB.party;
    if (!P || !ch._partyId) return;
    const active = P.bookActive ? P.bookActive() : null;
    if (!active || !P.bookById(active.id, ch._partyId)) return;
    const hp = curHP(), temp = num(ch.hpTemp);
    const dirty = ch._partySyncHp !== hp || ch._partySyncTemp !== temp;
    const snap = partySnapshot();
    if (!dirty) { delete snap.hp; delete snap.hpTemp; }
    ch._partySyncHp = hp; ch._partySyncTemp = temp;
    P.bookUpsertMember(active.id, snap);
  }
  function saveToParty() {
    const P = TB.party;
    if (!P) { TB.ui.toast('队伍模块未加载', 'error'); return; }
    if (!ch._partyId) ch._partyId = 'pm_' + Math.random().toString(36).slice(2, 9);
    const active = P.bookActive();
    const exists = !!(active && P.bookById(active.id, ch._partyId));
    const snap = partySnapshot();
    if (exists) { delete snap.hp; delete snap.hpTemp; }
    ch._partySyncHp = curHP(); ch._partySyncTemp = num(ch.hpTemp);
    const res = P.upsertIntoActiveBook(snap);
    ch._partyId = res.member.id;
    saveDraft();
    const pname = (P.bookActive() || {}).name || '我的队伍';
    TB.ui.toast(`已把「${res.member.name}」存入队伍构筑 · ${pname}；用「队伍构筑」页面推送到战斗追踪器 / 城主辅助`, 'success', 3200);
  }
  function partyLongRest() {
    const P = TB.party;
    if (!P) return;
    const active = P.bookActive();
    if (!active) { TB.ui.toast('队伍构筑里还没有队伍', 'warning'); return; }
    const party = P.bookLongRest(active.id);
    const count = party ? party.members.length : 0;
    if (ch._partyId && P.bookById(active.id, ch._partyId)) {
      ch.hpCurrent = null;
      ch.hpTemp = 0;
      ch._partySyncHp = maxHP();
      ch._partySyncTemp = 0;
      renderAll();
    }
    TB.ui.toast(`队伍长休完成：${count} 名角色已回满 HP 并清空全部状态`, 'success', 2400);
  }
  function reconcileParty() {
    const P = TB.party;
    if (!P || !ch._partyId) return;
    /* 运行时队伍（从队伍构筑推送来的快照）里若有本角色，跟随其战斗状态 */
    const m = P.byId(ch._partyId);
    if (!m) return;
    if (m.hp !== curHP() || m.hpTemp !== num(ch.hpTemp)) {
      ch.hpCurrent = m.hp;
      ch.hpTemp = m.hpTemp;
      renderAll();
    }
    ch._partySyncHp = curHP();
    ch._partySyncTemp = num(ch.hpTemp);
  }
  if (TB.party) TB.party.subscribe((data, detail) => {
    if (!ch._partyId) return;
    const m = TB.party.byId(ch._partyId);
    if (!m) return;
    if (detail && detail.reason === 'longRest') {
      ch.hpCurrent = null; ch.hpTemp = 0;
      ch._partySyncHp = maxHP(); ch._partySyncTemp = 0;
      renderAll();
    } else if (m.hp !== ch._partySyncHp || m.hpTemp !== ch._partySyncTemp) {
      ch.hpCurrent = m.hp; ch.hpTemp = m.hpTemp;
      ch._partySyncHp = m.hp; ch._partySyncTemp = m.hpTemp;
      renderSheet(); saveDraft();
    }
  });

  /* 打印 / 另存为 PDF：以角色名作为默认文件名（浏览器取 document.title） */
  const ORIG_TITLE = document.title;
  function setPrintTitle() {
    const name = (ch.name || '未命名角色').trim().replace(/[\\/:*?"<>|]/g, '_');
    document.title = `${name} · 角色卡`;
  }
  const restoreTitle = () => { document.title = ORIG_TITLE; };
  window.addEventListener('beforeprint', setPrintTitle);
  window.addEventListener('afterprint', restoreTitle);

  /* 草稿自动保存（防抖） */
  let draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      TB.store.set(DRAFT_KEY, { ch, updatedAt: Date.now() });
      syncPartyLive();
      const el = $('#saveState');
      if (el) el.innerHTML = `${icon('check')}草稿已自动保存 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    }, 350);
  }

  /* ============================================================
     交互
     ============================================================ */
  const panel = () => $('#stepPanel');

  /* 文本 / 数字类字段：只更新状态与预览 */
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.bind) {
      ch[el.dataset.bind] = el.type === 'number' ? num(el.value) : el.value;
      renderSheet(); saveDraft();
    } else if (el.dataset.nullable) {
      ch[el.dataset.nullable] = el.value === '' ? null : num(el.value);
      renderSheet(); saveDraft();
    } else if (el.dataset.baseInput) {
      ch.base[el.dataset.baseInput] = clamp(num(el.value) || 8, 3, 20);
      refreshAbilityCells();
      saveDraft();
    }
    if (el.dataset.atk) {
      const i = Number(el.dataset.atk);
      if ((el.dataset.atkField === 'hit' || el.dataset.atkField === 'dmg') && ch.attacks[i]) ch.attacks[i].auto = false;
      ch.attacks[i][el.dataset.atkField] = el.value;
      renderSheet(); saveDraft();
    }
    if (el.dataset.equip) {
      const i = Number(el.dataset.equip);
      ch.equipment[i][el.dataset.equipField] = el.dataset.equipField === 'qty' ? Math.max(1, num(el.value)) : el.value;
      renderSheet(); saveDraft();
    }
    if (el.dataset.money) {
      ch.money[el.dataset.money] = Math.max(0, num(el.value));
      renderSheet(); saveDraft();
    }
  });

  /* 下拉类字段 */
  document.addEventListener('change', (e) => {
    const el = e.target;
    const chg = el.dataset.change;
    if (chg === 'race') {
      ch.race = el.value; ch.variant = ''; ch.flex = {};
      renderStep();
    } else if (chg === 'variant') {
      ch.variant = el.value; ch.flex = {};
      renderStep();
    } else if (chg === 'class') {
      ch.classes[0].id = el.value;
      ch.classes[0].subclass = '';
      renderStep();
    } else if (chg === 'subclass') {
      ch.classes[0].subclass = el.value;
      renderStep();
    } else if (chg === 'armor') {
      ch.armor = el.value; renderStep();
    } else if (chg === 'shield') {
      ch.shield = el.checked; renderStep();
    } else if (chg === 'warforgedArmorMode' || chg === 'tortleShell' || chg === 'beasthideShift') {
      ch[chg] = el.type === 'checkbox' ? el.checked : el.value;
      renderStep();
    } else if (chg === 'background') {
      ch.background = el.value;
      const b = D.index.backgrounds.get(el.value);
      if (b) {
        const added = [];
        for (const sk of b.skills || []) if (!ch.skills.includes(sk)) { ch.skills.push(sk); added.push(sk); }
        if (added.length) TB.ui.toast(`已加入背景技能：${added.join('、')}`, 'success');
      }
      renderStep();
    } else if (el.dataset.baseSelect) {
      ch.base[el.dataset.baseSelect] = num(el.value);
      renderStep();
    } else if (el.dataset.rollAssign) {
      const set = rollPickedSet();
      if (!set) return;
      const ab = el.dataset.rollAssign;
      const idx = el.value === '' ? -1 : Number(el.value);
      ch.rollMap = ch.rollMap || {};
      // 同一个数值只能分给一项属性：若已被别的属性占用，先把那边释放
      if (idx >= 0) for (const k of Object.keys(ch.rollMap)) if (k !== ab && ch.rollMap[k] === idx) { ch.rollMap[k] = -1; ch.base[k] = 10; }
      ch.rollMap[ab] = idx;
      ch.base[ab] = idx >= 0 ? set.scores[idx] : 10;
      renderStep();
    } else if (el.dataset.asi) {
      const st = slotState(el.dataset.asi);
      const field = el.dataset.asiField;
      st[field] = el.value;
      if (field === 'type' && el.value === 'asi') { st.a = st.a || ''; st.b = st.b || ''; }
      renderStep();
    } else if (el.dataset.mc !== undefined) {
      const idx = Number(el.dataset.mc);
      ch.classes[idx][el.dataset.mcField] = el.value;
      if (el.dataset.mcField === 'id') ch.classes[idx].subclass = '';
      renderStep();
    }
  });

  /* 点击类交互 */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const hit = (sel) => t.closest(sel);

    /* 可选特性：选项 / 技能 */
    const cpick = hit('[data-choice-pick]');
    if (cpick) { handleChoicePick(cpick.dataset.choicePick, cpick.dataset.choiceVal); return; }
    /* 可选特性：法术选择弹层 */
    const cspell = hit('[data-choice-spell]');
    if (cspell) { openChoiceSpellPicker(cspell.dataset.choiceSpell, Number(cspell.dataset.group)); return; }
    /* 可选特性：移除已选法术 */
    const cspellRm = hit('[data-choice-spell-rm]');
    if (cspellRm) {
      const key = cspellRm.dataset.choiceSpellRm;
      setChoice(key, choiceGet(key).filter((id) => id !== cspellRm.dataset.spell));
      renderStep();
      return;
    }

    /* 角色卡区域 → 右侧编辑对应章节 */
    const zone = hit('#sheet [data-edit]');
    if (zone) { selectSection(zone.dataset.edit); return; }

    /* 步骤切换 */
    const stepBtn = hit('[data-step]');
    if (stepBtn) { step = Number(stepBtn.dataset.step); renderSteps(); renderPanel(); syncZoneActive(); scrollEditorTop(); return; }
    const nav = hit('[data-nav]');
    if (nav) {
      const next = step + Number(nav.dataset.nav);
      if (next >= 0 && next < STEPS.length) { step = next; renderSteps(); renderPanel(); syncZoneActive(); scrollEditorTop(); }
      return;
    }

    /* 身份：等级 stepper */
    const lvBtn = hit('[data-step-level]');
    if (lvBtn) {
      const total = clamp(totalLevel() + Number(lvBtn.dataset.stepLevel), 1, 20);
      const others = ch.classes.slice(1).reduce((n, c) => n + c.level, 0);
      ch.classes[0].level = clamp(total - others, 1, 20);
      while (totalLevel() > total) { // 若兼职占用导致无法继续，压缩最后一个兼职
        const last = ch.classes[ch.classes.length - 1];
        if (last.level > 1) last.level -= 1; else ch.classes.pop();
      }
      ch.xp = P.xp[totalLevel()] || 0;
      ch.level = totalLevel();
      renderStep();
      return;
    }

    /* 种族：自选属性加值 */
    const flexBtn = hit('[data-flex]');
    if (flexBtn) {
      const spec = abilitySpec();
      const id = flexBtn.dataset.flex;
      const delta = Number(flexBtn.dataset.delta);
      const all = Object.values(ch.flex || {}).reduce((n, x) => n + num(x), 0);
      const cur = num((ch.flex || {})[id] || 0);
      const val = cur + delta;
      if (val < 0 || val > spec.flex.max) return;
      if (delta > 0 && all >= spec.flex.points) return;
      if (!flexAllowed(spec, id)) return;
      ch.flex[id] = val;
      renderStep();
      return;
    }

    /* 职业：主职业等级 */
    const pStep = hit('[data-primary-step]');
    if (pStep) {
      const delta = Number(pStep.dataset.primaryStep);
      const others = ch.classes.slice(1).reduce((n, c) => n + c.level, 0);
      const next = clamp(ch.classes[0].level + delta, 1, 20 - others);
      ch.classes[0].level = next;
      ch.xp = P.xp[totalLevel()] || 0;
      renderStep();
      return;
    }

    /* 兼职 */
    if (hit('[data-mc-add]')) {
      if (totalLevel() >= 20) return;
      const used = new Set(ch.classes.map((c) => c.id));
      const pick = D.classes.find((c) => !used.has(c.id)) || D.classes[1];
      // 从主职业借 1 级给兼职，保持总等级不变（若主职业只有 1 级则总等级 +1）
      if (ch.classes[0].level > 1) ch.classes[0].level -= 1;
      ch.classes.push({ id: pick.id, level: 1, subclass: '' });
      renderStep();
      return;
    }
    const mcStep = hit('[data-mc-step]');
    if (mcStep) {
      const idx = Number(mcStep.dataset.mcStep);
      const delta = Number(mcStep.dataset.delta);
      const c = ch.classes[idx];
      const total = totalLevel();
      const nextLv = c.level + delta;
      if (nextLv < 1) return;
      if (delta > 0 && total >= 20) return;
      c.level = nextLv;
      ch.xp = P.xp[totalLevel()] || 0;
      renderStep();
      return;
    }
    const mcRemove = hit('[data-mc-remove]');
    if (mcRemove) {
      const idx = Number(mcRemove.dataset.mcRemove);
      const removed = ch.classes.splice(idx, 1)[0];
      ch.classes[0].level = clamp(ch.classes[0].level + removed.level, 1, 20);
      renderStep();
      return;
    }

    /* 属性模式 */
    const modeBtn = hit('[data-mode]');
    if (modeBtn) {
      const m = modeBtn.dataset.mode;
      if (m !== ch.abilityMode) {
        ch.abilityMode = m;
        if (m === 'standard') {
          ch.base = { strength: 15, dexterity: 14, constitution: 13, intelligence: 12, wisdom: 10, charisma: 8 };
        } else if (m === 'pointbuy') {
          ch.base = { strength: 8, dexterity: 8, constitution: 8, intelligence: 8, wisdom: 8, charisma: 8 };
        } else if (m === 'roll') {
          ch.rollPick = -1;
          ch.rollMap = {};
          ABILITIES.forEach((a) => { ch.base[a.id] = 10; });
        }
      }
      renderStep();
      return;
    }
    /* 购点 stepper */
    const pbBtn = hit('[data-pb]');
    if (pbBtn) {
      const id = pbBtn.dataset.pb;
      const delta = Number(pbBtn.dataset.delta);
      const v = clamp(num(ch.base[id]) + delta, 8, 15);
      const spent = ABILITIES.reduce((n, a) => n + (POINT_BUY[num(ch.base[a.id])] || 0), 0);
      const nextSpent = spent - (POINT_BUY[num(ch.base[id])] || 0) + (POINT_BUY[v] || 0);
      if (nextSpent > 27) return;
      ch.base[id] = v;
      renderStep();
      return;
    }
    /* 掷骰：生成 5 组候选（4d6 弃最低 ×6），按总和高低排序 */
    if (hit('[data-roll-abilities]')) {
      const sets = [];
      for (let k = 0; k < 5; k++) {
        const scores = Array.from({ length: 6 }, () => roll4d6()).sort((a, b) => b - a);
        sets.push({ scores, total: scores.reduce((a, b) => a + b, 0), modSum: scores.reduce((n, v) => n + mod(v), 0) });
      }
      sets.sort((a, b) => b.total - a.total);
      ch.rollSets = sets;
      ch.rollPick = -1;
      ch.rollMap = {};
      ABILITIES.forEach((a) => { ch.base[a.id] = 10; });
      renderStep();
      TB.ui.toast('已生成 5 组属性值，选一组再分配到六项属性', 'success', 1800);
      return;
    }
    /* 选一组候选 */
    const rollSetBtn = hit('[data-roll-set]');
    if (rollSetBtn) {
      const idx = Number(rollSetBtn.dataset.rollSet);
      if (!Array.isArray(ch.rollSets) || !ch.rollSets[idx]) return;
      if (ch.rollPick !== idx) {
        ch.rollPick = idx;
        ch.rollMap = {};
        ABILITIES.forEach((a) => { ch.base[a.id] = 10; });
      }
      renderStep();
      return;
    }
    /* 重置分配（保留已投出的 5 组） */
    if (hit('[data-roll-reset]')) {
      ch.rollMap = {};
      ABILITIES.forEach((a) => { ch.base[a.id] = 10; });
      renderStep();
      return;
    }

    /* 技能 */
    const skillBtn = hit('[data-skill]');
    if (skillBtn) {
      const name = skillBtn.dataset.skill;
      const i = ch.skills.indexOf(name);
      if (i >= 0) { ch.skills.splice(i, 1); ch.expertise = ch.expertise.filter((x) => x !== name); }
      else ch.skills.push(name);
      renderStep();
      return;
    }
    const expertBtn = hit('[data-expert]');
    if (expertBtn) {
      const name = expertBtn.dataset.expert;
      if (!ch.skills.includes(name)) { TB.ui.toast('请先使该技能熟练，再设置专精', 'warning'); return; }
      const i = ch.expertise.indexOf(name);
      if (i >= 0) ch.expertise.splice(i, 1); else ch.expertise.push(name);
      renderStep();
      return;
    }
    if (hit('[data-apply-bg-skills]')) {
      const bg = D.index.backgrounds.get(ch.background);
      if (bg) for (const s of bg.skills) if (!ch.skills.includes(s)) ch.skills.push(s);
      renderStep();
      TB.ui.toast('已应用背景技能熟练', 'success');
      return;
    }
    if (hit('[data-clear-skills]')) {
      ch.skills = []; ch.expertise = [];
      renderStep();
      return;
    }

    /* 攻击 */
    if (hit('[data-atk-add]')) {
      const sel = $('#fWeaponPick');
      const w = D.equipment.weapons.find((x) => x.id === sel.value);
      if (!w) { TB.ui.toast('请先选择一把武器', 'warning'); return; }
      if (w.category === 'unarmed') {
        if (ch.attacks.some((a) => a.unarmed)) { TB.ui.toast('角色卡中已有徒手攻击，可直接编辑', 'warning'); return; }
        const p = unarmedProfile();
        ch.attacks.unshift({ unarmed: true, name: p.name, hit: p.hit, dmg: p.dmg });
        renderStep();
        return;
      }
      const calc = weaponAttackCalc(w);
      ch.attacks.push({ wkey: w.id, auto: true, name: w.name, hit: calc.hit, dmg: calc.dmg });
      renderStep();
      return;
    }
    const atkRm = hit('[data-atk-remove]');
    if (atkRm) {
      const idx = Number(atkRm.dataset.atkRemove);
      if (ch.attacks[idx] && ch.attacks[idx].unarmed) ch._unarmedAuto = false;
      ch.attacks.splice(idx, 1);
      renderStep();
      return;
    }

    /* 法术 */
    const spellPick = hit('[data-spell-pick]');
    if (spellPick) {
      const lv = Number(spellPick.dataset.spellPick);
      const casters = spellPick.dataset.casters.split(',');
      openSpellPicker(lv, casters);
      return;
    }
    const spellRm = hit('[data-spell-remove]');
    if (spellRm) {
      ch.spells = ch.spells.filter((id) => id !== spellRm.dataset.spellRemove);
      renderStep();
      return;
    }

    /* 装备 */
    if (hit('[data-add-equip]')) { ch.equipment.push({ name: '', qty: 1 }); renderStep(); return; }
    const eqRm = hit('[data-equip-remove]');
    if (eqRm) { ch.equipment.splice(Number(eqRm.dataset.equipRemove), 1); renderStep(); return; }
    if (hit('[data-load-bg-equip]')) {
      const bg = D.index.backgrounds.get(ch.background);
      if (!bg) return;
      for (const item of bg.equipment || []) {
        const m = String(item).match(/^(\d+)\s*金币$/);
        if (m) { ch.money.gp = num(ch.money.gp) + Number(m[1]); continue; }
        const exist = ch.equipment.find((x) => x.name === item);
        if (exist) exist.qty = num(exist.qty) + 1; else ch.equipment.push({ name: String(item), qty: 1 });
      }
      renderStep();
      TB.ui.toast('已载入背景起始装备', 'success');
      return;
    }

    /* 故事随机 */
    if (hit('[data-random-traits]')) {
      const pool = JSON.parse($('#traitPool').textContent || '[]');
      ch.personality = pool[Math.floor(Math.random() * pool.length)];
      renderPanel();
      return;
    }
    if (hit('[data-random-story]')) {
      ch.backstory = randomStory();
      renderPanel();
      return;
    }

    /* 随机角色 */
    if (hit('[data-random-character]')) { randomCharacter(); return; }

    /* 顶栏操作 */
    if (hit('#btnNew')) { onNew(); return; }
    if (hit('#btnSave')) { onSave(); return; }
    if (hit('#btnLoad')) { onLoadDialog(); return; }
    if (hit('#btnExport')) { onExport(); return; }
    if (hit('#btnImport')) { $('#fileImport').click(); return; }
    if (hit('#btnParty')) { saveToParty(); return; }
    if (hit('#btnPartyRest')) { partyLongRest(); return; }
    if (hit('#btnPrint')) { setPrintTitle(); window.print(); setTimeout(restoreTitle, 30000); return; }
    if (hit('#btnRandom')) { randomCharacter(); return; }

    /* 窄屏 角色卡 / 编辑面板 切换 */
    const viewBtn = hit('[data-view-btn]');
    if (viewBtn) { setView(viewBtn.dataset.viewBtn); if (viewBtn.dataset.viewBtn === 'edit') scrollEditorTop(); return; }
  });

  const isNarrowView = () => window.matchMedia('(max-width: 1340px)').matches;

  function setView(view) {
    const layout = $('#layout');
    if (!layout) return;
    layout.dataset.view = view;
    $$('[data-view-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viewBtn === view)));
  }

  function scrollEditorTop() {
    if (isNarrowView()) {
      const el = $('.tb-page');
      const y = el ? el.getBoundingClientRect().top + window.scrollY - 66 : 0;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    } else {
      const pane = $('#editorPane');
      if (pane) pane.scrollTop = 0;
    }
  }

  function syncZoneActive() {
    const cur = STEPS[step] ? STEPS[step].id : '';
    $$('#sheet [data-edit]').forEach((el) => el.classList.toggle('is-active', el.dataset.edit === cur));
  }

  /* 点击角色卡区域（或键盘回车/空格）→ 切换右侧章节 */
  function selectSection(sectionId) {
    const idx = STEPS.findIndex((s) => s.id === sectionId);
    if (idx < 0) return;
    step = idx;
    renderSteps();
    renderPanel();
    syncZoneActive();
    if (isNarrowView()) {
      setView('edit');
      window.scrollTo({ top: Math.max(0, ($('#layout').getBoundingClientRect().top + window.scrollY) - 70), behavior: 'smooth' });
    } else {
      const pane = $('#editorPane');
      if (pane) pane.scrollTop = 0;
      const active = $('#sheet [data-edit].is-active');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target;
    if (!el || !el.matches || !el.matches('#sheet [data-edit]')) return;
    e.preventDefault();
    selectSection(el.dataset.edit);
  });

  /* 只刷新属性格子的派生数值（避免输入时失去焦点） */
  function refreshAbilityCells() {
    const scores = finalScores();
    $$('.ab-cell').forEach((cell, i) => {
      const a = ABILITIES[i];
      if (!a) return;
      const modEl = cell.querySelector('.mod');
      const bonusEl = cell.querySelector('.bonus');
      if (modEl) modEl.textContent = fmtMod(mod(scores[a.id]));
      if (bonusEl) bonusEl.textContent = `最终 ${scores[a.id]}`;
    });
    renderSheet();
  }

  /* 法术选择弹层 */
  function openSpellPicker(level, casters) {
    const pool = D.spells.filter((s) => s.level === level && s.classes.some((c) => casters.includes(c)));
    const picked = new Set(ch.spells);
    const body = document.createElement('div');
    body.innerHTML = `
      <div class="search-box">${icon('search')}<input class="input" id="spellPickSearch" placeholder="搜索法术名称…" autocomplete="off"></div>
      <div class="pick-list" id="spellPickList"></div>`;
    TB.ui.modal({ title: `选择${level === 0 ? '戏法' : level + '环法术'}（${pool.length} 个可用）`, body, size: 520 });

    const listEl = body.querySelector('#spellPickList');
    const input = body.querySelector('#spellPickSearch');
    const draw = (q) => {
      const needle = q.trim().toLowerCase();
      const items = pool.filter((s) => !needle || `${s.name} ${s.nameEn}`.toLowerCase().includes(needle));
      listEl.innerHTML = items.map((s) => `
        <button type="button" class="pick-item ${picked.has(s.id) ? 'is-picked' : ''}" data-pick="${s.id}">
          <span><span class="pn">${esc(s.name)}</span> <span class="pe">${esc(s.nameEn)}</span></span>
          <span class="ps">${esc(s.school)} · ${esc(s.castingTime)}${s.concentration ? ' · 专注' : ''}</span>
        </button>`).join('') || `<div class="empty" style="padding:24px">${icon('search')}<p>没有匹配的法术</p></div>`;
    };
    draw('');
    input.addEventListener('input', () => draw(input.value));
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick]');
      if (!btn) return;
      const id = btn.dataset.pick;
      if (!ch.spells.includes(id)) ch.spells.push(id);
      picked.add(id);
      btn.classList.add('is-picked');
      renderStep();
      const card = $('#sheet'); if (card) card.scrollTop = 0;
    });
  }

  /* ============================================================
     随机角色
     ============================================================ */
  const NAMES = ['艾拉·星歌', '凯尔·石盾', '薇拉·暗影', '洛恩·银须', '莉亚·风语', '塔尔·铁拳', '赛琳·月痕', '诺克·灰烬', '菲恩·轻足', '伊莎贝拉·晨光', '格罗姆·裂颅', '米拉·夜莺', '奥兹·齿轮', '希尔瓦·叶语', '罗兰·守望'];
  const STORIES = [
    '在边陲小镇长大的角色，少年时目击了一场突如其来的袭击，从此决定拿起武器守护身边的人。',
    '曾经是商队护卫，一次事故后独自流落异乡，如今靠接取冒险委托维持生计，并寻找失散的同伴。',
    '出身学者家庭，因一卷禁忌手稿与家族决裂，带着仅有的积蓄和未完成的研究踏上旅途。',
    '在神殿中度过童年，成年后离开修道院，想亲眼看看经书上写的世界究竟是什么样子。',
  ];
  function randomStory() {
    return STORIES[Math.floor(Math.random() * STORIES.length)];
  }
  function rix(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randomCharacter() {
    const races = D.races.filter((r) => (r.traits || []).length);
    const r = rix(races);
    const v = (r.variants || []).length && Math.random() < 0.5 ? rix(r.variants) : null;
    const cls = rix(D.classes.filter((c) => c.id !== 'pugilist'));
    const level = 1 + Math.floor(Math.random() * 5);
    const subs = (cls.subclasses || []).filter((s) => s.level <= level);
    const sub = subs.length && Math.random() < 0.7 ? rix(subs) : '';
    const bg = rix(D.backgrounds);
    const arr = STANDARD_ARRAY.slice().sort(() => Math.random() - 0.5);

    ch = blank();
    ch.name = rix(NAMES);
    ch.alignment = rix(ALIGNS).id;
    ch.race = r.id; ch.variant = v ? v.id : '';
    ch.classes = [{ id: cls.id, level, subclass: sub }];
    ch.background = bg.id;
    ABILITIES.forEach((a, i) => { ch.base[a.id] = arr[i]; });
    // 背景技能
    ch.skills = [...bg.skills];
    // 职业可选技能：补足到 skillCount
    const pool = (cls.skillChoices || []).filter((s) => !ch.skills.includes(s));
    while (ch.skills.filter((s) => (cls.skillChoices || []).includes(s)).length < cls.skillCount && pool.length) {
      const s = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      if (s) ch.skills.push(s);
    }
    // 随机自选属性加值
    const spec = abilitySpec();
    if (spec.flex) {
      let left = spec.flex.points;
      const ids = ABILITIES.map((a) => a.id).filter((id) => flexAllowed(spec, id));
      ch.flex = {};
      while (left > 0 && ids.length) {
        const id = rix(ids);
        const cur = ch.flex[id] || 0;
        if (cur < spec.flex.max) { ch.flex[id] = cur + 1; left -= 1; } else if (ids.every((x) => (ch.flex[x] || 0) >= spec.flex.max)) break;
      }
    }
    // 随机文本
    ch.gender = rix(['女', '男', '其他']);
    ch.age = `${20 + Math.floor(Math.random() * 100)} 岁`;
    ch.faith = rix(['晨曦之神', '风暴之王', '知识之母', '森林女士', '无信仰']);
    ch.personality = rix(['我说话时总带着一种不容置疑的自信。', '我对任何赌局都难以抗拒。', '我总是把最值钱的东西藏在最不起眼的地方。', '我从不拒绝一杯好酒。']);
    ch.ideals = rix(['自由：所有人都应自由地追逐自己的道路。', '知识：知识是通向一切答案的钥匙。', '荣誉：我的承诺就是我的生命。', '守护：我有责任保护弱小者。']);
    ch.bonds = rix(['我欠一位救命恩人一份无法偿还的恩情。', '我的家族徽记是我最珍视的东西。', '我一直在寻找失散多年的兄弟姐妹。']);
    ch.flaws = rix(['我很难拒绝漂亮脸蛋的请求。', '我说话太直，常常得罪人。', '我对自己曾犯下的错误耿耿于怀。']);
    ch.backstory = randomStory();
    // 起始装备
    for (const item of bg.equipment || []) {
      const m = String(item).match(/^(\d+)\s*金币$/);
      if (m) ch.money.gp += Number(m[1]); else ch.equipment.push({ name: String(item), qty: 1 });
    }
    // 初始武器（取职业武器熟练对应的第一把简单/军用近战武器）
    const w = cls.weaponProficiencies.some((x) => x.includes('军用'))
      ? D.equipment.weapons.find((x) => x.category === 'martial' && x.type === 'melee' && !(x.properties || []).some((p) => p.includes('双手')))
      : D.equipment.weapons.find((x) => x.category === 'simple' && x.type === 'melee' && !(x.properties || []).some((p) => p.includes('双手')));
    if (w) {
      const useDex = w.type === 'ranged';
      const abil = useDex ? abilityMod('dexterity') : Math.max(abilityMod('strength'), (w.properties || []).some((p) => p.includes('灵巧')) ? abilityMod('dexterity') : -99);
      ch.attacks.push({ name: w.name, hit: fmtMod(pb() + abil), dmg: `${w.damage}${abil ? fmtMod(abil) : ''} ${w.damageType}` });
    }
    step = 0;
    renderAll();
    TB.ui.toast(`已生成随机角色：${ch.name}（${r.name} ${cls.name} ${level}级）`, 'success');
  }

  /* ============================================================
     存档 / 导入导出
     ============================================================ */
  function onNew() {
    TB.ui.confirm('将清空当前正在编辑的角色（草稿也会被重置）。确定要新建吗？', { title: '新建角色', okText: '新建' }).then((yes) => {
      if (!yes) return;
      ch = blank();
      step = 0;
      renderAll();
      TB.ui.toast('已新建角色', 'success');
    });
  }

  function onSave() {
    const body = document.createElement('div');
    body.innerHTML = `
      <div class="field"><label class="field-label" for="saveName">存档名称</label>
        <input class="input" id="saveName" value="${esc(ch.name || '未命名角色')}" maxlength="40"></div>
      <p class="field-hint" style="margin-top:8px">存档保存在浏览器本地；可通过「导出」备份为 JSON 文件。</p>`;
    TB.ui.modal({
      title: '保存角色', body, size: 420,
      actions: [{ label: '取消', value: false }, { label: '保存', value: 'ok', variant: 'primary' }],
    }).then((v) => {
      if (v !== 'ok') return;
      const name = body.querySelector('#saveName').value.trim() || '未命名角色';
      const saves = TB.store.get(SAVE_KEYS, []);
      const snap = JSON.parse(JSON.stringify(ch));
      snap.name = name;
      if (snap._saveId && saves.some((s) => s.id === snap._saveId)) {
        const i = saves.findIndex((s) => s.id === snap._saveId);
        saves[i] = { ...saves[i], name, updatedAt: Date.now(), ch: snap };
      } else {
        snap._saveId = uid();
        ch._saveId = snap._saveId;
        saves.unshift({ id: snap._saveId, name, updatedAt: Date.now(), ch: snap });
      }
      TB.store.set(SAVE_KEYS, saves.slice(0, 30));
      ch.name = name;
      renderSheet(); saveDraft();
      const el = $('#saveState');
      if (el) el.innerHTML = `${icon('check')}已保存「${esc(name)}」`;
      TB.ui.toast(`已保存「${name}」`, 'success');
    });
  }

  function onLoadDialog() {
    const saves = TB.store.get(SAVE_KEYS, []);
    const body = document.createElement('div');
    if (!saves.length) {
      body.innerHTML = `<div class="empty" style="padding:30px">${icon('save')}<h3>还没有存档</h3><p>点击右上角「保存」即可把当前角色存到本地。</p></div>`;
      TB.ui.modal({ title: '读取存档', body, size: 480 });
      return;
    }
    body.innerHTML = `<div class="list-editor">${saves.map((s) => `
      <div class="list-row">
        <div class="grow"><b>${esc(s.name)}</b><div class="dim" style="font-size:12px">${new Date(s.updatedAt).toLocaleString('zh-CN')}</div></div>
        <button type="button" class="btn btn-sm btn-primary" data-load="${s.id}">载入</button>
        <button type="button" class="icon-btn icon-btn--sm" data-del="${s.id}" title="删除存档" aria-label="删除存档">${icon('trash')}</button>
      </div>`).join('')}</div>`;
    TB.ui.modal({ title: '读取存档', body, size: 480 });
    body.addEventListener('click', (e) => {
      const load = e.target.closest('[data-load]');
      if (load) {
        const entry = TB.store.get(SAVE_KEYS, []).find((s) => s.id === load.dataset.load);
        if (entry) {
          ch = { ...blank(), ...JSON.parse(JSON.stringify(entry.ch)), _saveId: entry.id };
          step = 0;
          renderAll();
          const overlay = e.target.closest('.overlay'); if (overlay) overlay.remove();
          TB.ui.toast(`已载入「${entry.name}」`, 'success');
        }
        return;
      }
      const del = e.target.closest('[data-del]');
      if (del) {
        TB.ui.confirm('删除后无法恢复，确定删除这个存档吗？', { title: '删除存档', okText: '删除', danger: true }).then((yes) => {
          if (!yes) return;
          const next = TB.store.get(SAVE_KEYS, []).filter((s) => s.id !== del.dataset.del);
          TB.store.set(SAVE_KEYS, next);
          onLoadDialog();
        });
      }
    });
  }

  function onExport() {
    const payload = { app: 'Ooki-Cyber-Toolbox', type: 'character', version: 3, exportedAt: new Date().toISOString(), character: ch };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(ch.name || 'character').replace(/[\\/:*?"<>|]/g, '_')}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    TB.ui.toast('已导出角色 JSON', 'success');
  }

  function bindImport() {
    const input = $('#fileImport');
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          const obj = data && data.character ? data.character : data;
          if (!obj || typeof obj !== 'object' || !Array.isArray(obj.classes)) throw new Error('格式不正确');
          ch = { ...blank(), ...obj, _saveId: null };
          step = 0;
          renderAll();
          TB.ui.toast('已导入角色', 'success');
        } catch (err) {
          TB.ui.toast('导入失败：不是有效的角色 JSON 文件', 'error');
        }
        input.value = '';
      };
      reader.readAsText(file);
    });
  }

  /* ============================================================
     启动
     ============================================================ */
  function boot() {
    renderAll();
    reconcileParty();
    bindImport();
    const el = $('#saveState');
    if (el) el.innerHTML = `${icon('check')}草稿自动保存`;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
