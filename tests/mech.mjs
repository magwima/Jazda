import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const p = await (await b.newContext()).newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8793/'); await p.waitForFunction(()=>Game.T, null, {timeout:60000});
console.log(await p.evaluate(() => {
  const out = {}, T = buildTrack('warsaw', 'easy', 'score');
  const mk = () => { const s = new Skater('stary', S.outfits.stary, true, 1, 8 * SEG, 'easy'); s.speed = 0; return s; };
  const run = (s, frames, f) => { for (let i = 0; i < frames; i++) { const inp = blankInput(); f && f(i, inp, s); s.maxSpeed = 0; s.speed = 0; s.update(1 / 60, inp, T); } };
  // airtime of a plain ollie
  let s = mk(), air = 0; run(s, 200, (i, inp, s) => { if (i === 0) inp.jump = true; if (s.state === 'air') air++; }); out.ollieFrames = air;
  // 1. jump pressed 0.1 s before landing -> jumps again on touchdown
  s = mk(); let land = 0, jumps = 0; run(s, 200, (i, inp, s) => { if (i === 0) inp.jump = true; if (i === air - 6) inp.jump = true; }); s.events.forEach(e => { if (e.type === 'jump') jumps++; if (e.type === 'land') land++; }); out.buffered = { jumps, land, state: s.state };
  // same press 0.3 s early -> ignored
  s = mk(); jumps = 0; run(s, 200, (i, inp, s) => { if (i === 0) inp.jump = true; if (i === air - 18) inp.jump = true; }); s.events.forEach(e => { if (e.type === 'jump') jumps++; }); out.tooEarly = jumps;
  // 2. flip started late: nearly round at touchdown -> sketchy save, too late -> crash
  const flipAt = (fr) => { const s = mk(); run(s, 200, (i, inp) => { if (i === 0) inp.jump = true; if (i === fr) inp.flip = true; }); const ev = s.events.map(e => e.type + (e.sketchy ? '(sketchy)' : '') + (e.name ? ':' + e.name : '')).join(' '); return ev; };
  const fd = Math.round(FLIPS.kick.t * 60);
  out.flipEarly = flipAt(5); out.flipLateCatch = flipAt(air - fd - 4); out.flipSketchy = flipAt(air - Math.round(fd * 0.85)); out.flipTooLate = flipAt(air - Math.round(fd * 0.5));
  out.flipDurFrames = fd;
  return JSON.stringify(out, null, 1);
}));
console.log(errs.slice(0,3).join(' | ')); await b.close();
