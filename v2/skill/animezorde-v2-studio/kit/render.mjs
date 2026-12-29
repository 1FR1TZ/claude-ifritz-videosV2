// usage: node render.mjs <outdir> "0-10,40,55" [--w 1080 --h 1920]
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
import { chrome } from './tools/_pagina.mjs';
const root = path.resolve('.');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => {
  let p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
}).listen(0);
const port = srv.address().port;
const [out, spec] = process.argv.slice(2);
const frames = [];
for (const part of spec.split(',')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= (b ?? a); f++) frames.push(f); }
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ ...(chrome() ? { executablePath: chrome() } : {}), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'] });
const pg = await b.newPage({ viewport: { width: 540, height: 960 } });
pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.text()); });
pg.on('response', r => { if (r.status() === 404) console.log('[404]', r.url().replace(/.*\/web/, '')); });
pg.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
if (process.env.SCALE) await pg.addInitScript((s) => { window.SCALE = Number(s); }, process.env.SCALE);
if (process.env.INIT) await pg.addInitScript((o) => Object.assign(window, JSON.parse(o)), process.env.INIT); // qualquer variável de window: INIT='{"VIL":"vil2"}'
if (process.env.NOMB) await pg.addInitScript(() => { window.NOMB = true; });
if (process.env.LIGHTOVR) await pg.addInitScript((s) => { window.LIGHTOVR = s; }, process.env.LIGHTOVR);
if (process.env.NOHUD) await pg.addInitScript(() => { window.NOHUD = true; });
if (process.env.TESTSET) await pg.addInitScript((s) => { window.TESTSET = s; }, process.env.TESTSET);
if (process.env.CAMOVR) await pg.addInitScript((c) => { window.CAMOVR = JSON.parse(c); }, process.env.CAMOVR);
await pg.goto(`http://localhost:${port}/web/index.html`);
await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
const t0 = Date.now(); let n = 0;
for (const f of frames) {
  const fn = path.join(out, `f${String(f).padStart(4, '0')}.jpg`);
  if (process.env.RESUME && fs.existsSync(fn)) continue;
  const url = await pg.evaluate(f => window.renderFrame(f), f);
  fs.writeFileSync(fn, Buffer.from(url.split(',')[1], 'base64')); n++;
  if (n % 10 === 0 || n === 1) console.log(`frame ${f} done (${n}/${frames.length}) ${((Date.now() - t0) / n / 1000).toFixed(2)} s/f`);
}
console.log('DONE', n, 'frames', ((Date.now() - t0) / 1000).toFixed(1), 's');
await b.close(); srv.close();
