// 构建统一数据层：合并 5echm 解析结果（scripts/source/spells.phb.json）+ 旧版数据（scripts/legacy-data/*）→ data/*.js
// 用法: node scripts/build-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const legacyDir = path.join(root, 'scripts/legacy-data');
const outDir = path.join(root, 'data');
fs.mkdirSync(outDir, { recursive: true });

// ---------- 工具 ----------
const norm = s => String(s || '').toLowerCase().replace(/[\s'’\-_:：]/g, '');
function slugify(text, used) {
  let base = String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (!base) base = 'item';
  let id = base, i = 2;
  while (used.has(id)) id = `${base}-${i++}`;
  used.add(id);
  return id;
}
function loadLegacy(files) {
  const ctx = { console };
  vm.createContext(ctx);
  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(legacyDir, f), 'utf8'), ctx);
  }
  return ctx;
}
function writeData(name, value, header) {
  const js = `/* 自动生成：node scripts/build-data.mjs —— 请勿手工编辑 */\n` +
    `(window.TB_DATA = window.TB_DATA || {}).${name} = ${JSON.stringify(value)};\n`;
  fs.writeFileSync(path.join(outDir, `${name}.js`), js);
  const size = (Buffer.byteLength(js) / 1024).toFixed(0);
  const count = Array.isArray(value) ? value.length : Object.keys(value).length;
  console.log(`  data/${name}.js  ${size}KB  (${count})`);
}

const ctx = loadLegacy(['races_data.js', 'spells_data.js', 'data.js', 'languages.js', 'weapons.js']);
const RACES_DATA = vm.runInContext('RACES_DATA', ctx);
const SPELLS_OLD = vm.runInContext('SPELLS', ctx);
const CLASSES = vm.runInContext('CLASSES', ctx);
const SUBCLASSES = vm.runInContext('SUBCLASSES', ctx);
const FEATS = vm.runInContext('FEATS', ctx);
const BACKGROUNDS = vm.runInContext('BACKGROUNDS', ctx);
const ARMOR = vm.runInContext('ARMOR', ctx);
const WEAPONS = vm.runInContext('WEAPONS', ctx);
const LANGUAGES = vm.runInContext('LANGUAGES', ctx);
const SKILLS = vm.runInContext('SKILLS', ctx);

// ---------- 1. 法术 ----------
const phb = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/spells.phb.json'), 'utf8'));
const oldSpells = Object.values(SPELLS_OLD).flat();
const phbEn = new Set(phb.map(s => norm(s.nameEn)));

const usedSpellIds = new Set();
const spells = phb.map(s => ({
  id: slugify(s.nameEn, usedSpellIds),
  name: s.name,
  nameEn: s.nameEn,
  level: s.level,
  school: s.school,
  castingTime: s.castingTime,
  range: s.range,
  components: s.components,
  material: s.material || '',
  duration: s.duration,
  concentration: !!s.concentration,
  ritual: !!s.ritual,
  classes: s.classes || [],
  source: s.source || 'PHB',
  description: s.description,
  higherLevels: s.higherLevels || '',
}));

const extras = oldSpells.filter(s => !phbEn.has(norm(s.nameEn)));
for (const s of extras) {
  const duration = (s.duration || '').trim();
  spells.push({
    id: slugify(s.nameEn || s.name, usedSpellIds),
    name: s.name,
    nameEn: s.nameEn || '',
    level: s.level,
    school: s.school,
    castingTime: s.castingTime || '',
    range: s.range || '',
    components: (s.components || '').replace(/\s*,\s*/g, ''),
    material: '',
    duration,
    concentration: /专注/.test(duration) || /^至多/.test(duration),
    ritual: false,
    classes: s.class || [],
    source: '扩展',
    description: s.description || '',
    higherLevels: s.higherLevels || '',
  });
}
spells.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'zh'));

// ---------- 2. 种族 ----------
function normalizeAbility(obj) {
  if (!obj || typeof obj !== 'object') return obj || {};
  return obj;
}
const ABILITY_KEYS = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];

