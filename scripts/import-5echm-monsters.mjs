// 解析 5echm（DND5eChm/DND5e_chm）「怪物图鉴」（2014 怪物图鉴）HTML，输出结构化怪物 JSON
// 用法: node scripts/import-5echm-monsters.mjs [怪物图鉴目录]
// 输入: .ref/5echm/怪物图鉴/**/*.htm(l)（GBK 编码，来自 5echm 仓库）
// 输出: scripts/source/monsters.mm.json（已提交，运行 build-data.mjs 不必重复导入）
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = process.argv[2] || path.join(root, '.ref/5echm/怪物图鉴');
const outDir = path.join(root, 'scripts/source');

const CR_XP = {
  '0': 10, '1/8': 25, '1/4': 50, '1/2': 100, '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800,
  '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900, '11': 7200, '12': 8400, '13': 10000,
  '14': 11500, '15': 13000, '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000,
  '21': 33000, '22': 41000, '23': 50000, '24': 62000, '25': 75000, '26': 90000, '27': 105000,
  '28': 120000, '29': 135000, '30': 155000,
};

const SIZE_RE = /^(超微型|微型|小型|中型|中形|大型|超大型|超巨型|巨型)/;
const ABILITIES = [['力量', 'str'], ['敏捷', 'dex'], ['体质', 'con'], ['智力', 'int'], ['感知', 'wis'], ['魅力', 'cha']];

function walk(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...walk(p));
    else if (/\.html?$/i.test(f.name)) out.push(p);
  }
  return out;
}

function toLines(buf) {
  let s = new TextDecoder('gb18030').decode(buf);
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<\/(p|div|tr|h[1-6]|li)>/gi, '\n').replace(/<br[^>]*>/gi, '\n');
  s = s.replace(/<[^>]+>/g, '');
  s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&[a-z]+;/gi, ' ');
  return s.replace(/\u00a0/g, ' ').split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

