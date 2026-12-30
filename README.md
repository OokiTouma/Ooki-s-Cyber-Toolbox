# 阿正的赛博工具箱

为地下城主与冒险者打造的本地优先 D&D 5E 跑团工作台：查资料、建角色、投骰子、追战斗、带团跑团，全部在浏览器本地完成，离线可用。

- 线上地址：<https://ookitouma.github.io/AZ-s-Cyber-Toolbox/>
- 纯静态站点：无需构建、无需后端，克隆后直接用浏览器打开 `index.html` 即可（`file://` 下所有站内链接均已补全为显式 `index.html`，不会跳到目录索引）。

> 本仓库为 v3 重构版本：重做了信息架构、导航壳、设计系统与资料库，新增统一数据层，并按 `dnd.center/card` 的字段结构重写了角色卡生成器。旧版单页工具（骰子 / 战斗 / 城主）保留原有功能，统一收进新的导航壳中。

---

## 一眼看懂

| 模块 | 入口 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 工作台总览：数据统计、最近使用、工具入口、资料库快捷入口 |
| 资料库 | `compendium/` | 法术 · 种族 · 职业与子职业 · 专长 · 背景 · 装备，统一列表 + 详情、搜索与多维筛选 |
| 角色卡生成器 | `character/` | **左侧可点击角色卡 + 右侧编辑面板**（点卡片区域 → 右侧改对应章节）；自动草稿、多存档、JSON 导入导出、打印 / 导出 PDF |
| 骰子模拟器 | `dice-simulator/` | 俯视 3D 骰盘：D4 / D6 / D8 / D10 / D12 / D20 / D100 从上方落下，翻滚 + 多次弹跳后平放落定，结果面朝上可读；修正值、快捷预设、投掷记录（自研 Canvas 3D 引擎，零依赖） |
| 战斗追踪器 | `combat-tracker/` | **三合一战斗工作区**（新设计语言，暗 / 亮主题）：
· **战斗追踪**：新版追踪器——先攻、回合、HP、状态、怪物数据库（451 只）、预设遭遇（29 场）、**自动存档**；
· **遭遇构筑**：复刻 Kobold+ Fight Club（2014 / 2024 规则、队伍预算、数量倍率、难度条）；
· **城主辅助**：原 `dm-assistant` 应用（剧本推进、朗读、速查、计时器）以新设计语言嵌入为第三个页签。页签间不刷新，遭遇/推送直接写入追踪器 |
| 城主辅助 | `combat-tracker/index.html#dm` | 工作区的「城主辅助」页签；旧地址 `dm-assistant/` 自动跳转。剧本推进、朗读、NPC、规则速查、笔记与计时器 |

全局快捷键：`Ctrl / ⌘ + K` 唤起命令面板，可搜索工具、法术、种族、职业、子职业、专长、背景与装备；资料库内按 `/` 聚焦列表搜索。

---

## 目录结构