function normalizeVariant(id, v) {
  return {
    id,
    name: v.name || id,
    nameEn: v.nameEn || '',
    description: v.description || '',
    abilityScores: normalizeAbility(v.abilityScores),
    abilityScoreText: v.abilityScoreText || '',
    speed: v.speed ?? null,
    darkvision: v.darkvision ?? null,
    extraLanguages: v.extraLanguages ?? 0,
    replaceAbility: !!v.replaceAbility,
    traits: Array.isArray(v.traits) ? v.traits.map(t => ({ name: t.name || '', description: t.description || '' })) : [],
  };
}

const raceIds = Object.keys(RACES_DATA);
const SOURCE_BOOKS = ['玩家手册', '多元宇宙的怪物', '剑湾冒险者指南', '艾伯伦寻路者指南', '荒洲探险家指南', '星界冒险者指南', '塞洛斯之神话奥德赛', '拉尼卡公会长指南', '龙枪', '费兹班', '魔邓肯', '异界传送', '城主指南'];
function sourceGroup(raw) {
  const text = String(raw || '');
  if (/Plane Shift/i.test(text)) return '异界传送';
  for (const b of SOURCE_BOOKS) if (text.includes(b)) return b === '城主指南' ? '玩家手册' : b;
  return text || '其他';
}

/* 规则书来源：scripts/source/races.source.json 校正“首发规则书 + 重印/收录”，
   补齐缺失的官方可选种族：scripts/source/races.extra.json */
const RACE_SOURCES = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/races.source.json'), 'utf8'));
const RACE_EXTRA = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/races.extra.json'), 'utf8'));
const RACE_VARIANTS_EXTRA = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/races.variants.extra.json'), 'utf8'));
function applyRaceSource(r) {
  const ov = RACE_SOURCES[r.id];
  if (ov && ov.book) {
    r.source = ov.book;
    r.sources = [ov.book, ...(ov.also || [])];
    r.sourceNote = ov.note || '';
  } else {
    r.sources = r.source ? [r.source] : [];
    r.sourceNote = '';
  }
  return r;
}

const legacyRaces = raceIds.map(id => {
  const r = RACES_DATA[id];
  const variantMap = { ...(r.variants || {}), ...(r.subraces || {}) };
  const variants = Object.entries(variantMap).map(([vid, v]) => normalizeVariant(vid, v || {}));
  for (const ev of (RACE_VARIANTS_EXTRA[id] || [])) variants.push(normalizeVariant(ev.id, ev));
  const abilityScores = {};
  for (const k of ABILITY_KEYS) {
    if (r.abilityScores && typeof r.abilityScores[k] === 'number') abilityScores[k] = r.abilityScores[k];
  }
  return {
    id,
    name: r.name || id,
    nameEn: r.nameEn || '',
    source: sourceGroup(r.source),
    sourceRaw: r.source || '',
    size: r.size || '中型',
    speed: r.speed ?? 30,
    darkvision: r.darkvision ?? 0,
    abilityScores,
    abilityScoreChoice: r.abilityScoreChoice || null,
    abilityScoreText: r.abilityScoreText || '',
    age: r.age || '',
    languages: r.languages || [],
    extraLanguages: r.extraLanguages ?? 0,
    description: r.description || '',
    extra: {
      flySpeed: r.flySpeed ?? null,
      swimSpeed: r.swimSpeed ?? null,
      climbSpeed: r.climbSpeed ?? null,
      extraSkills: r.extraSkills || null,
      skillChoices: r.skillChoices || null,
      languageNote: r.languageNote || '',
      draconicAncestry: r.draconicAncestry || null,
    },
    traits: Array.isArray(r.traits) ? r.traits.map(t => ({ name: t.name || '', description: t.description || '' })) : [],
    variants,
  };
}).map(applyRaceSource);

for (const extra of RACE_EXTRA) legacyRaces.push(applyRaceSource({ ...extra }));
const races = legacyRaces.sort((a, b) => a.name.localeCompare(b.name, 'zh'));

