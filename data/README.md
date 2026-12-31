# 数据层说明（Schema）

本目录下的 `*.js` 均由 `scripts/build-data.mjs` 生成，**请勿手工修改**；需要调整数据时修改数据源并重新运行脚本。

所有文件遵循同一约定：

```js
/* 自动生成：node scripts/build-data.mjs —— 请勿手工编辑 */
(window.TB_DATA = window.TB_DATA || {}).spells = [ ... ];
```

- 通过 `<script src="data/xxx.js">` 同步加载（`file://` 直接打开也可用，不依赖 `fetch`）。
- 每个集合都是**对象数组**，条目以 `id`（ASCII slug，稳定、可 URL 化）唯一标识。
- 页面统一通过 `assets/js/data.js` 访问：`TB.data.spells`、`TB.data.index.spells.get(id)`、`TB.data.search(q)` 等。

---

## spells —— 法术

```ts
{
  id: string;            // 'fireball'
  name: string;          // '火球术'
  nameEn: string;        // 'Fireball'
  level: 0..9;           // 0 = 戏法
  school: '防护' | '咒法' | '预言' | '惑控' | '塑能' | '幻术' | '死灵' | '变化';
  castingTime: string;   // '1动作' / '1附赠动作' / '1反应' / '1分钟'
  range: string;         // '150 尺' / '自身' / '触碰'
  components: string;    // 'V,S,M'
  material: string;      // 材料成分说明（可为空）
  duration: string;      // '立即' / '专注，至多 10 分钟'
  concentration: boolean;
  ritual: boolean;
  classes: string[];     // 职业 id：['sorcerer','wizard']
  source: 'PHB' | '扩展';
  description: string;   // 段落以 \n 分隔；列表项以 '• ' 开头
  higherLevels: string;  // 升环施法段落（可为空）
}
```

## races —— 种族

```ts
{
  id: string;                    // 'elf'
  name: string; nameEn: string;
  source: string;                // 首发规则书：玩家手册 / 瓦罗怪物指南 / 魔邓肯的众敌卷册 / 异界传送 …
  sources: string[];             // 该种族出现过的全部规则书（首发在前，其余为重印/收录）
  sourceNote: string;            // 补充说明，如“异界传送：赞迪卡”“在剑湾首次作为矮人亚种登场…”
  sourceRaw: string;             // 旧数据的原始来源字符串（仅作追溯）
  size: string;                  // 中型 / 小型
  speed: number;                 // 尺
  darkvision: number;            // 0 表示无
  abilityScores: {               // 固定属性加值，缺省即 0
    strength?: number; dexterity?: number; constitution?: number;
    intelligence?: number; wisdom?: number; charisma?: number;
  };
  abilityScoreChoice: null | { count: number; bonus: number; options?: string[]; exclude?: string[]; text?: string };
  abilityScoreText: string;      // 自由分配型加值的原文说明
  age: string;
  languages: string[];
  extraLanguages: number;
  description: string;
  extra: { flySpeed?: number|null; swimSpeed?: number|null; climbSpeed?: number|null; … };
  traits: { name: string; description: string; choice?: FeatureChoice }[];
  variants: {                    // 亚种 / 变体（合并自旧数据 subraces 与 variants）
    id: string; name: string; nameEn: string; description: string;
    abilityScores: Record<string, number>;   // 也可能含 { choice, bonus }
    abilityScoreText: string;
    speed: number|null; darkvision: number|null; extraLanguages: number;
    replaceAbility?: boolean;        // true = 属性加值“取代”种族默认加值（荒洲 龙血裔 / 峡谷裔）
    traits: { name: string; description: string }[];
  }[];
}
```

> 属性加值规则：固定值在 `abilityScores`；需要玩家自选的加值记录在 `abilityScoreChoice` 或 `abilityScoreText`（如半精灵、变体人类、多数《多元宇宙的怪物》种族），角色卡生成器据此渲染"自选属性加值"分配器。

> 规则书来源由 `scripts/source/races.source.json` 统一校正（book = 首发规则书，also = 重印/收录，note = 备注）；
> 旧数据没有的 5 个官方可选种族（枭人、半血裔、巫咒之子、复生者、佛丹人）来自 `scripts/source/races.extra.json`；
> 补录的荒洲亚种（苍白精灵、莲甸半身人、龙血裔、峡谷裔）来自 `scripts/source/races.variants.extra.json`（其中龙血裔/峡谷裔带 `replaceAbility: true`）；
> 原文转录自 5echm 各规则书页面（斯翠海文 / 鸦阁 / 艾奎兹玄）。

