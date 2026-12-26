// Captures every screen, a race in every city (3D and HD), pause and results, at a fixed viewport.
// Usage: serve the repo (python3 -m http.server 8793), then: node tests/screens.mjs <outdir> [port] [width] [height]
import fs from 'fs'; import { chromium } from 'playwright';
const OUT = process.argv[2] || 'evidence', PORT = process.argv[3] || '8793', W = +(process.argv[4] || 1280), H = +(process.argv[5] || 720);
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => Game.T && (R3.models || R3.modelsMissing || R3.state === 'failed'), null, { timeout: 90000 }); await p.waitForTimeout(1500);
const shot = async n => { await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${n}.png` }); };
const screens = await p.evaluate(() => ['main', 'campaign', 'journal', 'chars', 'cities', 'diffs', 'custom', 'skills', 'options', 'credits', 'ready'].filter(s => typeof UI[s] === 'function'));
for (const s of screens) { await p.evaluate(s => { UI.stack = []; UI[s](); }, s); await shot('screen-' + s); }
const cities = await p.evaluate(() => CITY_KEYS);
for (const city of cities) for (const gfx of ['3d', 'hd']) {
  await p.evaluate(([city, gfx]) => { S.opt.music = 0; S.opt.sfx = 0; if (Render.gfx !== gfx) Render.setGfx(gfx); S.sel.city = city; S.sel.mode = 'race'; S.sel.tod = 'auto'; S.sel.weather = 'auto'; UI.go(); Game.countdown = 0.62; for (let i = 0; i < 60 * 8; i++) Game.update(1 / 60); }, [city, gfx]);
  await shot(`race-${city}-${gfx}`);
}
await p.evaluate(() => UI.pause()); await shot('pause');
await p.evaluate(() => { UI.resume(); window.AUTOPILOT = true; let n = 0; while (Game.state !== 'results' && n++ < 60 * 200) Game.update(1 / 60); window.AUTOPILOT = false; }); await shot('results');
await p.evaluate(() => { Game.state = 'menu'; Render.setGfx('3d'); UI.main(); });
fs.writeFileSync(`${OUT}/errors.txt`, errs.join('\n') || 'none'); console.log('screens', screens.length, 'cities', cities.length, 'errors', errs.length); await b.close();