// ---------- 3. 职业 / 子职业 ----------
const CLASS_META = {
  barbarian: { en: 'Barbarian', ability: '力量', casting: null },
  bard: { en: 'Bard', ability: '魅力', casting: 'full' },
  cleric: { en: 'Cleric', ability: '感知', casting: 'full' },
  druid: { en: 'Druid', ability: '感知', casting: 'full' },
  fighter: { en: 'Fighter', ability: null, casting: null },
  monk: { en: 'Monk', ability: '感知', casting: null },
  paladin: { en: 'Paladin', ability: '魅力', casting: 'half' },
  ranger: { en: 'Ranger', ability: '感知', casting: 'half' },
  rogue: { en: 'Rogue', ability: null, casting: null },
  sorcerer: { en: 'Sorcerer', ability: '魅力', casting: 'full' },
  warlock: { en: 'Warlock', ability: '魅力', casting: 'pact' },
  wizard: { en: 'Wizard', ability: '智力', casting: 'full' },
  artificer: { en: 'Artificer', ability: '智力', casting: 'halfUp' },
  pugilist: { en: 'Pugilist', ability: null, casting: null },
};
function splitBilingual(name) {
  const m = String(name || '').match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (m) return { name: m[1].trim(), nameEn: m[2].trim() };
  return { name: String(name || '').trim(), nameEn: '' };
}

const usedClassIds = new Set();
const classes = Object.keys(CLASSES).map(id => {
  const c = CLASSES[id];
  const meta = CLASS_META[id] || { en: '', ability: null, casting: null };
  const subMap = SUBCLASSES[id] || {};
  const usedSubIds = new Set();
  const subclasses = Object.entries(subMap).map(([sk, sv]) => {
    const nm = splitBilingual(sv.name || sk);
    const features = (sv.features || []).map(f => {
      const fn = splitBilingual(f.name || '');
      return { level: f.level ?? 0, name: fn.name, nameEn: fn.nameEn, description: f.description || '' };
    }).sort((a, b) => a.level - b.level);
    return {
      id: usedSubIds.has(sk) ? slugify(sk, usedSubIds) : (usedSubIds.add(sk), sk),
      name: nm.name,
      nameEn: nm.nameEn,
      level: sv.level ?? (id === 'wizard' || id === 'cleric' || id === 'sorcerer' || id === 'warlock' || id === 'druid' ? 2 : 3),
      description: sv.description || '',
      features,
    };
  });
  const features = (c.features || []).map(f => {
    const fn = splitBilingual(f.name || '');
    return { level: f.level ?? 0, name: fn.name, nameEn: fn.nameEn, description: f.description || '' };
  }).sort((a, b) => a.level - b.level);
  return {
    id,
    name: c.name || id,
    nameEn: meta.en,
    description: c.description || '',
    hitDie: c.hitDice || 8,
    primaryAbility: c.primaryAbility || (meta.ability || ''),
    savingThrows: c.savingThrows || [],
    armorProficiencies: c.armorProficiencies || [],
    weaponProficiencies: c.weaponProficiencies || [],
    skillCount: c.skillCount || 2,
    skillChoices: c.skills || [],
    spellcasting: meta.casting ? { ability: meta.ability, type: meta.casting } : null,
    resourcePool: c.resourcePool || null,
    features,
    subclasses,
  };
});
void usedClassIds;

