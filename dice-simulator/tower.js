/* ============================================================
   虚拟骰塔 —— Three.js + cannon-es 物理骰塔
   来源：Gemini 生成页（ooki_s_cyber_toolbox_2.html），改造接入工具箱：
   - 3D 视口与全部 UI 作用域限制在传入的 root 容器内
   - 导出 initTower / setTowerActive，供「经典骰盘 / 虚拟骰塔」模式切换惰性加载
   - 手中骰子、投掷历史、音效开关、视角偏好持久化到 localStorage
   - 经 esbuild 打包为 IIFE 经典脚本（tower.bundle.js），file:// 离线可用
   ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as CANNON from 'cannon-es';

const STORE_KEY = 'tb.tower.v1';

const DICE_TYPES = [
  { type: 'D4',   sides: 4,   color: '#10b981', accent: '#6ee7b7', label: 'D4',   desc: '四面体' },
  { type: 'D6',   sides: 6,   color: '#06b6d4', accent: '#67e8f9', label: 'D6',   desc: '六面体' },
  { type: 'D8',   sides: 8,   color: '#3b82f6', accent: '#93c5fd', label: 'D8',   desc: '八面体' },
  { type: 'D10',  sides: 10,  color: '#8b5cf6', accent: '#c4b5fd', label: 'D10',  desc: '十面体' },
  { type: 'D12',  sides: 12,  color: '#ec4899', accent: '#f9a8d4', label: 'D12',  desc: '十二面体' },
  { type: 'D20',  sides: 20,  color: '#f59e0b', accent: '#fde68a', label: 'D20',  desc: '二十面体' },
  { type: 'D100', sides: 100, color: '#ef4444', accent: '#fca5a5', label: 'D100', desc: '百分组（D100+D10）' },
];
const DICE_MAP = Object.fromEntries(DICE_TYPES.map((d) => [d.type, d]));

/* ---------------- 大成功 / 大失败判定 ---------------- */
// D20：20 = 大成功（极限），1 = 大失败（极限）
// D100（D100 + D10 组合点数 1..100）：1–5 = 大成功（1 极限），96–100 = 大失败（100 极限）
function classifyD20(val) {
  const n = Number(val);
  if (n === 20) return { kind: 'crit', extreme: true, priority: 3, label: 'NAT 20 · 大成功！', sub: 'CRITICAL SUCCESS' };
  if (n === 1) return { kind: 'fail', extreme: true, priority: 3, label: 'NAT 1 · 大失败…', sub: 'CRITICAL FAILURE' };
  return null;
}

function classifyD100Sum(sum) {
  const n = Number(sum);
  if (n >= 1 && n <= 5) {
    const ext = n === 1;
    return {
      kind: 'crit',
      extreme: ext,
      priority: ext ? 4 : 2,
      label: ext ? 'D100 = 01 · 大成功！' : 'D100 · 大成功！',
      sub: ext ? 'EXTREME CRITICAL' : `ROLL ${n}`,
    };
  }
  if (n >= 96 && n <= 100) {
    const ext = n === 100;
    return {
      kind: 'fail',
      extreme: ext,
      priority: ext ? 4 : 2,
      label: ext ? 'D100 = 100 · 大失败…' : 'D100 · 大失败…',
      sub: ext ? 'ABSOLUTE FUMBLE' : `ROLL ${n}`,
    };
  }
  return null;
}

/* ---------------- 音效合成（零外部资源） ---------------- */
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.lastHitTime = 0;
  }
  ensureContext() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch { return null; }
  }
  playImpact(velocity, surfaceType = 'tower') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastHitTime < 0.025) return;
    this.lastHitTime = now;
    const intensity = Math.min(1, Math.max(0.08, (velocity - 0.8) / 14));
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    if (surfaceType === 'tray') {
      osc.type = 'triangle';
      const baseFreq = 130 + Math.random() * 50;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      gain.gain.setValueAtTime(intensity * 0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    } else if (surfaceType === 'die') {
      osc.type = 'sine';
      const baseFreq = 950 + Math.random() * 450;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.045);
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      gain.gain.setValueAtTime(intensity * 0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    } else {
      osc.type = 'triangle';
      const baseFreq = 360 + Math.random() * 240;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.06);
      filter.type = 'bandpass';
      filter.frequency.value = 850;
      gain.gain.setValueAtTime(intensity * 0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    }
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }
  playChime() {
    this.playCritFanfare(false);
  }
  playCritFanfare(extreme = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = extreme
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.062;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      overtone.frequency.setValueAtTime(freq * 2, start);
      const vol = extreme ? 0.12 : 0.095;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + (extreme ? 0.65 : 0.48));
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.35, start);
      osc.connect(gain);
      overtone.connect(og);
      og.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      overtone.start(start);
      osc.stop(start + (extreme ? 0.68 : 0.52));
      overtone.stop(start + (extreme ? 0.68 : 0.52));
    });
    const chordDelay = now + notes.length * 0.062;
    (extreme ? [523.25, 783.99, 1046.5, 1174.66] : [523.25, 783.99, 1046.5]).forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, chordDelay);
      gain.gain.setValueAtTime(0.001, chordDelay);
      gain.gain.linearRampToValueAtTime(extreme ? 0.075 : 0.055, chordDelay + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, chordDelay + (extreme ? 1.05 : 0.72));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(chordDelay);
      osc.stop(chordDelay + (extreme ? 1.1 : 0.76));
    });
  }
  playCritFail(extreme = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(extreme ? 105 : 92, now);
    sub.frequency.exponentialRampToValueAtTime(extreme ? 28 : 34, now + (extreme ? 0.72 : 0.52));
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(extreme ? 0.34 : 0.26, now + 0.018);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + (extreme ? 0.78 : 0.56));
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + (extreme ? 0.82 : 0.6));

    const dissonant = extreme ? [110, 155.56, 116.54] : [130.81, 185.0];
    dissonant.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.02);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.86, now + (extreme ? 0.88 : 0.62));
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(extreme ? 680 : 520, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + (extreme ? 0.88 : 0.62));
      gain.gain.setValueAtTime(0.001, now + 0.02);
      gain.gain.linearRampToValueAtTime(extreme ? 0.085 : 0.065, now + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (extreme ? 0.92 : 0.66));
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.02);
      osc.stop(now + (extreme ? 0.96 : 0.7));
    });
  }
}

let inited = false;
let towerCtx = null;

export function initTower({ root }) {
  if (inited || !root) return;
  inited = true;
  towerCtx = buildTower(root);
}

export function setTowerActive(v) {
  if (!inited || !towerCtx) return;
  towerCtx.setActive(!!v);
}