```
.
├─ index.html                 首页（应用式工作台）
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css           设计令牌：颜色 / 字体 / 间距 / 圆角 / 层级（暗 + 亮主题）
│  │  ├─ base.css             重置、排版、背景氛围、工具类
│  │  ├─ components.css       按钮、表单、标签、卡片、弹窗、Toast、表格……
│  │  ├─ shell.css            顶栏、侧边栏、移动抽屉、命令面板、iframe 工具容器
│  │  └─ home.css             首页样式
│  └─ js/
│     ├─ toolbox.js           运行时核心：图标、存储、Toast、弹窗、主题、导航壳、命令面板
│     └─ data.js              数据访问层：索引、标签映射、全局搜索
├─ data/                      统一数据层（由脚本生成，勿手改）
│  ├─ spells.js / races.js / classes.js / feats.js / backgrounds.js
│  ├─ equipment.js / progression.js / languages.js / monsters.js
│  ├─ stats.json              数据统计
│  └─ README.md               数据结构说明（Schema）
├─ compendium/                资料库单页应用
│  ├─ index.html · compendium.js · compendium.css
├─ character/                 角色卡生成器
│  ├─ index.html · character.js · character.css
├─ dice-simulator/            骰子模拟器（3D 骰盘）
│  ├─ index.html · dice.css   页面与样式
│  ├─ dice.js                 3D 骰子引擎：凸包几何、面标注、落定定向、Canvas 渲染
│  └─ roller.js               骰池 / 修正值 / 结果 / 投掷记录
├─ combat-tracker/            战斗工作区（页签：战斗追踪 / 遭遇构筑 / 城主辅助）
│  ├─ index.html              工作区页：顶栏页签 + 三个视图（追踪面板 / 构筑面板 / 城主辅助 iframe）
│  ├─ tracker.css · tracker.js   新版战斗追踪器：卡片列表、HP/状态弹窗、怪物数据库、预设遭遇、自动存档
│  ├─ encounter.css · encounter.js  遭遇构筑面板（复刻 Kobold+ Fight Club）
│  ├─ unified.css · unified.js   页签切换、侧栏高亮、主题同步、跨页签导入
│  └─ encounter.html          旧地址跳转桩 → index.html#encounter
├─ dm-assistant/              城主辅助（工作区「城主辅助」页签的 iframe 源）
│  ├─ index.html              旧地址跳转桩 → ../combat-tracker/index.html#dm
│  ├─ theme.css               新设计语言覆盖层（旧变量 → 令牌、扁平化卡片/按钮/弹窗、明暗主题、嵌入三栏断点）
│  └─ app.html · app.js …     城主辅助本体（剧本 / 朗读 / 速查 / 计时器；已去掉外部字体）
├─ spell-search/              旧「法术速查」→ 跳转到 资料库 · 法术
├─ dnd-character-creator*/    旧两版角色卡 → 跳转到 角色卡生成器
├─ scripts/
│  ├─ import-5echm.mjs        解析 5echm 法术 HTML → scripts/source/spells.phb.json
│  ├─ import-5echm-monsters.mjs  解析 5echm 怪物图鉴 HTML → scripts/source/monsters.mm.json
│  ├─ build-data.mjs          合并数据源 → data/*.js
│  ├─ legacy-data/            旧版数据源（种族 / 职业 / 专长 / 背景 / 武器 / 法术扩展）
│  ├─ source/spells.phb.json  5echm 玩家手册 361 条法术的解析结果（已提交）
│  ├─ source/monsters.mm.json 5echm 怪物图鉴 424 条怪物的解析结果（已提交）
│  ├─ shot.mjs · cdp.mjs      无头浏览器截图 / CDP 调试脚本（开发辅助）
├─ design-system.css · common.js   旧版公共层（仅旧工具 `app.html` 引用）
└─ README.md
```

---

## 重构要点

### 1. 信息架构与导航

- 从「首页卡片跳转 + 各页各自为政」改为**应用式壳**：固定顶栏（品牌 / 全局搜索 / 主题切换）+ 桌面侧边栏（工作台 / 资料库 / 工具三组）+ 移动端抽屉。
- 桌面侧边栏可**收起**为 64px 图标栏（底部「收起侧栏」按钮或 `Ctrl/⌘ + B`），状态保存在 `tb.sidebar`；收起后主内容区与旧工具 iframe 自动加宽，移动端保持抽屉模式（不显示收起按钮）。
- 所有页面共用同一份导航配置（`assets/js/toolbox.js` 中的 `TB.NAV`），高亮当前页，新增页面只需加一项。
- 资料库由 6 个资料类别组成统一 SPA，路由为 hash：`#/spells/fireball`、`#/classes/fighter/champion`，支持深链、刷新与命令面板直达。
- 命令面板（`Ctrl+K`）跨工具与资料统一检索，键盘 ↑ ↓ Enter 操作。

### 2. 视觉一致性

- 新设计令牌层（`tokens.css`）：深空墨蓝底 + 克制霓虹强调色，暗色优先，支持亮色主题（`data-theme="light"`），主题记忆在 `tb.theme`。
- 移除了旧版扫描线、重发光与大面积渐变；统一圆角、边框、间距与字号阶梯。
- 不再依赖 Google Fonts，改用系统字体栈（离线可用）；图标全部内联 SVG（无图标字体依赖）。

