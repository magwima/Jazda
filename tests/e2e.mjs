// Browser end-to-end scenarios A–I from the production brief (section 12). Records Pass/Fail per scenario.
// Usage: serve the repo on PORT (python3 -m http.server 8793) and, for scenario I, its parent folder on PORT+2 with the repo reachable as /Jazda/.
//   CHROME=/path/to/chromium node tests/e2e.mjs [port] [scenarios, e.g. ABC] [--out=evidence/e2e]
import fs from 'fs'; import { chromium } from 'playwright';
const args = process.argv.slice(2), PORT = /^\d+$/.test(args[0] || '') ? args.shift() : '8793';
const only = (args.find(a => /^[A-I]+$/.test(a)) || 'ABCDEFGHI').split('');
const OUT = (args.find(a => a.startsWith('--out=')) || '--out=evidence/e2e').slice(6); fs.mkdirSync(OUT, { recursive: true });
const URL0 = `http://localhost:${PORT}/`;
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const IGNORE = /Failed to load resource|GL Driver|GPU stall|Autofocus|fonts|ReadPixels|swiftshader|WebGL: INVALID_ENUM/i;
async function page(opts = {}) {
  const ctx = await b.newContext({ viewport: opts.viewport || { width: 1280, height: 720 }, hasTouch: !!opts.touch, isMobile: !!opts.mobile });
  await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  if (opts.block) await ctx.route(opts.block, r => r.fulfill({ status: 404, body: '' }));
  const p = await ctx.newPage(); p.errs = []; p.bad = [];
  p.on('pageerror', e => p.errs.push('PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !IGNORE.test(m.text())) p.errs.push(m.text().slice(0, 200)); });
  p.on('response', r => { if (r.status() >= 400 && !/fonts|favicon/.test(r.url()) && !(opts.block && opts.block.test(r.url()))) p.bad.push(r.status() + ' ' + r.url()); });
  if (opts.init) await p.addInitScript(opts.init);
  return { ctx, p };
}
const ready = p => p.waitForFunction(() => typeof Game !== 'undefined' && Game.T && (R3.models || R3.modelsMissing || R3.state === 'failed' || Render.gfx !== '3d'), null, { timeout: 120000 });
const auto = (p, max = 240) => p.evaluate(max => { window.AUTOPILOT = true; if (!Game.player.brain) Game.player.brain = makeBrain(Game.player, 'expert', 3); Game.countdown = Math.min(Game.countdown, 0.62); let n = 0; while (Game.state !== 'results' && n++ < 60 * max) Game.update(1 / 60); window.AUTOPILOT = false; return Game.state; }, max);
async function scenario(id, name, fn) {
  if (!only.includes(id)) return;
  const t0 = Date.now(); let ok = false, notes = [];
  try { const r = await fn(notes); ok = r !== false; } catch (e) { notes.push('EXCEPTION ' + e.message.split('\n')[0]); }
  results.push({ id, name, result: ok ? 'Pass' : 'Fail', secs: Math.round((Date.now() - t0) / 1000), notes });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${name} (${Math.round((Date.now() - t0) / 1000)} s)${notes.length ? '\n   ' + notes.join('\n   ') : ''}`);
}
const check = (notes, cond, msg) => { if (!cond) notes.push('✗ ' + msg); return !!cond; };

/* A. Fresh profile → title → tutorial → mission complete → rewards → chapter flow → reload → progress preserved */
await scenario('A', 'Fresh profile: intro, tutorial mission, rewards, reload keeps progress', async notes => {
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p); let ok = true;
  ok &= check(notes, await p.evaluate(() => S.v === 2 && !S.campaign.introSeen), 'fresh v2 save');
  await p.click('#mCont'); ok &= check(notes, await p.evaluate(() => UI.cur === 'story'), 'intro scene opens');
  for (let i = 0; i < 5; i++) await p.click('#stNext');
  ok &= check(notes, await p.evaluate(() => UI.cur === 'briefing' && UI.briefId === 'C1-01'), 'tutorial briefing after intro');
  await p.screenshot({ path: `${OUT}/A-briefing.jpg`, quality: 80 });
  await p.click('#bGo'); ok &= check(notes, await p.evaluate(() => UI.cur === 'story'), 'mission scene before start');
  await p.click('#stSkip'); ok &= check(notes, await p.evaluate(() => Game.state === 'countdown' && Game.mdef && Game.mdef.id === 'C1-01'), 'mission starts after Skip');
  await p.keyboard.press('Space');
  ok &= check(notes, (await auto(p)) === 'results', 'mission reaches results');
  await p.waitForSelector('#scr-results'); await p.screenshot({ path: `${OUT}/A-results.jpg`, quality: 80 });
  const st = await p.evaluate(() => ({ done: S.campaign.done['C1-01'], rep: S.campaign.rep, sp: S.sp, next: JazdaCampaign.Progress.unlocked(S, 'C1-02'), txt: document.querySelector('#scr-results .place').textContent }));
  ok &= check(notes, st.done && st.done.medal >= 1 && st.rep >= 10 && st.sp >= 1 && st.next, `rewards + unlock (${JSON.stringify(st)})`);
  await p.click('#rNext'); ok &= check(notes, await p.evaluate(() => UI.cur === 'story'), 'outro scene');
  await p.click('#stSkip'); ok &= check(notes, await p.evaluate(() => UI.cur === 'briefing' && UI.briefId === 'C1-02'), 'next mission briefing');
  // retrying does not award twice
  const rep1 = st.rep; await p.evaluate(() => { Game.start({ mission: JazdaCampaign.Progress.byId('C1-01'), char: 'stary' }); }); await auto(p);
  ok &= check(notes, await p.evaluate(r => S.campaign.rep === r, rep1), 'replay gives no duplicate reputation');
  await p.waitForTimeout(500); await p.reload(); await ready(p);
  const after = await p.evaluate(() => ({ medal: (S.campaign.done['C1-01'] || {}).medal, rep: S.campaign.rep, intro: S.campaign.introSeen, cont: document.getElementById('mCont').textContent }));
  ok &= check(notes, after.medal >= 1 && after.rep === rep1 && after.intro && /C1-02/.test(after.cont), `progress after reload (${JSON.stringify(after)})`);
  ok &= check(notes, !p.errs.length && !p.bad.length, 'no console errors / bad responses: ' + [...p.errs, ...p.bad].slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* B. Returning legacy profile → migration → records/unlocks remain → original quick race and score run */
await scenario('B', 'Legacy v1 save migrates; quick race and score run work', async notes => {
  const v1 = fs.readFileSync(new URL('./fixtures/save-v1.json', import.meta.url), 'utf8');
  const { ctx, p } = await page({ init: `if (!sessionStorage.getItem('seeded')) { localStorage.setItem('polish-streets-save', ${JSON.stringify(v1)}); sessionStorage.setItem('seeded', '1'); }` });
  await p.goto(URL0); await ready(p); let ok = true;
  const m = await p.evaluate(() => ({ v: S.v, xp: S.xp, stars: S.stars['warsaw-easy'], col: S.collect.warsaw.filter(Boolean).length, wins: S.wins, board: S.outfits.kuba.board, grind: S.skills.grind, best: S.best['warsaw-easy-race'], backup: !!localStorage.getItem('polish-streets-save-backup-v1'), gfx: S.opt.gfx, city: S.sel.city }));
  ok &= check(notes, m.v === 2 && m.xp === 5200 && m.stars === 3 && m.col === 2 && m.wins === 4 && m.board === 'wisla' && m.grind === 1 && m.best === 14200 && m.backup && m.gfx === 'hd', `migration kept data (${JSON.stringify(m)})`);
  await p.click('#mQuick'); await p.click('#startBtn'); ok &= check(notes, await p.evaluate(() => Game.state === 'countdown' && Game.mode === 'race' && Game.rivals.length === 3 && !Game.mission), 'quick race starts with 3 rivals');
  ok &= check(notes, (await auto(p)) === 'results', 'quick race finishes'); await p.screenshot({ path: `${OUT}/B-race-results.jpg`, quality: 80 });
  await p.click('#rMenu'); await p.click('#mScore'); await p.click('#startBtn');
  ok &= check(notes, await p.evaluate(() => Game.mode === 'score' && Game.scoreDur === 90), 'score run starts (90 s)');
  ok &= check(notes, (await auto(p, 120)) === 'results', 'score run finishes');
  ok &= check(notes, await p.evaluate(() => S.races >= 13), 'races counted');
  ok &= check(notes, !p.errs.length && !p.bad.length, 'no errors: ' + [...p.errs, ...p.bad].slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* C. Each skater: select, equip board, start, steer, jump, trick, crash/recover, pause/resume, finish, retry */
await scenario('C', 'Every skater: controls, crash and recovery, pause, finish, retry', async notes => {
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p); let ok = true;
  for (const ch of ['stary', 'stara', 'kuba', 'ola']) {
    await p.evaluate(() => { UI.stack = []; UI.main(); }); await p.click('[data-go="chars"]'); await p.click(`[data-ch="${ch}"]`);
    await p.evaluate(() => { UI.stack = ['main']; UI.custom(); }); await p.click('[data-item="tatry"]').catch(() => {});   // locked boards show a toast instead
    await p.evaluate(ch => { S.outfits[ch].board = 'starter'; S.sel.mode = 'race'; S.sel.city = 'warsaw'; UI.go(); }, ch);
    await p.evaluate(() => { for (let i = 0; i < 60 * 4; i++) Game.update(1 / 60); });
    const lane0 = await p.evaluate(() => Game.player.lane); await p.keyboard.press('ArrowLeft'); await p.evaluate(() => { for (let i = 0; i < 20; i++) Game.update(1 / 60); });
    const lane1 = await p.evaluate(() => Game.player.lane);
    await p.keyboard.press('Space'); await p.evaluate(() => { for (let i = 0; i < 6; i++) Game.update(1 / 60); }); const air = await p.evaluate(() => Game.player.state === 'air');
    await p.keyboard.press('KeyK'); await p.evaluate(() => { for (let i = 0; i < 4; i++) Game.update(1 / 60); }); const trick = await p.evaluate(() => Game.player.combo.names.length > 0 || Game.stats.tricks > 0);
    await p.evaluate(() => { for (let i = 0; i < 90; i++) Game.update(1 / 60); const pl = Game.player; pl.invuln = 0; pl.crash('test'); });
    const bail = await p.evaluate(() => Game.player.state === 'bail'); await p.evaluate(() => { for (let i = 0; i < 90; i++) Game.update(1 / 60); });
    const rec = await p.evaluate(() => Game.player.state !== 'bail' && Game.player.invuln > 0);
    await p.keyboard.press('Escape'); const paused = await p.evaluate(() => Game.state === 'pause'); const t0 = await p.evaluate(() => { const t = Game.time; for (let i = 0; i < 60; i++) Game.update(1 / 60); return Game.time - t; });
    await p.click('#pRes'); const resumed = await p.evaluate(() => Game.state === 'play');
    const fin = (await auto(p)) === 'results'; await p.click('#rAgain'); const retry = await p.evaluate(ch => Game.state === 'countdown' && Game.player.char === ch, ch);
    const row = { ch, lane: lane1 === lane0 - 1 || lane0 === 0, air, trick, bail, rec, paused: paused && t0 === 0, resumed, fin, retry };
    ok &= check(notes, Object.values(row).every(v => v === true || typeof v === 'string'), JSON.stringify(row));
    await p.evaluate(() => UI.quit());
  }
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* D. Every campaign mission: start, events available, complete/fail, reward idempotency (deterministic) — the full bot run is tests/missions.mjs */
await scenario('D', 'All missions: start, markers present, fail path, reward once', async notes => {
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p); let ok = true;
  const r = await p.evaluate(() => {
    const out = []; UI.missionResults = () => {};
    for (const md of JazdaCampaign.MISSIONS) {
      Game.start({ mission: md, char: md.spotlight || 'stary' }); const T = Game.T, t = md.track;
      const posters = T.segs.reduce((a, s) => a + s.items.filter(i => i.type === 'poster').length, 0), finds = T.segs.reduce((a, s) => a + s.items.filter(i => i.type === 'find').length, 0);
      const miss = [];
      if (t.gates && T.gates.length !== t.gates.n) miss.push('gates ' + T.gates.length);
      if (t.posters && posters !== t.posters.n) miss.push('posters ' + posters);
      if (t.finds && finds !== t.finds.n) miss.push('finds ' + finds);
      if ((t.stages || []).length !== T.stageGates.length) miss.push('stage arches');
      if (t.mode === 'race' && T.finish !== t.len) miss.push('finish');
      if (Game.rivals.length !== (t.mode === 'race' ? t.rivals || 0 : 0)) miss.push('rivals ' + Game.rivals.length);
      // fail path: force crashes past any limit, or let a timed run expire
      Game.countdown = 0.62; for (let i = 0; i < 60; i++) Game.update(1 / 60);
      for (let k = 0; k < 9 && Game.mission.state === 'running'; k++) Game.mission.event({ type: 'crash' });
      const lim = md.objectives.some(o => o.type === 'crashes');
      if (lim && Game.mission.state !== 'failed') miss.push('crash limit did not fail');
      out.push(md.id + (miss.length ? ' ✗ ' + miss.join(', ') : ' ✓'));
    }
    // reward idempotency on a real save copy
    const keep = JSON.stringify(S); const md = JazdaCampaign.Progress.byId('C2-01'); const sum = { success: true, medal: 3, stats: { score: 1 } };
    const a = JazdaCampaign.Progress.apply(S, md, sum, 'kuba'), b2 = JazdaCampaign.Progress.apply(S, md, sum, 'kuba'); const once = a.rep === 20 && b2.rep === 0 && a.sp === 2 && b2.sp === 0;
    S = JSON.parse(keep); return { out, once };
  });
  ok &= check(notes, r.out.every(x => x.endsWith('✓')), r.out.filter(x => !x.endsWith('✓')).join('; ') || 'all markers');
  ok &= check(notes, r.once, 'rewards granted once');
  notes.push(`${r.out.length} missions checked; full bot completion: see tests/missions.mjs`);
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* E. Every city/track in legacy modes, every city has a local challenge, weather/time variants */
await scenario('E', 'Every city in Quick Race and Score Run; weather and time variants', async notes => {
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p); let ok = true;
  const cities = await p.evaluate(() => CITY_KEYS);
  for (const city of cities) for (const [mode, tod, wx] of [['race', 'night', 'rain'], ['score', 'day', 'snow']]) {
    const r = await p.evaluate(([city, mode, tod, wx]) => { S.stars['warsaw-expert'] = 9; S.sel.city = city; S.sel.mode = mode; S.sel.tod = tod; S.sel.weather = wx; UI.go(); Game.countdown = 0.62;
      for (let i = 0; i < 60 * 6; i++) Game.update(1 / 60); Render.frame(1 / 60); return { ok: Game.state === 'play' && Game.city === city && Game.weather === wx && Game.T.segs.length > 1000, local: JazdaCampaign.MISSIONS.some(m => m.kind === 'local' && m.city === city) }; }, [city, mode, tod, wx]);
    ok &= check(notes, r.ok && r.local, `${city} ${mode} ${tod} ${wx}`);
    if (mode === 'race') await p.screenshot({ path: `${OUT}/E-${city}.jpg`, quality: 75 });
  }
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* F. Touch/mobile widths, keyboard menus, tab visibility, resize, audio unlock */
await scenario('F', 'Mobile widths, touch, keyboard menus, tab blur pause, resize', async notes => {
  let ok = true;
  for (const vp of [{ width: 360, height: 640 }, { width: 844, height: 390 }, { width: 1920, height: 1080 }]) {
    const { ctx, p } = await page({ viewport: vp, touch: vp.width < 900, mobile: vp.width < 900 }); await p.goto(URL0); await ready(p);
    for (const scr of ['main', 'campaign', 'journal', 'skills', 'chars', 'custom', 'options', 'world']) {
      const over = await p.evaluate(s => { UI.stack = ['main']; if (s === 'campaign') UI.mapCity = 'warsaw'; UI[s](); const el = document.querySelector('#screens .screen'); const wide = [...el.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 2 && getComputedStyle(e).position !== 'fixed'; }).length; return { wide, sw: el.scrollWidth > el.clientWidth + 8 && getComputedStyle(el).overflowX !== 'hidden' }; }, scr);
      ok &= check(notes, !over.sw && over.wide === 0, `${vp.width}×${vp.height} ${scr}: ${over.wide} elements past the right edge`);
    }
    await p.evaluate(() => UI.briefing('C1-01')); await p.screenshot({ path: `${OUT}/F-briefing-${vp.width}.jpg`, quality: 75 });
    if (vp.width < 900) { await p.tap('#bGo').catch(() => p.click('#bGo')); ok &= check(notes, await p.evaluate(() => Input.touch === true || matchMedia('(pointer:coarse)').matches), 'touch detected'); }
    await ctx.close();
  }
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p);
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); const foc = await p.evaluate(() => document.activeElement && document.activeElement.id);
  ok &= check(notes, foc === 'mQuick', `arrow keys move menu focus (focused ${foc})`);
  await p.keyboard.press('Enter'); ok &= check(notes, await p.evaluate(() => UI.cur === 'ready'), 'Enter opens Quick Race setup');
  await p.keyboard.press('Space'); await p.waitForTimeout(100); ok &= check(notes, await p.evaluate(() => Game.state === 'countdown' || Game.state === 'play'), 'Space starts');
  await p.evaluate(() => { for (let i = 0; i < 300; i++) Game.update(1 / 60); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); });
  ok &= check(notes, await p.evaluate(() => Game.state === 'pause'), 'tab hidden pauses');
  await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' }); UI.resume(); });
  for (const vp of [{ width: 800, height: 600 }, { width: 1280, height: 720 }]) { await p.setViewportSize(vp); await p.waitForTimeout(200); }
  await p.evaluate(() => { for (let i = 0; i < 120; i++) { Game.update(1 / 60); Render.frame(1 / 60); } });
  ok &= check(notes, await p.evaluate(() => Audio2.ok || !!Audio2.ctx), 'audio unlocked after a key press');
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  notes.push('Screen readers and real phones/controllers were not available: not tested.');
  await ctx.close(); return !!ok;
});

/* G. 3D plus forced HD fallback; missing 3D assets handled */
await scenario('G', '3D renderer, forced HD, missing models fall back to HD', async notes => {
  let ok = true;
  { const { ctx, p } = await page(); await p.goto(URL0); await ready(p);
    const r = await p.evaluate(() => { S.sel.mode = 'race'; UI.go(); Game.countdown = 0.62; for (let i = 0; i < 300; i++) Game.update(1 / 60); Render.frame(1 / 60); return { gfx: Render.gfx, models: !!R3.models }; });
    ok &= check(notes, r.gfx === '3d' && r.models, `3D with models (${JSON.stringify(r)})`);
    const px = async () => p.evaluate(() => { const c = document.createElement('canvas'), cv = R3.active ? R3.renderer.domElement : Render.cv; c.width = 64; c.height = 36; const x = c.getContext('2d'); if (R3.active) R3.renderer.render(R3.scene, R3.camera); x.drawImage(cv, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data; let mn = 255, mx = 0; for (let i = 0; i < d.length; i += 4) { const v = d[i] + d[i + 1] + d[i + 2]; mn = Math.min(mn, v); mx = Math.max(mx, v); } return mx - mn; });
    ok &= check(notes, (await px()) > 60, '3D frame is not blank');
    await p.evaluate(() => { S.opt.gfx = 'hd'; S.opt.gfxChosen = true; applyOptions(); for (let i = 0; i < 60; i++) { Game.update(1 / 60); Render.frame(1 / 60); } });
    ok &= check(notes, (await p.evaluate(() => Render.gfx)) === 'hd' && (await px()) > 60, 'switch to HD renders');
    await p.evaluate(() => { S.opt.gfx = '3d'; applyOptions(); for (let i = 0; i < 60; i++) { Game.update(1 / 60); Render.frame(1 / 60); } });
    ok &= check(notes, (await p.evaluate(() => Render.gfx)) === '3d', 'switch back to 3D');
    ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | ')); await ctx.close(); }
  { const { ctx, p } = await page({ block: /assets\/models\// }); await p.goto(URL0); await ready(p); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { UI.go(); for (let i = 0; i < 200; i++) { Game.update(1 / 60); Render.frame(1 / 60); } return { missing: !!R3.modelsMissing, gfx: Render.gfx }; });
    ok &= check(notes, r.missing && r.gfx === 'hd', `missing GLBs → HD (${JSON.stringify(r)})`); await p.screenshot({ path: `${OUT}/G-fallback.jpg`, quality: 75 });
    ok &= check(notes, !p.errs.filter(e => !/404|models/.test(e)).length, 'no unexpected errors: ' + p.errs.slice(0, 3).join(' | ')); await ctx.close(); }
  notes.push('WebGL context loss and a real GPU were not tested here (headless SwiftShader).');
  return !!ok;
});

/* H. Long run: repeated city/mission/renderer transitions, 15+ minutes of simulated play */
await scenario('H', 'Long run: 15+ min simulated play across cities, missions and renderers', async notes => {
  const { ctx, p } = await page(); await p.goto(URL0); await ready(p); let ok = true;
  const r = await p.evaluate(async () => {
    UI.missionResults = () => {}; UI.results = () => {}; const ms = JazdaCampaign.MISSIONS, samples = []; let simT = 0, k = 0;
    while (simT < 15.5 * 60) {
      const md = ms[k % ms.length], gfx = k % 3 === 2 ? 'hd' : '3d'; if (Render.gfx !== gfx) Render.setGfx(gfx);
      if (k % 4 === 3) { S.sel.city = CITY_KEYS[k % CITY_KEYS.length]; S.stars['warsaw-expert'] = 9; S.sel.mode = 'race'; UI.go(); } else Game.start({ mission: md, char: 'kuba' });
      window.AUTOPILOT = true; Game.player.brain = makeBrain(Game.player, 'expert', 3); Game.countdown = 0.62;
      for (let i = 0; i < 60 * 60 && Game.state !== 'results'; i++) { Game.update(1 / 60); if (i % 20 === 0) Render.frame(1 / 60); simT += 1 / 60; }
      window.AUTOPILOT = false; Game.state = 'menu';
      const info = R3.renderer ? R3.renderer.info.memory : {}; samples.push({ k, tex: info.textures, geo: info.geometries, heap: performance.memory ? performance.memory.usedJSHeapSize >> 20 : 0 }); k++;
      await new Promise(r => setTimeout(r, 0));
    }
    return { runs: k, simMin: +(simT / 60).toFixed(1), first: samples.slice(2, 5), last: samples.slice(-3) };
  });
  notes.push(`${r.runs} runs, ${r.simMin} simulated minutes; memory early ${JSON.stringify(r.first)} late ${JSON.stringify(r.last)}`);
  const texGrow = r.last[2].tex - Math.max(...r.first.map(s => s.tex)), heapGrow = r.last[2].heap - Math.max(...r.first.map(s => s.heap));
  ok &= check(notes, texGrow < 60 && heapGrow < 120, `bounded memory (textures +${texGrow}, heap +${heapGrow} MB)`);
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  await ctx.close(); return !!ok;
});

/* I. Release preview: clean storage, served under /Jazda/, no 404s, reload and direct landing work */
await scenario('I', 'Served under /Jazda/: relative paths, no 404, reload works', async notes => {
  const port2 = +PORT + 2, base = `http://localhost:${port2}/Jazda/`; let ok = true;
  const { ctx, p } = await page(); const reqs = []; p.on('request', r => reqs.push(r.url()));
  const resp = await p.goto(base).catch(e => null); if (!resp) { notes.push(`nothing served at ${base} (start a server in the parent folder)`); await ctx.close(); return false; }
  await ready(p); await p.waitForTimeout(1500);
  const ext = reqs.filter(u => !u.startsWith(`http://localhost:${port2}/Jazda/`) && !/fonts\.(googleapis|gstatic)/.test(u));
  ok &= check(notes, !p.bad.length, 'no 4xx/5xx: ' + p.bad.slice(0, 4).join(' | '));
  ok &= check(notes, !ext.length, 'no requests outside /Jazda/ except fonts: ' + ext.slice(0, 3).join(' | '));
  ok &= check(notes, await p.evaluate(() => R3.models && !R3.modelsMissing && Object.keys(Assets.chars).length === 4), 'models and sprite sheets load under the subpath');
  await p.reload(); await ready(p); ok &= check(notes, await p.evaluate(() => UI.cur === 'main'), 'reload lands on the main menu');
  ok &= check(notes, !p.errs.length, 'no errors: ' + p.errs.slice(0, 3).join(' | '));
  notes.push(`${reqs.length} requests`); await ctx.close(); return !!ok;
});

fs.writeFileSync(`${OUT}/e2e-results.json`, JSON.stringify(results, null, 1));
console.log(`\n${results.filter(r => r.result === 'Pass').length}/${results.length} scenarios passed`);
await b.close(); process.exit(results.every(r => r.result === 'Pass') ? 0 : 1);
