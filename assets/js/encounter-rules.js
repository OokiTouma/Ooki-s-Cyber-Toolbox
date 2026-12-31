/* ============================================================
   遭遇难度计算规则
   ------------------------------------------------------------
   复刻 Kobold+ Fight Club（https://github.com/fantasycalendar/kobold-plus-fight-club，
   MIT License）的遭遇预算 / 难度算法，纯函数、零依赖，浏览器与 Node 通用。

   2014 规则（DMG）：每名角色的 简单/中等/困难/致命 XP 阈值按队伍求和 = 预算；
     怪物原始 XP 总和 × 数量倍率（并随队伍规模 <3 或 >5 人上下移一档）= 调整后 XP，
     用调整后 XP 与预算比较得到难度。
   2024 规则（新版 DMG）：无数量倍率，直接拿怪物 XP 总和与 低/中/高 预算比较。
   ============================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TBEncounterRules = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CR_ORDER = ['0', '1/8', '1/4', '1/2', ...Array.from({ length: 30 }, (_, i) => String(i + 1))];
  const CR_XP = {
    '0': 10, '1/8': 25, '1/4': 50, '1/2': 100, '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800,
    '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900, '11': 7200, '12': 8400, '13': 10000,
    '14': 11500, '15': 13000, '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000,
    '21': 33000, '22': 41000, '23': 50000, '24': 62000, '25': 75000, '26': 90000, '27': 105000,
    '28': 120000, '29': 135000, '30': 155000,
  };
  const crNum = (c) => {
    const s = String(c);
    if (s.includes('/')) { const [a, b] = s.split('/'); return +a / +b; }
    return +s || 0;
  };

  // 2014 DMG：每名角色在各难度下的 XP 阈值（下标 = 等级 - 1）
  const T2014 = {
    easy:   [25, 50, 75, 125, 250, 300, 350, 450, 550, 600, 800, 1000, 1100, 1250, 1400, 1600, 2000, 2100, 2400, 2800],
    medium: [50, 100, 150, 250, 500, 600, 750, 900, 1100, 1200, 1600, 2000, 2200, 2500, 2800, 3200, 3900, 4200, 4900, 5700],
    hard:   [75, 150, 225, 375, 750, 900, 1100, 1400, 1600, 1900, 2400, 3000, 3400, 3800, 4300, 4800, 5900, 6300, 7300, 8500],
    deadly: [100, 200, 400, 500, 1100, 1400, 1700, 2100, 2400, 2800, 3600, 4500, 5100, 5700, 6400, 7200, 8800, 9500, 10900, 12700],
    daily:  [300, 600, 1200, 1700, 3500, 4000, 5000, 6000, 7500, 9000, 10500, 11500, 13500, 15000, 18000, 20000, 25000, 27000, 30000, 40000],
  };

  // 2024 规则：每名角色 低/中/高 预算（下标 = 等级 - 1）
  const T2024 = {
    low:      [50, 100, 150, 250, 500, 600, 750, 1000, 1300, 1600, 1900, 2200, 2600, 2900, 3300, 3800, 4500, 5000, 5500, 6400],
    moderate: [75, 150, 225, 375, 750, 1000, 1300, 1700, 2000, 2300, 2900, 3700, 4200, 4900, 5400, 6100, 7200, 8700, 10700, 13200],
    high:     [100, 200, 400, 500, 1100, 1400, 1700, 2100, 2600, 3100, 4100, 4700, 5400, 6200, 7800, 9800, 11700, 14200, 17200, 22000],
  };

  // 2014 数量倍率（下标 = 档位）
  const MULTIPLIERS = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];

  const LABELS = {
    none: '无', na: '—',
    trivial: '微不足道', easy: '简单', medium: '中等', hard: '困难', deadly: '致命',
    low: '低', moderate: '中', high: '高',
  };
  const TONES = {
    none: 'muted', na: 'muted', trivial: 'muted',
    easy: 'ok', low: 'ok',
    medium: 'warn', moderate: 'warn',
    hard: 'hard', high: 'hard',
    deadly: 'danger',
  };

  const RULES = {
    '2014': {
      key: '2014',
      name: '2014 规则',
      note: 'DMG：队伍阈值求和后，用「怪物 XP 总和 × 数量倍率」比较；队伍少于 3 人多移一档倍率，多于 5 人少移一档。',
      hasMultiplier: true,
      thresholds: T2014,
      budgetKeys: ['easy', 'medium', 'hard', 'deadly'],
      meterKeys: ['easy', 'medium', 'hard', 'deadly'],
      meterLabels: ['微不足道', '简单', '中等', '困难', '致命'],
      bandKeys: ['none', 'trivial', 'easy', 'medium', 'hard', 'deadly'],
    },
    '2024': {
      key: '2024',
      name: '2024 规则',
      note: '新版 DMG p.202：不再乘数量倍率，直接用怪物 XP 总和与「低 / 中 / 高」预算比较；超过高预算 1.5 倍记为「超出高预算」。因为取消了倍率，同一遭遇按 2014 与 2024 算出的档位不可直接横向比较。',
      hasMultiplier: false,
      thresholds: T2024,
      budgetKeys: ['low', 'moderate', 'high'],
      meterKeys: ['low', 'moderate', 'high', 'high15'],
      meterLabels: ['微不足道', '低', '中', '高', '超出高预算'],
      bandKeys: ['none', 'trivial', 'low', 'moderate', 'high', 'deadly'],
    },
  };

  const clampLevel = (l) => Math.min(20, Math.max(1, Math.round(Number(l) || 1)));
  const bandLabels = (key) => RULES[key] ? RULES[key].bandKeys : RULES['2014'].bandKeys;
  const label = (key) => LABELS[key] || key;
  const tone = (key) => TONES[key] || 'muted';

  /** 队伍人数（仅统计 players > 0 的等级组） */
  function partySize(party) {
    return (party || []).reduce((n, g) => n + Math.max(0, Math.round(Number(g.players) || 0)), 0);
  }

  /** 队伍预算：按等级组累加每人阈值 × 人数 */
  function partyBudget(party, ruleset) {
    const rule = RULES[ruleset] || RULES['2014'];
    const budget = { easy: 0, medium: 0, hard: 0, deadly: 0, daily: 0, low: 0, moderate: 0, high: 0 };
    for (const g of party || []) {
      const players = Math.max(0, Math.round(Number(g.players) || 0));
      if (!players) continue;
      const idx = clampLevel(g.level) - 1;
      for (const k of Object.keys(rule.thresholds)) budget[k] += rule.thresholds[k][idx] * players;
    }
    return budget;
  }

  /** 遭遇的原始 XP 与怪物总数：monsters = [{ monster: {xp}, count }] */
  function encounterTotals(monsters) {
    let count = 0, raw = 0;
    for (const g of monsters || []) {
      const c = Math.max(0, Math.round(Number(g.count) || 0));
      if (!c) continue;
      count += c;
      raw += (Number(g.monster && g.monster.xp) || 0) * c;
    }
    return { count, raw };
  }

  /** 2014 数量倍率（含队伍规模修正） */
  function multiplier(count, players) {
    if (!count) return 1;
    const c = Math.round(Number(count) || 0);
    let cat;
    if (c <= 3) cat = Math.max(1, c);
    else if (c < 7) cat = 3;
    else if (c < 11) cat = 4;
    else if (c < 15) cat = 5;
    else cat = 6;
    if (players > 0 && players < 3) cat += 1;
    else if (players > 5) cat -= 1;
    cat = Math.max(0, Math.min(MULTIPLIERS.length - 1, cat));
    return MULTIPLIERS[cat];
  }

  /** 用调整后 XP 与预算判断难度档位 */
  function difficultyOf(adjusted, budget, ruleset, hasParty) {
    const rule = RULES[ruleset] || RULES['2014'];
    if (!hasParty) return 'na';
    if (!(adjusted > 0)) return 'none';
    if (rule.key === '2014') {
      if (adjusted < budget.easy) return 'trivial';
      if (adjusted < budget.medium) return 'easy';
      if (adjusted < budget.hard) return 'medium';
      if (adjusted < budget.deadly) return 'hard';
      return 'deadly';
    }
    if (adjusted < budget.low) return 'trivial';
    if (adjusted < budget.moderate) return 'low';
    if (adjusted < budget.high) return 'moderate';
    if (adjusted < budget.high * 1.5) return 'high';
    return 'deadly';
  }

  /**
   * 完整结算
   * @param {{party: Array<{players:number, level:number}>, monsters: Array<{monster:{xp:number}, count:number}>}} state
   * @param {'2014'|'2024'} ruleset
   */
  function evaluate(state, ruleset) {
    const rule = RULES[ruleset] || RULES['2014'];
    const party = (state && state.party) || [];
    const monsters = (state && state.monsters) || [];
    const players = partySize(party);
    const { count, raw } = encounterTotals(monsters);
    const mult = rule.hasMultiplier ? multiplier(count, players) : 1;
    const adjusted = Math.floor(raw * mult);
    const budget = players > 0 ? partyBudget(party, rule.key) : null;
    const diff = difficultyOf(adjusted, budget, rule.key, players > 0);
    return {
      ruleset: rule.key,
      players, count, raw, mult, adjusted, budget,
      difficulty: diff,
      difficultyLabel: rule.key === '2024' && diff === 'deadly' ? '超出高预算' : label(diff),
      tone: tone(diff),
      xpPerPlayer: players > 0 ? Math.round(raw / players) : 0,
    };
  }

  /**
   * 难度条数据：把 adjusted 映射到 0..100 的条上
   * 2014：0 | 简单 | 中等 | 困难 | 致命 | 1.5×致命
   * 2024：0 | 低 | 中 | 高 | 1.5×高
   */
  function meter(adjusted, budget, ruleset) {
    const rule = RULES[ruleset] || RULES['2014'];
    const b = budget || {};
    let stops;
    if (rule.key === '2014') stops = [b.easy, b.medium, b.hard, b.deadly, b.deadly * 1.5];
    else stops = [b.low, b.moderate, b.high, b.high * 1.5, b.high * 2.25];
    const max = stops[4];
    const valid = max > 0;
    const pct = (v) => (valid ? Math.max(0, Math.min(100, (v / max) * 100)) : 0);
    const segs = [];
    let prev = 0;
    for (let i = 0; i < 4; i++) {
      const cur = stops[i];
      segs.push({ key: rule.bandKeys[i + 1], label: rule.meterLabels[i], from: pct(prev), to: pct(cur) });
      prev = cur;
    }
    segs.push({ key: 'deadly', label: rule.meterLabels[4], from: pct(prev), to: 100 });
    return {
      pct: valid ? Math.max(0, Math.min(100, (adjusted / max) * 100)) : 0,
      segs,
      stops: stops.slice(0, 4).map((v) => Math.round(v)),
    };
  }

  /** 给出的难度档位对应「距下一档还差多少 XP」，已到最高档返回 null */
  function nextBand(adjusted, budget, ruleset) {
    const rule = RULES[ruleset] || RULES['2014'];
    if (!budget) return null;
    const stops = rule.key === '2014'
      ? [budget.easy, budget.medium, budget.hard, budget.deadly]
      : [budget.low, budget.moderate, budget.high, budget.high * 1.5];
    const names = rule.key === '2014' ? ['简单', '中等', '困难', '致命'] : ['低', '中', '高', '超出高预算'];
    for (let i = 0; i < stops.length; i++) {
      if (adjusted < stops[i]) return { label: names[i], gap: Math.ceil(stops[i] - adjusted) };
    }
    return null;
  }

  return {
    CR_ORDER, CR_XP, crNum, RULES, LABELS,
    partySize, partyBudget, encounterTotals, multiplier, difficultyOf, evaluate, meter, nextBand,
    label, tone, bandLabels, clampLevel,
  };
});