### FeatureChoice —— 可选特性的选择规格

由 `scripts/source/feature-choices.json` 定义，`build-data.mjs` 按「种族 id + 特性名」「职业 id（或 职业/子职业 id）+ 特性名」「专长 id + 特性名（或 `__all__`）」挂到 trait / feature / feat 的 `choice` 字段：

```ts
type FeatureChoice =
  | { kind: 'option'; prompt: string; pick: number; options: { id: string; name: string; desc: string }[] }
  | { kind: 'skill'; prompt: string; count: number; from?: string[]; any?: boolean; expertise?: boolean }
  | { kind: 'spell'; prompt: string; note?: string; ability?: string;
      groups: { label: string; count: number; level: number; classes: string[] | null; minLevel?: number; note?: string }[] };
```

- 角色选择保存在 `ch.choices`：`{ 'race:<种族>:<特性名>' | 'class:<职业>:<特性名>' | 'sub:<职业>/<子职业>:<特性名>': string[] }`（option 存选项 id，skill 存技能名，spell 存法术 id）。
- `skill` 类型选中时同时写入 `ch.skills`（`expertise` 时写入 `ch.expertise`）；`spell` 类型由角色卡按当前已解锁的特性汇总，显示在施法栏并带组分 `note` 标注。
- 特性名里的等级标注（如「动物强化（5级）」）与 `minLevel` 会在未到等级时锁定该选择框。

## classes —— 职业（含子职业、特性、施法信息）

```ts
{
  id: string;                 // 'fighter'
  name: string; nameEn: string;
  description: string;
  hitDie: number;             // 10
  primaryAbility: string;     // '力量或敏捷'
  savingThrows: string[];     // ['力量','体质']（中文属性名）
  armorProficiencies: string[];
  weaponProficiencies: string[];
  skillCount: number;         // 可选技能数量
  skillChoices: string[];     // 可选技能名
  spellcasting: null | { ability: '智力'|'感知'|'魅力'; type: 'full'|'half'|'halfUp'|'pact' };
  resourcePool: null | { name: string; levels: Record<string, string> };
  features: { level: number; name: string; nameEn: string; description: string; choice?: FeatureChoice }[];
  subclasses: {
    id: string; name: string; nameEn: string; level: number;   // 解锁等级（2 或 3）
    description: string;
    features: { level: number; name: string; nameEn: string; description: string }[];
  }[];
}
```

## feats —— 专长

```ts
{ id: string; name: string; prerequisite: string|null; description: string; benefits: string[] }
```

## backgrounds —— 背景

```ts
{ id: string; name: string; description: string; skills: string[]; tools: string[]; languages: number; equipment: string[]; feature: string }
```

## equipment —— 装备

```ts
{
  armor: { id: string; name: string; nameEn: string; baseAC: number; addDex: boolean; maxDex: number|null; type: '轻甲'|'中甲'|'重甲'|'盾牌'; stealthDisadvantage: boolean }[];
  weapons: {
    id: string; name: string; nameEn: string;
    category: 'simple'|'martial'|'magic'|'unarmed'; type: 'melee'|'ranged';
    damage: string; damageType: string; properties: string[];
    cost: string; weight: string; range: { normal: number; long: number }|null;
    rarity: string; bonus: number; special: string; description: string;
  }[];
}
```

## unarmed —— 徒手打击与增强来源

由 `scripts/source/unarmed.json` 生成 `data/unarmed.js`，`TB.data.unarmed` 暴露。基础条目同时作为 `equipment.weapons` 的第一条 `unarmed-strike` 出现（伤害 `1` + 力量调整值钝击）。

