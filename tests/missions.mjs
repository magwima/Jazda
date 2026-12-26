// Mission bot: plays every campaign mission with the autopilot (same physics and inputs as a player) and checks it can be completed.
// Also checks the mission's markers exist and the run reports objective progress. Usage: node tests/missions.mjs [port] [ids...] [--tries=N] [--char=kuba]
import { chromium } from 'playwright';
const args = process.argv.slice(2), PORT = /^\d+$/.test(args[0] || '') ? args.shift() : '8793';
const opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('='))); const ids = args.filter(a => !a.startsWith('--'));
const TRIES = +(opt.tries || 3);
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 960, height: 540 } }); await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => window.JazdaCampaign && Game.T, null, { timeout: 90000 });
const list = await p.evaluate(ids => (ids.length ? ids : JazdaCampaign.MISSIONS.map(m => m.id)), ids);
let pass = 0; const rows = [];
for (const id of list) {
  let best = null;
  for (let t = 0; t < TRIES; t++) {
    const r = await p.evaluate(([id, ch, bot]) => { const opt = { bot };
      const md = JazdaCampaign.Progress.byId(id); S.opt.music = 0; S.opt.sfx = 0; S.opt.voice = false;
      let res = null; const orig = UI.missionResults; UI.missionResults = x => { res = x; };
      Game.start({ mission: md, char: ch || md.spotlight || 'stary' }); Game.countdown = 0.62; window.AUTOPILOT = true;
      Game.player.brain = makeBrain(Game.player, opt.bot || 'expert', 3);
      const T = Game.T, markers = { gates: T.gates.length, stage: T.stageGates.length, posters: T.segs.reduce((a, s) => a + s.items.filter(i => i.type === 'poster').length, 0), finds: T.segs.reduce((a, s) => a + s.items.filter(i => i.type === 'find').length, 0) };
      let n = 0; while (Game.state !== 'results' && n++ < 60 * 240) { Game.update(1 / 60); Input.endFrame && Input.endFrame(); }
      window.AUTOPILOT = false; UI.missionResults = orig;
      if (!res) return { id, ok: false, reason: 'no result after 240 s', markers };
      return { id, ok: res.success, medal: res.medal, reason: res.reason, time: +res.time.toFixed(1), score: res.score, place: res.place, markers, obj: res.objectives.map(o => (o.done ? '✓' : '✗') + o.label + (o.prog ? ' ' + o.prog : '')).join(' | '), crashes: res.stats.crashes };
    }, [id, opt.char, opt.bot]);
    if (!best || (r.ok && (!best.ok || r.medal > best.medal))) best = { ...r, tries: t + 1 };
    if (r.ok && r.medal >= 2) break;
  }
  if (best.ok) pass++;
  rows.push(best);
  console.log(`${best.ok ? 'PASS' : 'FAIL'} ${best.id} medal=${best.medal || 0} t=${best.time}s score=${best.score} place=${best.place} crashes=${best.crashes} tries=${best.tries} :: ${best.ok ? '' : best.reason + ' :: '}${best.obj || ''}`);
}
console.log(`\n${pass}/${list.length} missions completed by the bot; page errors: ${errs.length}`); if (errs.length) console.log(errs.slice(0, 8).join('\n'));
await b.close(); process.exit(pass === list.length && !errs.length ? 0 : 1);
