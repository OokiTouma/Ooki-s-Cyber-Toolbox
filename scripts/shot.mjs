// 无头 Edge 截图：node scripts/shot.mjs <相对路径> <输出名> [宽] [高]
// 例：node scripts/shot.mjs "compendium/#/spells" spells 1440 1000
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const root = path.resolve(import.meta.dirname, '..');
const [rel = '', name = 'shot', w = '1440', h = '1000'] = process.argv.slice(2);
const out = path.join(root, '.shots', `${name}.png`);
fs.mkdirSync(path.dirname(out), { recursive: true });
try { fs.unlinkSync(out); } catch { /* ignore */ }

// 把缓存破坏参数插到 hash 之前，避免命中旧静态资源
const [beforeHash, hash] = rel.split('#');
const finalUrl = `http://127.0.0.1:8765/${beforeHash}${beforeHash.includes('?') ? '&' : '?'}_=${Date.now()}${hash ? '#' + hash : ''}`;

for (let i = 1; i <= 4; i++) {
  const profile = path.join(os.tmpdir(), `tb-edge-${name}-${Date.now()}-${i}`);
  spawnSync(EDGE, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    `--user-data-dir=${profile}`,
    '--hide-scrollbars', `--window-size=${w},${h}`,
    '--virtual-time-budget=5000',
    `--screenshot=${out}`, finalUrl,
  ], { stdio: 'ignore', timeout: 25000 });
  if (fs.existsSync(out)) {
    console.log(`${name}.png  ${(fs.statSync(out).size / 1024).toFixed(0)}KB  (${w}x${h})`);
    process.exit(0);
  }
}
console.error(`FAILED ${name}`);
process.exit(1);
