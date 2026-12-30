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
    for (let k = i; k < Math.min(lines.length, i + 40); k++) {
      if (/^挑战等级/.test(lines[k])) { crText = [lines[k], lines[k + 1] || '', lines[k + 2] || ''].join(''); break; }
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