function splitName(line) {
  // 英文在前：Beetle 甲虫
  const lead = line.match(/^([A-Za-z][A-Za-z0-9'’\-\s]*?)\s*([\u4e00-\u9fa5].*)$/);
  if (lead) return { name: lead[2].trim(), nameEn: lead[1].trim() };
  // 中文在前：丧尸Zombies
  const i = line.search(/[A-Za-z]/);
  if (i <= 0) return { name: line.trim(), nameEn: '' };
  return { name: line.slice(0, i).trim(), nameEn: line.slice(i).trim() };
}

// 按顶层逗号切分（括号内的逗号不切）
function splitTop(text) {
  const parts = [];
  let cur = '', depth = 0;
  for (const ch of text) {
    if (ch === '（' || ch === '(') depth++;
    else if (ch === '）' || ch === ')') depth = Math.max(0, depth - 1);
    if ((ch === '，' || ch === ',') && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((x) => x.trim()).filter(Boolean);
}

// 归一化生物类型：去掉括号补充说明与“集群”等修饰
function normType(raw) {
  let t = raw.replace(/（.*$/, '').replace(/\(.*$/, '').trim();
  t = t.replace(/^类人生物/, '类人').replace(/^邪魔生物/, '邪魔');
  t = t.replace(/的?[中小大超]型集群$/, '').replace(/集群$/, '').trim();
  return t || '其他';
}

/* ---------- 详情段落解析（特性 / 动作 / 反应 / 传奇动作、豁免、技能等） ---------- */

// 拼接被 Word 换行拆开的文本：拉丁字母衔接处补空格，中文直接相接
function smartJoin(parts) {
  let out = '';
  for (const p of parts) {
    if (!p) continue;
    if (out && /[A-Za-z]$/.test(out) && /^[A-Za-z]/.test(p)) out += ' ';
    out += p;
  }
  return out;
}

// 按「。」或插入的分条标记切句，句号保留在句尾
function splitSentences(text) {
  const out = []; let cur = '';
  for (const ch of text) {
    cur += ch;
    if (ch === '。' || ch === '\u0001') { out.push(cur.replace(/\u0001$/, '')); cur = ''; }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

// 段落标题行（特质 / 动作 / 反应 / 传奇动作 / 巢穴动作 / 施法，可带英文后缀）
const SEC_RE = /^(特质|动作|反应|传奇动作|巢穴动作|施法)([A-Za-z_]*)?$/;
// 键值行：豁免 / 技能 / 感官 / 语言 / 速度 / 抗性免疫
const KV_RE = /^(豁免|技能|感官|语言|速度|伤害抗性|伤害易伤|伤害免疫|状态免疫|特性免疫)[:：]\s*(.*)$/;

const NAME_TAIL_RE = /([A-Z][A-Za-z'’\-]*(?:\s+[A-Z][A-Za-z'’\-]*)*)$/;

// 判断一个句子是否为条目名（中文开头 + 结尾英文词 + 无冒号逗号 + 不太长）
function isNameSentence(s) {
  if (!s || s.length > 60) return false;
  if (!/^[\u4e00-\u9fa5]/.test(s)) return false;
  if (/[：:，]/.test(s)) return false;
  return NAME_TAIL_RE.test(s);
}

// 在「拉丁字母直接衔接中文」且后续片段像条目名的位置插入分条标记
//（用于修复法术列表末尾无句号导致下一条目被粘连的问题）
function insertItemBreaks(text) {
  let out = '';
  for (let i = 0; i < text.length - 1; i++) {
    out += text[i];
    if (/[A-Za-z]/.test(text[i]) && /[\u4e00-\u9fa5]/.test(text[i + 1])) {
      const end = text.indexOf('。', i + 1);
      const seg = (end < 0 ? text.slice(i + 1) : text.slice(i + 1, end + 1)).replace(/。?\s*$/, '').replace(/（[^）]*）$/, '');
      if (isNameSentence(seg)) out += '\u0001';
    }
  }
  return out + (text[text.length - 1] || '');
}

// 把一个段落的内容按句切分并归组为条目 { name, nameEn, description }；返回 items + 无名前言
function parseSectionItems(lines) {
  const sents = splitSentences(insertItemBreaks(smartJoin(lines)));
  const items = [];
  let cur = null;
  const prelude = [];
  for (const rawS of sents) {
    let s = rawS.replace(/[。\u0001]?\s*$/, '');
    let paren = '';
    const pm = s.match(/（[^）]*）$/);
    if (pm) { paren = pm[0]; s = s.slice(0, s.length - pm[0].length); }
    if (isNameSentence(s)) {
      if (cur) items.push(cur);
      const m = s.match(NAME_TAIL_RE);
      const en = m ? m[1] : '';
      const cn = en ? s.slice(0, s.length - en.length).trim() : s;
      cur = { name: en ? `${cn} ${en}` : cn, nameEn: en, description: paren ? paren + '：' : '' };
    } else if (cur) {
      cur.description += rawS;
    } else if (rawS.trim()) {
      prelude.push(rawS);
    }
  }
  if (cur) items.push(cur);
  return { items, prelude: prelude.join('') };
}

// 多重攻击次数：解析「发动/进行两次攻击：一次啃咬和两次爪击」句式。
// 多重攻击条目记总次数（骰子次数保留表达式，如 1d4），并反查清单把次数标注到同名武器动作。
const CN_NUM = { 一: 1, 两: 2, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
const cnCount = (raw) => (/^\d+d\d+$/.test(raw) ? raw : /^\d+$/.test(raw) ? Number(raw) : CN_NUM[raw] || null);

function applyMultiattackCounts(detail) {
  const lists = [];
  if (Array.isArray(detail.actions)) lists.push(detail.actions);
  if (Array.isArray(detail.reactions)) lists.push(detail.reactions);
  if (detail.legendary && Array.isArray(detail.legendary.items)) lists.push(detail.legendary.items);
  for (const list of lists) {
    // 页面可能同时含 2014/2024 两版数据（如骨魔），多重攻击条目不止一条——逐条处理
    const multis = list.filter((a) => /^多重攻击/.test(a.name || ''));
    for (const multi of multis) {
      const desc = multi.description || '';
      const totalM = desc.match(/(?:发动|进行|总共|使用)\s*(\d+d\d+|[一两二三四五六七八九十]|\d+)次/);
      if (totalM) multi.atkCount = cnCount(totalM[1]);
      // 清单反查：以次数词（一次/两次/…/N次/1d4次）为段首锚点切分，
      // 段名到「攻击/轰击/打击」后缀、标点、下一个次数词或串尾为止——
      // 兼容「一次啃咬和两次爪击」「一次啃咬一次爪击」「两次爪击，一次钉刺攻击」等句式
      const CNT = '一次|两次|三次|四次|五次|六次|七次|八次|九次|十次|\\d+d\\d+次|\\d+次';
      const SEG = new RegExp('(' + CNT + ')\\s*([^，。；：]+?)(?=(?:攻击|轰击|打击)|[，。；：:]|(?:' + CNT + ')|$)', 'g');
      let seg;
      const first = { count: null };
      while ((seg = SEG.exec(desc))) {
        const count = cnCount(seg[1].replace(/次$/, ''));
        if (count && !first.count) first.count = count;
        const segName = seg[2].replace(/^(?:该|其)/, '').replace(/(?:攻击|轰击|打击)$/, '').trim();
        if (!count || !segName || ['近战', '远程', '魔法', '武器', '法术', '攻击', '轰击', '打击'].includes(segName) || segName.length > 10) continue;
        const hit = list.find((a) => a !== multi && (a.name === segName || a.name.includes(segName) || segName.includes(a.name)));
        if (hit) hit.atkCount = count;
      }
      // 兜底：「发两次拳击攻击」这类非「发动」句式，取清单第一段次数
      if (!multi.atkCount && first.count) multi.atkCount = first.count;
    }
  }
}

// 从动作 / 反应描述里抽武器攻击加值、伤害、治疗与豁免，供战斗追踪器攻击摘要使用
function extractAttackBits(description) {  const out = {};
  const atkM = description.match(/(近战武器攻击|远程武器攻击|魔法武器攻击|法术攻击)/);
  const hitM = description.match(/命中\s*([+-]?\d+)/);
  if (atkM && hitM) out.attack = `命中${hitM[1]}`;
  const dmgM = description.match(/命中：\s*([^。，]+(?:（[^）]+）[^。，]*)?)/);
  if (dmgM) out.damage = dmgM[1].replace(/\s+/g, '').trim();
  // 兜底：吐息 / 凝视 / 喷射等非「命中：」句式，伤害写在豁免失败句里
  if (!out.damage) {
    const m = description.match(/(\d+（\s*\d+d\d+(?:\s*[+−-]\s*\d+)?\s*）\s*点[^，。；]*?伤害)/);
    if (m) out.damage = m[1].replace(/\s+/g, '');
  }
  const healM = description.match(/(?:恢复|回复)\s*(\d+（\s*\d+d\d+(?:\s*[+−-]\s*\d+)?\s*）\s*点[^，。；]*?生命值?)/);
  if (healM) out.heal = healM[1].replace(/\s+/g, '');
  const saveM = description.match(/DC\s*(\d+)\s*的?\s*([\u4e00-\u9fa5]{1,4})豁免/);
  if (saveM) {
    out.save = `DC${saveM[1]} ${saveM[2]}豁免`;
    if (/豁免成功[^。]*减半|伤害减半/.test(description)) out.save += ' · 成功减半';
    // 纯控制（无伤害无治疗）：抽一句「豁免失败」后果作为效果摘要
    if (!out.damage && !out.heal) {
      let eff = '';
      const failM = description.match(/豁免失败[^。；]{0,70}/);
      if (failM) eff = failM[0];
      else { const elseM = description.match(/否则\s*将?[^。；]{0,40}/); if (elseM) eff = elseM[0]; }
      eff = (eff || '')
        .replace(/^豁免失败(者|的生物|的目标)?/, '')
        .replace(/^否则\s*将?/, '')
        .replace(/^[，,]/, '')
        .replace(/^[则即]/, '')
        .split(/[，,]并且|；|，或直到|，或/)[0]
        .trim();
      if (eff) out.effect = eff.slice(0, 42);
    }
  }
  return out;
}

function parseKV(tokenText) {
  const obj = {};
  for (const token of splitTop(tokenText)) {
    const m = token.match(/^([\u4e00-\u9fa5·]+?)\s*([+-]?\d+)$/);
    if (m) obj[m[1]] = /^[+-]/.test(m[2]) ? m[2] : '+' + m[2];
  }
  return obj;
}

function extractDetail(lines, acIdx, crIdx) {
  // 块尾：下一个「护甲等级」行
  let blockEnd = lines.length;
  for (let k = crIdx + 1; k < lines.length; k++) if (/^护甲等级/.test(lines[k])) { blockEnd = k; break; }
  const kv = {};
  const secs = { traits: [], actions: [], reactions: [], legendary: [], lair: [] };
  let current = 'traits';
  let prevLine = '';
  for (let k = acIdx + 1; k < blockEnd; k++) {
    const line = lines[k];
    if (k > crIdx) {
      // 下一块的「名称行 + 体型行 + 护甲等级」结构：名称行可能占 1–2 行且不以句号结尾
      const noP = (x) => x != null && !/。$/.test(x);
      if (noP(line) && SIZE_RE.test(lines[k + 1] || '') && /^护甲等级/.test(lines[k + 2] || '')) break;
      if (noP(line) && noP(lines[k + 1]) && SIZE_RE.test(lines[k + 2] || '') && /^护甲等级/.test(lines[k + 3] || '')) break;
      if (/^(附录|第[一二三四五六七八九十]+章)/.test(line)) break;
      const hm = line.match(SEC_RE);
      if (hm) {
        const map = { 动作: 'actions', 反应: 'reactions', 传奇动作: 'legendary', 巢穴动作: 'lair', 施法: 'actions', 特质: 'traits' };
        current = map[hm[1]] || 'traits';
        prevLine = line;
        continue;
      }
      // XP 被换行拆出的尾巴行（「挑战等级：1/4（50」的下一行「XP）」）不进入特性段落
      if (/^[（(]?\s*XP\s*[）)]?\s*$/i.test(line)) { prevLine = line; continue; }
      // 上一行漏句号、当前行以「中文名英文。」开头时，插入分条标记（如多重攻击后接长剑）
      const dot = line.indexOf('。');
      const head = dot > 0 ? line.slice(0, dot) : '';
      if (dot > 0 && secs[current].length && prevLine && !/。$/.test(prevLine) && isNameSentence(head)) secs[current].push('\u0001');
      secs[current].push(line);
      prevLine = line;
      continue;
    }
    const km = k <= crIdx || k > crIdx ? line.match(KV_RE) : null;
    if (km) {
      const key = km[1], val = km[2].trim();
      if (key === '豁免') kv.savingThrows = parseKV(val);
      else if (key === '技能') kv.skills = parseKV(val);
      else if (key === '感官') kv.senses = val;
      else if (key === '语言') kv.languages = val;
      else if (key === '速度') kv.speed = val;
      else if (key === '伤害抗性') kv.damageResistances = val;
      else if (key === '伤害易伤') kv.damageVulnerabilities = val;
      else if (key === '伤害免疫') kv.damageImmunities = val;
      else kv.conditionImmunities = val;
      continue;
    }
    if (k > crIdx && line) secs[current].push(line);
  }
  // 速度行在「生命值」之后、六维之前，通常已在 acIdx..crIdx 被捕获；若漏，向后补扫
  if (!kv.speed) for (let k = acIdx + 1; k < Math.min(lines.length, crIdx + 1); k++) { const m = lines[k].match(/^速度[:：]\s*(.*)$/); if (m) { kv.speed = m[1].trim(); break; } }

  const detail = { source: '怪物图鉴' };
  if (kv.speed) detail.speed = kv.speed;
  if (kv.savingThrows && Object.keys(kv.savingThrows).length) detail.savingThrows = kv.savingThrows;
  if (kv.skills && Object.keys(kv.skills).length) detail.skills = kv.skills;
  if (kv.senses) detail.senses = kv.senses;
  if (kv.languages) detail.languages = kv.languages;
  if (kv.damageResistances) detail.damageResistances = kv.damageResistances;
  if (kv.damageVulnerabilities) detail.damageVulnerabilities = kv.damageVulnerabilities;
  if (kv.damageImmunities) detail.damageImmunities = kv.damageImmunities;
  if (kv.conditionImmunities) detail.conditionImmunities = kv.conditionImmunities;
  for (const [key, arr] of Object.entries(secs)) {
    if (!arr.length) continue;
    const { items, prelude } = parseSectionItems(arr);
    const enriched = items.map((it) => {
      if (key === 'actions' || key === 'reactions' || key === 'legendary' || key === 'lair') Object.assign(it, extractAttackBits(it.description));
      return it;
    });
    if (key === 'legendary' || key === 'lair') {
      if (enriched.length || prelude) detail[key] = { intro: prelude, items: enriched };
    } else if (enriched.length) {
      detail[key] = enriched;
    }
  }
  applyMultiattackCounts(detail);
  const hasContent = detail.traits?.length || detail.actions?.length || detail.reactions?.length
    || detail.legendary?.items?.length || detail.lair?.items?.length || kv.savingThrows || kv.skills || kv.speed;
  return hasContent ? detail : null;
}

const files = walk(srcDir);
const seen = new Set();
const monsters = [];
const fails = [];

for (const file of files) {
  let lines;
  try { lines = toLines(fs.readFileSync(file)); } catch { fails.push([path.basename(file), 'decode']); continue; }

  for (let i = 0; i < lines.length; i++) {
    if (!/^护甲等级/.test(lines[i])) continue;
    const typeLine = lines[i - 1] || '';
    const nameLine = lines[i - 2] || '';
    if (!SIZE_RE.test(typeLine) || !nameLine) { fails.push([path.basename(file), 'layout', nameLine.slice(0, 16)]); continue; }

    // 挑战等级在 AC 之后若干行内（XP 可能被折到下一行）
    let crText = '';
    let jCr = -1;
    for (let k = i; k < Math.min(lines.length, i + 40); k++) {
      if (/^挑战等级/.test(lines[k])) { crText = [lines[k], lines[k + 1] || '', lines[k + 2] || ''].join(''); jCr = k; break; }
    }
    const crM = crText.match(/挑战等级[:：]?\s*([\d/]+)/);
    if (!crM) { fails.push([path.basename(file), 'cr', nameLine.slice(0, 16)]); continue; }
    const cr = crM[1];
    const xpM = crText.match(/([\d,]+)\s*XP/i);
    const xp = xpM ? +xpM[1].replace(/,/g, '') : (CR_XP[cr] ?? 0);

    const rawSize = typeLine.match(SIZE_RE)[1];
    const size = rawSize === '中形' ? '中型' : rawSize === '超巨形' ? '超巨型' : rawSize;
    const parts = splitTop(typeLine.slice(rawSize.length));
    const typeFull = parts[0] || '';
    const alignment = parts.slice(1).join('，');

    const acM = lines[i].match(/(\d+)/);
    let hpLine = '';
    for (let k = i + 1; k < Math.min(lines.length, i + 8); k++) if (/^生命值/.test(lines[k])) { hpLine = lines[k]; break; }
    const hpM = hpLine.match(/(\d+)/);

    // 六维：可能一行多个属性
    const abBlock = lines.slice(i + 1, Math.min(lines.length, i + 18)).join(' ');
    const abilities = {};
    for (const [cn, key] of ABILITIES) {
      const m = abBlock.match(new RegExp(cn + '\\s*[:：]?\\s*(\\d{1,2})'));
      if (m) abilities[key] = +m[1];
    }

    // 名称被 Word 换行拆开（如 "恐狼Dire" + "Wolf"）：若名称行无中文且上一行是短中文串，则拼回去
    let rawName = nameLine;
    if (!/[\u4e00-\u9fa5]/.test(rawName)) {
      const prevLine = lines[i - 3];
      if (prevLine && prevLine.length <= 24 && /[\u4e00-\u9fa5]/.test(prevLine) && !/[。！？]/.test(prevLine)) rawName = prevLine + rawName;
    }
    const sp = splitName(rawName);
    let name = sp.name;
    let nameEn = sp.nameEn.replace(/([a-z])([A-Z])/g, '$1 $2');
    // 少数名称是纯英文或混排，直接丢弃 / 更正
    if (!/[\u4e00-\u9fa5]/.test(name)) continue;
    const NAME_FIX = { 'Gnome（斯涅布力Svirfneblin）': ['地底侏儒（斯涅布力）', 'Svirfneblin'] };
    if (NAME_FIX[name]) { [name, nameEn] = NAME_FIX[name]; }
    if (!name || name.length > 24) { fails.push([path.basename(file), 'name', nameLine.slice(0, 16)]); continue; }
    const key = name + '|' + cr;
    if (seen.has(key)) continue;
    seen.add(key);

    monsters.push({
      name, nameEn, size, type: normType(typeFull), typeFull, alignment: alignment.trim(),
      ac: acM ? +acM[1] : (name === '火元素' ? 13 : null), hp: hpM ? +hpM[1] : null,
      cr, xp,
      init: abilities.dex != null ? Math.floor((abilities.dex - 10) / 2) : 0,
      abilities,
      detail: extractDetail(lines, i, jCr),
    });
  }
}

const order = (c) => (c === '0' ? 0 : c.includes('/') ? eval(c) : +c);
monsters.sort((a, b) => order(a.cr) - order(b.cr) || a.name.localeCompare(b.name, 'zh-CN'));

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'monsters.mm.json'), JSON.stringify(monsters, null, 1));
console.log('解析怪物图鉴:', monsters.length, '条；跳过', fails.length, '处');
const byReason = {};
for (const f of fails) byReason[f[1]] = (byReason[f[1]] || 0) + 1;
console.log('跳过原因:', JSON.stringify(byReason));
console.log('缺六维:', monsters.filter((m) => Object.keys(m.abilities).length < 6).length, '缺 HP:', monsters.filter((m) => !m.hp).length, '缺 AC:', monsters.filter((m) => !m.ac).length);
console.log('样例:', JSON.stringify(monsters.find((m) => m.name === '丧尸')), '\n     ', JSON.stringify(monsters.find((m) => m.name === '巫妖')));
