// 解析 5echm（DND5eChm/DND5e_chm）玩家手册「法术详述」HTML，输出结构化法术 JSON
// 用法: node scripts/import-5echm.mjs
// 输入: .ref/spell_*.html（GBK 编码，来自 5echm 仓库）
// 输出: scripts/source/spells.phb.json（已提交，运行 build-data.mjs 不必重复导入）
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const refDir = path.join(root, '.ref');

const SCHOOLS = ['防护', '咒法', '预言', '惑控', '塑能', '幻术', '死灵', '变化'];
const LEVEL_BY_FILE = {
  '戏法': 0, '一环': 1, '二环': 2, '三环': 3, '四环': 4,
  '五环': 5, '六环': 6, '七环': 7, '八环': 8, '9环': 9,
};
const LEVEL_TOKENS = [['戏法', 0], ['一环', 1], ['二环', 2], ['三环', 3], ['四环', 4], ['五环', 5], ['六环', 6], ['七环', 7], ['八环', 8], ['九环', 9]];
const FIELD_NAMES = ['施法时间', '施法距离', '射程', '法术成分', '持续时间', '施法者', '目标', '区域', '效果'];

const CLASS_MAP = {
  '吟游诗人': 'bard', '牧师': 'cleric', '德鲁伊': 'druid', '圣武士': 'paladin',
  '游侠': 'ranger', '术士': 'sorcerer', '魔契师': 'warlock', '邪术师': 'warlock',
  '法师': 'wizard', '奇械师': 'artificer',
};

const decodeHtml = buf => new TextDecoder('gb18030').decode(buf);

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\u00a0/g, ' ')
    .trim();
}

const clean = s => s.replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();

function parseMeta(text) {
  let level = null, school = '', classes = [], ritual = false;
  for (const [tok, lv] of LEVEL_TOKENS) {
    if (new RegExp(`(^|[\\s（(、;；])${tok}`).test(text)) { level = lv; break; }
  }
  school = SCHOOLS.find(s => text.includes(s)) || '';
  const paren = text.match(/[（(]([^）)]*)[）)]/);
  if (/仪式/.test(text)) ritual = true;
  if (paren) {
    classes = paren[1].split(/[、,，;/；]/).map(s => s.trim()).filter(Boolean)
      .map(c => c.replace(/^[A-Za-z0-9]+[：:]\s*/, ''))
      .filter(c => c && !/仪式/.test(c) && !/戏法|环/.test(c))
      .map(c => CLASS_MAP[c] || c);
  }
  return { level, school, classes, ritual };
}

function parseFile(text, levelHint) {
  const blocks = text.split(/(?=<h4[^>]*>)/i).slice(1);
  const spells = [];
  for (const block of blocks) {
    const h4 = block.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i);
    if (!h4) continue;
    const [nameCn, nameEn = ''] = stripTags(h4[1]).split(/[｜|]/).map(s => s.trim());

    // 归一化：换行折叠为空格，段落标签转 <br>，去除加粗标签
    const body = block.slice(h4[0].length)
      .replace(/\r?\n/g, ' ')
      .replace(/<li[^>]*>/gi, '<br>• ')
      .replace(/<[\/]?(?:p|ul|ol|li|div|h[1-6])[^>]*>/gi, '<br>')
      .replace(/<\/?(?:b|strong|em)>/gi, '');

    const segs = body.split(/<br\s*\/?>/i).map(clean).filter(Boolean);
    const fields = {};
    const paragraphs = [];
    let metaDone = false;
    let higher = [];

    for (const seg of segs) {
      const fm = seg.match(new RegExp(`^(${FIELD_NAMES.join('|')})[：:]\\s*(.*)$`));
      if (fm) {
        fields[fm[1]] = fm[2].trim();
        metaDone = true;
        continue;
      }
      if (!metaDone && !Object.keys(fields).length && /戏法|[一二三四五六七八九]环/.test(seg) && seg.length < 40) {
        const meta = parseMeta(seg);
        if (meta.level !== null || meta.school || meta.classes.length) {
          fields.__meta = meta;
          metaDone = true;
          continue;
        }
      }
      // 升环施法段落
      if (/^升环施法[。.：:]?/.test(seg)) {
        higher.push(seg.replace(/^升环施法[。.：:]?\s*/, ''));
        continue;
      }
      paragraphs.push(seg);
    }

    const meta = fields.__meta || { level: null, school: '', classes: [], ritual: false };
    delete fields.__meta;

    const compRaw = fields['法术成分'] || '';
    const material = (compRaw.match(/[（(]([^）)]+)[）)]/) || [])[1] || '';
    const components = compRaw.replace(/[（(][^）)]*[）)]/, '').replace(/[、,，\s]+/g, ',').replace(/^,|,$/g, '').toUpperCase();
    const castingTime = fields['施法时间'] || '';
    const duration = fields['持续时间'] || '';

    spells.push({
      name: nameCn,
      nameEn,
      level: meta.level ?? levelHint,
      school: meta.school,
      castingTime: castingTime.replace(/(\d)\s+(动作|附赠动作|反应)/, '$1$2').replace(/\s+/g, ' '),
      range: fields['施法距离'] || fields['射程'] || '',
      components,
      material,
      duration,
      concentration: /专注/.test(duration),
      ritual: /仪式/.test(castingTime + duration) || !!meta.ritual,
      classes: meta.classes,
      description: paragraphs.join('\n').replace(/\n•\n/g, '\n• ').replace(/^•\n/g, '• '),
      higherLevels: higher.join('\n'),
      source: 'PHB',
    });
  }
  return spells;
}

const all = [];
for (const f of fs.readdirSync(refDir).filter(f => /^spell_.*\.html$/.test(f))) {
  const key = f.replace(/^spell_/, '').replace(/\.html$/, '');
  const text = decodeHtml(fs.readFileSync(path.join(refDir, f)));
  all.push(...parseFile(text, LEVEL_BY_FILE[key] ?? 0));
}

const seen = new Map();
for (const s of all) {
  const k = s.nameEn || s.name;
  if (!seen.has(k)) seen.set(k, s);
}
const out = [...seen.values()].sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'zh'));
const outDir = path.join(root, 'scripts', 'source');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'spells.phb.json'), JSON.stringify(out, null, 1));

console.log('parsed', all.length, 'unique', out.length);
const bad = out.filter(s => !s.school || !s.castingTime || !s.range || !s.duration || !s.classes.length || !s.description);
console.log('incomplete:', bad.length, bad.map(s => `${s.name}(${s.nameEn})`).join(', ') || 'none');
console.log('by level:', JSON.stringify(out.reduce((a, s) => (a[s.level] = (a[s.level] || 0) + 1, a), {})));
console.log(JSON.stringify(out.find(s => s.nameEn === 'Fireball'), null, 1));
console.log(JSON.stringify(out.find(s => s.nameEn === 'Heroism'), null, 1));