```ts
{
  base: {
    id: 'unarmed-strike'; name: '徒手'; nameEn: 'Unarmed Strike';
    category: 'unarmed'; type: 'melee'; damage: '1'; damageType: '钝击';
    properties: string[]; description: string; ruleNote: string;
  };
  sources: {
    id: string;
    kind: 'race'|'variant'|'class'|'feat'|'choice';
    owner: string;          // 种族 / 亚种 / 职业 / 专长 id
    ownerRace?: string;     // variant 所属种族
    ownerName: string; trait: string; label: string;
    damage?: string;        // 固定伤害骰，如 '1d6'；省略则沿用基础伤害
    levels?: Record<level, string>; // 随等级变化的骰，如拳斗骰 / 武艺
    damageType?: string; ability?: 'strength'|'dexterity'|'constitution'|'dexOrStr';
    choice?: { key: string; option: string }; // 对应 ch.choices 键与选项 id
    require?: 'unarmoredOrLight'; requireNote?: string;
    source?: string; note?: string;
  }[];
}
```

角色卡合成规则（`character/character.js` 的 `unarmedProfile()`）：
- 仅收集当前角色种族 / 亚种 / 已选特性 / 职业等级（含兼职）/ 已选专长中生效的来源；`require: 'unarmoredOrLight'` 会检查护甲与盾牌。
- 伤害骰取生效来源中平均伤害最高者；伤害类型优先承袭种族/亚种/特性选择的天生武器类型（如啃咬穿刺），否则用职业或基础钝击；属性取可用属性中调整值最高者（`dexOrStr` 取力量与敏捷较高者，半血裔用体质）。
- 结果同步到 `ch.attacks` 中标记 `unarmed: true` 的攻击行（等级、种族、职业、护甲、特性选择变化后自动重算；手动编辑该行则停止自动覆盖）。

## naturalArmor —— 无甲天生护甲 / 无甲防御

由 `scripts/source/natural-armor.json` 生成 `data/naturalArmor.js`，`TB.data.naturalArmor` 暴露：

```ts
{
  base: { ac: 10; ability: 'dexterity'; label: string; formulaText: string };
  sources: {
    id: string;
    kind: 'race'|'variant'|'class'|'choice';
    owner: string; ownerRace?: string; ownerName: string; label: string;
    type: 'base'|'bonus';
    formula: { base?: number; ability?: string; plusAbility?: string; maxAbility?: number; bonus?: number };
    formulaText: string;
    noArmor?: boolean; noShield?: boolean; noHeavyArmor?: boolean;
    blocksArmor?: boolean; canReplaceArmor?: boolean; shield?: boolean;
    onlyArmorTypes?: string[];
    kind?: 'race' | 'variant' | 'class' | 'subclass' | 'choice';
    toggle?: string; modeField?: string; modes?: { id: string; name: string; formula: object; formulaText: string }[];
    choice?: { key: string; option: string };
    note?: string;
  }[];
}
```

角色卡合成规则（`character/character.js` 的 `naturalArmorProfile()`）：`type: 'base'` 来源互不叠加，取最高 AC（`blocksArmor` 强制覆盖所穿护甲；`canReplaceArmor` 仅在天生 AC 更高时取代；`onlyArmorTypes` 在未着甲或穿着列表内护甲（如轻甲）时生效，穿着时固定按天生公式取代护甲 AC）；`kind: 'subclass'` 按 `职业id/子职业id` 匹配当前子职业；`type: 'bonus'` 叠加；盾牌 +2 除非该来源 `noShield`；未满足条件的来源在战斗面板中列出原因。

## progression —— 规则表

```ts
{
  proficiencyBonus: Record<level, number>;          // 1–20 级熟练加值
  xp: Record<level, number>;                        // 升级所需经验
  spellSlots: {                                     // 1–20 级各环法术位数组
    full: Record<level, number[]>;
    half: Record<level, number[]>;
    halfUp: Record<level, number[]>;
    pact: Record<level, [slotCount, slotLevel]>;
  };
  skills: { name: string; ability: string }[];      // 18 项技能及其关键属性
  alignments: { id: string; name: string }[];       // 9 阵营
  abilities: { id: string; name: string; short: string }[];   // 六维
}
```

## languages —— 语言

```ts
{ id: string; name: string; nameEn: string; description: string }
```

## monsters —— 怪物（遭遇构筑 / 战斗追踪器）