### 3. 搜索与筛选

- 资料库：搜索防抖 + 环阶 / 学派 / 职业 / 专注 / 仪式 / 来源 / 类别等筛选，实时计数与「清除筛选」，空结果有引导。
- 主从布局：宽屏左列表右详情（详情吸顶），窄屏自动切换为「列表 → 详情」单栏，返回按钮与滚动位置处理。
- 种族来源归一化为书名分组（玩家手册 / 多元宇宙的怪物 / 异界传送……）；职业页提供特性时间线与子职业网格。

### 4. 表单反馈

- 角色卡生成器所有派生数值实时联动（属性、调整值、豁免、技能、HP、AC、先攻、被动察觉、法术位、DC、攻击加值）。
- 属性提升 / 专长 / 种族自选加值（如半精灵、变体人类）都有明确的剩余点数与校验提示；购点模式实时显示预算。
- 危险操作（新建、删除存档）有确认弹窗；保存、导入、导出、复制链接均有 Toast 反馈与错误处理。
- 自动草稿（防抖 350ms）+ 存档列表（最多 30 个）+ 导入格式校验。

### 5. 响应式与移动端

- 断点：`1024px`（侧栏抽屉化）、`1080px`（资料库 / 角色卡单栏化）、`640px`（紧凑排版）。
- 角色卡生成器在窄屏提供「编辑 / 预览角色卡」视图切换；资料库详情页窄屏隐藏工具条聚焦内容。
- 全部页面在 420px 宽度下验证无横向溢出。

### 6. 角色卡生成器（对齐 dnd.center 的交互与字段结构）

交互方式参照 dnd.center/card：**左侧是完整展示的角色卡，右侧是编辑面板**。点击左侧角色卡上的任意区域（身份、背景/职业/子职业/种族四格、六维、豁免/技能、战斗数据、攻击、施法、特性、装备、角色扮演），右侧自动切到对应章节并高亮该区域；也可以点右侧顶部的 9 个章节标签直接切换。角色卡不再有高度限制和内部滚动，完整可见。窄屏（≤1340px）下改为「角色卡 / 编辑面板」两个视图切换，点击卡片区域会自动进入编辑视图。

字段顺序与分组：

1. **身份**：角色名、玩家、总等级、经验、阵营、性别、年龄、身高、体重、信仰、外貌
2. **种族**：种族 + 亚种/变体、固定与自选属性加值、速度 / 体型 / 黑暗视觉 / 语言 / 特性
3. **职业**：主职业 + 子职业 + 等级、兼职管理（等级之和 ≤ 20）、已解锁特性
4. **属性**：标准数组 / 购点（27 点）/ 掷骰（4d6 弃最低）/ 手动；种族加值、属性提升（+2 或 +1/+1）或专长、计算明细
5. **技能**：18 项技能熟练 / 专精切换、豁免、职业可选技能与背景技能提示
6. **战斗**：HP（自动 / 手动）、生命骰、护甲与盾牌（含野蛮人 / 武僧无甲防御）、AC、先攻、速度、被动察觉、武器攻击
7. **施法**：施法属性、豁免 DC、法术攻击加值、法术位（完整 / 半 / 契约施法者及兼职施法等级）、按环阶从资料库挑选法术
8. **装备**：物品清单、背景起始装备载入、五种钱币
9. **故事**：性格 / 理想 / 羁绊 / 缺陷 / 背景故事，附随机灵感

预览为 A4 风格角色卡（身份 → 六维 → 豁免 / 技能 → 战斗数据 → 攻击 → 施法 → 特性 → 装备 → 角色扮演），打印样式自动切换为白底黑字、隐藏所有编辑界面，可直接「打印 / 另存为 PDF」。导出 JSON 格式：

```json
{ "app": "AZ-Cyber-Toolbox", "type": "character", "version": 3, "exportedAt": "…", "character": { … } }
```

### 7. 骰子模拟器（3D 骰盘）