// 法术位表（5E 规则）
const fullSlots = {
  1: [2], 2: [3], 3: [4, 2], 4: [4, 3], 5: [4, 3, 2], 6: [4, 3, 3], 7: [4, 3, 3, 1], 8: [4, 3, 3, 2],
  9: [4, 3, 3, 3, 1], 10: [4, 3, 3, 3, 2], 11: [4, 3, 3, 3, 2, 1], 12: [4, 3, 3, 3, 2, 1],
  13: [4, 3, 3, 3, 2, 1, 1], 14: [4, 3, 3, 3, 2, 1, 1], 15: [4, 3, 3, 3, 2, 1, 1, 1], 16: [4, 3, 3, 3, 2, 1, 1, 1],
  17: [4, 3, 3, 3, 2, 1, 1, 1, 1], 18: [4, 3, 3, 3, 3, 1, 1, 1, 1], 19: [4, 3, 3, 3, 3, 2, 1, 1, 1], 20: [4, 3, 3, 3, 3, 2, 2, 1, 1],
};
const halfSlots = {
  1: [], 2: [2], 3: [3], 4: [3], 5: [4, 2], 6: [4, 2], 7: [4, 3], 8: [4, 3], 9: [4, 3, 2], 10: [4, 3, 2],
  11: [4, 3, 3], 12: [4, 3, 3], 13: [4, 3, 3, 1], 14: [4, 3, 3, 1], 15: [4, 3, 3, 2], 16: [4, 3, 3, 2],
  17: [4, 3, 3, 3, 1], 18: [4, 3, 3, 3, 1], 19: [4, 3, 3, 3, 2], 20: [4, 3, 3, 3, 2],
};
const halfUpSlots = { ...halfSlots, 1: [2] };
const pactSlots = {
  1: [1, 1], 2: [2, 1], 3: [2, 2], 4: [2, 2], 5: [2, 3], 6: [2, 3], 7: [2, 4], 8: [2, 4], 9: [2, 5], 10: [2, 5],
  11: [3, 5], 12: [3, 5], 13: [3, 5], 14: [3, 5], 15: [3, 5], 16: [3, 5], 17: [4, 5], 18: [4, 5], 19: [4, 5], 20: [4, 5],
};
const progression = {
  proficiencyBonus: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3, 9: 4, 10: 4, 11: 4, 12: 4, 13: 5, 14: 5, 15: 5, 16: 5, 17: 6, 18: 6, 19: 6, 20: 6 },
  xp: { 1: 0, 2: 300, 3: 900, 4: 2700, 5: 6500, 6: 14000, 7: 23000, 8: 34000, 9: 48000, 10: 64000, 11: 85000, 12: 100000, 13: 120000, 14: 140000, 15: 165000, 16: 195000, 17: 225000, 18: 265000, 19: 305000, 20: 355000 },
  spellSlots: { full: fullSlots, half: halfSlots, halfUp: halfUpSlots, pact: pactSlots },
};

// ---------- 4. 专长 ----------
const featIds = Object.keys(FEATS);
const feats = featIds.map(id => {
  const f = FEATS[id];
  return {
    id,
    name: f.name || id,
    prerequisite: f.prerequisite || null,
    description: f.description || '',
    benefits: Array.isArray(f.benefits) ? f.benefits : [],
  };
});

// ---------- 5. 背景 ----------
const backgrounds = Object.entries(BACKGROUNDS).map(([id, b]) => ({
  id,
  name: b.name || id,
  description: b.description || '',
  skills: b.skills || [],
  tools: b.tools || [],
  languages: b.languages ?? 0,
  equipment: b.equipment || [],
  feature: b.feature || '',
}));

// ---------- 6. 装备 ----------
const usedGearIds = new Set();
const ARMOR_EN = {
  '填充甲': 'padded', '皮甲': 'leather', '镶钉皮甲': 'studded-leather', '兽皮甲': 'hide',
  '链甲衫': 'chain-shirt', '鳞甲': 'scale-mail', '胸甲': 'breastplate', '半身板甲': 'half-plate',
  '环甲': 'ring-mail', '链甲': 'chain-mail', '板条甲': 'splint', '板甲': 'plate', '盾牌': 'shield',
};
const armor = (Array.isArray(ARMOR) ? ARMOR : Object.values(ARMOR)).map((a, i) => ({
  id: ARMOR_EN[a.name] || slugify(a.nameEn || 'armor', usedGearIds),
  nameEn: a.nameEn || '',
  ...a,
}));
const WEAPON_GROUPS = {
  simpleMelee: { category: 'simple', type: 'melee' },
  simpleRanged: { category: 'simple', type: 'ranged' },
  martialMelee: { category: 'martial', type: 'melee' },
  martialRanged: { category: 'martial', type: 'ranged' },
  magicPlus1: { category: 'magic', type: 'melee' },
  magicPlus2: { category: 'magic', type: 'melee' },
  magicPlus3: { category: 'magic', type: 'melee' },
  magicSpecial: { category: 'magic', type: 'melee' },
};
const weapons = [];
for (const [group, meta] of Object.entries(WEAPON_GROUPS)) {
  for (const w of WEAPONS[group] || []) {
    weapons.push({
      id: slugify(w.nameEn || w.name, usedGearIds),
      name: w.name,
      nameEn: w.nameEn || '',
      category: meta.category,
      type: w.type || meta.type,
      damage: w.damage || '',
      damageType: w.damageType || '',
      properties: (w.properties || []).map(p => String(p).trim().replace(/^versatile/, '可变')),
      cost: w.cost || '',
      weight: w.weight || '',
      range: w.range || null,
      rarity: w.rarity || '',
      bonus: w.bonus || 0,
      special: w.special || '',
      description: w.description || '',
    });
  }
}

