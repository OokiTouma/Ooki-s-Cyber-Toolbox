# 阿正的赛博工具箱

为地下城主与冒险者打造的本地优先 D&D 5E 跑团工作台：查资料、建角色、投骰子、追战斗、带团跑团，全部在浏览器本地完成，离线可用。

- 线上地址：<https://ookitouma.github.io/AZ-s-Cyber-Toolbox/>
- 纯静态站点：无需构建、无需后端，克隆后直接用浏览器打开 `index.html` 即可（或起任意静态服务器）。

> 本仓库为 v3 重构版本：重做了信息架构、导航壳、设计系统与资料库，新增统一数据层，并按 `dnd.center/card` 的字段结构重写了角色卡生成器。旧版单页工具（骰子 / 战斗 / 城主）保留原有功能，统一收进新的导航壳中。

---

## 一眼看懂

| 模块 | 入口 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 工作台总览：数据统计、最近使用、工具入口、资料库快捷入口 |
| 资料库 | `compendium/` | 法术 · 种族 · 职业与子职业 · 专长 · 背景 · 装备，统一列表 + 详情、搜索与多维筛选 |
| 角色卡生成器 | `character/` | 分 9 章填写，右侧实时角色卡预览；自动草稿、多存档、JSON 导入导出、打印 / 导出 PDF |
| 骰子模拟器 | `dice-simulator/` | 保留旧版实现（`app.html`），由外层导航壳承载 |
| 战斗追踪器 | `combat-tracker/` | 先攻、回合、HP、状态，内置怪物数据 |
| 城主辅助 | `dm-assistant/` | 剧本推进、朗读、NPC、规则速查、笔记与计时器 |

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
│  ├─ equipment.js / progression.js / languages.js
│  ├─ stats.json              数据统计
│  └─ README.md               数据结构说明（Schema）
├─ compendium/                资料库单页应用
│  ├─ index.html · compendium.js · compendium.css
├─ character/                 角色卡生成器
│  ├─ index.html · character.js · character.css
├─ dice-simulator/ combat-tracker/ dm-assistant/
│  ├─ index.html              壳包装页（导航 + iframe）
│  └─ app.html …              旧版工具本体（仅修复绝对路径，功能保持不变）
├─ spell-search/              旧「法术速查」→ 跳转到 资料库 · 法术
├─ dnd-character-creator*/    旧两版角色卡 → 跳转到 角色卡生成器
├─ scripts/
│  ├─ import-5echm.mjs        解析 5echm 法术 HTML → scripts/source/spells.phb.json
│  ├─ build-data.mjs          合并数据源 → data/*.js
│  ├─ legacy-data/            旧版数据源（种族 / 职业 / 专长 / 背景 / 武器 / 法术扩展）
│  ├─ source/spells.phb.json  5echm 玩家手册 361 条法术的解析结果（已提交）
│  ├─ shot.mjs · cdp.mjs      无头浏览器截图 / CDP 调试脚本（开发辅助）
├─ design-system.css · common.js   旧版公共层（仅旧工具 `app.html` 引用）
└─ README.md
```

---

## 重构要点

### 1. 信息架构与导航

- 从「首页卡片跳转 + 各页各自为政」改为**应用式壳**：固定顶栏（品牌 / 全局搜索 / 主题切换）+ 桌面侧边栏（工作台 / 资料库 / 工具三组）+ 移动端抽屉。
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

### 6. 角色卡生成器（对齐 dnd.center 的字段结构）

字段顺序与分组参照成熟角色卡产品：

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

---

## 数据管线

数据统一由脚本生成，保证结构一致、可追溯、可扩展：

```bash
# 1) （可选）重新从 5echm 原始 HTML 解析玩家手册法术 → scripts/source/spells.phb.json
#    需要 .ref/spell_*.html（见 scripts/import-5echm.mjs 顶部说明）
node scripts/import-5echm.mjs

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
```

---

## 旧地址迁移

| 旧地址 | 现在 |
| --- | --- |
| `/spell-search/` | 跳转至 `/compendium/#/spells`（资料库 · 法术） |
| `/dnd-character-creator/`、`/dnd-character-creator-v2/` | 跳转至 `/character/`（新版角色卡生成器） |
| `/dice-simulator/`、`/combat-tracker/`、`/dm-assistant/` | 地址不变，外层为导航壳，工具本体位于同目录 `app.html` |

旧版实现（约 1.2MB 的重复角色卡代码与 6 条示例数据的法术页）已移除，历史版本可在 git 历史中找回。

---

## 说明与致谢

- 资料整理参考 [5E 不全书](https://5echm.kagangtuya.top/)（源码：[DND5eChm](https://github.com/DND5eChm/DND5e_chm)），角色卡字段结构参考 [dnd.center/card](https://dnd.center/card/)。
- 本项目为个人跑团辅助工具，资料内容以原始规则书为准；如发现译文或数据错误，欢迎提 Issue 指正。
- 所有角色、存档、战斗与偏好均保存在浏览器 `localStorage`，不会上传到任何服务器。
