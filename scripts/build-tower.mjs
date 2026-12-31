// 打包虚拟骰塔：dice-simulator/tower.js（ESM，three + cannon-es）→ IIFE 经典脚本
// 产物 dice-simulator/tower.bundle.js 通过 window.TBTower 暴露 initTower / setTowerActive，
// 便于 file:// 离线加载（ESM 在 file:// 下受 CORS 限制无法直接使用）。
import { build } from 'esbuild';

await build({
  entryPoints: ['dice-simulator/tower.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'TBTower',
  outfile: 'dice-simulator/tower.bundle.js',
  logLevel: 'info',
});
console.log('OK: dice-simulator/tower.bundle.js');
