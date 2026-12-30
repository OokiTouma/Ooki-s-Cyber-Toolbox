/* ============================================================
   TBDice —— 轻量 3D 骰子内核（Canvas 2D 软件渲染，无外部依赖）
   - 支持 D4 / D6 / D8 / D10 / D12 / D20 / D100（两颗 D10）
   - 几何由凸包算法生成，面标注数字；落定时目标面朝向镜头且数字正向可读
   - 动效：从上方落入骰盘 → 翻滚 → 弹跳衰减 → 落定
   用法：
     const tray = new TBDice.Tray(canvasEl);
     const res = await tray.roll(['d20', 'd6', 'd100']); // [{type,value,label,dice}]
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 向量 / 四元数 ---------------- */
  const V = (x, y, z) => ({ x, y, z });
  const sub = (a, b) => V(a.x - b.x, a.y - b.y, a.z - b.z);
  const add = (a, b) => V(a.x + b.x, a.y + b.y, a.z + b.z);
  const mul = (a, s) => V(a.x * s, a.y * s, a.z * s);
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const cross = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const len = (a) => Math.hypot(a.x, a.y, a.z);
  const norm = (a) => { const l = len(a) || 1; return mul(a, 1 / l); };

  const qId = () => ({ x: 0, y: 0, z: 0, w: 1 });
  function qMul(a, b) {
    return {
      x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
      y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
      z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
      w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    };
  }
  const qConj = (q) => ({ x: -q.x, y: -q.y, z: -q.z, w: q.w });
  function qNorm(q) {
    const l = Math.hypot(q.x, q.y, q.z, q.w) || 1;
    return { x: q.x / l, y: q.y / l, z: q.z / l, w: q.w / l };
  }
  function qAxis(axis, angle) {
    const s = Math.sin(angle / 2);
    return { x: axis.x * s, y: axis.y * s, z: axis.z * s, w: Math.cos(angle / 2) };
  }
  function qSlerp(a, b, t) {
    let cos = a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
    let bb = b;
    if (cos < 0) { cos = -cos; bb = { x: -b.x, y: -b.y, z: -b.z, w: -b.w }; }
    if (cos > 0.9995) {
      return qNorm({ x: a.x + (bb.x - a.x) * t, y: a.y + (bb.y - a.y) * t, z: a.z + (bb.z - a.z) * t, w: a.w + (bb.w - a.w) * t });
    }
    const th = Math.acos(Math.min(1, cos));
    const s = Math.sin(th);
    const w1 = Math.sin((1 - t) * th) / s;
    const w2 = Math.sin(t * th) / s;
    return { x: a.x * w1 + bb.x * w2, y: a.y * w1 + bb.y * w2, z: a.z * w1 + bb.z * w2, w: a.w * w1 + bb.w * w2 };
  }
  function qRot(q, v) {
    const u = V(q.x, q.y, q.z);
    const s = q.w;
    const t = mul(cross(u, v), 2);
    return add(add(v, mul(t, s)), cross(u, t));
  }
  function qFromBasis(e1, e2, e3) {
    // 旋转矩阵列向量：本地 x→e1, y→e2, z→e3
    const m00 = e1.x, m01 = e2.x, m02 = e3.x;
    const m10 = e1.y, m11 = e2.y, m12 = e3.y;
    const m20 = e1.z, m21 = e2.z, m22 = e3.z;
    const tr = m00 + m11 + m22;
    let s;
    if (tr > 0) {
      s = Math.sqrt(tr + 1) * 2;
      return { w: 0.25 * s, x: (m21 - m12) / s, y: (m02 - m20) / s, z: (m10 - m01) / s };
    }
    if (m00 > m11 && m00 > m22) {
      s = Math.sqrt(1 + m00 - m11 - m22) * 2;
      return { w: (m21 - m12) / s, x: 0.25 * s, y: (m01 + m10) / s, z: (m02 + m20) / s };
    }
    if (m11 > m22) {
      s = Math.sqrt(1 + m11 - m00 - m22) * 2;
      return { w: (m02 - m20) / s, x: (m01 + m10) / s, y: 0.25 * s, z: (m12 + m21) / s };
    }
    s = Math.sqrt(1 + m22 - m00 - m11) * 2;
    return { w: (m10 - m01) / s, x: (m02 + m20) / s, y: (m12 + m21) / s, z: 0.25 * s };
  }
  function qRandom() {
    // 均匀随机朝向
    const u1 = Math.random(), u2 = Math.random(), u3 = Math.random();
    return qNorm({
      x: Math.sqrt(1 - u1) * Math.sin(2 * Math.PI * u2),
      y: Math.sqrt(1 - u1) * Math.cos(2 * Math.PI * u2),
      z: Math.sqrt(u1) * Math.sin(2 * Math.PI * u3),
      w: Math.sqrt(u1) * Math.cos(2 * Math.PI * u3),
    });
  }

  /* ---------------- 凸包 → 多边形面 ---------------- */
  function hullFaces(vertices) {
    const n = vertices.length;
    const EPS = 1e-5;
    const map = new Map();
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        for (let k = j + 1; k < n; k++) {
          const a = vertices[i], b = vertices[j], c = vertices[k];
          let nx = cross(sub(b, a), sub(c, a));
          const l = len(nx);
          if (l < 1e-9) continue;
          nx = mul(nx, 1 / l);
          const d = dot(nx, a);
          let mx = -Infinity, mn = Infinity;
          for (const p of vertices) { const s = dot(nx, p); if (s > mx) mx = s; if (s < mn) mn = s; }
          let outN = null, outD = 0;
          if (mx <= d + EPS) { outN = nx; outD = d; }
          else if (mn >= d - EPS) { outN = mul(nx, -1); outD = -d; }
          else continue;
          const key = [outN.x, outN.y, outN.z].map((t) => Math.round(t * 400)).join(',');
          if (map.has(key)) continue;
          const idx = [];
          for (let t = 0; t < n; t++) if (Math.abs(dot(outN, vertices[t]) - outD) < EPS * 4) idx.push(t);
          if (idx.length < 3) continue;
          // 绕面中心按角度排序
          const cen = mul(idx.reduce((acc, t) => add(acc, vertices[t]), V(0, 0, 0)), 1 / idx.length);
          const u = norm(sub(vertices[idx[0]], cen));
          const w = cross(outN, u);
          idx.sort((p, q) => {
            const dp = sub(vertices[p], cen), dq = sub(vertices[q], cen);
            return Math.atan2(dot(dp, w), dot(dp, u)) - Math.atan2(dot(dq, w), dot(dq, u));
          });
          map.set(key, { idx, normal: outN, center: cen });
        }
      }
    }
    return [...map.values()];
  }

  /* ---------------- 骰子几何 ---------------- */
  const PHI = (1 + Math.sqrt(5)) / 2;
  const RAW = {
    d4: [V(1, 1, 1), V(1, -1, -1), V(-1, 1, -1), V(-1, -1, 1)],
    d6: [V(-1, -1, -1), V(1, -1, -1), V(1, 1, -1), V(-1, 1, -1), V(-1, -1, 1), V(1, -1, 1), V(1, 1, 1), V(-1, 1, 1)],
    d8: [V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0), V(0, 0, 1), V(0, 0, -1)],
    d12: (() => {
      const a = 1 / PHI;
      const out = [];
      for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) out.push(V(sx, sy, sz));
      for (const s1 of [1, -1]) for (const s2 of [1, -1]) {
        out.push(V(0, s1 * a, s2 * PHI));
        out.push(V(s1 * a, s2 * PHI, 0));
        out.push(V(s1 * PHI, 0, s2 * a));
      }
      return out;
    })(),
    d20: (() => {
      const out = [];
      for (const s1 of [1, -1]) for (const s2 of [1, -1]) {
        out.push(V(0, s1, s2 * PHI));
        out.push(V(s1, s2 * PHI, 0));
        out.push(V(s1 * PHI, 0, s2));
      }
      return out;
    })(),
    // 五角偏方面体（d10）：五角反棱柱的极对偶（面法向 / 面到原点距离），凸包得到 10 个风筝面
    d10: (() => {
      const R = 1, h = 0.45;
      const rad = (deg) => (deg * Math.PI) / 180;
      const top = [], bot = [];
      for (let i = 0; i < 5; i++) {
        const a = rad(72 * i - 90);
        const b = rad(72 * i + 36 - 90);
        top.push(V(R * Math.cos(a), h, R * Math.sin(a)));
        bot.push(V(R * Math.cos(b), -h, R * Math.sin(b)));
      }
      const faces = [top, bot];
      for (let i = 0; i < 5; i++) {
        faces.push([top[i], top[(i + 1) % 5], bot[i]]);
        faces.push([bot[i], bot[(i + 1) % 5], top[(i + 1) % 5]]);
      }
      const dual = faces.map((pts) => {
        let n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
        let d = dot(n, pts[0]);
        if (d < 0) { n = mul(n, -1); d = -d; }
        return mul(n, 1 / d);
      });
      return dual;
    })(),
  };

  function textBasis(n) {
    let t = sub(V(0, 1, 0), mul(n, dot(V(0, 1, 0), n)));
    if (len(t) < 0.25) t = sub(V(0, 0, 1), mul(n, dot(V(0, 0, 1), n)));
    if (len(t) < 0.25) t = sub(V(1, 0, 0), mul(n, dot(V(1, 0, 0), n)));
    t = norm(t);
    const u = norm(cross(t, n));
    return { u, t };
  }

  const FACE_FACTOR = { d4: 1.06, d6: 1.2, d8: 1.16, d10: 1.32, d12: 1.1, d20: 1.07 };

  function buildGeometry(kind, labelSpec) {
    const raw = RAW[kind].map((p) => ({ ...p }));
    const maxR = Math.max(...raw.map(len));
    const verts = raw.map((p) => mul(p, 1 / maxR));
    const faces = hullFaces(verts).map((f) => {
      const center = mul(f.idx.reduce((acc, t) => add(acc, verts[t]), V(0, 0, 0)), 1 / f.idx.length);
      // 面内切圆半径（用于字号）
      let inr = Infinity;
      for (let i = 0; i < f.idx.length; i++) {
        const a = verts[f.idx[i]], b = verts[f.idx[(i + 1) % f.idx.length]];
        const e = sub(b, a);
        const dist = len(cross(sub(center, a), e)) / (len(e) || 1);
        if (dist < inr) inr = dist;
      }
      const tb = textBasis(f.normal);
      return { idx: f.idx, normal: f.normal, center, inr, u: tb.u, t: tb.t, label: '', value: 0 };
    });
    const count = faces.length;
    const labelOf = labelSpec.label;
    if (labelSpec.values) {
      faces.forEach((f, i) => { f.value = labelSpec.values[i % labelSpec.values.length]; f.label = labelOf(f.value); });
      return { kind, verts, faces, radius: 1 };
    }
    // 对面配对：常规骰子相对两面之和 = N+1
    const opp = faces.map((f, i) => {
      let best = -1, bd = 1;
      faces.forEach((g, j) => {
        if (j === i) return;
        const d = dot(f.normal, g.normal);
        if (d < bd) { bd = d; best = j; }
      });
      return bd < -0.9 ? best : -1;
    });
    const vals = new Array(count).fill(0);
    let lo = labelSpec.min, hi = labelSpec.max;
    for (let i = 0; i < count; i++) {
      if (vals[i]) continue;
      const j = opp[i];
      if (j >= 0 && j !== i && !vals[j] && lo < hi) {
        if (Math.random() < 0.5) { vals[i] = lo++; vals[j] = hi--; } else { vals[i] = hi--; vals[j] = lo++; }
      } else {
        vals[i] = lo <= hi ? lo++ : hi--;
      }
    }
    faces.forEach((f, i) => { f.value = vals[i]; f.label = labelOf(vals[i]); });
    return { kind, verts, faces, radius: 1 };
  }

  /* ---------------- 骰型定义 ---------------- */
  const rnd = (n) => Math.floor(Math.random() * n);
  const TYPES = {
    d4: { name: 'D4', sides: 4, scale: 0.94, ink: '#0d9488',
      geo: () => getGeo('d4', { min: 1, max: 4, label: String }),
      roll: () => { const v = 1 + rnd(4); return { value: v, label: String(v) }; } },
    d6: { name: 'D6', sides: 6, scale: 0.86, ink: '#2563eb',
      geo: () => getGeo('d6', { min: 1, max: 6, label: String }),
      roll: () => { const v = 1 + rnd(6); return { value: v, label: String(v) }; } },
    d8: { name: 'D8', sides: 8, scale: 0.9, ink: '#7c3aed',
      geo: () => getGeo('d8', { min: 1, max: 8, label: String }),
      roll: () => { const v = 1 + rnd(8); return { value: v, label: String(v) }; } },
    d10: { name: 'D10', sides: 10, scale: 1.0, ink: '#b45309',
      geo: () => getGeo('d10', { min: 1, max: 10, label: (v) => String(v % 10) }),
      roll: () => { const v = 1 + rnd(10); return { value: v, label: String(v % 10) }; } },
    d12: { name: 'D12', sides: 12, scale: 0.97, ink: '#c026d3',
      geo: () => getGeo('d12', { min: 1, max: 12, label: String }),
      roll: () => { const v = 1 + rnd(12); return { value: v, label: String(v) }; } },
    d20: { name: 'D20', sides: 20, scale: 1.0, ink: '#dc2626',
      geo: () => getGeo('d20', { min: 1, max: 20, label: String }),
      roll: () => { const v = 1 + rnd(20); return { value: v, label: String(v) }; } },
  };
  const GEO_CACHE = {};
  function getGeo(kind, spec) {
    const key = kind + '|' + (spec ? (spec.values ? 'v' + spec.values.length : spec.min + '-' + spec.max) : '');
    if (!GEO_CACHE[key]) GEO_CACHE[key] = buildGeometry(kind, spec);
    return GEO_CACHE[key];
  }
  // 百分骰：十位骰（00–90）+ 个位骰（0–9）
  const TENS_GEO = () => getGeo('d10', { values: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90], label: (v) => String(v).padStart(2, '0') });

  function rollSpec(type) {
    if (type === 'd100') {
      const v = 1 + rnd(100);
      const tens = v === 100 ? 0 : Math.floor(v / 10) * 10;
      const units = v === 100 ? 0 : v % 10;
      return {
        type: 'd100', value: v, label: String(v),
        dice: [
          { kind: 'd10t', geo: TENS_GEO(), label: String(tens).padStart(2, '0'), value: tens, scale: 1.0, ink: '#b45309', twoDigit: true },
          { kind: 'd10', geo: TYPES.d10.geo(), label: String(units), value: units, scale: 1.0, ink: '#b45309', twoDigit: false },
        ],
      };
    }
    const t = TYPES[type];
    const r = t.roll();
    return { type, value: r.value, label: r.label, dice: [{ kind: type, geo: t.geo(), label: r.label, value: r.value, scale: t.scale, ink: t.ink, twoDigit: r.label.length > 1 }] };
  }

  /* ---------------- 落定朝向 ---------------- */
  const TARGET_N = V(0, 0, 1);                        // 俯视视角：落定后结果面正对镜头（骰子平放在桌面）
  function targetBasis() {
    const t = norm(sub(V(0, 1, 0), mul(TARGET_N, TARGET_N.y)));
    const r = norm(cross(t, TARGET_N));
    return { r, t, n: TARGET_N };
  }
  function finalQuat(face) {
    const view = targetBasis();
    const qView = qFromBasis(view.r, view.t, view.n);
    const qModel = qFromBasis(face.u, face.t, face.normal);
    let q = qNorm(qMul(qView, qConj(qModel)));
    // 绕视线方向 ±10° 的随机小旋转（数字仍保持可读）
    const spin = (Math.random() - 0.5) * 0.36;
    q = qMul(qAxis(view.n, spin), q);
    return qNorm(q);
  }

  /* ---------------- 缓动与弹跳 ---------------- */
  const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);

  /**
   * 物理味的弹跳曲线。
   * 从高度 1 自由下落，每次触地保留 e 倍速度（高度为 e² 递减），
   * 水平速度每次触地乘 f。返回归一化高度 h（0..1）与水平推进进度 p（0..1）。
   * 总时长归一化为 1，因此 t1 即首次触地时刻。
   */
  function bounceState(te, e, f) {
    te = clamp01(te);
    const t1 = 1 / (1 + (2 * e) / (1 - e));             // 首次触地时刻
    const total = t1 * (1 + (2 * e * f) / (1 - e * f)); // 总水平行程（相对 vx0 × 总时长）
    if (te <= t1) {
      const s = te / t1;
      return { h: 1 - s * s, p: te / total };
    }
    let t = t1, acc = t1, k = 1;
    while (k < 48) {
      const ek = Math.pow(e, k);
      const dur = 2 * ek * t1;                          // 第 k 次弹起的滞空时长
      if (te < t + dur) {
        const s = (te - t) / dur;
        return { h: 4 * ek * ek * s * (1 - s), p: (acc + s * dur * Math.pow(f, k)) / total };
      }
      acc += dur * Math.pow(f, k);
      t += dur;
      k++;
    }
    return { h: 0, p: 1 };
  }

  /* ---------------- 骰盘 ---------------- */
  const BODY = [246, 240, 228];
  const SHADE = [190, 178, 160];
  const LIGHT = norm(V(-0.34, 0.42, 0.84));
  const FONT = '800 1px "Inter", "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';

  class Tray {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.W = 0;
      this.H = 0;
      this.dpr = 1;
      this.dice = [];        // 当前盘面骰子（含已落定的）
      this.raf = 0;
      this.rolling = false;
      this.reduced = opts.reduced != null ? opts.reduced : (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.onFrame = opts.onFrame || null;
      this._resize = this.resize.bind(this);
      if (window.ResizeObserver) {
        this.ro = new ResizeObserver(this._resize);
        this.ro.observe(canvas);
      } else {
        window.addEventListener('resize', this._resize);
      }
      this.resize();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.W = w; this.H = h;
      // 俯视相机参数：位于骰盘正上方，camD 为相机到桌面的距离（像素）
      this.cx = w / 2;
      this.cy = h / 2;
      this.camD = Math.max(w, h) * 1.05;
      this.canvas.width = Math.round(w * this.dpr);
      this.canvas.height = Math.round(h * this.dpr);
      this.layout(this.dice);
      if (!this.rolling) this.draw();
    }

    /* 网格布局：为每颗骰子分配大小与落点 */
    layout(dice) {
      const n = dice.length;
      if (!n) return;
      const W = this.W, H = this.H;
      let best = null;
      for (let rows = 1; rows <= n; rows++) {
        const cols = Math.ceil(n / rows);
        const unit = Math.min((W * 0.88) / (cols * 2.35), (H * 0.74) / (rows * 2.15));
        if (!best || unit > best.unit) best = { rows, cols, unit };
      }
      const unit = Math.min(best.unit, 78);
      const { rows } = best;
      const rowH = unit * 2.15;
      const totalH = rows * rowH;
      const startY = (H - totalH) / 2 + rowH / 2 + unit * 0.06;
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const countInRow = Math.min(best.cols, n - r * best.cols);
        const rowW = countInRow * unit * 2.35;
        const startX = (W - rowW) / 2 + unit * 2.35 / 2;
        for (let c = 0; c < countInRow; c++) {
          const d = dice[idx++];
          d.size = unit * d.scale;
          d.x1 = startX + c * unit * 2.35;
          d.y1 = startY + r * rowH;
          if (!this.rolling) {
            d.px = d.x1; d.py = d.y1;
            if (d.hz == null) d.hz = 0;
          }
        }
      }
    }

    /**
     * 掷骰：specs 为骰型字符串数组，如 ['d20','d6','d100']
     * 返回 Promise，动画落定后 resolve 为 [{type,value,label,dice:[{kind,label,value}]}]
     */
    roll(specs, opts = {}) {
      if (this.rolling) return Promise.resolve(this.lastResult || []);
      const results = specs.map((t) => rollSpec(t));
      const flat = [];
      results.forEach((res) => res.dice.forEach((dg) => flat.push({ ...dg, result: res })));

      const TAU = Math.PI * 2;
      const rndAxis = () => norm(V(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1));
      const sgn = () => (Math.random() < 0.5 ? -1 : 1);
      this.dice = flat.map((dg, i) => {
        const face = dg.geo.faces.find((f) => f.label === dg.label) || dg.geo.faces[0];
        const q1 = finalQuat(face);
        return {
          ...dg, face, q1, q0: qRandom(),
          e: 0.74 + Math.random() * 0.1,            // 弹性：每次触地保留的竖直速度（0.74–0.84）
          fr: 0.55 + Math.random() * 0.2,           // 摩擦：每次触地保留的水平速度
          axisA: rndAxis(), spinA: sgn() * TAU * (2.0 + Math.random() * 2.5), // 主翻滚（2.0–4.5 圈）
          axisB: rndAxis(), spinB: sgn() * TAU * (1.0 + Math.random() * 1.4), // 叠加翻转（1.0–2.4 圈）
          delay: i * 70 + Math.random() * 50,
          dur: this.reduced ? 1 : 1500 + Math.random() * 420 + Math.min(340, flat.length * 24),
          restUnit: Math.abs(dot(face.normal, face.center)),   // 平放时球心离桌面的高度（本地单位）
          h0: this.camD * (0.20 + Math.random() * 0.08),       // 初始悬空高度（相对相机距离）
          hz: 0,
          te: 0,
          px: 0, py: 0,
        };
      });
      this.layout(this.dice);
      // 起始位置：从落点上方偏内侧落下。由于俯视视差，空中的骰子会被放大并向画面外偏移，
      // 因此按起始缩放 k0 反推横向位移，让“空中投影”正好落在落点附近，避免飞出骰盘
      const camX = this.cx, camY = this.cy;
      this.dice.forEach((d) => {
        const r = Math.hypot(d.x1 - camX, d.y1 - camY);
        const k0 = this.camD / Math.max(0.3 * this.camD, this.camD - (d.restUnit * d.size + d.h0));
        const base = r * (1 - 1 / k0) * (0.8 + Math.random() * 0.45);
        const travel = Math.min(d.size * 3.4, Math.max(d.size * 1.1, base));
        const ang = Math.atan2(d.y1 - camY, d.x1 - camX) + (Math.random() - 0.5) * Math.PI * 1.2;
        let x0 = Math.max(d.size * 0.8, Math.min(this.W - d.size * 0.8, d.x1 - Math.cos(ang) * travel));
        let y0 = Math.max(d.size * 0.8, Math.min(this.H - d.size * 0.8, d.y1 - Math.sin(ang) * travel));
        // 起始时骰子在空中被放大 k0 倍，若投影会超出骰盘则往中心收一点
        const margin = d.size * k0 + 3;
        const pjX = camX + (x0 - camX) * k0;
        if (pjX < margin) x0 += (margin - pjX) / k0;
        else if (pjX > this.W - margin) x0 -= (pjX - (this.W - margin)) / k0;
        const pjY = camY + (y0 - camY) * k0;
        if (pjY < margin) y0 += (margin - pjY) / k0;
        else if (pjY > this.H - margin) y0 -= (pjY - (this.H - margin)) / k0;
        d.x0 = x0; d.y0 = y0;
        d.px = d.x0; d.py = d.y0; d.hz = d.h0;
      });

      this.lastResult = results;
      this.rolling = true;
      this.startTime = performance.now();

      return new Promise((resolve) => {
        this._resolve = () => resolve(results);
        if (this.reduced) {
          // 直接落定
          this.dice.forEach((d) => { d.te = 1; d.px = d.x1; d.py = d.y1; d.hz = 0; });
          this.rolling = false;
          this.draw();
          if (this._resolve) { const r = this._resolve; this._resolve = null; r(); }
          return;
        }
        const loop = (now) => {
          const t = now - this.startTime;
          let active = false;
          for (const d of this.dice) {
            const te = clamp01((t - d.delay) / d.dur);
            d.te = te;
            if (te < 1) active = true;
            const st = bounceState(te, d.e, d.fr);
            d.px = d.x0 + (d.x1 - d.x0) * st.p;
            d.py = d.y0 + (d.y1 - d.y0) * st.p;
            d.hz = d.h0 * st.h;
          }
          this.draw();
          if (this.onFrame) this.onFrame(t);
          if (active) {
            this.raf = requestAnimationFrame(loop);
          } else {
            this.rolling = false;
            this.draw();
            if (this._resolve) { const r = this._resolve; this._resolve = null; r(); }
          }
        };
        this.raf = requestAnimationFrame(loop);
      });
    }

    currentQuat(d) {
      if (d.te >= 1) return d.q1;
      // 旋转进度与水平行程同步：空中转得快，每次触地都被“擦”掉一部分
      const p = bounceState(d.te, d.e, d.fr).p;
      const rem = 1 - p;
      let q = qSlerp(d.q0, d.q1, p);
      q = qMul(qAxis(d.axisB, d.spinB * rem), q);
      q = qMul(qAxis(d.axisA, d.spinA * rem), q);
      return qNorm(q);
    }

    draw() {
      const ctx = this.ctx;
      const { W, H, dpr } = this;
      if (!W || !H) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (!this.dice.length) return;

      // 桌面阴影（先画）：留在桌面上，骰子升高时变大变淡
      for (const d of this.dice) {
        const lift = clamp01((d.hz || 0) / (d.h0 || 1));
        const rad = d.size * (1.0 + lift * 0.62);
        const alpha = 0.32 * (1 - lift * 0.7);
        if (alpha <= 0.015) continue;
        const grd = ctx.createRadialGradient(d.px, d.py, rad * 0.12, d.px, d.py, rad);
        grd.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
        grd.addColorStop(0.6, `rgba(0, 0, 0, ${alpha * 0.7})`);
        grd.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(d.px, d.py + d.size * 0.04, rad, rad * 0.97, 0, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        ctx.restore();
      }

      // 越靠近镜头（越高）的骰子越后绘制
      const sorted = [...this.dice].sort((a, b) => ((a.hz || 0) - (b.hz || 0)) || (a.py - b.py));
      for (const d of sorted) this.drawDie(ctx, d);
    }

    drawDie(ctx, d) {
      const q = this.currentQuat(d);
      const size = d.size;
      const cx = this.cx, cy = this.cy, D = this.camD;
      const geo = d.geo;

      // 旋转后的顶点
      const rv = geo.verts.map((v) => qRot(q, v));

      // 俯视相机：位于骰盘正上方。桌面（z = 0）直接对应屏幕坐标，
      // 越高的点离相机越近 → 放大，并向远离画面中心的方向偏移（视差）
      const baseX = d.px, baseY = d.py;
      const cz = (d.restUnit || 0) * size + (d.hz || 0);
      const proj = (p) => {
        const Z = cz + p.z * size;
        const k = D / Math.max(0.25 * D, D - Z);
        return {
          x: cx + (baseX + p.x * size - cx) * k,
          y: cy + (baseY - p.y * size - cy) * k,
          z: p.z,
        };
      };

      // 收集可见面
      const list = [];
      for (const face of geo.faces) {
        const nr = qRot(q, face.normal);
        if (nr.z <= 0.015) continue;
        const pts = face.idx.map((i) => proj(rv[i]));
        let zsum = 0;
        for (const i of face.idx) zsum += rv[i].z;
        list.push({ face, nr, pts, depth: zsum / face.idx.length });
      }
      list.sort((a, b) => a.depth - b.depth);

      for (const it of list) {
        const { face, nr, pts } = it;
        const lam = Math.max(0, dot(nr, LIGHT));
        const k = 0.22 + 0.78 * lam;
        const r = Math.round(SHADE[0] + (BODY[0] - SHADE[0]) * k);
        const g = Math.round(SHADE[1] + (BODY[1] - SHADE[1]) * k);
        const b = Math.round(SHADE[2] + (BODY[2] - SHADE[2]) * k);

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(1, size * 0.032);
        ctx.strokeStyle = `rgba(52, 44, 32, ${0.28 + 0.22 * (1 - lam)})`;
        ctx.stroke();
      }

      // 数字（只画面向镜头足够正的面）
      for (const it of list) {
        const { face, nr } = it;
        if (nr.z < 0.12) continue;
        const alpha = clamp01((nr.z - 0.12) / 0.3);
        const pc = proj(qRot(q, face.center));
        const pu = proj(qRot(q, add(face.center, mul(face.u, 0.5))));
        const pt = proj(qRot(q, add(face.center, mul(face.t, 0.5))));
        const ax = (pu.x - pc.x) * 2, ay = (pu.y - pc.y) * 2;
        const bx = (pt.x - pc.x) * 2, by = (pt.y - pc.y) * 2;
        // det（正 = 未镜像）
        const det = ax * (-by) - (-bx) * ay;
        if (Math.abs(det) < 1e-6) continue;

        const factor = FACE_FACTOR[face.kind || geo.kind] || FACE_FACTOR[geo.kind] || 1;
        const fontUnits = face.inr * factor * (d.twoDigit ? 0.72 : 1);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.transform(ax, ay, -bx, -by, pc.x, pc.y);
        ctx.font = FONT.replace('1px', `${fontUnits}px`);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = d.ink || '#1f2937';
        ctx.fillText(face.label, 0, fontUnits * 0.02);
        ctx.restore();
      }
    }

    /** 清空盘面 */
    clear() {
      if (this.raf) cancelAnimationFrame(this.raf);
      this.dice = [];
      this.rolling = false;
      this.lastResult = null;
      this.draw();
    }
  }

  window.TBDice = {
    Tray,
    TYPES,
    rollSpec,
    // 调试：返回几何信息
    __geo(kind) {
      const g = kind === 'd10t' ? TENS_GEO() : TYPES[kind] ? TYPES[kind].geo() : getGeo(kind, { min: 1, max: 4, label: String });
      return { kind, faces: g.faces.length, sides: g.faces.map((f) => f.idx.length), values: g.faces.map((f) => f.value), labels: g.faces.map((f) => f.label) };
    },
  };
})();