function buildTower(root) {
  /* ---------------- 持久化 ---------------- */
  const store = (() => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { return {}; }
  })();
  const persist = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        handful, history: rollHistory.slice(0, 25), sound: sound.enabled, cam: currentCam,
      }));
    } catch { /* 隐私模式等场景忽略 */ }
  };

  /* ---------------- DOM 引用（全部限定在 root 内） ---------------- */
  const $ = (sel) => root.querySelector(sel);
  let canvasHost = $('[data-tw="canvas"]');
  const elDockList = $('[data-tw="dockList"]');
  const elHandfulPills = $('[data-tw="handfulPills"]');
  const elDragHandfulLabel = $('[data-tw="dragLabel"]');
  const elResultPills = $('[data-tw="resultPills"]');
  const elResultTotal = $('[data-tw="resultTotal"]');
  const elStatusDot = $('[data-tw="statusDot"]');
  const elStatusText = $('[data-tw="statusText"]');
  const elDiceCountBadge = $('[data-tw="countBadge"]');
  const elHistoryList = $('[data-tw="historyList"]');
  const elHistoryDrawer = $('[data-tw="historyDrawer"]');
  const elToast = $('[data-tw="toast"]');
  const elDropOverlay = $('[data-tw="drop"]');
  const elDropRing = $('[data-tw="dropRing"]');
  const elDropLabel = $('[data-tw="dropLabel"]');
  const elDragGhost = $('[data-tw="ghost"]');
  const elDragGhostText = $('[data-tw="ghostText"]');
  const elSoundOn = $('[data-tw="soundOn"]');
  const elSoundOff = $('[data-tw="soundOff"]');
  const elSoundBtn = $('[data-tw="sound"]');

  /* ---------------- 状态 ---------------- */
  const sound = new SoundEngine();
  sound.enabled = store.sound !== false;
  // SVG 元素没有 hidden property（赋值只是 expando，不写 attribute），
  // 图标显隐必须用 class 控制——这是音效图标此前「一直是关闭图标」的根因
  const syncSoundIcon = () => {
    elSoundOn.classList.toggle('is-hidden', !sound.enabled);
    elSoundOff.classList.toggle('is-hidden', sound.enabled);
    elSoundBtn.setAttribute('aria-pressed', String(sound.enabled));
  };
  syncSoundIcon();

  const activeDice = [];
  const MAX_ACTIVE_DICE = 36;
  const AUTO_CLEAR_THRESHOLD = 6;
  let rollCounter = 0;
  let pairCounter = 0;
  let currentRollId = 0;
  const triggeredRollIds = new Set();
  const bulletTimeTriedRollIds = new Set();
  let pendingDropCount = 0;
  let rollRecorded = false;
  let lastRecordedRoll = null;
  let autoClearTimer = null;
  const dropTimers = [];
  const rollHistory = Array.isArray(store.history) ? store.history.slice(0, 25) : [];

  const handful = Object.fromEntries(DICE_TYPES.map((d) => [d.type, 0]));
  if (store.handful) {
    for (const d of DICE_TYPES) handful[d.type] = Math.max(0, Math.min(12, Number(store.handful[d.type]) || 0));
  } else {
    handful.D20 = 1;
    handful.D6 = 1;
  }

  let dragState = null; // 提前声明：fitViewport 在初始化期间就会引用
  let active = false;   // 骰塔视图是否处于激活状态（控制渲染循环）

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { elToast.hidden = true; }, 2400);
  }

  function getHandfulArray() {
    const arr = [];
    for (const d of DICE_TYPES) {
      const count = handful[d.type] || 0;
      for (let i = 0; i < count; i++) arr.push(d.type === 'D100' ? 'D100' : d.type, ...(d.type === 'D100' ? ['D10'] : []));
    }
    return arr;
  }

  /* ---------------- 场景 / 相机 / 渲染器 ---------------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#070b14');
  scene.fog = new THREE.FogExp2('#070b14', 0.022);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  const CAMERA_PRESETS = {
    standard: { pos: new THREE.Vector3(1.8, 17.8, 28.5), target: new THREE.Vector3(0, 5.5, -0.3) },
    top:      { pos: new THREE.Vector3(0.0, 27.5, 7.0),  target: new THREE.Vector3(0, 5.6, -2.4) },
    tray:     { pos: new THREE.Vector3(0.0, 9.6, 11.4),  target: new THREE.Vector3(0, 0.5, 2.3) },
  };
  let currentCam = CAMERA_PRESETS[store.cam] ? store.cam : 'standard';
  let trayOnly = false; // 纯托盘布局（经典骰盘）：相机偏好不写入持久化
  camera.position.copy(CAMERA_PRESETS[currentCam].pos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.58;
  canvasHost.appendChild(renderer.domElement);

  let fxLayerRef = null;
  function fitViewport() {
    const w = Math.max(1, canvasHost.clientWidth);
    const h = Math.max(1, canvasHost.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (fxLayerRef) resizeFxCanvas();
    if (dragState) updateDropZonePosition();
  }
  const ro = new ResizeObserver(fitViewport);
  ro.observe(canvasHost);
  fitViewport();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.minDistance = 6;
  controls.maxDistance = 46;
  controls.target.copy(CAMERA_PRESETS[currentCam].target);
  controls.update();

  let camAnim = null;
  let cameraShakeTime = 0;

  function moveCameraTo(presetKey) {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset) return;
    cancelBulletTime(false);
    currentCam = presetKey;
    if (!trayOnly) persist(); // 经典布局的托盘视角不覆盖骰塔记住的视角
    camAnim = {
      startPos: camera.position.clone(),
      endPos: preset.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: preset.target.clone(),
      t: 0,
    };
    root.querySelectorAll('[data-cam]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.cam === presetKey));
  }

  /* ---------------- 灯光 / 桌面 ---------------- */
  scene.add(new THREE.AmbientLight('#cbd5e1', 1.25));
  scene.add(new THREE.HemisphereLight('#7dd3fc', '#1e293b', 1.05));

  const towerFillLight = new THREE.PointLight('#bae6fd', 26, 26, 1.25);
  towerFillLight.position.set(-1.5, 7.2, 6.2);
  scene.add(towerFillLight);

  const keyLight = new THREE.DirectionalLight('#f8fafc', 2.1);
  keyLight.position.set(8, 18, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 45;
  const sBound = 13;
  keyLight.shadow.camera.left = -sBound;
  keyLight.shadow.camera.right = sBound;
  keyLight.shadow.camera.top = sBound;
  keyLight.shadow.camera.bottom = -sBound;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const cyanRimLight = new THREE.PointLight('#06b6d4', 18, 22, 1.5);
  cyanRimLight.position.set(-5.5, 9, -2.5);
  scene.add(cyanRimLight);

  const amberTrayLight = new THREE.PointLight('#f59e0b', 12, 18, 1.5);
  amberTrayLight.position.set(4.5, 5.5, 5.5);
  scene.add(amberTrayLight);

  const fxLight = new THREE.PointLight('#fbbf24', 0, 14, 1.5);
  fxLight.position.set(0, 2.2, 2.05);
  scene.add(fxLight);

  function createShockwaveTexture() {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, size * 0.28, size / 2, size / 2, size * 0.5);
    grad.addColorStop(0.0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.42, 'rgba(255,255,255,0.08)');
    grad.addColorStop(0.68, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.80, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }
  const shockRingTex = createShockwaveTexture();
  const shockRingMat = new THREE.MeshBasicMaterial({
    map: shockRingTex,
    color: '#fbbf24',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const shockRingMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shockRingMat);
  shockRingMesh.rotation.x = -Math.PI / 2;
  shockRingMesh.position.set(0, 0.305, 2.05);
  shockRingMesh.visible = false;
  scene.add(shockRingMesh);

  let ringAnim = null;
  let fxLightAnim = null;

  const gridHelper = new THREE.GridHelper(60, 60, '#0e7490', '#1e293b');
  gridHelper.position.y = -0.02;
  gridHelper.material.opacity = 0.25;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  const tablePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.MeshStandardMaterial({ color: '#060a12', roughness: 0.9, metalness: 0.1 })
  );
  tablePlane.rotation.x = -Math.PI / 2;
  tablePlane.position.y = -0.04;
  tablePlane.receiveShadow = true;
  scene.add(tablePlane);

  /* ---------------- 物理世界 ---------------- */
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -28, 0) });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.allowSleep = true;
  world.solver.iterations = 18;

  const dicePhysMat = new CANNON.Material('dice');
  const towerPhysMat = new CANNON.Material('tower');
  const trayPhysMat = new CANNON.Material('tray');
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, towerPhysMat, { friction: 0.02, restitution: 0.38 }));
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, trayPhysMat, { friction: 0.55, restitution: 0.22 }));
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, dicePhysMat, { friction: 0.18, restitution: 0.38 }));

  /* ---------------- 骰塔几何（防卡死架构） ---------------- */
  const towerGroup = new THREE.Group();
  scene.add(towerGroup);

  // 结构分组：towerOnly = 仅骰塔模式可见；纯托盘（经典骰盘）布局下隐藏
  const towerParts = [];
  const trayParts = [];

  const shaftW = 4.6;
  const shaftD = 4.0;
  const shaftH = 11.4;
  const shaftZ = -3.4;
  const wallT = 0.6;

  const frameMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.38, metalness: 0.52 });
  const baffleMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.34, metalness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#0ea5e9', transparent: true, opacity: 0.14, roughness: 0.1, metalness: 0.1, transmission: 0.2, depthWrite: false,
  });
  const neonCyanMat = new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#06b6d4', emissiveIntensity: 1.8, roughness: 0.2 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: '#172542', roughness: 0.9, metalness: 0.05 });
  // 托盘透明玻璃墙：视觉不遮挡（托盘特写视角），物理体保持全高防侧漏
  const trayGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#67e8f9', transparent: true, opacity: 0.1, roughness: 0.12, metalness: 0.05, depthWrite: false,
  });

  function addStaticBox({ w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, material = frameMat, physMat = towerPhysMat, surfaceTag = 'tower', visible = true }) {
    if (visible) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, rz);
      mesh.castShadow = !material.transparent;   // 透明玻璃不投影
      mesh.receiveShadow = !material.transparent;
      (physMat === trayPhysMat ? trayParts : towerParts).push(mesh);
      towerGroup.add(mesh);
    }
    const body = new CANNON.Body({
      mass: 0,
      material: physMat,
      shape: new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)),
    });
    body.position.set(x, y, z);
    body.quaternion.setFromEuler(rx, ry, rz);
    body.userData = { surfaceTag };
    world.addBody(body);
    return body;
  }

  // 塔身三面墙 + 正面烟熏玻璃（左右墙加长盖过玻璃衔接线，防骰子从墙端缝隙钻出）
  addStaticBox({ w: shaftW + wallT * 2, h: shaftH, d: wallT, x: 0, y: shaftH / 2, z: shaftZ - shaftD / 2 - wallT / 2 });
  addStaticBox({ w: wallT, h: shaftH, d: shaftD + 0.6, x: -shaftW / 2 - wallT / 2, y: shaftH / 2, z: shaftZ });
  addStaticBox({ w: wallT, h: shaftH, d: shaftD + 0.6, x: shaftW / 2 + wallT / 2, y: shaftH / 2, z: shaftZ });
  const frontGlassH = shaftH - 2.5;
  addStaticBox({ w: shaftW, h: frontGlassH, d: 0.14, x: 0, y: 2.5 + frontGlassH / 2, z: shaftZ + shaftD / 2 + 0.07, material: glassMat });

  // 赛博霓虹角条
  const stripGeo = new THREE.BoxGeometry(0.08, shaftH, 0.08);
  [
    [-shaftW / 2 - 0.06, shaftH / 2, shaftZ + shaftD / 2 + 0.08],
    [shaftW / 2 + 0.06, shaftH / 2, shaftZ + shaftD / 2 + 0.08],
    [-shaftW / 2 - 0.06, shaftH / 2, shaftZ - shaftD / 2 - 0.08],
    [shaftW / 2 + 0.06, shaftH / 2, shaftZ - shaftD / 2 - 0.08],
  ].forEach(([sx, sy, sz]) => {
    const strip = new THREE.Mesh(stripGeo, neonCyanMat);
    strip.position.set(sx, sy, sz);
    towerParts.push(strip);
    towerGroup.add(strip);
  });

  // 顶部漏斗唇口
  const funnelY = shaftH + 0.45;
  addStaticBox({ w: shaftW + 1.2, h: 0.16, d: 1.0, x: 0, y: funnelY, z: shaftZ - shaftD / 2 - 0.45, rx: 0.48 });
  addStaticBox({ w: shaftW + 1.2, h: 0.16, d: 1.0, x: 0, y: funnelY, z: shaftZ + shaftD / 2 + 0.45, rx: -0.48 });
  addStaticBox({ w: 1.0, h: 0.16, d: shaftD + 1.2, x: -shaftW / 2 - 0.45, y: funnelY, z: shaftZ, rz: -0.48 });
  addStaticBox({ w: 1.0, h: 0.16, d: shaftD + 1.2, x: shaftW / 2 + 0.45, y: funnelY, z: shaftZ, rz: 0.48 });

  // 三层斜挡板（~36.7°）+ 隐形加厚防穿模背板 + 解析法局部平面防隧穿记录
  const bafflePlanes = [];
  const addBaffleWithSeal = ({ w, h, d, x, y, z, rz, attachSide }) => {
    addStaticBox({ w, h, d, x, y, z, rz, material: baffleMat });
    // 沿挡板局部 -Y 方向加厚（顶面完全齐平，视觉无变化），同时向所附墙体延伸 0.44 咬合进护墙
    const sealH = 0.52;
    const shiftLocalY = -(sealH - h) / 2;
    const shiftLocalX = attachSide * 0.22; // left(-1) -> 往 -X 伸入左墙; right(+1) -> 往 +X 伸入右墙
    const c = Math.cos(rz), s = Math.sin(rz);
    const wx = x + shiftLocalX * c - shiftLocalY * s;
    const wy = y + shiftLocalX * s + shiftLocalY * c;
    addStaticBox({ w: w + 0.44, h: sealH, d: shaftD + 0.4, x: wx, y: wy, z, rz, visible: false });
    bafflePlanes.push({ w, h, d, x, y, z, rz, c, s, attachSide });
  };
  addBaffleWithSeal({ w: 2.85, h: 0.16, d: shaftD - 0.24, x: -1.10, y: 9.0, z: shaftZ, rz: -0.64, attachSide: -1 });
  addBaffleWithSeal({ w: 2.85, h: 0.16, d: shaftD - 0.24, x: 1.10, y: 6.3, z: shaftZ, rz: 0.64, attachSide: 1 });
  addBaffleWithSeal({ w: 2.75, h: 0.16, d: shaftD - 0.24, x: -1.10, y: 3.8, z: shaftZ, rz: -0.64, attachSide: -1 });

  // 底部出口斜坡（~32°）+ 隐形加厚防穿模底座（消除斜坡与后墙/左右墙/地板之间的缝隙）
  addStaticBox({ w: shaftW - 0.10, h: 0.18, d: 4.5, x: 0, y: 1.05, z: shaftZ + 0.2, rx: 0.56, material: baffleMat });
  {
    const rampRx = 0.56;
    const rampSealH = 0.90;
    const shiftLocalY = -(rampSealH - 0.18) / 2;
    const ry = 1.05 + shiftLocalY * Math.cos(rampRx);
    const rzPos = (shaftZ + 0.2) + shiftLocalY * Math.sin(rampRx);
    addStaticBox({ w: shaftW + 0.8, h: rampSealH, d: 5.2, x: 0, y: ry, z: rzPos, rx: rampRx, visible: false });
  }
  // 塔底密封实心垫层（覆盖 z ∈ [shaftBack, shaftFront]，防止任何骰子落到斜坡下方 y<0.28）
  addStaticBox({ w: shaftW + 0.8, h: 0.56, d: shaftD + 0.6, x: 0, y: 0.0, z: shaftZ, visible: false });

  // 天鹅绒接骰托盘（堆叠挤压场景：四周墙大幅加高防「满溢」，墙厚防挤压穿透）
  const trayW = 9.2;
  const trayD = 7.4;
  const trayZ = 2.05;
  const trayWallH = 3.2;
  const wingH = 3.2;
  const trayWallT = 0.6;

  addStaticBox({ w: trayW, h: 0.28, d: trayD, x: 0, y: 0.14, z: trayZ, material: velvetMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  const trayLineMat = new THREE.MeshBasicMaterial({ color: '#06b6d4', transparent: true, opacity: 0.28 });
  const trayBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(trayW - 0.5, 0.02, trayD - 0.5)),
    trayLineMat
  );
  trayBorder.position.set(0, 0.29, trayZ);
  trayParts.push(trayBorder);
  towerGroup.add(trayBorder);

  // 托盘四周透明玻璃墙（物理体全高，视觉近乎无墙）
  addStaticBox({ w: trayW + trayWallT * 2, h: trayWallH, d: trayWallT, x: 0, y: trayWallH / 2, z: trayZ + trayD / 2 + trayWallT / 2, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: trayWallT, h: trayWallH, d: trayD + 1.2, x: -trayW / 2 - trayWallT / 2, y: trayWallH / 2, z: trayZ - 0.4, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: trayWallT, h: trayWallH, d: trayD + 1.2, x: trayW / 2 + trayWallT / 2, y: trayWallH / 2, z: trayZ - 0.4, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  const wingW = (trayW - shaftW) / 2;
  addStaticBox({ w: wingW, h: wingH, d: trayWallT, x: -shaftW / 2 - wingW / 2, y: wingH / 2, z: shaftZ + shaftD / 2 + 0.1, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: wingW, h: wingH, d: trayWallT, x: shaftW / 2 + wingW / 2, y: wingH / 2, z: shaftZ + shaftD / 2 + 0.1, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });

  // 隐形加厚防穿模外墙（内表面与视觉墙体完全齐平，向外加厚 3.0，彻底消除左侧及四周挤压穿模）
  const backupT = 3.0;
  // 塔身加厚护墙（左右 + 后方，覆盖塔底到漏斗上方）
  addStaticBox({ w: backupT, h: shaftH + 4.0, d: shaftD + 1.8, x: -shaftW / 2 - backupT / 2, y: shaftH / 2 + 1.0, z: shaftZ, visible: false });
  addStaticBox({ w: backupT, h: shaftH + 4.0, d: shaftD + 1.8, x: shaftW / 2 + backupT / 2, y: shaftH / 2 + 1.0, z: shaftZ, visible: false });
  addStaticBox({ w: shaftW + backupT * 2, h: shaftH + 4.0, d: backupT, x: 0, y: shaftH / 2 + 1.0, z: shaftZ - shaftD / 2 - backupT / 2, visible: false });
  // 正面烟熏玻璃加厚物理背板（仅 2.5 以上，不影响底部出口）
  addStaticBox({ w: shaftW + 0.8, h: frontGlassH + 2.0, d: 0.7, x: 0, y: 2.5 + (frontGlassH + 2.0) / 2, z: shaftZ + shaftD / 2 + 0.35, visible: false });
  // 托盘加厚护墙（左右 + 前方 + 两侧翼墙向后加厚咬合）
  const trayBackupH = trayWallH + 2.4;
  addStaticBox({ w: backupT, h: trayBackupH, d: trayD + 2.4, x: -trayW / 2 - backupT / 2, y: trayBackupH / 2 - 0.2, z: trayZ - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: backupT, h: trayBackupH, d: trayD + 2.4, x: trayW / 2 + backupT / 2, y: trayBackupH / 2 - 0.2, z: trayZ - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: trayW + backupT * 2, h: trayBackupH, d: backupT, x: 0, y: trayBackupH / 2 - 0.2, z: trayZ + trayD / 2 + backupT / 2, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: wingW + 1.0, h: trayBackupH, d: 1.8, x: -shaftW / 2 - (wingW + 1.0) / 2, y: trayBackupH / 2 - 0.2, z: shaftZ + shaftD / 2 - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: wingW + 1.0, h: trayBackupH, d: 1.8, x: shaftW / 2 + (wingW + 1.0) / 2, y: trayBackupH / 2 - 0.2, z: shaftZ + shaftD / 2 - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });

  // 全局安全地板
  const safetyFloor = new CANNON.Body({ mass: 0, material: trayPhysMat, shape: new CANNON.Plane() });
  safetyFloor.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  safetyFloor.userData = { surfaceTag: 'tray' };
  world.addBody(safetyFloor);

  const funnelWorldCenter = new THREE.Vector3(0, shaftH + 1.2, shaftZ);

  /* ---------------- 赛博反馈 FX 层（经典骰盘 & 虚拟骰塔共用） ---------------- */
  const fxLayer = document.createElement('div');
  fxLayer.className = 'tb-fx-layer';
  fxLayerRef = fxLayer;
  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'tb-fx-canvas';
  const fxVignette = document.createElement('div');
  fxVignette.className = 'tb-fx-vignette';
  const fxBanner = document.createElement('div');
  fxBanner.className = 'tb-fx-banner';
  fxLayer.appendChild(fxCanvas);
  fxLayer.appendChild(fxVignette);
  fxLayer.appendChild(fxBanner);
  const fxCtx = fxCanvas.getContext('2d');

  let fxParticles = [];
  let fxRings = [];
  let fxCracks = [];
  let fxGlitchTimer = 0;
  let fxBannerTimer = null;
  let fxVignetteTimer = null;
  let fxW = 1;
  let fxH = 1;

  function mountFxLayer() {
    const hostParent = canvasHost && canvasHost.parentElement ? canvasHost.parentElement : root;
    if (fxLayer.parentElement !== hostParent) {
      hostParent.appendChild(fxLayer);
    }
    resizeFxCanvas();
  }

  function resizeFxCanvas() {
    if (!fxLayerRef) return;
    fxW = Math.max(1, fxLayer.clientWidth || canvasHost.clientWidth || 1);
    fxH = Math.max(1, fxLayer.clientHeight || canvasHost.clientHeight || 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(fxW * dpr);
    fxCanvas.height = Math.floor(fxH * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  mountFxLayer();

  function projectToFxScreen(worldPos) {
    const p = worldPos.clone().project(camera);
    const w = Math.max(1, canvasHost.clientWidth);
    const h = Math.max(1, canvasHost.clientHeight);
    return {
      x: (p.x * 0.5 + 0.5) * w,
      y: (-p.y * 0.5 + 0.5) * h,
    };
  }

  function clearFxVisuals() {
    fxParticles = [];
    fxRings = [];
    fxCracks = [];
    fxGlitchTimer = 0;
    ringAnim = null;
    fxLightAnim = null;
    shockRingMesh.visible = false;
    fxLight.intensity = 0;
    fxVignette.className = 'tb-fx-vignette';
    fxBanner.className = 'tb-fx-banner';
    if (fxBannerTimer) { clearTimeout(fxBannerTimer); fxBannerTimer = null; }
    if (fxVignetteTimer) { clearTimeout(fxVignetteTimer); fxVignetteTimer = null; }
    const w = Math.max(1, fxLayer.clientWidth || 1);
    const h = Math.max(1, fxLayer.clientHeight || 1);
    fxCtx.clearRect(0, 0, w, h);
  }

  function triggerCritFeedback(info, worldPos) {
    if (!info) return;
    const isCrit = info.kind === 'crit';
    const extreme = !!info.extreme;
    const pos = worldPos ? worldPos.clone() : new THREE.Vector3(0, 0.5, trayZ);
    const scr = projectToFxScreen(pos);
    const cx = Math.max(40, Math.min((fxLayer.clientWidth || 600) - 40, scr.x));
    const cy = Math.max(40, Math.min((fxLayer.clientHeight || 400) - 40, scr.y));

    shockRingMesh.position.set(pos.x, 0.305, pos.z);
    shockRingMesh.scale.set(0.35, 0.35, 1);
    shockRingMat.color.set(isCrit ? (extreme ? '#fde68a' : '#34d399') : '#ef4444');
    shockRingMat.opacity = isCrit ? 0.92 : 0.85;
    shockRingMesh.visible = true;
    ringAnim = { t: 0, dur: extreme ? 1.15 : 0.92, maxScale: extreme ? 6.2 : 4.8 };

    fxLight.position.set(pos.x, 2.0, pos.z);
    fxLight.color.set(isCrit ? (extreme ? '#fbbf24' : '#34d399') : '#ef4444');
    fxLight.intensity = extreme ? 26 : 18;
    fxLightAnim = { t: 0, dur: extreme ? 1.3 : 1.0, peak: extreme ? 26 : 18 };

    fxRings.push({ x: cx, y: cy, r: 16, maxR: extreme ? 290 : 210, t: 0, dur: 0.78, color: isCrit ? '#fbbf24' : '#ef4444', lw: extreme ? 4.5 : 3 });
    if (isCrit) {
      fxRings.push({ x: cx, y: cy, r: 8, maxR: extreme ? 380 : 270, t: -0.1, dur: 0.92, color: '#34d399', lw: 2.2 });
    }

    const count = extreme ? 68 : 44;
    if (isCrit) {
      const palette = ['#fef3c7', '#fbbf24', '#34d399', '#6ee7b7', '#fde047'];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 75 + Math.random() * (extreme ? 280 : 210);
        fxParticles.push({
          kind: i % 3 === 0 ? 'star' : (i % 3 === 1 ? 'confetti' : 'spark'),
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 14,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (35 + Math.random() * 75),
          size: 3 + Math.random() * (extreme ? 6 : 4.5),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          life: 0,
          maxLife: 0.85 + Math.random() * 0.95,
          color: palette[i % palette.length],
          gravity: 170 + Math.random() * 90,
        });
      }
    } else {
      const rayCount = extreme ? 12 : 8;
      for (let i = 0; i < rayCount; i++) {
        const baseAng = (i / rayCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const pts = [{ x: cx, y: cy }];
        let px = cx, py = cy;
        const segs = 4 + Math.floor(Math.random() * 3);
        const stepLen = (extreme ? 38 : 28) + Math.random() * 20;
        for (let s = 0; s < segs; s++) {
          const jitter = (Math.random() - 0.5) * 0.68;
          px += Math.cos(baseAng + jitter) * stepLen;
          py += Math.sin(baseAng + jitter) * stepLen;
          pts.push({ x: px, y: py });
        }
        fxCracks.push({ pts, life: 0, maxLife: extreme ? 1.1 : 0.85, color: i % 2 === 0 ? '#ef4444' : '#fca5a5' });
      }
      fxGlitchTimer = extreme ? 0.42 : 0.28;
      const w = Math.max(1, fxLayer.clientWidth || 600);
      for (let i = 0; i < count; i++) {
        const fromCenter = i < count * 0.45;
        fxParticles.push({
          kind: i % 3 === 0 ? 'ember' : 'ash',
          x: fromCenter ? cx + (Math.random() - 0.5) * 90 : Math.random() * w,
          y: fromCenter ? cy + (Math.random() - 0.5) * 40 : -10 - Math.random() * 80,
          vx: (Math.random() - 0.5) * (fromCenter ? 140 : 40),
          vy: fromCenter ? (-40 + Math.random() * 140) : (60 + Math.random() * 130),
          size: 2.5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 6,
          life: 0,
          maxLife: 1.0 + Math.random() * 1.15,
          color: i % 3 === 0 ? '#f87171' : (i % 3 === 1 ? '#dc2626' : '#334155'),
          gravity: 110 + Math.random() * 60,
        });
      }
      cameraShakeTime = Math.max(cameraShakeTime, extreme ? 0.58 : 0.42);
    }

    fxVignette.className = 'tb-fx-vignette';
    void fxVignette.offsetWidth;
    fxVignette.className = `tb-fx-vignette is-${info.kind}${extreme ? ' is-extreme' : ''}`;
    if (fxVignetteTimer) clearTimeout(fxVignetteTimer);
    fxVignetteTimer = setTimeout(() => { fxVignette.className = 'tb-fx-vignette'; }, extreme ? 1800 : 1550);

    fxBanner.innerHTML = `<span class="tb-fx-sub">${info.sub || (isCrit ? 'CRITICAL SUCCESS' : 'CRITICAL FAILURE')}</span><span class="tb-fx-title">${info.label}</span>`;
    fxBanner.className = 'tb-fx-banner';
    void fxBanner.offsetWidth;
    fxBanner.className = `tb-fx-banner is-${info.kind}${extreme ? ' is-extreme' : ''}`;
    if (fxBannerTimer) clearTimeout(fxBannerTimer);
    fxBannerTimer = setTimeout(() => { fxBanner.className = 'tb-fx-banner'; }, 2150);

    if (isCrit) sound.playCritFanfare(extreme);
    else sound.playCritFail(extreme);
  }

  function updateFxCanvas(dt) {
    const w = fxW;
    const h = fxH;
    if (!fxParticles.length && !fxRings.length && !fxCracks.length && fxGlitchTimer <= 0) return;

    fxCtx.clearRect(0, 0, w, h);

    if (fxGlitchTimer > 0) {
      fxGlitchTimer = Math.max(0, fxGlitchTimer - dt);
      for (let i = 0; i < 5; i++) {
        const y = Math.random() * h;
        const bh = 2 + Math.random() * 8;
        fxCtx.fillStyle = i % 2 === 0 ? 'rgba(239, 68, 68, 0.24)' : 'rgba(255, 255, 255, 0.14)';
        fxCtx.fillRect(0, y, w, bh);
      }
    }

    for (let i = fxCracks.length - 1; i >= 0; i--) {
      const cr = fxCracks[i];
      cr.life += dt;
      if (cr.life >= cr.maxLife) { fxCracks.splice(i, 1); continue; }
      const alpha = Math.max(0, 1 - cr.life / cr.maxLife);
      fxCtx.save();
      fxCtx.strokeStyle = cr.color;
      fxCtx.globalAlpha = alpha * 0.85;
      fxCtx.lineWidth = 2.2 * alpha + 0.6;
      fxCtx.shadowColor = '#ef4444';
      fxCtx.shadowBlur = 10;
      fxCtx.beginPath();
      cr.pts.forEach((p, idx) => { if (idx === 0) fxCtx.moveTo(p.x, p.y); else fxCtx.lineTo(p.x, p.y); });
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = fxRings.length - 1; i >= 0; i--) {
      const rg = fxRings[i];
      rg.t += dt;
      if (rg.t < 0) continue;
      if (rg.t >= rg.dur) { fxRings.splice(i, 1); continue; }
      const k = rg.t / rg.dur;
      const ease = 1 - Math.pow(1 - k, 3);
      const r = rg.r + (rg.maxR - rg.r) * ease;
      const alpha = Math.max(0, 1 - k);
      fxCtx.save();
      fxCtx.strokeStyle = rg.color;
      fxCtx.globalAlpha = alpha * 0.9;
      fxCtx.lineWidth = Math.max(0.8, rg.lw * (1 - k * 0.7));
      fxCtx.shadowColor = rg.color;
      fxCtx.shadowBlur = 14;
      fxCtx.beginPath();
      fxCtx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const pt = fxParticles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) { fxParticles.splice(i, 1); continue; }
      pt.vy += pt.gravity * dt;
      pt.vx *= Math.pow(0.45, dt);
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt;
      const alpha = Math.max(0, 1 - Math.pow(pt.life / pt.maxLife, 1.4));
      fxCtx.save();
      fxCtx.translate(pt.x, pt.y);
      fxCtx.rotate(pt.rot);
      fxCtx.globalAlpha = alpha;
      fxCtx.fillStyle = pt.color;
      if (pt.kind === 'star') {
        fxCtx.shadowColor = pt.color;
        fxCtx.shadowBlur = 8;
        const s = pt.size;
        fxCtx.beginPath();
        fxCtx.moveTo(0, -s);
        fxCtx.lineTo(s * 0.35, -s * 0.35);
        fxCtx.lineTo(s, 0);
        fxCtx.lineTo(s * 0.35, s * 0.35);
        fxCtx.lineTo(0, s);
        fxCtx.lineTo(-s * 0.35, s * 0.35);
        fxCtx.lineTo(-s, 0);
        fxCtx.lineTo(-s * 0.35, -s * 0.35);
        fxCtx.closePath();
        fxCtx.fill();
      } else if (pt.kind === 'confetti') {
        fxCtx.fillRect(-pt.size * 0.7, -pt.size * 0.35, pt.size * 1.4, pt.size * 0.7);
      } else if (pt.kind === 'ember') {
        fxCtx.shadowColor = '#ef4444';
        fxCtx.shadowBlur = 7;
        fxCtx.beginPath();
        fxCtx.arc(0, 0, pt.size * 0.5, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, pt.size * 0.55, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    if (!fxParticles.length && !fxRings.length && !fxCracks.length && fxGlitchTimer <= 0) {
      fxCtx.clearRect(0, 0, w, h);
    }
  }

  /* ---------------- 子弹时间拉近慢放控制器 ---------------- */
  let bulletTime = null;
  let currentTimeScale = 1.0;

  function computeZoomGoal(focusPos, distance) {
    const baseDir = new THREE.Vector3().subVectors(camera.position, controls.target);
    if (baseDir.lengthSq() < 0.01) baseDir.set(0, 1, 1.15);
    baseDir.normalize();
    baseDir.y = Math.max(baseDir.y, 0.78);
    baseDir.normalize();
    const endPos = focusPos.clone().addScaledVector(baseDir, distance);
    endPos.y = Math.max(2.8, Math.min(8.2, endPos.y));
    return { endPos, endTarget: focusPos.clone() };
  }

  function startBulletTime({ rollId, info, targetDice, focusPos, isPreview = false }) {
    if (bulletTime) return;
    if (!isPreview && rollId != null) bulletTimeTriedRollIds.add(rollId);
    const savedCamPos = camera.position.clone();
    const savedCamTarget = controls.target.clone();
    const dist = targetDice && targetDice.length > 1 ? 5.6 : 4.6;
    const { endPos, endTarget } = computeZoomGoal(focusPos, dist);
    bulletTime = {
      rollId,
      phase: 'slow',
      elapsed: 0,
      targetScale: info.extreme ? 0.22 : 0.26,
      info,
      targetDice: targetDice || [],
      focusPos: focusPos.clone(),
      savedCamPos,
      savedCamTarget,
      startCamPos: savedCamPos.clone(),
      startCamTarget: savedCamTarget.clone(),
      endPos,
      endTarget,
      fxFired: false,
      isPreview,
      aborted: false,
    };
    camAnim = null;
    fxVignette.className = 'tb-fx-vignette is-bullet';
  }

  function abortBulletTimeToRestore() {
    if (!bulletTime || bulletTime.phase === 'restore') return;
    bulletTime.aborted = true;
    bulletTime.phase = 'restore';
    bulletTime.elapsed = 0;
    bulletTime.startCamPos.copy(camera.position);
    bulletTime.startCamTarget.copy(controls.target);
    currentTimeScale = 1.0;
    if (fxVignette.classList.contains('is-bullet')) {
      fxVignette.className = 'tb-fx-vignette';
    }
  }

  function evaluateTargetDice(targetDice, requireSettled) {
    if (!targetDice || !targetDice.length) return null;
    if (targetDice.length === 1) {
      const d = targetDice[0];
      if (!d || d.type !== 'D20') return null;
      if (requireSettled && !d.settled) return null;
      const val = d.settled ? d.numericValue : readDieValue(d).numeric;
      return classifyD20(val);
    }
    const a = targetDice.find((d) => d && d.type === 'D100');
    const b = targetDice.find((d) => d && d.type === 'D10');
    if (!a || !b) return null;
    if (requireSettled && (!a.settled || !b.settled)) return null;
    const pv = a.settled ? a.numericValue : readDieValue(a).numeric;
    const tv = b.settled ? b.numericValue : readDieValue(b).numeric;
    return classifyD100Sum(pv + tv);
  }

  function cancelBulletTime(restoreImmediately = false) {
    if (!bulletTime) {
      currentTimeScale = 1.0;
      return;
    }
    const savedPos = bulletTime.savedCamPos;
    const savedTarget = bulletTime.savedCamTarget;
    bulletTime = null;
    currentTimeScale = 1.0;
    if (fxVignette.classList.contains('is-bullet')) {
      fxVignette.className = 'tb-fx-vignette';
    }
    if (restoreImmediately && savedPos && savedTarget) {
      camAnim = {
        startPos: camera.position.clone(),
        endPos: savedPos.clone(),
        startTarget: controls.target.clone(),
        endTarget: savedTarget.clone(),
        t: 0,
      };
    }
  }

  function findPreStopCandidate() {
    const candidates = [];
    const byPair = new Map();
    for (const d of activeDice) {
      if (d.rollId == null || triggeredRollIds.has(d.rollId) || bulletTimeTriedRollIds.has(d.rollId)) continue;
      const pos = d.body.position;
      const inTower = pos.z < (shaftZ + shaftD / 2 + 0.35) && pos.y > 0.95;
      if (inTower) continue;
      const speed = d.body.velocity.length();
      const angSpeed = d.body.angularVelocity.length();
      // 严格预停阈值：只有低位接近停稳时才进入慢放，避免翻滚途中路过大成功/大失败面误触发
      const approaching = pos.y < 1.15 && speed < 0.85 && angSpeed < 2.2;

      if (d.type === 'D20') {
        if (!d.settled && approaching) {
          const pred = readDieValue(d);
          const info = classifyD20(pred.numeric);
          if (info) {
            candidates.push({
              rollId: d.rollId,
              info,
              targetDice: [d],
              focusPos: new THREE.Vector3(pos.x, pos.y + 0.15, pos.z),
            });
          }
        }
      } else if ((d.type === 'D100' || d.type === 'D10') && d.pairId != null) {
        const key = `${d.rollId}:${d.pairId}`;
        if (!byPair.has(key)) byPair.set(key, {});
        const entry = byPair.get(key);
        entry[d.type] = { d, approaching, settled: d.settled, pos };
      }
    }
    for (const entry of byPair.values()) {
      const a = entry.D100;
      const b = entry.D10;
      if (!a || !b) continue;
      const anyUnsettled = !a.settled || !b.settled;
      const readyA = a.settled || a.approaching;
      const readyB = b.settled || b.approaching;
      if (!anyUnsettled || !readyA || !readyB) continue;
      const pv = a.settled ? a.d.numericValue : readDieValue(a.d).numeric;
      const tv = b.settled ? b.d.numericValue : readDieValue(b.d).numeric;
      const info = classifyD100Sum(pv + tv);
      if (info) {
        const mid = new THREE.Vector3(
          (a.pos.x + b.pos.x) * 0.5,
          Math.max(a.pos.y, b.pos.y) + 0.15,
          (a.pos.z + b.pos.z) * 0.5
        );
        candidates.push({
          rollId: a.d.rollId,
          info,
          targetDice: [a.d, b.d],
          focusPos: mid,
        });
      }
    }
    if (!candidates.length) return null;
    candidates.sort((x, y) => y.info.priority - x.info.priority);
    return candidates[0];
  }

  function previewEffect(kind = 'nat20') {
    sound.ensureContext();
    cancelBulletTime(false);
    clearFxVisuals();
    const presets = {
      crit:      { kind: 'crit', extreme: false, label: 'D100 · 大成功！', sub: 'ROLL 04' },
      nat20:     { kind: 'crit', extreme: true,  label: 'NAT 20 · 大成功！', sub: 'CRITICAL SUCCESS' },
      d100_1:    { kind: 'crit', extreme: true,  label: 'D100 = 01 · 大成功！', sub: 'EXTREME CRITICAL' },
      d100_crit: { kind: 'crit', extreme: false, label: 'D100 · 大成功！', sub: 'ROLL 03' },
      fail:      { kind: 'fail', extreme: false, label: 'D100 · 大失败…', sub: 'ROLL 97' },
      nat1:      { kind: 'fail', extreme: true,  label: 'NAT 1 · 大失败…', sub: 'CRITICAL FAILURE' },
      d100_100:  { kind: 'fail', extreme: true,  label: 'D100 = 100 · 大失败…', sub: 'ABSOLUTE FUMBLE' },
      d100_fail: { kind: 'fail', extreme: false, label: 'D100 · 大失败…', sub: 'ROLL 98' },
    };
    const info = presets[kind] || presets.nat20;
    const focus = activeDice.length > 0
      ? new THREE.Vector3(activeDice[0].body.position.x, activeDice[0].body.position.y + 0.15, activeDice[0].body.position.z)
      : new THREE.Vector3(0, 0.55, trayZ);
    startBulletTime({ rollId: null, info, targetDice: activeDice.slice(0, 1), focusPos: focus, isPreview: true });
    return { ok: true, kind, label: info.label };
  }

  /* ---------------- 多面体骰子工厂（贴图 / 几何 / 读值） ---------------- */
  const textureCache = new Map();

  function createFaceTexture(text, bgColor, accentColor, shapeType = 'square') {
    const key = `${text}|${bgColor}|${shapeType}`;
    if (textureCache.has(key)) return textureCache.get(key);
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(size * 0.45, size * 0.4, 15, size * 0.5, size * 0.5, size * 0.65);
    grad.addColorStop(0, bgColor);
    grad.addColorStop(1, '#090d16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, size - 20, size - 20);
    ctx.globalAlpha = 1.0;

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 8;

    if (shapeType === 'd4') {
      const [v0, v1, v2] = text;
      ctx.font = 'bold 54px "JetBrains Mono", sans-serif';
      ctx.fillText(String(v0), size * 0.50, size * 0.28);
      ctx.save();
      ctx.translate(size * 0.27, size * 0.72);
      ctx.rotate((2 * Math.PI) / 3);
      ctx.fillText(String(v1), 0, 0);
      ctx.restore();
      ctx.save();
      ctx.translate(size * 0.73, size * 0.72);
      ctx.rotate((-2 * Math.PI) / 3);
      ctx.fillText(String(v2), 0, 0);
      ctx.restore();
    } else {
      const str = String(text);
      const fontSize = str.length >= 2 ? (shapeType === 'tri' ? 76 : 96) : (shapeType === 'tri' ? 92 : 118);
      ctx.font = `bold ${fontSize}px "JetBrains Mono", sans-serif`;
      const yOffset = shapeType === 'tri' ? size * 0.58 : size * 0.52;
      ctx.fillText(str, size * 0.5, yOffset);
      if (str === '6' || str === '9') {
        ctx.fillRect(size * 0.36, yOffset + fontSize * 0.44, size * 0.28, 8);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    textureCache.set(key, tex);
    return tex;
  }

  function buildConvexPolyhedron(verts, faces) {
    const cannonVerts = verts.map((v) => new CANNON.Vec3(v[0], v[1], v[2]));
    const fixedFaces = faces.map((face) => {
      const a = cannonVerts[face[0]];
      const b = cannonVerts[face[1]];
      const c = cannonVerts[face[2]];
      const ab = b.vsub(a);
      const ac = c.vsub(a);
      const normal = ab.cross(ac);
      const centroid = a.vadd(b).vadd(c).scale(1 / 3);
      if (normal.dot(centroid) < 0) return [...face].reverse();
      return [...face];
    });
    return new CANNON.ConvexPolyhedron({ vertices: cannonVerts, faces: fixedFaces });
  }

  function buildPolyhedronVisual(verts, faces, labels, color, accent, uvMode = 'polygon') {
    const positions = [];
    const uvs = [];
    const groups = [];
    const materials = [];
    const faceDescriptors = [];
    let vertexCursor = 0;

    faces.forEach((face) => {
      const v0 = new THREE.Vector3(...verts[face[0]]);
      const v1 = new THREE.Vector3(...verts[face[1]]);
      const v2 = new THREE.Vector3(...verts[face[2]]);
      const e1 = new THREE.Vector3().subVectors(v1, v0);
      const e2 = new THREE.Vector3().subVectors(v2, v0);
      const normal = new THREE.Vector3().crossVectors(e1, e2).normalize();
      const center = new THREE.Vector3();
      face.forEach((idx) => center.add(new THREE.Vector3(...verts[idx])));
      center.divideScalar(face.length);

      let orderedFace = [...face];
      if (normal.dot(center) < 0) {
        orderedFace.reverse();
        normal.negate();
      }

      const ref0 = new THREE.Vector3(...verts[orderedFace[0]]);
      const uAxis = new THREE.Vector3().subVectors(ref0, center).normalize();
      const vAxis = new THREE.Vector3().crossVectors(normal, uAxis).normalize();

      let faceUVs = [];
      if (uvMode === 'd4' && orderedFace.length === 3) {
        faceUVs = [[0.50, 0.92], [0.08, 0.14], [0.92, 0.14]];
      } else if (uvMode === 'tri' && orderedFace.length === 3) {
        faceUVs = [[0.50, 0.92], [0.08, 0.12], [0.92, 0.12]];
      } else if (uvMode === 'kite' && orderedFace.length === 4) {
        faceUVs = [[0.50, 0.95], [0.10, 0.45], [0.50, 0.05], [0.90, 0.45]];
      } else {
        const proj = orderedFace.map((idx) => {
          const p = new THREE.Vector3(...verts[idx]).sub(center);
          return [p.dot(uAxis), p.dot(vAxis)];
        });
        let maxR = 0.001;
        proj.forEach(([px, py]) => { maxR = Math.max(maxR, Math.hypot(px, py)); });
        faceUVs = proj.map(([px, py]) => [0.5 + (px / maxR) * 0.42, 0.5 + (py / maxR) * 0.42]);
      }

      const startVertex = vertexCursor;
      for (let i = 1; i < orderedFace.length - 1; i++) {
        [0, i, i + 1].forEach((k) => {
          const p = verts[orderedFace[k]];
          positions.push(p[0], p[1], p[2]);
          uvs.push(faceUVs[k][0], faceUVs[k][1]);
          vertexCursor++;
        });
      }
      const count = vertexCursor - startVertex;
      groups.push({ start: startVertex, count, materialIndex: groups.length });

      const labelVal = labels[groups.length - 1] ?? labels[faces.indexOf(face)];
      const tex = createFaceTexture(
        uvMode === 'd4' ? orderedFace.map((vIdx) => vIdx + 1) : labelVal,
        color,
        accent,
        uvMode === 'd4' ? 'd4' : (uvMode === 'tri' ? 'tri' : 'square')
      );
      materials.push(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.15 }));
      faceDescriptors.push({ normal: normal.clone(), value: labelVal });
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.computeVertexNormals();
    groups.forEach((g) => geometry.addGroup(g.start, g.count, g.materialIndex));

    return { geometry, materials, faceDescriptors };
  }

  const DICE_PROTOTYPES = {};
  (function initDicePrototypes() {
    // D4 正四面体
    {
      const s = 0.38;
      const verts = [[s, s, s], [s, -s, -s], [-s, s, -s], [-s, -s, s]];
      const faces = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
      const meta = DICE_MAP.D4;
      const vis = buildPolyhedronVisual(verts, faces, [4, 2, 3, 1], meta.color, meta.accent, 'd4');
      DICE_PROTOTYPES.D4 = {
        ...vis,
        shape: buildConvexPolyhedron(verts, faces),
        vertices: verts.map((v) => new THREE.Vector3(...v)),
        isD4: true,
      };
    }
    // D6 立方体
    {
      const s = 0.44;
      const geo = new THREE.BoxGeometry(s * 2, s * 2, s * 2);
      const meta = DICE_MAP.D6;
      const values = [3, 4, 1, 6, 2, 5];
      const normals = [
        new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1),
      ];
      const materials = values.map((v) => new THREE.MeshStandardMaterial({
        map: createFaceTexture(v, meta.color, meta.accent, 'square'), roughness: 0.25, metalness: 0.15,
      }));
      DICE_PROTOTYPES.D6 = { geometry: geo, materials, faceDescriptors: normals.map((n, i) => ({ normal: n, value: values[i] })), shape: new CANNON.Box(new CANNON.Vec3(s, s, s)) };
    }
    // D8 正八面体
    {
      const r = 0.58;
      const verts = [[0, r, 0], [r, 0, 0], [0, 0, r], [-r, 0, 0], [0, 0, -r], [0, -r, 0]];
      const faces = [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4], [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1]];
      const labels = [1, 2, 3, 4, 8, 7, 6, 5];
      const meta = DICE_MAP.D8;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'tri');
      DICE_PROTOTYPES.D8 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
    // D10 / D100 五方梯形二十面体（筝形）
    {
      const r = 0.56;
      const h = 0.58;
      const beltY = 0.078;
      const verts = [[0, h, 0], [0, -h, 0]];
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5;
        const y = i % 2 === 0 ? beltY : -beltY;
        verts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
      }
      const faces = [];
      for (let i = 0; i < 5; i++) {
        const a = 2 + (i * 2) % 10;
        const b = 2 + (i * 2 + 1) % 10;
        const c = 2 + (i * 2 + 2) % 10;
        faces.push([0, c, b, a]);
      }
      for (let i = 0; i < 5; i++) {
        const a = 2 + (i * 2 + 1) % 10;
        const b = 2 + (i * 2 + 2) % 10;
        const c = 2 + (i * 2 + 3) % 10;
        faces.push([1, a, b, c]);
      }
      const shape10 = buildConvexPolyhedron(verts, faces);
      const labels10 = [1, 3, 5, 7, 9, 10, 8, 6, 4, 2];
      const vis10 = buildPolyhedronVisual(verts, faces, labels10, DICE_MAP.D10.color, DICE_MAP.D10.accent, 'kite');
      DICE_PROTOTYPES.D10 = { ...vis10, shape: shape10 };
      const labels100 = ['00', '20', '40', '60', '80', '90', '70', '50', '30', '10'];
      const vis100 = buildPolyhedronVisual(verts, faces, labels100, DICE_MAP.D100.color, DICE_MAP.D100.accent, 'kite');
      DICE_PROTOTYPES.D100 = { ...vis100, shape: shape10 };
    }
    // D12 正十二面体
    {
      const phi = (1 + Math.sqrt(5)) / 2;
      const inv = 1 / phi;
      const scale = 0.35;
      const rawVerts = [
        [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1],
        [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1],
        [0, -inv, -phi], [0, -inv, phi], [0, inv, -phi], [0, inv, phi],
        [-inv, -phi, 0], [-inv, phi, 0], [inv, -phi, 0], [inv, phi, 0],
        [-phi, 0, -inv], [phi, 0, -inv], [-phi, 0, inv], [phi, 0, inv],
      ];
      const verts = rawVerts.map((v) => [v[0] * scale, v[1] * scale, v[2] * scale]);
      const faces = [
        [3, 11, 7, 15, 13], [7, 19, 17, 6, 15], [17, 4, 8, 10, 6], [8, 0, 16, 2, 10],
        [0, 12, 1, 18, 16], [6, 10, 2, 13, 15], [2, 16, 18, 3, 13], [18, 1, 9, 11, 3],
        [4, 14, 12, 0, 8], [11, 9, 5, 19, 7], [19, 5, 14, 4, 17], [1, 12, 14, 5, 9],
      ];
      const labels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      const meta = DICE_MAP.D12;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'polygon');
      DICE_PROTOTYPES.D12 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
    // D20 正二十面体
    {
      const t = (1 + Math.sqrt(5)) / 2;
      const scale = 0.32;
      const rawVerts = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
      ];
      const verts = rawVerts.map((v) => [v[0] * scale, v[1] * scale, v[2] * scale]);
      const faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
      ];
      const labels = [20, 2, 12, 8, 14, 18, 4, 16, 6, 10, 1, 19, 9, 13, 7, 3, 17, 5, 15, 11];
      const meta = DICE_MAP.D20;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'tri');
      DICE_PROTOTYPES.D20 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
  })();

  /* ---------------- 骰子生命周期 / 读值 ---------------- */
  function readDieValue(die) {
    const proto = DICE_PROTOTYPES[die.type];
    const quat = die.mesh.quaternion;
    if (proto.isD4) {
      let bestY = -Infinity;
      let bestIdx = 0;
      proto.vertices.forEach((v, idx) => {
        const worldV = v.clone().applyQuaternion(quat);
        if (worldV.y > bestY) { bestY = worldV.y; bestIdx = idx; }
      });
      const val = bestIdx + 1;
      return { display: String(val), numeric: val };
    }
    let bestDot = -Infinity;
    let bestVal = proto.faceDescriptors[0].value;
    const up = new THREE.Vector3(0, 1, 0);
    for (const fd of proto.faceDescriptors) {
      const worldNormal = fd.normal.clone().applyQuaternion(quat);
      const dot = worldNormal.dot(up);
      if (dot > bestDot) { bestDot = dot; bestVal = fd.value; }
    }
    const display = String(bestVal);
    const numeric = display === '00' ? 0 : Number(bestVal);
    return { display, numeric };
  }

  function spawnDie(type, laneIndex = 0, rollId = currentRollId, pairId = null) {
    const proto = DICE_PROTOTYPES[type];
    if (!proto) return null;
    if (activeDice.length >= MAX_ACTIVE_DICE) {
      const oldest = activeDice.shift();
      if (oldest) { scene.remove(oldest.mesh); world.removeBody(oldest.body); }
    }
    const mesh = new THREE.Mesh(proto.geometry, proto.materials);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    const body = new CANNON.Body({
      mass: 3.0,
      material: dicePhysMat,
      shape: proto.shape,
      linearDamping: 0.04,
      angularDamping: 0.05,
      sleepSpeedLimit: 0.12,
      sleepTimeLimit: 0.65,
    });
    const lanes = [-1.05, 0, 1.05];
    let startX, startY, startZ;
    if (trayOnly) {
      // 纯托盘布局（经典骰盘）：直接从托盘上空落下
      startX = (Math.random() - 0.5) * 4.8;
      startY = 7.4 + Math.random() * 1.5;
      startZ = trayZ + (Math.random() - 0.5) * 2.6;
    } else {
      // 高度交错：相邻 spawn 高差 1.5，防止同点重叠触发求解器爆炸弹飞
      startX = lanes[laneIndex % lanes.length] + (Math.random() - 0.5) * 0.45;
      startY = shaftH + 1.35 + (laneIndex % 2) * 1.5 + Math.random() * 0.5;
      startZ = shaftZ + (Math.random() - 0.5) * 1.1;
    }
    body.position.set(startX, startY, startZ);
    body.quaternion.setFromEuler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2);
    body.velocity.set((Math.random() - 0.5) * 1.6, -2.2 - Math.random() * 1.2, (Math.random() - 0.5) * 1.4);
    body.angularVelocity.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16);
    mesh.position.set(startX, startY, startZ);
    mesh.quaternion.set(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w);
    body.userData = { surfaceTag: 'die' };
    body.addEventListener('collide', (e) => {
      const impactVel = Math.abs(e.contact.getImpactVelocityAlongNormal());
      if (impactVel > 1.2) {
        const otherTag = (e.body && e.body.userData && e.body.userData.surfaceTag) || 'tower';
        sound.playImpact(impactVel, otherTag);
      }
    });
    world.addBody(body);

    const dieObj = {
      type, mesh, body, rollId, pairId,
      settled: false, settleTimer: 0, stuckTimer: 0, towerTime: 0,
      value: null, numericValue: 0, scattered: false,
      prevPos: new THREE.Vector3(startX, startY, startZ),
      prevQuat: new THREE.Quaternion(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w),
    };
    activeDice.push(dieObj);
    return dieObj;
  }

  function clearTray(keepLastRecord = false) {
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    while (dropTimers.length > 0) clearTimeout(dropTimers.pop());
    pendingDropCount = 0;
    for (const d of activeDice) { scene.remove(d.mesh); world.removeBody(d.body); }
    activeDice.length = 0;
    physicsAccum = 0;
    rollRecorded = false;
    if (!keepLastRecord) lastRecordedRoll = null;
    updateResultsUI();
  }

  function shakeTower() {
    sound.ensureContext();
    cameraShakeTime = 0.42;
    if (activeDice.length === 0) { showToast('骰塔与托盘内目前没有骰子'); return; }
    const inTowerDice = activeDice.filter((d) => d.body.position.z < (shaftZ + shaftD / 2 + 0.45));
    const targets = inTowerDice.length > 0 ? inTowerDice : activeDice;
    for (const d of targets) {
      const m = d.body.mass;
      d.body.wakeUp();
      d.settled = false;
      d.settleTimer = 0;
      d.stuckTimer = 0;
      d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 6.5 * m, (1.8 + Math.random() * 2.2) * m, (3.2 + Math.random() * 2.5) * m));
      d.body.angularVelocity.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
    }
    sound.playImpact(10, 'tower');
    updateResultsUI();
  }

  /* ---------------- 外部投掷 API（经典骰盘模式） ---------------- */
  let externalWaiter = null;

  function buildExternalResults(rollId, specs) {
    const dice = activeDice.filter((d) => d.rollId === rollId);
    const readVal = (d) => {
      if (!d) return { value: '?', numericValue: 0 };
      if (!d.settled) {
        const r = readDieValue(d);
        d.value = r.display;
        d.numericValue = r.numeric;
        d.settled = true;
      }
      return d;
    };
    const out = [];
    let di = 0;
    for (const s of specs) {
      const up = String(s).toUpperCase();
      if (up === 'D100') {
        const pct = readVal(dice[di++]);
        const d10 = readVal(dice[di++]);
        const pv = pct.numericValue;
        const tv = d10.numericValue;
        out.push({ type: 'D100', value: String(pv + tv), numericValue: pv + tv });
      } else {
        const d = readVal(dice[di++]);
        out.push({ type: up, value: d.value, numericValue: d.numericValue });
      }
    }
    return out;
  }

  function rollExternal(specs) {
    const list = Array.isArray(specs) ? specs : [];
    if (!list.length) return Promise.resolve([]);
    const types = [];
    for (const s of list) {
      const up = String(s).toUpperCase();
      types.push(up === 'D100' ? 'D100' : up, ...(up === 'D100' ? ['D10'] : []));
    }
    sound.ensureContext();
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    if (rollRecorded && activeDice.length > 0 && pendingDropCount === 0) clearTray(true);
    if (types.length > MAX_ACTIVE_DICE) clearTray(false);

    currentRollId = ++rollCounter;
    rollRecorded = false;
    const thisRollId = currentRollId;
    pendingDropCount += types.length;
    updateResultsUI();

    return new Promise((resolve) => {
      // 上一次外部投掷若还在等（骰子未落定就又点了投掷），立刻按当前盘面结清
      if (externalWaiter && externalWaiter.rollId !== thisRollId) {
        clearTimeout(externalWaiter.timer);
        const stale = externalWaiter;
        externalWaiter = null;
        stale.resolve(buildExternalResults(stale.rollId, stale.specs));
      }
      const timer = setTimeout(() => {
        if (!externalWaiter || externalWaiter.rollId !== thisRollId) return;
        for (const d of activeDice) {
          if (!d.settled) {
            const r = readDieValue(d);
            d.value = r.display;
            d.numericValue = r.numeric;
            d.settled = true;
          }
        }
        const w = externalWaiter;
        externalWaiter = null;
        w.resolve(buildExternalResults(thisRollId, list));
      }, 12000);
      externalWaiter = { rollId: thisRollId, resolve, timer, specs: list };
      let activePairId = null;
      types.forEach((type, idx) => {
        let pId = null;
        if (type === 'D100') { activePairId = ++pairCounter; pId = activePairId; }
        else if (type === 'D10' && activePairId != null) { pId = activePairId; activePairId = null; }
        const delay = idx === 0 ? 0 : idx * 200 + Math.floor(Math.random() * 40);
        dropTimers.push(setTimeout(() => {
          pendingDropCount = Math.max(0, pendingDropCount - 1);
          spawnDie(type, idx, thisRollId, pId);
          updateResultsUI();
        }, delay));
      });
    });
  }

  function dropDiceBatch(typesArray) {
    if (!typesArray || typesArray.length === 0) return;
    sound.ensureContext();
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    if (rollRecorded && activeDice.length > AUTO_CLEAR_THRESHOLD && pendingDropCount === 0) clearTray(true);

    currentRollId = ++rollCounter;
    rollRecorded = false;
    const thisRollId = currentRollId;
    pendingDropCount += typesArray.length;
    updateResultsUI();

    let activePairId = null;
    typesArray.forEach((type, idx) => {
      let pId = null;
      if (type === 'D100') { activePairId = ++pairCounter; pId = activePairId; }
      else if (type === 'D10' && activePairId != null) { pId = activePairId; activePairId = null; }
      const delay = idx === 0 ? 0 : idx * 200 + Math.floor(Math.random() * 40);
      dropTimers.push(setTimeout(() => {
        pendingDropCount = Math.max(0, pendingDropCount - 1);
        spawnDie(type, idx, thisRollId, pId);
        updateResultsUI();
      }, delay));
    });
  }

  /* ---------------- UI 渲染（工具箱设计语言） ---------------- */
  function pill(type, value, opts = {}) {
    const meta = DICE_MAP[type] || { color: '#64748b', accent: '#cbd5e1' };
    let critInfo = opts.critInfo || null;
    if (!critInfo && !opts.dim) {
      if (type === 'D20') critInfo = classifyD20(value);
      else if (type === 'D100' && opts.pairSum != null) critInfo = classifyD100Sum(opts.pairSum);
    }
    const isNat20 = type === 'D20' && String(value) === '20';
    const isNat1 = type === 'D20' && String(value) === '1';
    const isCrit = critInfo && critInfo.kind === 'crit';
    const isFail = critInfo && critInfo.kind === 'fail';
    const ext = critInfo && critInfo.extreme ? ' is-extreme' : '';
    const cls = isCrit
      ? `${isNat20 ? ' is-nat20' : ''} is-crit${ext}`
      : isFail
        ? `${isNat1 ? ' is-nat1' : ''} is-fail${ext}`
        : '';
    const suffix = isCrit ? ' ✨' : isFail ? ' 💀' : '';
    const style = (isCrit || isFail) ? '' : ` style="background:${meta.color}22;border-color:${meta.color}66;color:${meta.accent}"`;
    const dim = opts.dim ? ' is-pending' : '';
    return `<span class="tw-pill${cls}${dim}"${style}>${type}: ${value}${suffix}</span>`;
  }

  function buildPairStatusMap(items) {
    const map = new Map();
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      if (!a || a.type !== 'D100' || a.settled === false) continue;
      const b = items[i + 1];
      if (b && b.type === 'D10' && b.settled !== false && (a.pairId == null || b.pairId === a.pairId)) {
        const sum = Number(a.numericValue) + Number(b.numericValue);
        const info = classifyD100Sum(sum);
        if (info) {
          map.set(i, { sum, info });
          map.set(i + 1, { sum, info });
        }
      }
    }
    return map;
  }

  function renderDock() {
    elDockList.innerHTML = DICE_TYPES.map((d) => {
      const cnt = handful[d.type] || 0;
      return `
        <div class="tw-drow">
          <div class="tw-drag" data-drag-die="${d.type}" title="按住直接拖到塔顶漏斗投掷">
            <span class="tw-die-badge" style="background:${d.color}26;border-color:${d.color}70;color:${d.accent}">${d.label}</span>
            <span class="tw-die-meta"><b>${d.label}</b><i>${d.desc}</i></span>
          </div>
          <div class="tw-stepper">
            <button type="button" data-sub="${d.type}" aria-label="移除一颗 ${d.label}">−</button>
            <span class="${cnt > 0 ? 'on' : ''}">${cnt}</span>
            <button type="button" data-add="${d.type}" aria-label="添加一颗 ${d.label}">+</button>
          </div>
        </div>`;
    }).join('');

    const totalDiceCount = getHandfulArray().length;
    elDragHandfulLabel.textContent = `抓起骰子（${totalDiceCount} 颗）`;

    const activeGroups = DICE_TYPES.filter((d) => (handful[d.type] || 0) > 0);
    elHandfulPills.innerHTML = activeGroups.length === 0
      ? '<span class="tw-empty">点击左侧 + 号添加</span>'
      : activeGroups.map((d) => {
        const cnt = handful[d.type];
        const label = d.type === 'D100' ? `${cnt}×（D100+D10）` : `${cnt}×${d.label}`;
        return `<span class="tw-pill" style="background:${d.color}22;border-color:${d.color}66;color:${d.accent}">${label}</span>`;
      }).join('');
  }

  function renderHistory() {
    if (rollHistory.length === 0) {
      elHistoryList.innerHTML = '<div class="tw-empty">暂无历史记录</div>';
      return;
    }
    elHistoryList.innerHTML = rollHistory.map((h) => {
      const rowCls = h.flag === 'crit' ? ' is-crit' : h.flag === 'fail' ? ' is-fail' : '';
      const itemsHtml = (h.items || []).map((txt) => {
        if (typeof txt === 'object' && txt !== null) {
          const c = txt.flag === 'crit' ? 'tw-h-crit' : txt.flag === 'fail' ? 'tw-h-fail' : '';
          return c ? `<span class="${c}">${txt.text}</span>` : txt.text;
        }
        return txt;
      }).join(' · ');
      return `
      <div class="tw-hrow${rowCls}">
        <span class="tw-htime">${h.time}</span>
        <span class="tw-hitems">${itemsHtml}</span>
        <b class="tw-htotal">= ${h.total}</b>
      </div>`;
    }).join('');
  }

  function updateResultsUI() {
    if (activeDice.length === 0 && pendingDropCount === 0) {
      if (lastRecordedRoll) {
        setStatus('ok', `上次投掷已记录（${lastRecordedRoll.time}）· 托盘已自动清空`, `${lastRecordedRoll.dice.length} 颗`);
        const pMap = buildPairStatusMap(lastRecordedRoll.dice);
        elResultPills.innerHTML = lastRecordedRoll.dice.map((item, idx) => {
          const pi = pMap.get(idx);
          return pill(item.type, item.value, pi ? { critInfo: pi.info, pairSum: pi.sum } : {});
        }).join('');
        elResultTotal.textContent = String(lastRecordedRoll.total);
        return;
      }
      setStatus('idle', '等待投掷 · 拖拽骰子至塔顶漏斗', null);
      elResultPills.innerHTML = '<span class="tw-empty">托盘内暂无骰子结果</span>';
      elResultTotal.textContent = '0';
      return;
    }

    const totalExpected = activeDice.length + pendingDropCount;
    const settledDice = activeDice.filter((d) => d.settled);
    const allSettled = pendingDropCount === 0 && activeDice.length > 0 && settledDice.length === activeDice.length;

    if (allSettled) {
      setStatus('ok', activeDice.length > AUTO_CLEAR_THRESHOLD
        ? `投掷完成 · 托盘超过 ${AUTO_CLEAR_THRESHOLD} 颗，即将自动清空…`
        : `投掷完成 · 已记入历史（托盘 ${activeDice.length}/${AUTO_CLEAR_THRESHOLD} 颗）`, `${totalExpected} 颗`);
    } else {
      setStatus('rolling', `骰子翻滚中（${settledDice.length}/${totalExpected}）…`, `${totalExpected} 颗`);
    }

    let totalSum = 0;
    const pairMap = buildPairStatusMap(activeDice);
    let bestEvent = null;
    const activePillsHtml = activeDice.map((d, idx) => {
      if (!d.settled) return pill(d.type, '…', { dim: true });
      totalSum += d.numericValue;
      const pi = pairMap.get(idx);
      const info = d.type === 'D20' ? classifyD20(d.numericValue) : (pi ? pi.info : null);
      if (info && (!bestEvent || info.priority > bestEvent.info.priority)) {
        const pos = d.body.position;
        bestEvent = { info, rollId: d.rollId, pos: new THREE.Vector3(pos.x, pos.y + 0.15, pos.z) };
      }
      return pill(d.type, d.value, pi ? { critInfo: pi.info, pairSum: pi.sum } : {});
    }).join('');
    const pendingHintHtml = pendingDropCount > 0
      ? `<span class="tw-pill is-pending">+${pendingDropCount} 颗下落中…</span>`
      : '';

    elResultPills.innerHTML = activePillsHtml + pendingHintHtml;
    elResultTotal.textContent = String(totalSum);

    if (allSettled && !rollRecorded && activeDice.length > 0) {
      rollRecorded = true;
      if (bestEvent && !triggeredRollIds.has(bestEvent.rollId)) {
        triggeredRollIds.add(bestEvent.rollId);
        triggerCritFeedback(bestEvent.info, bestEvent.pos);
        if (bulletTime && bulletTime.phase === 'slow' && !bulletTime.isPreview && bulletTime.rollId === bestEvent.rollId) {
          bulletTime.fxFired = true;
          bulletTime.info = bestEvent.info;
          currentTimeScale = Math.max(currentTimeScale, 0.78);
          bulletTime.phase = 'hold';
          bulletTime.elapsed = 0;
        }
      }
      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 8);
      const snapshot = activeDice.map((d) => ({ type: d.type, value: d.value, numericValue: d.numericValue, pairId: d.pairId }));
      const snapPairMap = buildPairStatusMap(snapshot);
      const histItems = [];
      for (let i = 0; i < snapshot.length; i++) {
        const d = snapshot[i];
        const pi = snapPairMap.get(i);
        if (d.type === 'D100' && snapshot[i + 1] && snapshot[i + 1].type === 'D10') {
          const sum = Number(d.numericValue) + Number(snapshot[i + 1].numericValue);
          const lbl = `D100:${sum}${pi ? (pi.info.kind === 'crit' ? '✨' : '💀') : ''}`;
          histItems.push(pi ? { text: lbl, flag: pi.info.kind } : lbl);
          i++;
        } else {
          const c20 = d.type === 'D20' ? classifyD20(d.numericValue) : null;
          const lbl = `${d.type}:${d.value}${c20 ? (c20.kind === 'crit' ? '✨' : '💀') : ''}`;
          histItems.push(c20 ? { text: lbl, flag: c20.kind } : lbl);
        }
      }
      lastRecordedRoll = { time: timeStr, total: totalSum, dice: snapshot };
      rollHistory.unshift({
        time: timeStr,
        total: totalSum,
        flag: bestEvent ? bestEvent.info.kind : '',
        items: histItems,
      });
      if (rollHistory.length > 25) rollHistory.pop();
      renderHistory();
      persist();
      if (externalWaiter && externalWaiter.rollId === currentRollId) {
        clearTimeout(externalWaiter.timer);
        const w = externalWaiter;
        externalWaiter = null;
        w.resolve(buildExternalResults(currentRollId, w.specs));
      }
      if (activeDice.length > AUTO_CLEAR_THRESHOLD) {
        if (autoClearTimer) clearTimeout(autoClearTimer);
        autoClearTimer = setTimeout(() => {
          autoClearTimer = null;
          if (pendingDropCount === 0 && rollRecorded && activeDice.length > AUTO_CLEAR_THRESHOLD) clearTray(true);
        }, 1800);
      }
    }
  }

  function setStatus(kind, text, badge) {
    elStatusDot.className = `tw-dot is-${kind}`;
    elStatusText.textContent = text;
    if (badge) {
      elDiceCountBadge.textContent = badge;
      elDiceCountBadge.hidden = false;
    } else {
      elDiceCountBadge.hidden = true;
    }
  }

  elDockList.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    const subBtn = e.target.closest('[data-sub]');
    if (addBtn) {
      const t = addBtn.dataset.add;
      const step = t === 'D100' ? 2 : 1;
      if (getHandfulArray().length + step <= 24) {
        handful[t] = (handful[t] || 0) + 1;
        renderDock();
        persist();
      } else {
        showToast('单次手中最多可抓起 24 颗骰子');
      }
    } else if (subBtn) {
      const t = subBtn.dataset.sub;
      if (handful[t] > 0) {
        handful[t]--;
        renderDock();
        persist();
      }
    }
  });

  /* ---------------- 拖拽交互（指针事件，鼠标 + 触屏） ---------------- */

  function getFunnelScreenPos() {
    const projected = funnelWorldCenter.clone().project(camera);
    const w = canvasHost.clientWidth;
    const h = canvasHost.clientHeight;
    return {
      x: (projected.x * 0.5 + 0.5) * w,
      y: (-projected.y * 0.5 + 0.5) * h,
    };
  }

  function updateDropZonePosition() {
    const pos = getFunnelScreenPos();
    const clampedX = Math.max(80, Math.min(canvasHost.clientWidth - 80, pos.x));
    const clampedY = Math.max(120, Math.min(canvasHost.clientHeight - 160, pos.y));
    elDropOverlay.style.left = `${clampedX}px`;
    elDropOverlay.style.top = `${clampedY}px`;
    return { x: clampedX, y: clampedY };
  }

  function startDrag(typesArray, labelText, clientX, clientY) {
    if (!typesArray || typesArray.length === 0) {
      showToast('请先点击左侧 + 号添加骰子到手中');
      return;
    }
    sound.ensureContext();
    dragState = { types: typesArray, label: labelText, inZone: false };
    controls.enabled = false;
    elDragGhostText.textContent = labelText;
    elDragGhost.style.left = `${clientX}px`;
    elDragGhost.style.top = `${clientY}px`;
    elDragGhost.hidden = false;
    updateDropZonePosition();
    elDropOverlay.hidden = false;
  }

  // 骰子库行：短按 = 直接投掷 1 颗（手机主要交互）；拖动 = 拖到漏斗投放
  let dockPress = null;
  elDockList.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('[data-drag-die]');
    if (!target || e.target.closest('[data-add]') || e.target.closest('[data-sub]')) return;
    e.preventDefault();
    dockPress = { type: target.dataset.dragDie, x: e.clientX, y: e.clientY, moved: false };
  });

  $('[data-tw="dragHandful"]').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const arr = getHandfulArray();
    startDrag(arr, `手中 ${arr.length} 颗骰子`, e.clientX, e.clientY);
  });

  window.addEventListener('pointermove', (e) => {
    if (dockPress && !dockPress.moved) {
      if (Math.hypot(e.clientX - dockPress.x, e.clientY - dockPress.y) > 10) {
        dockPress.moved = true;
        const t = dockPress.type;
        if (t === 'D100') startDrag(['D100', 'D10'], '1×（D100+D10）', e.clientX, e.clientY);
        else startDrag([t], `1× ${t}`, e.clientX, e.clientY);
      }
      return;
    }
    if (!dragState || !active) return;
    elDragGhost.style.left = `${e.clientX}px`;
    elDragGhost.style.top = `${e.clientY}px`;
    const targetPos = updateDropZonePosition();
    const dist = Math.hypot(e.clientX - canvasHost.getBoundingClientRect().left - targetPos.x, e.clientY - canvasHost.getBoundingClientRect().top - targetPos.y);
    const hitRadius = canvasHost.clientWidth < 640 ? 140 : 175;
    dragState.inZone = dist <= hitRadius;
    if (dragState.inZone) {
      elDropRing.classList.add('is-hot');
      elDropLabel.textContent = `松手抛下 ${dragState.types.length} 颗！`;
    } else {
      elDropRing.classList.remove('is-hot');
      elDropLabel.textContent = '拖至此处投入骰塔';
    }
  });

  function finishDrag() {
    if (dockPress) {
      const p = dockPress;
      dockPress = null;
      if (!p.moved && active) {
        // 点按直接投掷一颗：手机上不需要拖拽也能玩
        const t = p.type;
        sound.ensureContext();
        dropDiceBatch(t === 'D100' ? ['D100', 'D10'] : [t]);
        showToast(`已投掷 1× ${t === 'D100' ? 'D100+D10' : t}`);
      }
    }
    if (!dragState) return;
    const shouldDrop = dragState.inZone;
    const types = dragState.types;
    dragState = null;
    controls.enabled = true;
    elDragGhost.hidden = true;
    elDropOverlay.hidden = true;
    if (shouldDrop) dropDiceBatch(types);
  }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);

  /* ---------------- 按钮 ---------------- */
  root.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => moveCameraTo(btn.dataset.cam));
  });
  root.querySelector('[data-cam="' + currentCam + '"]').classList.add('is-active');

  $('[data-tw="shake"]').addEventListener('click', shakeTower);

  elSoundBtn.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    syncSoundIcon();
    persist();
    showToast(sound.enabled ? '物理碰撞音效已开启' : '物理碰撞音效已静音');
  });

  $('[data-tw="clearHandful"]').addEventListener('click', () => {
    DICE_TYPES.forEach((d) => { handful[d.type] = 0; });
    renderDock();
    persist();
  });

  $('[data-tw="quickDrop"]').addEventListener('click', () => {
    const arr = getHandfulArray();
    if (arr.length === 0) { showToast('手中还没有骰子：点 + 加入手中，或直接点按骰子行投掷'); return; }
    dropDiceBatch(arr);
  });

  $('[data-tw="clearTray"]').addEventListener('click', () => { clearTray(false); persist(); });

  $('[data-tw="toggleHistory"]').addEventListener('click', () => {
    const hidden = elHistoryDrawer.hidden;
    elHistoryDrawer.hidden = !hidden;
  });
  $('[data-tw="clearHistory"]').addEventListener('click', () => {
    rollHistory.length = 0;
    renderHistory();
    persist();
  });

  const dockBody = $('[data-tw="dockBody"]');
  const dockArrow = $('[data-tw="dockArrow"]');
  // 手机（窄屏）默认收起骰子库抽屉：画布不被遮挡，点按骰子行即可直接投掷
  if (window.matchMedia('(max-width: 760px)').matches) {
    dockBody.classList.add('is-collapsed');
    dockArrow.textContent = '▾';
  }
  $('[data-tw="toggleDock"]').addEventListener('click', () => {
    const collapsed = dockBody.classList.toggle('is-collapsed');
    dockArrow.textContent = collapsed ? '▾' : '▴';
  });

  /* ---------------- 主循环（两段式防卡死） ---------------- */
  let lastTime = performance.now();
  let rafId = 0;
  let physicsAccum = 0;
  const FIXED_STEP = 1 / 120;
  const _interpTargetPos = new THREE.Vector3();
  const _interpTargetQuat = new THREE.Quaternion();

  function animate(now) {
    if (!active) { rafId = 0; return; }
    rafId = requestAnimationFrame(animate);
    const rawDt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!bulletTime) {
      const cand = findPreStopCandidate();
      if (cand) startBulletTime(cand);
    }

    if (bulletTime) {
      bulletTime.elapsed += rawDt;
      if (bulletTime.phase === 'slow') {
        // 帧率无关指数平滑降速
        const scaleAlpha = 1 - Math.exp(-11.0 * rawDt);
        currentTimeScale += (bulletTime.targetScale - currentTimeScale) * scaleAlpha;

        // 动态跟踪目标骰子（使用平滑后的 mesh 坐标）
        if (bulletTime.targetDice && bulletTime.targetDice.length > 0) {
          let sx = 0, sy = 0, sz = 0, cnt = 0;
          for (const td of bulletTime.targetDice) {
            if (td && td.mesh) {
              sx += td.mesh.position.x;
              sy += td.mesh.position.y;
              sz += td.mesh.position.z;
              cnt++;
            }
          }
          if (cnt > 0) {
            bulletTime.focusPos.set(sx / cnt, sy / cnt + 0.15, sz / cnt);
            const dist = bulletTime.targetDice.length > 1 ? 5.6 : 4.6;
            const g = computeZoomGoal(bulletTime.focusPos, dist);
            bulletTime.endPos.copy(g.endPos);
            bulletTime.endTarget.copy(g.endTarget);
          }
        }

        // 帧率无关指数平滑拉近镜头
        const camAlpha = 1 - Math.exp(-6.2 * rawDt);
        camera.position.lerp(bulletTime.endPos, camAlpha);
        controls.target.lerp(bulletTime.endTarget, camAlpha);

        if (bulletTime.isPreview) {
          if (!bulletTime.fxFired && bulletTime.elapsed >= 0.42) {
            bulletTime.fxFired = true;
            triggerCritFeedback(bulletTime.info, bulletTime.focusPos);
            currentTimeScale = Math.max(currentTimeScale, 0.78);
            bulletTime.phase = 'hold';
            bulletTime.elapsed = 0;
          }
        } else {
          // 实时复核：若骰子在慢放期间滚离大成功/大失败面，或被撞飞，立刻中止慢放且不播任何特效
          const targetAllSettled = bulletTime.targetDice.length > 0 && bulletTime.targetDice.every((td) => td.settled);
          const anyBumpedFast = bulletTime.targetDice.some((td) => td && td.body && (td.body.velocity.length() > 2.4 || td.body.angularVelocity.length() > 5.8));
          if (anyBumpedFast) {
            abortBulletTimeToRestore();
          } else if (targetAllSettled) {
            // 严格落定后复核最终确认点数
            const confirmed = evaluateTargetDice(bulletTime.targetDice, true);
            if (confirmed && !bulletTime.fxFired) {
              bulletTime.fxFired = true;
              bulletTime.info = confirmed;
              if (bulletTime.rollId == null || !triggeredRollIds.has(bulletTime.rollId)) {
                if (bulletTime.rollId != null) triggeredRollIds.add(bulletTime.rollId);
                triggerCritFeedback(confirmed, bulletTime.focusPos);
              }
              currentTimeScale = Math.max(currentTimeScale, 0.78);
              bulletTime.phase = 'hold';
              bulletTime.elapsed = 0;
            } else {
              // 最终落定为普通点数：平滑恢复镜头，零大成功/大失败特效
              abortBulletTimeToRestore();
            }
          } else {
            const livePred = evaluateTargetDice(bulletTime.targetDice, false);
            if (!livePred) {
              abortBulletTimeToRestore();
            } else {
              bulletTime.info = livePred;
              bulletTime.targetScale = livePred.extreme ? 0.22 : 0.26;
            }
          }
        }
      } else if (bulletTime.phase === 'hold') {
        const scaleAlpha = 1 - Math.exp(-14.0 * rawDt);
        currentTimeScale += (1.0 - currentTimeScale) * scaleAlpha;
        const holdDur = bulletTime.info.extreme ? 1.2 : 0.98;
        if (bulletTime.elapsed >= holdDur) {
          bulletTime.phase = 'restore';
          bulletTime.elapsed = 0;
          bulletTime.startCamPos.copy(camera.position);
          bulletTime.startCamTarget.copy(controls.target);
        }
      } else if (bulletTime.phase === 'restore') {
        currentTimeScale = 1.0;
        const t = Math.min(1, bulletTime.elapsed / 0.5);
        const ease = 1 - Math.pow(1 - t, 3);
        camera.position.lerpVectors(bulletTime.startCamPos, bulletTime.savedCamPos, ease);
        controls.target.lerpVectors(bulletTime.startCamTarget, bulletTime.savedCamTarget, ease);
        if (t >= 1) bulletTime = null;
      }
    } else {
      const scaleAlpha = 1 - Math.exp(-10.0 * rawDt);
      currentTimeScale += (1.0 - currentTimeScale) * scaleAlpha;
    }

    const dt = rawDt * currentTimeScale;

    // 出口斜坡助推：骰子自然滚入托盘中央
    for (const d of activeDice) {
      const pos = d.body.position;
      const onBottomChute = pos.z >= (shaftZ - shaftD / 2 - 0.15) && pos.z <= (shaftZ + shaftD / 2 + 0.55) && pos.y >= 0.25 && pos.y <= 2.65;
      if (onBottomChute) {
        d.body.wakeUp();
        const m = d.body.mass;
        if (d.body.velocity.z < 7.5) {
          const centerGuideX = -pos.x * 1.4 * m;
          d.body.applyForce(new CANNON.Vec3(centerGuideX, -2.5 * m, 22.0 * m));
        }
        if (d.body.angularVelocity.length() < 3.5) d.body.torque.x += 4.5 * m;
      }
    }

    physicsAccum = Math.min(physicsAccum + dt, 0.08);
    let subSteps = 0;
    while (physicsAccum >= FIXED_STEP && subSteps < 10) {
      for (const d of activeDice) {
        d.prevPos.set(d.body.position.x, d.body.position.y, d.body.position.z);
        d.prevQuat.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      }
      world.step(FIXED_STEP);
      // 每步确定性防穿模护栏：绝不允许任何骰子穿过三层斜挡板/底部斜坡或越过塔身/托盘内壁
      const dieR = 0.52;
      const dieBaffleR = 0.42;
      const shaftFrontZ = shaftZ + shaftD / 2;
      const rampRx = 0.56, rampC = Math.cos(rampRx), rampS = Math.sin(rampRx);
      for (const d of activeDice) {
        const p = d.body.position;
        const v = d.body.velocity;
        const pp = d.prevPos;

        // 1) 三层斜挡板局部坐标系解析法防隧穿（先于侧墙夹回，避免挤压推穿挡板）
        for (let bi = 0; bi < bafflePlanes.length; bi++) {
          const b = bafflePlanes[bi];
          const dx = p.x - b.x, dy = p.y - b.y, dz = p.z - b.z;
          // world -> baffle local (rotation by -rz)
          const lx = dx * b.c + dy * b.s;
          const ly = -dx * b.s + dy * b.c;
          if (Math.abs(lx) > b.w / 2 + 0.06 || Math.abs(dz) > b.d / 2 + 0.25) continue;
          const pdx = pp.x - b.x, pdy = pp.y - b.y;
          const ply = -pdx * b.s + pdy * b.c;
          const minLy = b.h / 2 + dieBaffleR;
          // 若上一步在挡板平面上方，或当前中心深度嵌入挡板顶层内部，则强制弹出顶面
          if (ly < minLy && (ply >= 0 || ly >= -b.h / 2 - 0.18)) {
            const newLy = minLy;
            p.x = b.x + lx * b.c - newLy * b.s;
            p.y = b.y + lx * b.s + newLy * b.c;
            const vlx = v.x * b.c + v.y * b.s;
            const vly = -v.x * b.s + v.y * b.c;
            if (vly < 0) {
              const nvly = -vly * 0.25;
              // 沿斜坡向下轻微导流
              const nvlx = vlx + (b.attachSide < 0 ? 0.35 : -0.35);
              v.x = nvlx * b.c - nvly * b.s;
              v.y = nvlx * b.s + nvly * b.c;
            }
          }
        }

        // 2) 底部出口斜坡解析法防隧穿 (x=0, y=1.05, z=shaftZ+0.2, rx=0.56, w=shaftW-0.1, h=0.18, d=4.5)
        if (Math.abs(p.x) < shaftW / 2 + 0.1) {
          const rdy = p.y - 1.05, rdz = p.z - (shaftZ + 0.2);
          const rlY = rdy * rampC + rdz * rampS;
          const rlZ = -rdy * rampS + rdz * rampC;
          if (Math.abs(rlZ) <= 2.35) {
            const pdy = pp.y - 1.05, pdz = pp.z - (shaftZ + 0.2);
            const prlY = pdy * rampC + pdz * rampS;
            const minRlY = 0.09 + dieBaffleR;
            if (rlY < minRlY && (prlY >= -0.05 || rlY >= -0.25)) {
              p.y = 1.05 + minRlY * rampC - rlZ * rampS;
              p.z = (shaftZ + 0.2) + minRlY * rampS + rlZ * rampC;
              const vly = v.y * rampC + v.z * rampS;
              const vlz = -v.y * rampS + v.z * rampC;
              if (vly < 0) {
                const nvly = -vly * 0.22;
                const nvlz = Math.max(vlz, 1.2);
                v.y = nvly * rampC - nvlz * rampS;
                v.z = nvly * rampS + nvlz * rampC;
              }
            }
          }
        }
        const inShaftZone = p.z < shaftFrontZ + 0.05 && p.y > -0.5 && p.y <= shaftH + 0.4;
        if (inShaftZone) {
          const minX = -shaftW / 2 + dieR;
          const maxX = shaftW / 2 - dieR;
          const minZ = shaftZ - shaftD / 2 + dieR;
          if (p.x < minX) { p.x = minX; if (v.x < 0) v.x = Math.abs(v.x) * 0.45; }
          else if (p.x > maxX) { p.x = maxX; if (v.x > 0) v.x = -Math.abs(v.x) * 0.45; }
          if (p.z < minZ) { p.z = minZ; if (v.z < 0) v.z = Math.abs(v.z) * 0.45; }
        } else if (p.y > 0.0) {
          const minX = -trayW / 2 + dieR;
          const maxX = trayW / 2 - dieR;
          const maxZ = trayZ + trayD / 2 - dieR;
          if (p.x < minX) { p.x = minX; if (v.x < 0) v.x = Math.abs(v.x) * 0.4; }
          else if (p.x > maxX) { p.x = maxX; if (v.x > 0) v.x = -Math.abs(v.x) * 0.4; }
          if (p.z > maxZ) { p.z = maxZ; if (v.z > 0) v.z = -Math.abs(v.z) * 0.4; }
          // 托盘地板防下坠
          if (p.y < 0.28 + 0.18) {
            p.y = 0.28 + 0.18;
            if (v.y < 0) v.y = Math.abs(v.y) * 0.2;
          }
          // 托盘翼墙防后退穿出塔两侧
          if (p.z < shaftFrontZ + 0.1 + dieR && Math.abs(p.x) > shaftW / 2 - 0.1) {
            p.z = shaftFrontZ + 0.1 + dieR;
            if (v.z < 0) v.z = Math.abs(v.z) * 0.4;
          }
        }
      }
      physicsAccum -= FIXED_STEP;
      subSteps++;
    }
    const interpAlpha = Math.max(0, Math.min(1, physicsAccum / FIXED_STEP));

    // 速度钳制：spawn 重叠等极端情况下防求解器爆炸性弹飞（穿透薄墙的元凶）
    for (const d of activeDice) {
      const v = d.body.velocity;
      const sp = v.length();
      if (sp > 12) v.scale(12 / sp, v);
      const w = d.body.angularVelocity;
      const wsp = w.length();
      if (wsp > 26) w.scale(26 / wsp, w);
      // 出塔入托盘首次触地：随机横向冲量散布落点，防止骰子集中堆叠到溢出墙顶
      if (!d.scattered && d.body.position.z > 0.4 && d.body.position.y < 1.6) {
        d.scattered = true;
        const m = d.body.mass;
        d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 5.5 * m, 1.1 * m, (Math.random() - 0.5) * 2.2 * m));
      }
    }

    let stateChanged = false;
    for (const d of activeDice) {
      _interpTargetPos.set(d.body.position.x, d.body.position.y, d.body.position.z);
      _interpTargetQuat.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      d.mesh.position.lerpVectors(d.prevPos, _interpTargetPos, interpAlpha);
      d.mesh.quaternion.slerpQuaternions(d.prevQuat, _interpTargetQuat, interpAlpha);

      const pos = d.body.position;
      const speed = d.body.velocity.length();
      const angSpeed = d.body.angularVelocity.length();
      const inTower = pos.z < (shaftZ + shaftD / 2 + 0.35) && pos.y > 0.95;

      if (inTower) {
        d.towerTime += dt;
        if (speed < 0.45) d.stuckTimer += dt;
        else d.stuckTimer = Math.max(0, d.stuckTimer - dt * 2);

        // 一级防卡：塔内停滞 2.2s 轻推
        if (d.stuckTimer > 2.2) {
          const m = d.body.mass;
          d.body.wakeUp();
          d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 3.5 * m, -2.5 * m, 3.8 * m));
          d.body.angularVelocity.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          d.stuckTimer = 0;
        }
        // 二级防卡：塔内 6.5s 强制传送出口
        if (d.towerTime > 6.5) {
          d.body.wakeUp();
          d.body.position.set((Math.random() - 0.5) * 2.2, 1.35, shaftZ + shaftD / 2 + 0.75);
          d.body.velocity.set((Math.random() - 0.5) * 1.5, -1.2, 6.2 + Math.random() * 1.8);
          d.body.angularVelocity.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          d.towerTime = 0;
          d.stuckTimer = 0;
        }
      } else {
        d.stuckTimer = 0;
        // 出界回收兜底：挤压/穿透漏出的骰子传送回托盘上空重新落下，一颗不丢。
        // 塔区（z<-1.65）贴地且超出塔身宽度也视为漏出（对应「塔左侧地上出现骰子」）
        const towerZoneLeak = pos.z < -1.65 && pos.y < 1.0 && Math.abs(pos.x) > 3.2;
        if (pos.y < -2 || Math.abs(pos.x) > 5.6 || pos.z < -6.4 || pos.z > 6.8 || towerZoneLeak) {
          d.body.position.set((Math.random() - 0.5) * 3, 3.5, trayZ);
          d.body.velocity.set((Math.random() - 0.5) * 1.5, -1, (Math.random() - 0.5) * 1.5);
          d.body.angularVelocity.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
          d.settled = false;
          d.settleTimer = 0;
        }
        if (!d.settled) {
          if (speed < 0.18 && angSpeed < 0.24) {
            d.settleTimer += rawDt;
            if (d.settleTimer >= 0.16) {
              d.settled = true;
              const res = readDieValue(d);
              d.value = res.display;
              d.numericValue = res.numeric;
              stateChanged = true;
            }
          } else {
            d.settleTimer = 0;
          }
        } else if (speed > 0.45 || angSpeed > 0.55) {
          d.settled = false;
          d.settleTimer = 0;
          stateChanged = true;
        }
      }
    }

    if (stateChanged) updateResultsUI();

    if (bulletTime && bulletTime.phase === 'slow' && !bulletTime.isPreview && bulletTime.targetDice.length > 0 && bulletTime.targetDice.every((td) => td.settled)) {
      const confirmed = evaluateTargetDice(bulletTime.targetDice, true);
      if (confirmed && !bulletTime.fxFired) {
        bulletTime.fxFired = true;
        bulletTime.info = confirmed;
        if (bulletTime.rollId == null || !triggeredRollIds.has(bulletTime.rollId)) {
          if (bulletTime.rollId != null) triggeredRollIds.add(bulletTime.rollId);
          triggerCritFeedback(confirmed, bulletTime.focusPos);
        }
        currentTimeScale = Math.max(currentTimeScale, 0.78);
        bulletTime.phase = 'hold';
        bulletTime.elapsed = 0;
      } else if (!confirmed) {
        abortBulletTimeToRestore();
      }
    }

    if (camAnim && !bulletTime) {
      camAnim.t = Math.min(1, camAnim.t + rawDt * 2.8);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    controls.update();

    if (ringAnim) {
      ringAnim.t += rawDt;
      const k = Math.min(1, ringAnim.t / ringAnim.dur);
      const ease = 1 - Math.pow(1 - k, 3);
      const sc = 0.35 + (ringAnim.maxScale - 0.35) * ease;
      shockRingMesh.scale.set(sc, sc, 1);
      shockRingMat.opacity = Math.max(0, (1 - k) * 0.9);
      if (k >= 1) {
        shockRingMesh.visible = false;
        ringAnim = null;
      }
    }

    if (fxLightAnim) {
      fxLightAnim.t += rawDt;
      const k = Math.min(1, fxLightAnim.t / fxLightAnim.dur);
      fxLight.intensity = fxLightAnim.peak * Math.pow(1 - k, 1.8);
      if (k >= 1) {
        fxLight.intensity = 0;
        fxLightAnim = null;
      }
    }

    if (cameraShakeTime > 0) {
      cameraShakeTime = Math.max(0, cameraShakeTime - rawDt);
      const mag = cameraShakeTime * 0.45;
      camera.position.x += (Math.random() - 0.5) * mag;
      camera.position.y += (Math.random() - 0.5) * mag;
    }

    renderer.render(scene, camera);
    updateFxCanvas(rawDt);
  }

  function setActive(v) {
    if (v && !active) {
      active = true;
      lastTime = performance.now();
      if (!rafId) rafId = requestAnimationFrame(animate);
    } else if (!v && active) {
      active = false;
    }
  }

  /* ---------------- 布局 / 画布宿主切换（经典骰盘复用同一引擎） ---------------- */
  let towerCamSaved = null;
  function setTrayOnlyLayout(v) {
    const next = !!v;
    if (next === trayOnly) return;
    cancelBulletTime(false);
    clearFxVisuals();
    trayOnly = next;
    for (const m of towerParts) m.visible = !trayOnly;
    for (const m of trayParts) m.visible = true;
    if (trayOnly) {
      // 经典布局固定托盘视角；骰塔视角先记下，切回时恢复（不写入持久化）
      if (currentCam !== 'tray') towerCamSaved = currentCam;
      moveCameraTo('tray');
    } else {
      moveCameraTo(towerCamSaved && CAMERA_PRESETS[towerCamSaved] ? towerCamSaved : 'standard');
    }
  }

  function setCanvasHost(el) {
    if (!el || el === canvasHost) return;
    cancelBulletTime(false);
    clearFxVisuals();
    canvasHost = el;
    el.appendChild(renderer.domElement);
    ro.disconnect();
    ro.observe(el);
    fitViewport();
    mountFxLayer();
  }

  // 初始渲染一帧，避免首切到骰塔时空白闪烁
  renderer.render(scene, camera);

  renderDock();
  renderHistory();
  updateResultsUI();

  return {
    setActive,
    setTrayOnlyLayout,
    setCanvasHost,
    rollExternal,
    clearTrayAll: () => { if (externalWaiter) { clearTimeout(externalWaiter.timer); externalWaiter = null; } clearTray(false); },
    previewEffect,
    diceCount: () => activeDice.length + pendingDropCount,
    _stressLeftWall: () => {
      clearTray(false);
      const types = ['D4','D6','D8','D10','D12','D20','D100','D10','D20','D6','D12','D8'];
      currentRollId = ++rollCounter;
      types.forEach((t, i) => {
        const d = spawnDie(t, i, currentRollId);
        if (d) {
          d.body.position.set(-1.55 + (i % 3) * 0.12, 8.8 - (i % 4) * 1.4, shaftZ + (Math.random() - 0.5) * 1.8);
          d.body.velocity.set(-11.5, -5.5, (Math.random() - 0.5) * 3.0);
          d.body.angularVelocity.set(-18, 12, 22);
        }
      });
      return activeDice.length;
    },
    debug: () => {
      const proj = (v) => {
        const p = v.clone().project(camera);
        return { x: +(((p.x + 1) / 2) * canvasHost.clientWidth).toFixed(0), y: +(((1 - p.y) / 2) * canvasHost.clientHeight).toFixed(0) };
      };
      return {
        trayOnly, currentCam, towerCamSaved,
        camPos: camera.position.toArray().map((n) => +n.toFixed(1)),
        camTarget: controls.target.toArray().map((n) => +n.toFixed(1)),
        camAnim: camAnim ? { t: +camAnim.t.toFixed(2), end: camAnim.endPos.toArray().map((n) => +n.toFixed(1)) } : null,
        activeDice: activeDice.length, pending: pendingDropCount,
        timeScale: +currentTimeScale.toFixed(3),
        bulletTime: bulletTime ? { phase: bulletTime.phase, fxFired: bulletTime.fxFired, aborted: bulletTime.aborted, isPreview: bulletTime.isPreview } : null,
        dicePos: activeDice.map((d) => ({ x: +d.body.position.x.toFixed(1), y: +d.body.position.y.toFixed(1), z: +d.body.position.z.toFixed(1) })),
        diceMesh: activeDice.map((d) => ({
          type: d.type,
          visible: d.mesh.visible,
          pos: [+d.mesh.position.x.toFixed(2), +d.mesh.position.y.toFixed(2), +d.mesh.position.z.toFixed(2)],
          quat: [+d.mesh.quaternion.x.toFixed(3), +d.mesh.quaternion.y.toFixed(3), +d.mesh.quaternion.z.toFixed(3), +d.mesh.quaternion.w.toFixed(3)],
          finite: Number.isFinite(d.mesh.position.x) && Number.isFinite(d.mesh.position.y) && Number.isFinite(d.mesh.position.z) && Number.isFinite(d.mesh.quaternion.x) && Number.isFinite(d.mesh.quaternion.y) && Number.isFinite(d.mesh.quaternion.z) && Number.isFinite(d.mesh.quaternion.w),
        })),
        towerVisible: towerParts.length ? towerParts[0].visible : null,
        canvasW: canvasHost.clientWidth, canvasH: canvasHost.clientHeight,
        funnelTop: proj(new THREE.Vector3(0, shaftH + 1.0, shaftZ)),
        trayFront: proj(new THREE.Vector3(0, 0, trayZ + trayD / 2)),
      };
    },
  };
}

export function setTrayOnly(v) {
  if (!inited || !towerCtx) return;
  towerCtx.setTrayOnlyLayout(!!v);
}

export function setCanvasHost(el) {
  if (!inited || !towerCtx) return;
  towerCtx.setCanvasHost(el);
}

export function rollExternal(specs) {
  if (!inited || !towerCtx) return Promise.resolve([]);
  return towerCtx.rollExternal(specs);
}

export function clearTrayAll() {
  if (!inited || !towerCtx) return;
  towerCtx.clearTrayAll();
}

export function diceCount() {
  if (!inited || !towerCtx) return 0;
  return towerCtx.diceCount();
}

export function debugInfo() {
  if (!inited || !towerCtx) return null;
  return towerCtx.debug();
}

export function previewEffect(kind) {
  if (!inited || !towerCtx) return null;
  return towerCtx.previewEffect(kind);
}