- 自研轻量 3D 引擎（`dice-simulator/dice.js`）：零外部依赖、离线可用。
- 几何：D4 四面体、D6 立方体、D8 八面体、D10 五角偏方面体（由五角反棱柱极对偶生成）、D12 十二面体、D20 二十面体，全部由凸包算法从顶点集自动生成面；相对面点数之和为 N+1（D10 为 11）。
- D100 由两颗 D10 组成：十位骰（00–90）+ 个位骰（0–9），00+0 记为 100。
- 视角：**俯视相机**（位于骰盘正上方）。桌面即屏幕平面，高度沿视线方向；越高的骰子离相机越近，被放大并向远离画面中心的方向偏移（视差），因此能看到侧棱、也能看出骰子“悬在桌面上方”。
- 动画：从上方落下（自由落体）→ 触地后按恢复系数 e≈0.74–0.84 弹起，连续 6–8 次逐渐变小的弹跳；水平方向按摩擦系数 f≈0.55–0.75 滑行、每跳递减；旋转由两轴翻滚叠加（主轴 2–4.5 圈、副轴 1–2.4 圈），旋转余量与水平行程同步衰减，落定时结果面正对上方并保证数字正向可读。桌面软阴影随高度变大变淡。支持 1–12 颗混投、修正值、快捷预设（1D20 / 2D6 / 4D6 / D100）、投掷记录与本地持久化，遵循 `prefers-reduced-motion`。

### 8. 遭遇构筑（复刻 Kobold+ Fight Club）

