// Renders the four GLB skaters into 2D sprite sheets for the HD/Pixel views and the menu portraits.
// Usage: serve the game folder (python3 -m http.server 8793), then `node tools/render-sprites.mjs [all|stary,ola]`.
// Writes <char>_back.png and <char>_front.png in the current folder; convert to WebP and copy to assets/chars/.
// Needs Playwright (npm i playwright). Set CHROME to use a specific Chromium build.
import fs from 'fs'; import { chromium } from 'playwright';
const ONLY = process.argv[2] || 'all', PREVIEW = process.argv[3] === 'preview';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({viewport:{width:960,height:540}})).newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
p.on('console', m => { if (m.type()==='error') errs.push(m.text().slice(0,200)); });
await p.goto(process.env.URL || 'http://localhost:8793/'); await p.waitForFunction(()=>R3.models && R3.SU, null, {timeout:90000});
const chars = ONLY === 'all' ? ['stary','stara','kuba','ola'] : ONLY.split(',');
for (const ch of chars) {
  const out = await p.evaluate(async ([ch, PREVIEW]) => {
    const THREE = T3, U = 1;   // rig units are sprite px
    const mkR = (w, h) => { const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.setClearColor(0x000000, 0); return r; };
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x6a5a4a, 1.5));
    const key = new THREE.DirectionalLight(0xfff1dc, 2.6); scene.add(key); scene.add(key.target);
    const rim = new THREE.DirectionalLight(0xbfd4ff, 1.1); scene.add(rim); scene.add(rim.target);
    const s = { char: ch, look: lookFor(ch), isPlayer: true, x: 0, z: 0, y: 0, t: 0, state: 'ride', speed: 1, maxSpeed: 1, pushT: 0, bal: 0, crashT: 0.9, wobble: 0, invuln: 0, aimT: 0, cool: 0, coolMax: 1, flip: null, flipT: 0, flipDur: 0.6, grabbing: false, manual: false };
    const m = R3.makeSkater(s); R3.attachSkaterModel(s, m); if (!m.model) return { err: 'no model' };
    if (m.tag) m.tag.visible = false; if (m.warn) m.warn.visible = false;
    scene.add(m.root); m.prevX = 0;
    const SK = SK_PX * W3;   // world units per sprite px
    const G = { player: s, all: [s] };
    // game pose for a fake skater state, then cancel the track placement
    const BASE = { state: 'ride', flip: null, grabbing: false, grabT: 0, grabName: '', manual: false, pushT: 0, speed: 1, maxSpeed: 1, bal: 0, crashT: 0.9, t: 0, vy: 0, y: 0, jumpV: 2650,
      airT: 1, takeoff: 'jump', landT: 0, landK: 0, boosting: false, aimT: 0, cool: 0, coolMax: 1, rail: null, finished: false, wobble: 0 };
    m.snap = true;   // straight to each pose, no spring blending
    const gamePose = (st) => { Object.assign(s, BASE, st); m.prevX = 0; m.roll = 0;
      R3.poseSkater(s, m, G, 1 / 30, 0); m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.root.visible = true; m.blob.visible = false;
      if (s.state === 'bail') { m.rig.position.x = 0; m.rig.position.z = 0; } };   // the 2D view moves the sprite itself; keep the fall in frame
    // hand-made front poses for the portraits (menus, results) — the same names as the 2D poses
    const stand = (t, lift = 0, deck = 2.2) => { const rig = m.rig; rig.rotation.set(0, 0, 0); rig.position.set(0, 0, 0); m.board.rotation.set(0, 0, 0); m.board.position.set(0, 0, 0);
      m.spine.rotation.set(0.03 * Math.sin(t * 2), 0, 0); m.head.rotation.set(0, 0.12 * Math.sin(t * 1.3), 0); m.can.visible = false;
      const hipY = 15.2 + deck - 2.2 + lift; m.hips.position.set(0, hipY, 0.2); m.hips.rotation.set(0, 0, 0);
      for (const lg of m.legs) R3.legIK(lg, 0, deck + lift - hipY + 0.2 * Math.sin(t * 2), -0.6, lg.side * 0.5); return hipY; };
    const [aL, aR] = m.arms, arm = (a, abd, fwd, el) => R3.armPose(a, abd, fwd, el);
    const front = {
      idle: f => { const t = f * 0.8; stand(t); arm(aL, 0.22, 0.05 + 0.04 * Math.sin(t), -0.35); arm(aR, 0.22, 0.05 - 0.04 * Math.sin(t), -0.35); },
      arms: f => { stand(0, f % 2 ? 3 : 0); m.board.position.y = -(f % 2 ? 3 : 0); arm(aL, 2.75, 0.1, -0.15); arm(aR, 2.75, 0.1, -0.15); m.head.rotation.x = -0.15; },
      peace: f => { stand(0, 0, 0); arm(aL, 0.2, 0.05, -0.3); arm(aR, 2.25 + (f % 2) * 0.08, -0.2, 1.5); m.head.rotation.set(0, 0, -0.12); m.board.rotation.set(Math.PI / 2, 0, 0.12); m.board.position.set(-10.5, 12.5, 0); },
      board: f => { stand(0, f % 2 ? 2 : 0, 0); arm(aL, 2.72, 0.12, -0.35); arm(aR, 2.72, 0.12, -0.35); m.board.rotation.set(1.15, Math.PI / 2, 0.08 * (f % 2 ? 1 : -1)); m.board.position.set(0, 40 + (f % 2 ? 1.5 : 0), 1); m.head.rotation.x = -0.25; },
      bow: f => { stand(0); m.spine.rotation.x = -0.7 - (f % 2) * 0.08; m.head.rotation.x = -0.3; arm(aL, 0.12, 0.6, 0.2); arm(aR, 0.12, 0.6, 0.2); },
      jump: f => { const lift = 6 + (f % 2); const hipY = stand(0, lift); m.board.position.y = -lift; for (const lg of m.legs) R3.legIK(lg, 0, lift + 1.5 - hipY, -0.4, lg.side * 4.5); arm(aL, 2.3, 0.1, -0.1); arm(aR, 2.3, 0.1, -0.1); },
      dance: f => { const hipY = stand(0, 0, 0); const up = f % 2 ? m.legs[1] : m.legs[0]; R3.legIK(up, 0, -hipY + 5.5, -2, up.side * 6); arm(aL, 0.95, -0.35, -1.9); arm(aR, 0.95, -0.35, -1.9); m.spine.rotation.z = (f % 2 ? 1 : -1) * 0.08; }
    };
    const FRONT_ROWS = ['idle', 'arms', 'peace', 'board', 'bow', 'jump', 'dance'];
    // ---- sheet helpers: orthographic camera over a box of sprite px, ground a few px above the bottom
    const shoot = (r, box, view, ppu) => {
      const cam = new THREE.OrthographicCamera(-box.w / 2 * SK, box.w / 2 * SK, (box.h - box.g) * SK, -box.g * SK, -100, 100);
      const el = view === 'back' ? 0.42 : 0.12, dz = view === 'back' ? 1 : -1;   // the game looks down on the street from behind; portraits are near eye level
      cam.position.set(0, Math.sin(el) * 40, dz * Math.cos(el) * 40); cam.lookAt(0, 0, 0);
      key.position.set(-6, 10, dz * 8); rim.position.set(5, 6, -dz * 10);
      m.root.updateMatrixWorld(true); R3.retarget(m); r.render(scene, cam); return r.domElement;
    };
    const BACK = { w: 40, h: 50, g: 4 }, FRONT = { w: 34, h: 51, g: 2 }, PB = PREVIEW ? 3 : 5, PF = PREVIEW ? 4 : 6;
    const rb = mkR(BACK.w * PB, BACK.h * PB), rf = mkR(FRONT.w * PF, FRONT.h * PF);
    const sheet = (cols, rows, fw, fh) => { const c = document.createElement('canvas'); c.width = cols * fw; c.height = rows * fh; return c; };
    const back = sheet(8, 8, BACK.w * PB, BACK.h * PB), bx = back.getContext('2d');
    const put = (x, c, col, row, fw, fh) => x.drawImage(c, col * fw, row * fh, fw, fh);
    const fw = BACK.w * PB, fh = BACK.h * PB;
    // back sheet rows (index.html, drawSkater): 0 ride | boost, 1 push | shoot, 2 manual | landing, 3 air phases, 4 flip, 5 grabs, 6 50-50 | 5-0, 7 bail
    const air = (vy, extra = {}) => ({ state: 'air', vy, y: 900, airT: 1, ...extra }), J = BASE.jumpV, GR = [GRABS.indy, GRABS.melon, GRABS.method, GRABS.stale];
    const B = (c, row, st) => { gamePose(st); put(bx, shoot(rb, BACK, 'back'), c, row, fw, fh); };
    for (let c = 0; c < 8; c++) {
      B(c, 0, c < 4 ? { t: c * 0.26 } : { boosting: true, t: c * 0.26 });
      B(c, 1, c < 6 ? { t: (c % 6) / 6 * 0.75, pushT: 1, speed: 0.1 } : { aimT: 1, t: c * 0.2 });
      B(c, 2, c < 4 ? { manual: true, bal: -0.6 + c * 0.4, t: c * 0.2 } : { landT: 0.38 * (1 - (c - 4 + 0.5) / 4), landK: 1 });
      B(c, 3, [air(J * 0.7), air(0), air(-J * 0.9, { y: 120 }), air(J * 0.9, { airT: 0.06 }), air(J * 0.8, { airT: 0.16 }), air(J * 0.9, { takeoff: 'ramp', airT: 0.08 }), air(J * 0.2, { t: 0.5 }), air(-J * 0.2, { t: 1 })][c]);
      B(c, 4, air(J * (0.5 - c / 8), { flip: 'kick', flipT: ((c + 0.5) / 8) * 0.6, flipDur: 0.6 }));
      B(c, 5, air(0, { grabbing: true, grabName: GR[c >> 1], grabT: c % 2 ? 0.3 : 0.07 }));
      B(c, 6, { state: 'grind', rail: { kind: c < 4 ? 'rail' : 'ledge' }, bal: -0.6 + (c % 4) * 0.4, t: c * 0.2 });
      B(c, 7, { state: 'bail', crashT: 0.9 * (1 - (c + 0.5) / 8), t: c * 0.11, x: 0.3 });
    }
    const ffw = FRONT.w * PF, ffh = FRONT.h * PF, frontS = sheet(4, FRONT_ROWS.length, ffw, ffh), fx = frontS.getContext('2d');
    FRONT_ROWS.forEach((pose, row) => { for (let c = 0; c < 4; c++) { front[pose](c); put(fx, shoot(rf, FRONT, 'front'), c, row, ffw, ffh); } });
    rb.dispose(); rf.dispose(); scene.remove(m.root);
    return { back: back.toDataURL('image/png'), front: frontS.toDataURL('image/png') };
  }, [ch, PREVIEW]);
  if (out.err) { console.log(ch, out.err); continue; }
  for (const k of ['back', 'front']) fs.writeFileSync(`${ch}_${k}.png`, Buffer.from(out[k].split(',')[1], 'base64'));
  console.log(ch, 'done');
}
console.log(errs.slice(0, 5).join(' | ')); await b.close();
