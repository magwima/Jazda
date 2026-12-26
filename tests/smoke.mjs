// Broad smoke test: every screen, every option, races in every city/mode/view, pause flows, view switches, resizes.
import fs from 'fs'; import { chromium } from 'playwright';
const PORT = process.argv[2] || '8793';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({viewport:{width:1280,height:720}}); await ctx.route(/fonts\.googleapis|fonts\.gstatic/, r=>r.fulfill({status:200,contentType:'text/css',body:''}));
const p = await ctx.newPage(); const errs = []; let phase = 'load';
p.on('pageerror', e => errs.push(`[${phase}] PAGEERROR ${e.message} @ ${(e.stack||'').split('\n')[1]||''}`));
p.on('console', m => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/Failed to load resource|GL Driver|GPU stall|Autofocus|fonts|ReadPixels|WebGL: INVALID_ENUM|swiftshader/i.test(t)) errs.push(`[${phase}] ${m.type()} ${t.slice(0, 200)}`); });
p.on('requestfailed', r => { if (!/fonts|favicon/.test(r.url())) errs.push(`[${phase}] REQFAIL ${r.url()}`); });
p.on('response', r => { if (r.status() >= 400 && !/fonts|favicon/.test(r.url())) errs.push(`[${phase}] HTTP ${r.status()} ${r.url()}`); });
await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => Game.T && R3.models, null, { timeout: 90000 }); await p.waitForTimeout(1000);
const ev = (f, a) => p.evaluate(f, a);
// 1. every screen, then every button inside it (except ones that start a race)
phase = 'screens'; console.log('phase screens');
for (const scr of ['chars', 'cities', 'diffs', 'custom', 'skills', 'options', 'credits', 'ready']) {
  await ev(s => UI[s](), scr); await p.waitForTimeout(300);
  const n = await ev(() => document.querySelectorAll('#screens button, #screens [role=button], #screens select, #screens input').length);
  for (let i = 0; i < n; i++) {
    const info = await ev(i => { const el = [...document.querySelectorAll('#screens button, #screens [role=button], #screens select, #screens input')][i]; if (!el) return null; const t = (el.textContent || el.value || el.id || '').trim().slice(0, 30); if (/^(go|race|start|skate|jazda|play|back|menu|quit)/i.test(t) || el.dataset.go || /back/i.test(el.className)) return null; try { if (el.tagName === 'SELECT') { el.selectedIndex = (el.selectedIndex + 1) % el.options.length; el.dispatchEvent(new Event('change', { bubbles: true })); } else if (el.type === 'range') { el.value = el.min || 0; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } else el.click(); } catch (e) { return 'ERR ' + e.message; } return t; }, i);
    await p.waitForTimeout(30);
    if (await ev(() => Game.state !== 'menu')) { await ev(() => { Game.state = 'menu'; UI.main(); }); }
    const cur = await ev(() => UI.cur); if (cur !== scr) await ev(s => UI[s](), scr);
  }
}
// restore sane options
await ev(() => { Object.assign(S.opt, { gfx: '3d', quality: 'high', music: 0, sfx: 0, reduced: false }); save(); Render.setGfx('3d'); UI.main(); });
// 2. races: every city × mode × view, autopilot for 25 s of game time, with pause/resume and a view switch
const cities = await ev(() => Object.keys(CITIES));
for (const city of cities) for (const mode of ['race', 'score']) for (const gfx of ['3d', 'hd', 'pixel']) {
  phase = `${city}/${mode}/${gfx}`; console.log('phase', phase, Math.round(performance.now() / 1000));
  const r = await ev(([city, mode, gfx]) => {
    S.sel.city = city; S.sel.mode = mode; S.sel.char = CHAR_KEYS[(city.length + mode.length) % 4]; S.sel.diff = mode === 'race' ? 'hard' : 'easy';
    if (S.unlocked) S.unlocked.cities = Object.keys(CITIES);
    if (Render.gfx !== gfx) Render.setGfx(gfx);
    window.AUTOPILOT = true; UI.go(); Game.countdown = 0.62; let n = 0, bad = '';
    while (n < 60 * 25 && Game.state !== 'results') { Game.update(1 / 60); if (n % 6 === 0) Render.frame(1 / 10); n++;
      for (const s of Game.all) if (!isFinite(s.z) || !isFinite(s.x) || !isFinite(s.y) || !isFinite(s.speed)) bad = `NaN ${s.char} at ${n}`;
      if (n === 600) { UI.pause(); Game.update(1 / 60); UI.resume(); }
      if (n === 900) { Render.setGfx(gfx === '3d' ? 'hd' : '3d'); }
      if (n === 1000) { Render.setGfx(gfx); } }
    return { state: Game.state, n, bad, z: Math.round(Game.player.z), crashes: Game.stats.crashes, tricks: Game.stats.tricks };
  }, [city, mode, gfx]);
  await p.waitForTimeout(50);
  if (r.bad || r.n < 100) errs.push(`[${phase}] ${JSON.stringify(r)}`);
  await ev(() => { window.AUTOPILOT = false; UI.quit ? UI.quit() : (Game.state = 'menu'); });
}
// 3. resize mid-race and a phone layout
phase = 'resize';
await ev(() => { S.sel.city = 'warsaw'; S.sel.mode = 'race'; Render.setGfx('3d'); UI.go(); Game.countdown = 0.62; });
for (const [w, h] of [[844, 390], [390, 844], [1920, 1080], [1280, 720]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(400); await ev(() => { for (let i = 0; i < 30; i++) Game.update(1 / 60); Render.frame(1 / 30); }); }
await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(500); await p.screenshot({ path: (process.env.OUT || '/tmp') + '/smoke-phone.png' });
await p.setViewportSize({ width: 1280, height: 720 });
// 4. a long attract run in 3D, heap and scene size before/after
phase = 'attract';
await ev(() => { UI.quit ? UI.quit() : 0; Game.state = 'menu'; UI.main(); });
const m0 = await ev(() => ({ heap: performance.memory ? performance.memory.usedJSHeapSize >> 20 : 0, objs: R3.scene ? R3.scene.children.length : 0, geo: R3.renderer ? R3.renderer.info.memory.geometries : 0, tex: R3.renderer ? R3.renderer.info.memory.textures : 0 }));
for (let k = 0; k < 3; k++) await ev(() => { for (let i = 0; i < 60 * 30; i++) { Game.update(1 / 60); if (i % 10 === 0) Render.frame(1 / 6); } });
const m1 = await ev(() => ({ heap: performance.memory ? performance.memory.usedJSHeapSize >> 20 : 0, objs: R3.scene ? R3.scene.children.length : 0, geo: R3.renderer ? R3.renderer.info.memory.geometries : 0, tex: R3.renderer ? R3.renderer.info.memory.textures : 0 }));
console.log('attract before', JSON.stringify(m0), 'after', JSON.stringify(m1));
const uniq = [...new Set(errs)]; console.log('ISSUES', uniq.length); uniq.slice(0, 60).forEach(e => console.log(' ', e));
await b.close();