// 徒手打击：基础条目 + 种族/亚种/职业/专长/特性选择带来的增强规格
const UNARMED = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/unarmed.json'), 'utf8'));
weapons.unshift({
  ...UNARMED.base,
  properties: (UNARMED.base.properties || []).slice(),
});
for (const s of UNARMED.sources) {
  if (s.kind === 'race' && !races.some((r) => r.id === s.owner)) console.warn('unarmed: 未找到种族', s.owner);
  if (s.kind === 'variant' && !races.some((r) => (!s.ownerRace || r.id === s.ownerRace) && (r.variants || []).some((v) => v.id === s.owner))) console.warn('unarmed: 未找到亚种', s.owner);
  if (s.kind === 'class' && !classes.some((c) => c.id === s.owner)) console.warn('unarmed: 未找到职业', s.owner);
  if (s.kind === 'feat' && !feats.some((f) => f.id === s.owner)) console.warn('unarmed: 未找到专长', s.owner);
}

// 无甲状态天生护甲 / 无甲防御规格
const NATURAL_ARMOR = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/natural-armor.json'), 'utf8'));
for (const s of NATURAL_ARMOR.sources) {
  if (s.kind === 'race' && !races.some((r) => r.id === s.owner)) console.warn('natural-armor: 未找到种族', s.owner);
  if (s.kind === 'variant' && !races.some((r) => (!s.ownerRace || r.id === s.ownerRace) && (r.variants || []).some((v) => v.id === s.owner))) console.warn('natural-armor: 未找到亚种', s.owner);
  if (s.kind === 'class' && !classes.some((c) => c.id === s.owner)) console.warn('natural-armor: 未找到职业', s.owner);
  if (s.kind === 'subclass') {
    const [cid, sid] = String(s.owner || '').split('/');
    if (!classes.some((c) => c.id === cid && (c.subclasses || []).some((x) => x.id === sid))) console.warn('natural-armor: 未找到子职业', s.owner);
  }
}

const languages = Object.entries(LANGUAGES).map(([id, l]) => ({ id, name: l.name, nameEn: l.nameEn || '', description: l.description || '' }));

// ---------- 怪物（怪物图鉴 + 战斗追踪器自带扩展） ----------
const CR_NUM = (c) => {
  const v = String(c);
  if (v.includes('/')) { const [a, b] = v.split('/'); return +a / +b; }
  return +v || 0;
};
const usedMonsterIds = new Set();
const monsterSlug = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function monsterId(name, nameEn, i) {
  const base = monsterSlug(nameEn) || 'monster-' + i;
  let id = base, n = 2;
  while (usedMonsterIds.has(id)) id = base + '-' + (n++);
  usedMonsterIds.add(id);
  return id;
}
const mmMonsters = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/monsters.mm.json'), 'utf8'));
const monsters = mmMonsters.map((m, i) => ({
  id: monsterId(m.name, m.nameEn, i),
  name: m.name, nameEn: m.nameEn || '', size: m.size || '',
  type: m.type || '其他', typeFull: m.typeFull || m.type || '', alignment: m.alignment || '',
  ac: m.ac, hp: m.hp, cr: m.cr, xp: m.xp, init: m.init || 0, abilities: m.abilities || null,
  detail: m.detail || null,
  source: '怪物图鉴',
}));