计算核心在 `assets/js/encounter-rules.js`（纯函数、零依赖，Node 可直接 `require` 做单元测试），算法复刻自开源的 [Kobold+ Fight Club](https://github.com/fantasycalendar/kobold-plus-fight-club)（MIT）：

- **2014 规则（DMG）**：每名角色按等级取「简单 / 中等 / 困难 / 致命」XP 阈值，按队伍全员求和 = 预算；怪物原始 XP 总和 × 数量倍率 = 调整后 XP。倍率按怪物总数取 `1 / 1.5 / 2 / 2.5 / 3 / 4`（3 只以下按只数，4–6 只 ×2，7–10 只 ×2.5，11–14 只 ×3，15+ 只 ×4），队伍 <3 人倍率上移一档、>5 人下移一档（`×0.5`–`×5`）。调整后 XP 落在哪个阈值区间就判定为 微不足道 / 简单 / 中等 / 困难 / 致命。
- **2024 规则（新版 DMG）**：没有数量倍率，直接用怪物 XP 总和与「低 / 中 / 高」预算比较；低于低 → 微不足道，低于中 → 低，低于高 → 中，低于高×1.5 → 高，再高即致命。
- 支持多个等级组（如 3 个 5 级 + 1 个 3 级），预算按各组「人数 × 该等级阈值」累加；`每人 XP` 始终用原始 XP 除以总人数（奖励经验不看调整后 XP）。
- **战斗工作区（`combat-tracker/index.html`）**：页顶三个页签——「战斗追踪」「遭遇构筑」「城主辅助」，同一页内切换，互不刷新；三个页签共用同一套设计令牌与明暗主题。深链：`#encounter` → 遭遇构筑，`#dm` → 城主辅助；侧栏与标题随页签联动（城主辅助页签高亮侧栏「城主辅助」）。
- **遭遇构筑面板**：左侧 451 只怪物的可搜索 / 可按类型和 CR 筛选的列表；右侧队伍设置、遭遇列表（计数步进）、难度条（分段色带 + 当前落点指针 + 各档阈值 + 距下一档还差多少 XP）、原始 / 调整后 / 每人 XP 统计；支持保存 / 载入遭遇（localStorage，最多 20 条）、2014 / 2024 规则切换，页签角标实时显示遭遇中的怪物数。
- 「开始战斗」：给每只怪物掷先攻（d20 + 敏捷调整值）后直接写入同页的新版追踪器，并自动切到「战斗追踪」页签；勾选「追加到当前战斗」保留已有单位，否则替换（已有单位时先弹确认）。
- **新版战斗追踪器（`tracker.js` + `tracker.css`）**：
  - 先攻卡片：可编辑先攻（−/+、输入框、↑↓ 微调，编辑后自动重排并保持当前回合单位）；玩家 / 敌人 / NPC 徽标；攻击摘要（来自怪物详情）；状态标签（点击移除）；AC 与 HP 条（≤25% 红 / ≤50% 琥珀 / 其余绿，0 显示倒地）；伤害 / 治疗 / 状态 / 移除操作。
  - 轮次条：第 N 轮、当前回合 x / 总数、上一回合 / 下一回合（空格）/ 重置轮次；清空全部（确认）；按先攻排序。
  - 手动添加单位表单（名称 / 类型 / 先攻 / HP / 最大 HP / AC）。
  - **怪物数据库**：直接读取统一数据层 `data/monsters.js`（451 只，含中文 / 英文名、体型、类型、AC、HP、CR、先攻调整值；39 只带旧版动作与特性详情），支持搜索、类型、CR 区间筛选，点一下立即加入并掷先攻，命名自动编号（地精 → 地精 2 → 地精 3）。
  - **预设遭遇**：`data/encounters.js`（凡达林 15 场 + 通用 10 场 + 扩展 4 场），按战役 / 章节分组，一键加入整场敌人并掷先攻。
  - **自动存档**：每次改动（约 160ms 防抖）及 `beforeunload` / 页面隐藏时写入 `localStorage` 的 `tb.combat.v1`（单位、轮次、当前回合、id 计数），刷新 / 下次打开自动恢复，工具栏实时显示「已自动保存 HH:MM:SS」。
  - 兼容 `dmToCombatTransfer` 推送（城主辅助 / 旧链接）：打开工作区时自动读取并导入（玩家先攻为 0 时提示手动填写）。
- **城主辅助页签**：工作区第三个页签以 iframe 按需加载 `dm-assistant/app.html?embed=1`（`loading="lazy"`）；`dm-assistant/theme.css` 把旧版霓虹配色整体映射到站点令牌（去扫描线 / 去外部字体 / 扁平卡片 / 新版按钮与输入框 / 药丸页签 / 统一弹窗与密码门 / 明暗主题），父页面切换主题会实时同步给 iframe。嵌入模式下隐藏其自带页头，并放宽三栏断点以适配工作区宽度。
- 旧地址：`/combat-tracker/encounter.html` → `/combat-tracker/index.html#encounter`；`/dm-assistant/` → `/combat-tracker/index.html#dm`。
- 怪物数据来自 5echm《怪物图鉴》中文译本（`scripts/import-5echm-monsters.mjs` 解析 424 条，含名称、中英文名、体型、类型、阵营、AC、HP、CR、XP、六维与先攻调整值），再加上战斗追踪器原有的凡达林 / 龙类等扩展怪物，统一存入 `data/monsters.js`。

---

## 数据管线

数据统一由脚本生成，保证结构一致、可追溯、可扩展：

```bash
# 1) （可选）重新从 5echm 原始 HTML 解析玩家手册法术 → scripts/source/spells.phb.json
#    需要 .ref/spell_*.html（见 scripts/import-5echm.mjs 顶部说明）
node scripts/import-5echm.mjs

# 1.5) （可选）重新解析怪物图鉴 HTML → scripts/source/monsters.mm.json
#      需要 .ref/5echm/怪物图鉴/**（5echm 仓库）
node scripts/import-5echm-monsters.mjs

# 2) 合并数据源，生成 data/*.js
node scripts/build-data.mjs
```

当前数据规模（`data/stats.json`）：

| 类别 | 数量 | 来源 |
| --- | --- | --- |
| 法术 | 367（玩家手册 361 + 扩展 6） | 5echm 玩家手册「法术详述」解析 + 旧版扩展法术 |
| 种族 | 67（含 87 个亚种/变体） | 旧版 `races_data.js`（源自全种族数据文档） |
| 职业 / 子职业 | 14 / 75 | 旧版 `data.js` |
| 专长 | 72 | 旧版 `data.js` |
| 背景 | 39 | 旧版 `data.js` |
| 武器 / 护甲 | 70 / 13 | 旧版 `weapons.js`、`data.js` |
| 怪物 | 451（怪物图鉴 424 + 旧扩展 27；其中 39 只带动作/特性详情） | 5echm《怪物图鉴》解析 + `scripts/legacy-data/monsters_data*.js` |
| 预设遭遇 | 3 个战役 / 29 场（凡达林 15 + 通用 10 + 扩展 4） | 旧版 `PRESET_ENCOUNTERS` 与扩展遭遇迁入 `data/encounters.js` |
| 规则表 | 熟练加值、经验、法术位、技能、阵营、属性 | 5E 规则整理 |

字段定义见 [`data/README.md`](data/README.md)。扩展新资料类型时：在 `build-data.mjs` 中生成对应的 `data/<type>.js` → 在 `assets/js/data.js` 注册索引与搜索 → 在 `compendium/compendium.js` 的 `TYPES` 中新增一个配置对象（筛选 / 列表 / 卡片 / 详情），并在 `TB.NAV` 增加导航项即可。

### 与 5echm 的对照

- 旧版「法术速查」只有 6 条示例数据，角色卡内的 `spells_data.js` 有 281 条且与玩家手册有 95 条缺口。
- 本次解析 5echm 玩家手册法术详述 10 个环阶页面，得到 361 条字段完备的法术（环阶、学派、施法时间、距离、成分 + 材料、持续时间、专注 / 仪式标记、职业列表、完整描述、升环段落），与旧数据中 6 条扩展法术合并为 367 条，全量进入资料库并可供角色卡选择。
- 法术专注标记 159 条、仪式标记 31 条均来自原文标注；旧数据仅 6 条，无法完整筛选。

---

## 本地开发与验证（可选）

```bash
# 本地预览（任意静态服务器均可）
python -m http.server 8765 --bind 127.0.0.1
# 打开 http://127.0.0.1:8765/

# 无头浏览器截图 / 断言（需要本机 Edge；开发辅助脚本）
node scripts/cdp.mjs "http://127.0.0.1:8765/compendium/#/spells" --wait 1200 --shot spells 1440 900
node scripts/cdp.mjs "http://127.0.0.1:8765/character/" --wait 1200 --eval "document.querySelectorAll('.ch-step-btn').length"
node scripts/cdp.mjs "http://127.0.0.1:8765/combat-tracker/index.html" --wait 1200 --eval "document.querySelectorAll('.enc-mrow').length"
```

---

## 旧地址迁移

| 旧地址 | 现在 |
| --- | --- |
| `/spell-search/` | 跳转至 `/compendium/#/spells`（资料库 · 法术） |
| `/dnd-character-creator/`、`/dnd-character-creator-v2/` | 跳转至 `/character/`（新版角色卡生成器） |
| `/dice-simulator/` | 地址不变，已重写为新版 3D 骰子模拟器（旧 2D 版见 git 历史） |
| `/combat-tracker/` | 地址不变，现为战斗工作区（页签：战斗追踪 / 遭遇构筑 / 城主辅助）；旧版 `app.html` 追踪器已由新版 `tracker.js` 取代并移除 |
| `/combat-tracker/encounter.html` | 跳转至 `/combat-tracker/index.html#encounter`（遭遇构筑页签） |
| `/dm-assistant/` | 跳转至 `/combat-tracker/index.html#dm`（城主辅助页签）；`dm-assistant/app.html` 作为页签 iframe 源保留 |

旧版实现（约 1.2MB 的重复角色卡代码与 6 条示例数据的法术页）已移除，历史版本可在 git 历史中找回。

---

## 说明与致谢

- 遭遇难度算法复刻自 [Kobold+ Fight Club](https://github.com/fantasycalendar/kobold-plus-fight-club)（MIT License）。
- 资料整理参考 [5E 不全书](https://5echm.kagangtuya.top/)（源码：[DND5eChm](https://github.com/DND5eChm/DND5e_chm)），角色卡字段结构参考 [dnd.center/card](https://dnd.center/card/)。
- 本项目为个人跑团辅助工具，资料内容以原始规则书为准；如发现译文或数据错误，欢迎提 Issue 指正。
- 所有角色、存档、战斗与偏好均保存在浏览器 `localStorage`，不会上传到任何服务器。
