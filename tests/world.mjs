// World Tour browser test: every track is raced to the finish by bots (3D and HD views), with checks for
// errors, finite physics, race length (2–4 minutes of game time), power-ups, decks, crossings, and saved results.
//   CHROME=/path/to/chromium node tests/world.mjs [port] [tracks, e.g. neon,lagos] [--out=evidence/world]
import fs from 'fs'; import { chromium } from 'playwright';
const PORT = process.argv[2] || '8793', ONLY = (process.argv[3] && !process.argv[3].startsWith('--')) ? process.argv[3].split(',') : null;
const OUT = (process.argv.find(a => a.startsWith('--out=')) || '--out=evidence/world').slice(6); fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [];
p.on('pageerror', e => errs.push(`PAGEERROR ${e.message} @ ${(e.stack || '').split('\n')[1] || ''}`));
p.on('console', m => { const t = m.text(); if (m.type() === 'error' && !/Failed to load resource|GL Driver|GPU stall|fonts|swiftshader/i.test(t)) errs.push(`console ${t.slice(0, 200)}`); });
await p.route(/fonts\.googleapis|fonts\.gstatic/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => typeof Game !== 'undefined' && Game.T && R3.models, null, { timeout: 120000 });
const tracks = ONLY || await p.evaluate(() => JT.ORDER);
let fails = 0; const rows = [];
for (const [i, k] of tracks.entries()) {
  const gfx = i % 3 === 2 ? 'hd' : '3d';
  const r = await p.evaluate(([k, gfx]) => {
    S.opt.music = 0; S.opt.sfx = 0; if (Render.gfx !== gfx) Render.setGfx(gfx);
    for (const x of JT.ORDER) S.world[x] = S.world[x] || { medal: 1, best: 0, plays: 0, wins: 0, score: 0 };   // open every track
    UI.open('world'); S.sel.world = k; UI.world(); document.getElementById('wGo').click();
    window.AUTOPILOT = true; Game.player.brain = makeBrain(Game.player, S.sel.diff, 3); Game.countdown = 0.62;
    const seen = { item: 0, power: 0, deck: 0, crossActive: 0, bad: '' }; const orig = Game.onEvent.bind(Game);
    Game.onEvent = (s, e) => { if (e.type === 'item') seen.item++; if (e.type === 'power') seen.power++; return orig(s, e); };
    let n = 0;
    while (Game.state !== 'results' && n < 60 * 330) { Game.update(1 / 60); n++; if (n % 30 === 0) Render.frame(1 / 2);
      for (const s of Game.all) { if (!isFinite(s.z) || !isFinite(s.x) || !isFinite(s.y) || !isFinite(s.speed)) seen.bad = `NaN ${s.char} @${n}`; if (s.onGround && s.y > 300) seen.deck++; }
      if (n % 30 === 0 && Game.T.crossings.some(c => crossingAt(c, Game.time).active)) seen.crossActive++; }
    Game.onEvent = orig;
    const rec = S.world[k], saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return { state: Game.state, time: Game.player.finishTime, place: Game.player.place, rec, savedHas: !!(saved.world && saved.world[k] && saved.world[k].plays), resultsShown: !!document.querySelector('#screens .wres'), ...seen };
  }, [k, gfx]);
  await p.waitForTimeout(400); try { await p.screenshot({ path: `${OUT}/${k}-results.jpg`, type: 'jpeg', quality: 70, timeout: 90000 }); } catch (e) { console.log('screenshot skipped', k); }
  const problems = [];
  if (r.state !== 'results') problems.push('race did not finish');
  if (!(r.time >= 100 && r.time <= 240)) problems.push(`race time ${r.time}`);
  if (r.bad) problems.push(r.bad);
  if (!r.item || !r.power) problems.push('no power-ups collected/used');
  if (!r.crossActive) problems.push('no crossing ever active');
  if (!r.deck) problems.push('nobody rode a deck');
  if (!r.resultsShown) problems.push('World Tour result line missing');
  if (!r.savedHas || !(r.rec.plays >= 1) || !(r.rec.best > 0)) problems.push('result not saved');
  rows.push(`${k.padEnd(9)} ${gfx}  ${r.time ? r.time.toFixed(1) : '-'} s  place ${r.place}  items ${r.item}/${r.power}  deck frames ${r.deck}  ${problems.length ? 'FAIL ' + problems.join('; ') : 'ok'}`);
  if (problems.length) fails++;
}
console.log(rows.join('\n'));
if (errs.length) { console.log('ERRORS\n' + errs.slice(0, 20).join('\n')); fails++; }
console.log(fails ? `world: ${fails} failing` : `world: all ${tracks.length} tracks pass`);
await b.close(); process.exit(fails ? 1 : 0);