```ts
{
  id: string;            // 'zombie'（nameEn 的 slug，重名时追加序号）
  name: string;          // '丧尸'
  nameEn: string;        // 'Zombies'
  size: string;          // 微型 / 小型 / 中型 / 大型 / 巨型 / 超巨型
  type: string;          // 归一化类型（筛选键）：野兽 / 亡灵 / 龙类 / 怪兽 / 类人 / 邪魔 / 天族 / …
  typeFull: string;      // 原始完整类型，如 '类人（精灵）'、'邪魔（魔鬼）'
  alignment: string;     // '中立邪恶' / '无阵营' …
  ac: number | null;     // 护甲等级
  hp: number | null;     // 平均生命值
  cr: string;            // '0' / '1/8' / '1/4' / '1/2' / '1' … '30'
  xp: number;            // 对应 XP（原文缺失时按 DMG 的 CR→XP 表补齐）
  init: number;          // 先攻调整值（敏捷调整值），遭遇构筑 / 追踪器掷先攻时使用
  abilities: { str?: number; dex?: number; con?: number; int?: number; wis?: number; cha?: number } | null;
  source: string;        // '怪物图鉴' | '扩展'（旧版数据里的凡达林 / 龙类等）
  detail?: {             // 怪物图鉴 424 只全量解析富数据 + 旧版扩展怪物富数据
    source?: string; notes?: string; speed?: string; senses?: string; languages?: string;
    skills?: Record<string, number>; savingThrows?: Record<string, number>;
    damageResistances?: string; damageVulnerabilities?: string;
    damageImmunities?: string; conditionImmunities?: string;
    traits?: { name: string; nameEn?: string; description?: string }[];
    actions?: { name: string; nameEn?: string; type?: string; attack?: string; reach?: string;
                target?: string; hit?: string; damage?: string; save?: string; heal?: string; effect?: string;
                atkCount?: number | string; description?: string }[];
    reactions?: { name: string; description?: string }[];
    legendary?: { intro?: string; items: { name: string; description?: string }[] };
    lair?: { intro?: string; items: { name: string; description?: string }[] };
  };
}
```

> 追踪器「怪物数据库」直接用这份数据（`TB_DATA.monsters`）：有 `detail.actions` 的怪会显示攻击摘要。图鉴 424 只的 `detail` 由 `scripts/import-5echm-monsters.mjs` 直接从 5echm《怪物图鉴》HTML 解析（特性 / 动作 / 反应 / 传奇动作、豁免、技能、感官、语言、抗性免疫全量），旧版数据仅为其没有详情的 3 只扩展怪物兜底；遭遇构筑的怪物行「详情」按钮用同一份数据渲染完整数据卡弹窗。

> 怪物主要来源于 5echm《怪物图鉴》中文译本解析（424 条），其余由 `combat-tracker/monsters_data*.js` 合并而来（27 条）。
> 遭遇难度计算不使用本文件，而是消费 `assets/js/encounter-rules.js`；页面通过 `window.TB_DATA.monsters` 与 `TB.data.monsters` 访问。

## encounters —— 预设遭遇（由旧版「预设战斗」迁入）

```ts
{
  id: string;            // 'phandelver' | 'generic' | 'extended'
  name: string;          // '凡达林的地精矿坑'
  description: string;
  chapters: {
    id: string; name: string; description: string;
    encounters: {
      id: string; name: string; description: string;
      difficulty: '' | 'easy' | 'medium' | 'hard' | 'deadly';
      tactics: string;
      monsters: { monsterId: string; count: number }[];   // monsterId 指向 monsters[].id
    }[];
  }[];
}
```

> 构建时把旧版 `PRESET_ENCOUNTERS`（凡达林 / 通用）与 `MONSTERS_DATA_EXTENDED.encounters`（扩展）里的旧怪物 id 统一映射为 `data/monsters.js` 的 id，映射不到的条目会被丢弃（当前 0 条丢失）。

---

## 扩展新资料类型的步骤

1. 在 `scripts/build-data.mjs` 里整理数据并 `writeData('xxx', list)`。
2. 在 `assets/js/data.js` 的 `list` 映射中登记，并在 `search()` 中加一段 `flattenSearch(...)`，让命令面板可搜。
3. 在 `compendium/compendium.js` 的 `TYPES` 中新增一个配置：`title / desc / icon / filters() / list(f) / card(item) / detail(item)`。
4. 在 `assets/js/toolbox.js` 的 `TB.NAV` 中加导航项，并在 `index.html` 的资料库网格里加一张入口卡片。

全流程不涉及构建工具，刷新页面即可生效。