// 战斗追踪器原有怪物数据里不在怪物图鉴的（凡达林、龙类扩展等）一并收进统一数据层
const mctx = { console };
vm.createContext(mctx);
for (const f of ['monsters_data.js', 'monsters_data_extended.js']) {
  const fp = path.join(legacyDir, f);
  if (fs.existsSync(fp)) vm.runInContext(fs.readFileSync(fp, 'utf8'), mctx);
}
const legacySets = vm.runInContext('({ a: typeof MONSTERS_DATA !== "undefined" ? MONSTERS_DATA : null, b: typeof MONSTERS_DATA_EXTENDED !== "undefined" ? MONSTERS_DATA_EXTENDED : null })', mctx);
const knownNames = new Set(monsters.map((m) => m.name));
let extraMonsters = 0;
for (const setRoot of [legacySets.a, legacySets.b]) {
  if (!setRoot) continue;
  for (const key of Object.keys(setRoot)) {
    const set = setRoot[key];
    if (!set || !set.monsters || typeof set.monsters !== 'object') continue;
    for (const mk of Object.keys(set.monsters)) {
      const raw = set.monsters[mk];
      if (!raw || !raw.name || raw.cr == null || raw.hp == null) continue;
      const pm = String(raw.name).match(/^(.+?)\s*[（(]([^）)]+)[）)]\s*$/);
      const name = (pm ? pm[1] : String(raw.name)).trim();
      if (knownNames.has(name)) continue;
      knownNames.add(name);
      const ab = raw.abilities || {};
      const init = raw.initiative != null ? Number(raw.initiative) : (ab.dex != null ? Math.floor((ab.dex - 10) / 2) : 0);
      monsters.push({
        id: monsterId(name, pm ? pm[2] : '', monsters.length),
        name, nameEn: pm ? pm[2].trim() : '', size: raw.size || '', type: '其他', typeFull: '',
        alignment: raw.alignment || '', ac: Number(raw.ac) || null, hp: Number(raw.hp) || null,
        cr: String(raw.cr), xp: Number(raw.xp) || 0, init,
        abilities: Object.keys(ab).length ? ab : null, source: raw.source || '扩展',
      });
      extraMonsters++;
    }
  }
}
monsters.sort((a, b) => CR_NUM(a.cr) - CR_NUM(b.cr) || a.name.localeCompare(b.name, 'zh-CN'));

// ---------- 怪物详情（旧版带动作 / 特性 / 技能等）+ 旧 id → 统一 id ----------
const byName = new Map(monsters.map((m) => [m.name, m]));
const byNameEn = new Map(monsters.filter((m) => m.nameEn).map((m) => [m.nameEn.toLowerCase(), m]));
const legacyIdToMonsterId = new Map();
const legacySeen = new Set();
for (const setRoot of [legacySets.a, legacySets.b]) {
  if (!setRoot) continue;
  for (const key of Object.keys(setRoot)) {
    const set = setRoot[key];
    if (!set || !set.monsters || typeof set.monsters !== 'object') continue;
    for (const mk of Object.keys(set.monsters)) {
      if (legacySeen.has(mk)) continue;
      legacySeen.add(mk);
      const raw = set.monsters[mk];
      if (!raw || !raw.name) continue;
      const pm = String(raw.name).match(/^(.+?)\s*[（(]([^）)]+)[）)]\s*$/);
      const cn = (pm ? pm[1] : String(raw.name)).trim();
      const en = pm ? pm[2].trim() : '';
      const target = byName.get(cn) || (en ? byNameEn.get(en.toLowerCase()) : null);
      if (!target) continue;
      legacyIdToMonsterId.set(mk, target.id);
      if (!target.detail) {
        const detail = {};
        if (raw.source) detail.source = raw.source;
        if (raw.notes) detail.notes = raw.notes;
        if (raw.speed) detail.speed = raw.speed;
        if (raw.senses) detail.senses = raw.senses;
        if (raw.languages) detail.languages = raw.languages;
        if (raw.skills && Object.keys(raw.skills).length) detail.skills = raw.skills;
        if (raw.savingThrows && Object.keys(raw.savingThrows).length) detail.savingThrows = raw.savingThrows;
        if (raw.damageImmunities) detail.damageImmunities = raw.damageImmunities;
        if (raw.conditionImmunities) detail.conditionImmunities = raw.conditionImmunities;
        if (Array.isArray(raw.traits) && raw.traits.length) detail.traits = raw.traits.filter((t) => t && t.name);
        if (Array.isArray(raw.actions) && raw.actions.length) detail.actions = raw.actions.filter((a) => a && a.name);
        if (Object.keys(detail).length) target.detail = detail;
      }
    }
  }
}

