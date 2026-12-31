// Frame-time benchmark: real render calls in a 4-skater race. Usage: node tests/perf.mjs [port] [gfx] [city]
// Note: in a headless sandbox WebGL runs on SwiftShader (CPU), so absolute numbers are far slower than a real GPU; compare runs, don't quote them as device FPS.
import { chromium } from 'playwright';
const PORT = process.argv[2] || '8793', GFX = process.argv[3] || '3d', CITY = process.argv[4] || 'warsaw', WORLD = process.argv[5] || '';   // 5th arg: a World Tour track (e.g. neon), started at segment 400
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } }); await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
const p = await ctx.newPage(); await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => Game.T && (R3.models || R3.modelsMissing), null, { timeout: 90000 });
const r = await p.evaluate(([gfx, city, world]) => {
  S.opt.music = 0; S.opt.sfx = 0; S.opt.quality = 'high'; Render.setQuality && Render.setQuality('high'); if (Render.gfx !== gfx) Render.setGfx(gfx); S.sel.city = city; S.sel.mode = 'race'; if (world) { for (const x of JT.ORDER) S.world[x] = S.world[x] || { medal: 1 }; UI.goWorld(world); } else UI.go(); Game.countdown = 0.62;
  window.AUTOPILOT = true; if (world) { Game.player.brain = makeBrain(Game.player, 'hard', 3); Game.all.forEach(s => s.z += 380 * SEG); } for (let i = 0; i < 120; i++) { Game.update(1 / 60); Render.frame(1 / 60); }
  const px = new Uint8Array(4), sync = () => { if (R3.active) { const gl = R3.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } else Render.cv.getContext('2d').getImageData(0, 0, 1, 1); };
  if (R3.renderer) R3.renderer.info.autoReset = false; let calls = 0, tris = 0;
  const ts = []; for (let i = 0; i < 240; i++) { Game.update(1 / 60); if (R3.renderer) R3.renderer.info.reset(); const t0 = performance.now(); Render.frame(1 / 60); sync(); ts.push(performance.now() - t0); if (R3.active) { calls += R3.renderer.info.render.calls; tris += R3.renderer.info.render.triangles; } }
  ts.sort((a, b) => a - b);
  return { gfx, city: world || city, p50: +ts[120].toFixed(1), p95: +ts[228].toFixed(1), calls: Math.round(calls / 240), tris: Math.round(tris / 240), max: +ts[239].toFixed(0), heapMB: performance.memory.usedJSHeapSize >> 20 };
}, [GFX, CITY, WORLD]);
const res = await p.evaluate(() => performance.getEntriesByType('resource').reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0));
console.log(JSON.stringify({ ...r, loadedKB: res >> 10 })); await b.close();
