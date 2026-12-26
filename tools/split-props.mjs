// Split collection-sheet GLBs into separate props. Serve the repo root (python3 -m http.server 8793), then:
//   node tools/split-props.mjs analyze <sheet.glb> <thumbDir>        list the parts and write a thumbnail of each
//   node tools/split-props.mjs export <sheet.glb> <out.glb> 0=lamp,1=shelter,...   write the named parts as one GLB
//   env TEX=2048 sets the texture size (default 1024); NIGHT=<image under the repo root> adds a lit-windows night map
// <sheet.glb> is a path under the repo root. Needs Playwright and CHROME=/path/to/chromium.
import fs from 'fs'; import { chromium } from 'playwright';
const [cmd, sheet, out, list] = process.argv.slice(2), PORT = process.env.PORT || 8793;
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext()).newPage(); p.on('pageerror', e => console.error('page:', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); }); p.on('requestfailed', r => console.error('failed:', r.url()));
await p.goto(`http://localhost:${PORT}/tools/split-props.html`); await p.waitForFunction(() => window.ready);
const parts = await p.evaluate(u => analyze(u), '../' + sheet);
if (cmd === 'analyze') { fs.mkdirSync(out, { recursive: true });
  for (const c of parts) { const d = await p.evaluate(i => thumb(i), c.i); fs.writeFileSync(`${out}/part-${c.i}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log(JSON.stringify(c)); } }
if (cmd === 'export') { const names = Object.fromEntries(list.split(',').map(s => s.split('=')));
  const b64 = await p.evaluate(([n, s, nt]) => exportGLB(n, s, nt), [names, +(process.env.TEX || 1024), process.env.NIGHT ? '../' + process.env.NIGHT : null]); fs.writeFileSync(out, Buffer.from(b64, 'base64')); console.log('wrote', out, fs.statSync(out).size, 'bytes,', Object.keys(names).length, 'props'); }
await b.close();