// ---------- 预设遭遇（旧版“预设战斗”：凡达林 / 通用 / 扩展） ----------
const LEGACY_PRESETS = vm.runInContext('typeof PRESET_ENCOUNTERS !== "undefined" ? PRESET_ENCOUNTERS : null', mctx);
const LEGACY_EXT_ENCOUNTERS = legacySets.b && legacySets.b.encounters ? legacySets.b.encounters : null;
const mapPresetMonsters = (arr) => (Array.isArray(arr) ? arr : [])
  .map((x) => ({ monsterId: legacyIdToMonsterId.get(x && (x.id != null ? x.id : x.monster)), count: Math.max(1, Number(x && x.count) || 1) }))
  .filter((x) => x.monsterId);
const presets = [];
if (LEGACY_PRESETS) {
  for (const cid of Object.keys(LEGACY_PRESETS)) {
    const c = LEGACY_PRESETS[cid];
    const chapters = Object.keys(c.chapters || {}).map((chid) => {
      const ch = c.chapters[chid];
      const encounters = Object.keys(ch.encounters || {}).map((eid) => {
        const e = ch.encounters[eid];
        return {
          id: eid, name: e.name || '未命名遭遇', description: e.description || '',
          difficulty: e.difficulty || '', tactics: e.tactics || '',
          monsters: mapPresetMonsters(e.monsters),
        };
      }).filter((e) => e.monsters.length);
      return { id: chid, name: ch.name || '', description: ch.description || '', encounters };
    }).filter((ch) => ch.encounters.length);
    if (chapters.length) presets.push({ id: cid, name: c.name || cid, description: c.description || '', chapters });
  }
}
if (LEGACY_EXT_ENCOUNTERS && Array.isArray(LEGACY_EXT_ENCOUNTERS.encounters)) {
  const encounters = LEGACY_EXT_ENCOUNTERS.encounters.map((e, i) => ({
    id: 'ext-' + i, name: e.name || '未命名遭遇', description: e.description || '',
    difficulty: e.difficulty || '', tactics: e.tactics || '',
    monsters: mapPresetMonsters(e.enemies),
  })).filter((e) => e.monsters.length);
  if (encounters.length) {
    presets.push({
      id: 'extended', name: LEGACY_EXT_ENCOUNTERS.name || '扩展遭遇', description: LEGACY_EXT_ENCOUNTERS.description || '',
      chapters: [{ id: 'extended', name: LEGACY_EXT_ENCOUNTERS.name || '扩展遭遇', description: LEGACY_EXT_ENCOUNTERS.description || '', encounters }],
    });
  }
}

