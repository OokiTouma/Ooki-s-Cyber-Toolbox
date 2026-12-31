// 通过 Chrome DevTools Protocol 驱动无头 Edge：
//   node scripts/cdp.mjs <url> [--wait ms] [--eval "js 表达式"] [--eval2 "\"导航后再求值\""] [--wait2 ms] [--shot 输出名] [--pdf 输出名] [--full] [--media print] [--width 1440] [--height 900]
// 输出：JS 求值结果、控制台错误、截图路径
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const url = args[0];
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const flag = (name) => args.includes('--' + name);
const waitMs = Number(opt('wait', 1200));
const evalExpr = opt('eval', null);
const eval2 = opt('eval2', null);
const wait2 = Number(opt('wait2', 2200));
const shotName = opt('shot', null);
const pdfName = opt('pdf', null);
const width = Number(opt('width', 1440));
const height = Number(opt('height', 900));
const full = flag('full');

const port = 9300 + Math.floor(Math.random() * 500);
const profile = path.join(os.tmpdir(), `tb-cdp-${Date.now()}`);
const edge = spawn(EDGE, [
  '--headless=new', '--disable-gpu', '--no-sandbox', ...(flag('scrollbars') ? [] : ['--hide-scrollbars']),
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  `--window-size=${width},${height}`, '--no-first-run', '--disable-extensions', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJson(p) {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(`http://127.0.0.1:${port}${p}`); return await r.json(); } catch { await sleep(150); }
  }
  throw new Error('Edge CDP not ready');
}

async function main() {
  const targets = await getJson('/json/list');
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const errors = [];
  const consoleLogs = [];
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  await new Promise((resolve) => ws.addEventListener('open', resolve));
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
      return;
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      const d = msg.params.exceptionDetails;
      errors.push((d.exception && (d.exception.description || d.exception.value)) || d.text);
    } else if (msg.method === 'Runtime.consoleAPICalled' && (msg.params.type === 'error' || msg.params.type === 'warning')) {
      consoleLogs.push(`[${msg.params.type}] ` + msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  const media = opt('media', null);
  if (media) await send('Emulation.setEmulatedMedia', { media });
  const loaded = new Promise((resolve) => {
    const timer = setTimeout(resolve, 8000);
    const onMsg = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Page.loadEventFired') { clearTimeout(timer); ws.removeEventListener('message', onMsg); resolve(); }
    };
    ws.addEventListener('message', onMsg);
  });
  await send('Page.navigate', { url });
  await loaded;
  await sleep(waitMs);

  if (evalExpr) {
    const res = await send('Runtime.evaluate', { expression: evalExpr, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) {
      console.log('EVAL ERROR:', res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    } else {
      const v = res.result.value;
      console.log('EVAL:', typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    }
  }

  if (eval2) {
    await sleep(wait2);
    const res2 = await send('Runtime.evaluate', { expression: eval2, awaitPromise: true, returnByValue: true });
    if (res2.exceptionDetails) {
      console.log('EVAL2 ERROR:', res2.exceptionDetails.exception?.description || res2.exceptionDetails.text);
    } else {
      const v = res2.result.value;
      console.log('EVAL2:', typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    }
  }

  if (pdfName) {
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    const pdf = await send('Page.printToPDF', { printBackground: !flag('no-bg'), preferCSSPageSize: true });
    const out = path.join(root, '.shots', `${pdfName}.pdf`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const buf = Buffer.from(pdf.data, 'base64');
    fs.writeFileSync(out, buf);
    const pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log('PDF:', path.relative(root, out), `(${(buf.length / 1024).toFixed(0)}KB, ${pages} page)`);
  }

  if (shotName) {
    const out = path.join(root, '.shots', `${shotName}.png`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    let clip;
    if (full) {
      const r = await send('Runtime.evaluate', { expression: 'JSON.stringify({h: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)})', returnByValue: true });
      const h = Math.min(12000, JSON.parse(r.result.value).h);
      clip = { x: 0, y: 0, width, height: h, scale: 1 };
    }
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full, ...(clip ? { clip } : {}) });
    fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
    console.log('SHOT:', path.relative(root, out), `(${(fs.statSync(out).size / 1024).toFixed(0)}KB)`);
  }

  if (errors.length) console.log('PAGE ERRORS:\n  ' + errors.join('\n  '));
  if (consoleLogs.length) console.log('CONSOLE:\n  ' + consoleLogs.join('\n  '));
  // 先请浏览器自己退出（不等它，ws 一关这个 Promise 永远不会 settle），再关连接；
  // 真正的兜底清理在下面的 finally 里。
  try { send('Browser.close').catch(() => {}); } catch { /* ignore */ }
  ws.close();
}
main().catch((e) => { console.error('CDP FAIL', e.message); process.exitCode = 1; }).finally(() => {
  setTimeout(() => {
    // Edge 的无头主进程可能不是 spawn 返回的那个 pid（启动器先退出），
    // 所以按本次唯一的 user-data-dir 标记（tb-cdp-<ts>）找到整棵进程树再杀。
    const tag = path.basename(profile);
    const ps = [
      "$tag = '" + tag + "';",
      "$all = Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\";",
      "$set = @{};",
      "$all | Where-Object { $_.CommandLine -like \"*$tag*\" } | ForEach-Object { $set[[int]$_.ProcessId] = $true };",
      "do { $added = $false; foreach ($p in $all) { if (-not $set.ContainsKey([int]$p.ProcessId) -and $set.ContainsKey([int]$p.ParentProcessId)) { $set[[int]$p.ProcessId] = $true; $added = $true } } } while ($added);",
      "$set.Keys | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }",
    ].join(' ');
    try {
      const r = spawnSync('powershell', ['-NoProfile', '-Command', ps], { stdio: 'ignore', windowsHide: true, timeout: 15000 });
      if (process.env.TB_CDP_DEBUG) console.error('[cleanup]', tag, 'status', r.status, r.error ? r.error.message : '');
    } catch (err) { if (process.env.TB_CDP_DEBUG) console.error('[cleanup err]', err && err.message); }
    try { edge.kill(); } catch { /* ignore */ }
  }, 400);
});
