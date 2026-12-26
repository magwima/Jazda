import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({viewport:{width:960,height:540}}); await ctx.route(/fonts\.googleapis|fonts\.gstatic/, r=>r.fulfill({status:200,contentType:'text/css',body:''}));
const p = await ctx.newPage(); await p.goto('http://localhost:8793/'); await p.waitForFunction(() => Game.T && R3.models, null, { timeout: 90000 });
for (let k = 0; k < 6; k++) {
  console.log(k, await p.evaluate((k) => { S.opt.music = 0; S.opt.sfx = 0; S.sel.city = ['warsaw','rzeszow','gdansk','wroclaw'][k % 4]; S.sel.mode = 'race'; UI.go(); Game.countdown = 0.62;
    for (let i = 0; i < 60 * 20; i++) { Game.update(1 / 60); if (i % 5 === 0) Render.frame(1 / 12); }
    const info = R3.renderer.info.memory; let mats = new Set(), texs = new Set(); R3.scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { mats.add(m); for (const k in m) if (m[k] && m[k].isTexture) texs.add(m[k]); }); });
    const r = { geo: info.geometries, tex: info.textures, sceneMats: mats.size, sceneTex: texs.size, children: R3.scene.children.length, live: R3.live ? R3.live.size : 0, heap: performance.memory.usedJSHeapSize >> 20 };
    Game.state = 'menu'; UI.main(); return JSON.stringify(r); }, k));
}
await b.close();