// ---------- 可选特性的选择规格（scripts/source/feature-choices.json） ----------
const FEATURE_CHOICES = JSON.parse(fs.readFileSync(path.join(root, 'scripts/source/feature-choices.json'), 'utf8'));
let choiceAttached = 0;
for (const [rid, map] of Object.entries(FEATURE_CHOICES.races || {})) {
  const race = races.find((r) => r.id === rid);
  if (!race) { console.warn('feature-choices: 未找到种族', rid); continue; }
  for (const [tname, spec] of Object.entries(map)) {
    const t = (race.traits || []).find((x) => x.name === tname);
    if (!t) { console.warn('feature-choices: 未找到种族特性', rid, tname); continue; }
    t.choice = spec; choiceAttached++;
  }
}
for (const [ckey, map] of Object.entries(FEATURE_CHOICES.classes || {})) {
  const [cid, sid] = ckey.split('/');
  const cls = classes.find((c) => c.id === cid);
  if (!cls) { console.warn('feature-choices: 未找到职业', ckey); continue; }
  if (sid && !cls.subclasses.some((s) => s.id === sid)) { console.warn('feature-choices: 未找到子职业', ckey); continue; }
  const list = sid ? cls.subclasses.find((s) => s.id === sid).features : cls.features;
  for (const [fname, spec] of Object.entries(map)) {
    const f = (list || []).find((x) => x.name === fname);
    if (!f) { console.warn('feature-choices: 未找到职业特性', ckey, fname); continue; }
    f.choice = spec; choiceAttached++;
  }
}
for (const [fid, map] of Object.entries(FEATURE_CHOICES.feats || {})) {
  const ft = feats.find((x) => x.id === fid);
  if (!ft) { console.warn('feature-choices: 未找到专长', fid); continue; }
  for (const [fname, spec] of Object.entries(map)) {
    if (fname !== '__all__' && ft.name !== fname) { console.warn('feature-choices: 专长特性名不匹配', fid, fname); continue; }
    ft.choice = spec; choiceAttached++;
  }
}

// ---------- 输出 ----------
console.log('构建数据层:');
writeData('spells', spells);
writeData('races', races);
writeData('classes', classes);
writeData('feats', feats);
writeData('backgrounds', backgrounds);
writeData('equipment', { armor, weapons });
writeData('unarmed', UNARMED);
writeData('naturalArmor', NATURAL_ARMOR);
const SKILL_ABILITY = {
  杂技: 'dexterity', 驯兽: 'wisdom', 奥秘: 'intelligence', 运动: 'strength', 欺瞒: 'charisma', 历史: 'intelligence',
  洞悉: 'wisdom', 威吓: 'charisma', 调查: 'intelligence', 医药: 'wisdom', 自然: 'intelligence', 察觉: 'wisdom',
  表演: 'charisma', 游说: 'charisma', 宗教: 'intelligence', 巧手: 'dexterity', 隐匿: 'dexterity', 生存: 'wisdom',
};
const skills = (Array.isArray(SKILLS) ? SKILLS : Object.values(SKILLS)).map(k => ({ name: k.name, ability: k.ability || SKILL_ABILITY[k.name] || 'intelligence' }));
const alignments = [
  { id: 'lg', name: '守序善良' }, { id: 'ng', name: '中立善良' }, { id: 'cg', name: '混乱善良' },
  { id: 'ln', name: '守序中立' }, { id: 'tn', name: '绝对中立' }, { id: 'cn', name: '混乱中立' },
  { id: 'le', name: '守序邪恶' }, { id: 'ne', name: '中立邪恶' }, { id: 'ce', name: '混乱邪恶' },
];
const abilities = [
  { id: 'strength', name: '力量', short: '力', skills: [] },
  { id: 'dexterity', name: '敏捷', short: '敏', skills: [] },
  { id: 'constitution', name: '体质', short: '体', skills: [] },
  { id: 'intelligence', name: '智力', short: '智', skills: [] },
  { id: 'wisdom', name: '感知', short: '感', skills: [] },
  { id: 'charisma', name: '魅力', short: '魅', skills: [] },
];
writeData('progression', { ...progression, skills, alignments, abilities });
writeData('languages', languages);
writeData('monsters', monsters);
writeData('encounters', presets);
const monsterDetails = monsters.filter((m) => m.detail).length;

const stats = {
  generatedAt: new Date().toISOString(),
  spells: spells.length, races: races.length, classes: classes.length,
  subclasses: classes.reduce((n, c) => n + c.subclasses.length, 0),
  feats: feats.length, backgrounds: backgrounds.length,
  armor: armor.length, weapons: weapons.length, unarmedSources: UNARMED.sources.length,
  naturalArmorSources: NATURAL_ARMOR.sources.length, monsters: monsters.length,
  monsterDetails, presetCampaigns: presets.length,
};
fs.writeFileSync(path.join(outDir, 'stats.json'), JSON.stringify(stats, null, 2));
console.log('统计:', JSON.stringify(stats));
